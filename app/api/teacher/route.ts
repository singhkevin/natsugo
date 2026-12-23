import Anthropic from "@anthropic-ai/sdk";
import { clientIp, forbidden, overLimit, sameOrigin, tooMany } from "@/lib/guard";
import { getLessons, getPublicAssets } from "@/lib/portalRepo";
import { quizLevels } from "@/lib/quizBank";
import { MAX_HISTORY, MAX_INPUT, MAX_REPLY, teacherLevels, teacherModes, type TeacherLevel, type TeacherMessage, type TeacherMode } from "@/lib/teacher";
import { teacherPrompt } from "@/lib/teacherPrompt";

// The AI teacher. The reply is streamed back as plain text; the page formats it.
export const maxDuration = 60;

const MODEL = process.env.AI_TEACHER_MODEL || "claude-sonnet-5-6";
// Haiku has no fallback model for declined requests; the others do.
const hasFallback = !MODEL.includes("haiku");

const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status });
const BUSY = "The teacher is busy right now. Please try again in a minute.";

function readMessages(v: unknown): TeacherMessage[] | null {
  if (!Array.isArray(v) || !v.length || v.length > MAX_HISTORY) return null;
  const out: TeacherMessage[] = [];
  for (const m of v) {
    if (!m || typeof m.content !== "string" || (m.role !== "user" && m.role !== "assistant")) return null;
    const content = m.content.trim();
    if (!content || content.length > (m.role === "user" ? MAX_INPUT : MAX_REPLY)) return null;
    out.push({ role: m.role, content });
  }
  return out[0].role === "user" && out[out.length - 1].role === "user" ? out : null;
}

async function findLesson(id: string) {
  const level = quizLevels.find((l) => id.toLowerCase().startsWith(l.toLowerCase()));
  for (const l of level ? [level] : quizLevels) {
    const lesson = (await getLessons(l)).find((x) => x.id === id);
    if (lesson) return { title: lesson.title, summary: lesson.summary, notes: (await getPublicAssets([lesson])).get(id)?.notes ?? null };
  }
  return undefined;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return forbidden();
  const body = await req.json().catch(() => null);
  const messages = readMessages(body?.messages);
  if (!messages) return fail("Please send a shorter message.", 400);
  const level: TeacherLevel = teacherLevels.includes(body.level) ? body.level : "N5";
  const mode: TeacherMode = teacherModes.includes(body.mode) ? body.mode : "ask";

  if (!process.env.ANTHROPIC_API_KEY) return fail("The AI teacher is not switched on yet. Please come back soon.", 503);

  const ip = clientIp(req);
  if (overLimit(`teacher:min:${ip}`, 10, 60_000)) return tooMany(60);
  if (overLimit(`teacher:day:${ip}`, 100, 24 * 3600_000)) return fail("That is all the AI practice for today. Come back tomorrow, or carry on with the lessons.", 429);
  if (overLimit("teacher:all", 3000, 24 * 3600_000)) return fail(BUSY, 429);

  const lesson = typeof body.lessonId === "string" && body.lessonId.length <= 80 ? await findLesson(body.lessonId) : undefined;

  const client = new Anthropic({ maxRetries: 1, timeout: 50_000 });
  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 4000,
      output_config: { effort: "low" },
      cache_control: { type: "ephemeral" },
      system: teacherPrompt({ level, mode, lesson }),
      messages,
      ...(hasFallback ? { betas: ["server-side-fallback-2026-07-01" as const], fallbacks: "default" as const } : {}),
    },
    { signal: req.signal },
  );
  const events = stream[Symbol.asyncIterator]();

  // Wait for the first event, so a bad key or a busy API still gives a proper error status.
  let next: IteratorResult<Anthropic.Beta.BetaRawMessageStreamEvent>;
  try {
    next = await events.next();
  } catch (e) {
    console.error("AI teacher:", e instanceof Anthropic.APIError ? `${e.status} ${e.message}` : e);
    return fail(BUSY, e instanceof Anthropic.RateLimitError ? 429 : 502);
  }

  const encoder = new TextEncoder();
  return new Response(
    new ReadableStream({
      async start(controller) {
        const send = (t: string) => controller.enqueue(encoder.encode(t));
        let wrote = false;
        try {
          for (; !next.done; next = await events.next()) {
            const e = next.value;
            if (e.type === "content_block_delta" && e.delta.type === "text_delta") {
              wrote = true;
              send(e.delta.text);
            } else if (e.type === "message_delta") {
              if (e.delta.stop_reason === "refusal") send(`${wrote ? "\n\n" : ""}I can't help with that one. Shall we go back to Japanese?`);
              else if (e.delta.stop_reason === "max_tokens") send(`${wrote ? "\n\n" : ""}That got long, so I stopped here. Ask me to go on if you want the rest.`);
            }
          }
          controller.close();
        } catch (e) {
          if (!req.signal.aborted) console.error("AI teacher stream:", e);
          try {
            controller.error(e);
          } catch {}
        }
      },
      cancel() {
        stream.abort();
      },
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" } },
  );
}
