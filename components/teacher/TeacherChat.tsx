"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowUp, Mic, RotateCcw, Square, Volume2, VolumeX } from "lucide-react";
import { spokenJapanese, TeacherReply } from "@/components/teacher/TeacherReply";
import { speakJapanese } from "@/components/ui/SpeakButton";
import { lessonStarters, MAX_INPUT, MAX_REPLY, modeInfo, recentHistory, teacherLevels, teacherModes, type TeacherLevel, type TeacherMessage, type TeacherMode } from "@/lib/teacher";
import { useHydrated, useLocalStorage, writeLocal } from "@/lib/useBrowserStore";

interface Recognition {
  lang: string;
  interimResults: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  abort(): void;
}

const recognitionClass = () => {
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>;
  return w.SpeechRecognition ?? w.webkitSpeechRecognition;
};

const NO_CHAT: TeacherMessage[] = [];

function parseChat(raw: string | null): TeacherMessage[] {
  try {
    const v = raw ? JSON.parse(raw) : null;
    return Array.isArray(v) ? v.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string") : NO_CHAT;
  } catch {
    return NO_CHAT;
  }
}

// Start at the level the free test suggested, if this visitor took it.
function suggestedLevel(raw: string | null): TeacherLevel {
  try {
    const rec = raw ? String(JSON.parse(raw).recommended ?? "") : "";
    return /N[1-4]/.test(rec) && !/N5/.test(rec) ? "N4" : "N5";
  } catch {
    return "N5";
  }
}

export function TeacherChat({ lesson }: { lesson?: { id: string; level: TeacherLevel } }) {
  const hydrated = useHydrated();
  const testResult = useLocalStorage("np-level-result");
  const savedLevel = useLocalStorage("np-teacher-level");
  const [pickedLevel, setPickedLevel] = useState<TeacherLevel | null>(null);
  const level = lesson?.level ?? pickedLevel ?? teacherLevels.find((l) => l === savedLevel) ?? suggestedLevel(testResult);

  const [mode, setMode] = useState<TeacherMode>("ask");
  const info = modeInfo[mode];
  const chatKey = lesson ? `np-teacher-lesson-${lesson.id}` : `np-teacher-${mode}`;
  const stored = useLocalStorage(chatKey);
  // Chats live in state as well, so the teacher still works where storage is blocked.
  const [chats, setChats] = useState<Record<string, TeacherMessage[]>>({});
  const messages = chats[chatKey] ?? parseChat(stored);

  const [draft, setDraft] = useState("");
  const [reply, setReply] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [listening, setListening] = useState(false);
  const [aloud, setAloud] = useState(true);
  const busy = reply !== null;

  const log = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const request = useRef<AbortController | null>(null);
  const mic = useRef<Recognition | null>(null);

  useEffect(() => () => {
    request.current?.abort();
    mic.current?.abort();
    window.speechSynthesis?.cancel();
  }, []);

  // Keep the newest message in view without moving the page itself.
  useEffect(() => {
    if (log.current && messages.length) log.current.scrollTop = log.current.scrollHeight;
  }, [messages.length, reply, chatKey]);

  function save(key: string, list: TeacherMessage[]) {
    setChats((c) => ({ ...c, [key]: list }));
    writeLocal(key, JSON.stringify(list.slice(-40)));
  }

  async function send(text: string) {
    const content = text.trim().slice(0, MAX_INPUT);
    if (!content || busy) return;
    mic.current?.abort();
    const key = chatKey;
    const before = messages;
    const asked: TeacherMessage[] = [...before, { role: "user", content }];
    setChats((c) => ({ ...c, [key]: asked }));
    setDraft("");
    setError("");
    setReply("");
    // On a phone the conversation can be off screen by the time you press send.
    log.current?.scrollIntoView({ block: "nearest" });
    const ctrl = new AbortController();
    request.current = ctrl;
    let full = "";
    const keep = () => save(key, [...asked, { role: "assistant", content: full.trim().slice(0, MAX_REPLY) }]);
    // Nothing came back: put the question in the box again so it is easy to retry.
    const undo = (why: string) => {
      setChats((c) => ({ ...c, [key]: before }));
      setDraft(content);
      setError(why);
    };
    try {
      const res = await fetch("/api/teacher", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ level, mode: lesson ? "ask" : mode, lessonId: lesson?.id, messages: recentHistory(asked) }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null);
        undo(data?.error ?? "The teacher could not answer. Please try again.");
        return;
      }
      const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += value;
        setReply(full);
      }
      if (!full.trim()) {
        undo("The teacher could not answer. Please try again.");
        return;
      }
      keep();
      const ja = spokenJapanese(full);
      if (mode === "talk" && !lesson && aloud && ja) speakJapanese(ja);
    } catch {
      if (full.trim()) {
        keep();
        if (!ctrl.signal.aborted) setError("The connection dropped, so this answer is cut short.");
      } else undo(ctrl.signal.aborted ? "" : "No connection. Please check your internet and try again.");
    } finally {
      setReply(null);
      request.current = null;
    }
  }

  function listen() {
    if (listening) return mic.current?.abort();
    const Rec = recognitionClass();
    if (!Rec) return;
    window.speechSynthesis?.cancel();
    const rec = new Rec();
    rec.lang = info.speech;
    rec.interimResults = true;
    rec.onresult = (e) => setDraft(Array.from(e.results, (r) => r[0].transcript).join("").slice(0, MAX_INPUT));
    rec.onerror = (e) => {
      if (e.error === "not-allowed") setError("Allow the microphone in your browser to speak your answer.");
      else if (e.error === "no-speech") setError("I didn't hear anything. Tap the microphone and try again.");
      else if (e.error !== "aborted") setError("The microphone isn't working here. You can type instead.");
    };
    rec.onend = () => {
      setListening(false);
      box.current?.focus();
    };
    mic.current = rec;
    setError("");
    setListening(true);
    rec.start();
  }

  function pickLevel(l: TeacherLevel) {
    setPickedLevel(l);
    writeLocal("np-teacher-level", l);
  }

  function clear() {
    request.current?.abort();
    window.speechSynthesis?.cancel();
    save(chatKey, []);
    setError("");
  }

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter while a Japanese keyboard is still converting must not send.
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send(draft);
    }
  };

  const starters = lesson ? lessonStarters : info.starters[level];
  const canListen = hydrated && Boolean(recognitionClass());
  const round = "grid h-12 w-12 shrink-0 place-items-center rounded-lg transition-colors disabled:opacity-40";

  return (
    <div className="overflow-hidden rounded-3xl border border-charcoal-100 bg-surface">
      {lesson ? null : (
        <div className="flex flex-col gap-3 bg-night p-4 text-night-text sm:p-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="What to do" className="grid grid-cols-2 gap-1.5 sm:flex">
            {teacherModes.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                disabled={busy}
                onClick={() => {
                  setMode(m);
                  setError("");
                }}
                className={`min-h-[44px] rounded-[10px] px-3.5 font-semibold transition-colors ${mode === m ? "bg-indigo-700 text-white" : "hover:bg-night-2 hover:text-white"}`}
              >
                {modeInfo[m].label}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Your level" className="flex items-center gap-1.5">
            <span className="mr-1">Level</span>
            {teacherLevels.map((l) => (
              <button key={l} type="button" aria-pressed={level === l} disabled={busy} onClick={() => pickLevel(l)} className={`min-h-[44px] rounded-[10px] px-4 font-bold transition-colors ${level === l ? "bg-white text-[#101c4d]" : "hover:bg-night-2 hover:text-white"}`}>
                {l}
              </button>
            ))}
          </div>
        </div>
      )}

      <div ref={log} role="log" aria-busy={busy} aria-label="Conversation with the AI teacher" className={`scroll-mt-20 overflow-y-auto overscroll-contain p-4 sm:p-7 ${lesson ? "max-h-[32rem]" : "h-[min(56dvh,34rem)] min-h-[22rem]"}`}>
        {messages.length || busy ? (
          <ol className="mx-auto max-w-2xl space-y-6">
            {messages.map((m, i) => (
              <li key={i} className={m.role === "user" ? "flex justify-end" : ""}>
                {m.role === "user" ? (
                  <p className="max-w-[85%] rounded-[20px_20px_6px_20px] bg-indigo-700 px-4 py-2.5 font-jp whitespace-pre-wrap text-white [overflow-wrap:anywhere]"><span className="sr-only">You: </span>{m.content}</p>
                ) : (
                  <TeacherReply text={m.content} onAnswer={!busy && i === messages.length - 1 ? send : undefined} />
                )}
              </li>
            ))}
            {busy ? <li>{reply ? <TeacherReply text={reply} /> : <p className="animate-pulse text-charcoal-600">The teacher is thinking…</p>}</li> : null}
          </ol>
        ) : (
          <div className="mx-auto max-w-2xl">
            {lesson ? null : (
              <>
                <h2 className="text-3xl text-indigo-950 sm:text-4xl">{info.title}</h2>
                <p className="mt-3 text-lg text-charcoal-700">{info.intro}</p>
              </>
            )}
            <div className={`flex flex-wrap gap-2.5 ${lesson ? "" : "mt-6"}`}>
              {starters.map((s) => (
                <button key={s.label} type="button" onClick={() => send(s.send)} className="kana-tile min-h-[48px] px-5 py-2 text-left font-jp font-semibold">
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(draft);
        }}
        className="border-t border-charcoal-100 p-3 sm:p-5"
      >
        <div className="mx-auto max-w-2xl">
          {error ? <p role="alert" className="mb-3 font-semibold text-red-600">{error}</p> : null}
          <div className="flex items-end gap-2">
            <textarea
              ref={box}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={onKey}
              rows={mode === "check" && !lesson ? 3 : 1}
              maxLength={MAX_INPUT}
              aria-label="Your message to the AI teacher"
              placeholder={listening ? "Listening…" : lesson ? "Ask about this lesson" : info.placeholder}
              className="field-sizing-content max-h-40 min-h-12 min-w-0 flex-1 resize-none rounded-lg border border-charcoal-300 bg-surface px-4 py-2.5 font-jp text-base text-charcoal-900 placeholder:text-charcoal-500"
            />
            {canListen ? (
              <button type="button" onClick={listen} disabled={busy} aria-pressed={listening} aria-label={listening ? "Stop listening" : info.speech === "ja-JP" && !lesson ? "Speak in Japanese" : "Speak in English"} className={`${round} ${listening ? "bg-sun-100 text-indigo-800" : "border border-charcoal-300 text-indigo-950 hover:bg-sun-100"}`}>
                {listening ? <Square size={18} /> : <Mic size={20} />}
              </button>
            ) : null}
            {busy ? (
              <button type="button" onClick={() => request.current?.abort()} aria-label="Stop the answer" className={`${round} bg-indigo-700 text-white hover:bg-press-hover`}><Square size={18} /></button>
            ) : (
              <button type="submit" disabled={!draft.trim()} aria-label="Send" className={`${round} bg-indigo-700 text-white hover:bg-press-hover`}><ArrowUp size={22} strokeWidth={2.5} /></button>
            )}
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-4 text-sm text-charcoal-600">
            <p>This is an AI and it can make mistakes.</p>
            <div className="flex gap-4">
              {mode === "talk" && !lesson ? (
                <button type="button" aria-pressed={aloud} onClick={() => { if (aloud) window.speechSynthesis?.cancel(); setAloud(!aloud); }} className="inline-flex min-h-9 items-center gap-1.5 font-semibold hover:text-indigo-800">
                  {aloud ? <Volume2 size={16} /> : <VolumeX size={16} />} {aloud ? "Reads aloud" : "Silent"}
                </button>
              ) : null}
              {messages.length && !busy ? (
                <button type="button" onClick={clear} className="inline-flex min-h-9 items-center gap-1.5 font-semibold hover:text-indigo-800"><RotateCcw size={15} /> Start again</button>
              ) : null}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
