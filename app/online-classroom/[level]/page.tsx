import { PageQuiz } from "@/components/quiz/PageQuiz";
import { levelSets } from "@/lib/pageQuiz";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, CheckCircle2, FileText, PlayCircle, Video } from "lucide-react";
import { levelQuizSets } from "@/lib/quizBank";
import { isRecordedLevel, recordedLevels, type RecordedLevel } from "@/lib/courses";
import { levelInfo } from "@/lib/curriculum";
import { fmtIST, getLessons, getLiveLinks, getLiveSessions, groupByUnit } from "@/lib/portalRepo";
import { images } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";

const heroImg: Record<RecordedLevel, string> = { N5: images.writing, N4: images.onlinePair };

export const generateStaticParams = () => recordedLevels.map((l) => ({ level: l.toLowerCase() }));

const parseLevel = async (p: Promise<{ level: string }>) => {
  const l = (await p).level.toUpperCase();
  return isRecordedLevel(l) ? l : null;
};

export async function generateMetadata({ params }: { params: Promise<{ level: string }> }): Promise<Metadata> {
  const level = await parseLevel(params);
  if (!level) return {};
  const info = levelInfo[level];
  return {
    title: `JLPT ${level} Online Classroom: Recorded Lessons & Notes`,
    description: `${info.tagline}. Full JLPT ${level} syllabus with recorded lessons, study notes, handouts, exam format and practice quizzes.`,
    alternates: { canonical: `/online-classroom/${level.toLowerCase()}` },
  };
}

export default async function LevelPage({ params }: { params: Promise<{ level: string }> }) {
  const level = await parseLevel(params);
  if (!level) notFound();
  const info = levelInfo[level];
  // eslint-disable-next-line react-hooks/purity -- only classes that have already finished
  const nowIso = new Date(Date.now() - 3 * 3600_000).toISOString();

  const [lessons, past] = await Promise.all([
    getLessons(level),
    getLiveSessions({ level, to: nowIso, limit: 12 }),
  ]);
  const links = await getLiveLinks(past.map((s) => s.id));
  const units = groupByUnit(lessons);
  const totalMin = lessons.reduce((a, l) => a + l.duration_min, 0);
  const recordings = past.filter((s) => s.has_recording && links.get(s.id)?.recording_url);
  const firstLesson = lessons[0];

  return (
    <>
      <PageHero
        title={`JLPT ${level}: ${info.tagline}`}
        eyebrow={`Online classroom · ${info.jp}`}
        intro={info.overview}
        image={heroImg[level]}
        crumbs={[{ label: "Online Classroom", href: "/online-classroom" }, { label: `JLPT ${level}`, href: `/online-classroom/${level.toLowerCase()}` }]}
      >
        {firstLesson ? <Button href={`/online-classroom/${level.toLowerCase()}/${firstLesson.id}`} size="lg">Start learning free</Button> : null}
        <Button href={`/jlpt-${level.toLowerCase()}`} variant="outline-light" size="lg">About the {level} course</Button>
      </PageHero>

      {/* Key facts */}
      <section className="border-b border-charcoal-100 bg-surface">
        <dl className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 divide-x divide-y md:divide-y-0 divide-charcoal-100">
          {[
            ["Lessons", `${lessons.length} in ${units.length} units`],
            ["Lesson time", `${Math.round(totalMin / 6) / 10} hours`],
            ["Vocabulary", info.vocab],
            ["Kanji", info.kanji],
            ["Study time", info.studyHours],
          ].map(([k, v]) => (
            <div key={k} className="px-4 py-4">
              <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">{k}</dt>
              <dd className="mt-0.5 font-display font-bold text-indigo-950">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.5fr_1fr] gap-10">
          {/* Syllabus */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-indigo-950">Syllabus</h2>
            <p className="mt-1 text-charcoal-700">Every lesson is free, with study notes to read or print. No sign-in needed.</p>
            <div className="mt-6 space-y-4">
              {units.map((u) => (
                <details key={u.n} open={u.n === 1} className="group card-modern overflow-hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 min-h-[56px]">
                    <span>
                      <span className="text-xs font-bold uppercase tracking-wider text-sun-500">Unit {u.n}</span>
                      <span className="block font-display font-bold text-indigo-950">{u.title}</span>
                    </span>
                    <span className="shrink-0 text-sm text-charcoal-500">{u.lessons.length} lessons</span>
                  </summary>
                  <ol className="divide-y divide-charcoal-100 border-t border-charcoal-100">
                    {u.lessons.map((l) => {
                      return (
                        <li key={l.id}>
                          <Link href={`/online-classroom/${level.toLowerCase()}/${l.id}`} className="flex items-start gap-3 px-5 py-3.5 hover:bg-bg">
                            <PlayCircle size={20} className="mt-0.5 shrink-0 text-sun-400" />
                            <span className="flex-1 min-w-0">
                              <span className="block font-semibold text-charcoal-900 font-jp">{l.title}</span>
                              <span className="block text-sm text-charcoal-500">{l.summary}</span>
                            </span>
                            <span className="shrink-0 text-right text-xs">
                              <span className="block rounded bg-success/10 px-1.5 py-0.5 font-bold text-success">FREE</span>
                              <span className="mt-1 block text-charcoal-500">{l.duration_min} min</span>
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="card-modern p-6">
              <h2 className="font-bold text-indigo-950">After {level} you can</h2>
              <ul className="mt-3 space-y-2">
                {info.canDo.map((c) => (
                  <li key={c} className="flex gap-2 text-sm text-charcoal-700"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-success" />{c}</li>
                ))}
              </ul>
            </div>
            <div className="card-modern p-6">
              <h2 className="font-bold text-indigo-950">JLPT {level} exam format</h2>
              <table className="mt-3 w-full text-sm">
                <tbody className="divide-y divide-charcoal-100">
                  {info.exam.map((e) => (
                    <tr key={e.section}>
                      <td className="py-2 pr-3 text-charcoal-700">{e.section}</td>
                      <td className="py-2 text-right font-semibold whitespace-nowrap">{e.minutes} min</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-sm"><span className="font-semibold">Pass mark:</span> {info.passMark}</p>
              <p className="mt-2 text-xs text-charcoal-500">Held in India typically in July and December. Always confirm current details on <a className="underline" href="https://www.jlpt.jp/e/" target="_blank" rel="noopener noreferrer">jlpt.jp</a>.</p>
            </div>
          </aside>
        </div>
      </section>

      {/* Recordings + materials */}
      <section className="py-16 sm:py-24">
        <div className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 ${recordings.length ? "lg:grid-cols-2" : ""}`}>
          {recordings.length ? <div>
            <h2 className="text-2xl font-bold text-indigo-950"><Video size={22} className="inline -mt-1 text-sun-400" /> Class recordings</h2>
            <p className="mt-1 text-charcoal-700">Extra recordings from past classes, free to watch.</p>
              <ul className="mt-5 divide-y divide-charcoal-100 card-modern">
                {recordings.map((s) => {
                  const link = links.get(s.id);
                  return (
                    <li key={s.id} className="flex items-center justify-between gap-3 px-5 py-3.5">
                      <span className="min-w-0">
                        <span className="block font-semibold text-charcoal-900 truncate">{s.title}</span>
                        <span className="block text-xs text-charcoal-500">{fmtIST(s.starts_at)} · {s.duration_min} min</span>
                      </span>
                      <a href={link!.recording_url!} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-1 rounded-md bg-indigo-900 px-3 min-h-[40px] text-sm font-bold text-white"><PlayCircle size={15} /> Watch</a>
                    </li>
                  );
                })}
              </ul>
          </div> : null}
          <div>
            <h2 className="text-2xl font-bold text-indigo-950"><BookOpen size={22} className="inline -mt-1 text-sun-400" /> Study materials</h2>
            <p className="mt-1 text-charcoal-700">Free tools and handouts for everyone.</p>
            <ul className="mt-5 grid sm:grid-cols-2 gap-3">
              {info.materials.map((m) => (
                <li key={m.title}>
                  <Link href={m.href} className="flex h-full gap-3 card-modern p-4 hover:border-sun-400">
                    <FileText size={20} className="shrink-0 text-sun-400" />
                    <span>
                      <span className="block font-semibold text-charcoal-900">{m.title}</span>
                      <span className="block text-xs text-charcoal-500">{m.desc}</span>
                      <span className="mt-1 inline-block text-[11px] font-bold text-success">FREE</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <h3 className="mt-8 font-bold text-indigo-950">Practice quizzes</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {levelQuizSets.map((d) => (
                <Link key={d.id} href={`/jlpt-quiz/${level.toLowerCase()}/${d.id}`} className="rounded-md border border-charcoal-100 bg-surface px-4 min-h-[44px] inline-flex items-center text-sm font-semibold text-indigo-800 hover:border-sun-400">
                  {level} {d.label} · 10 Qs
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PageQuiz title={`Practise ${level} by topic`} intro={`Pick a topic and answer 10 ${level}-level questions, each with an explanation.`} sets={levelSets(level)} />
    </>
  );
}
