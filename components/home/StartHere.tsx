import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { WordOfDay } from "@/components/home/WordOfDay";

const goals = [
  { label: "Pass the JLPT", href: "/jlpt-japanese-preparation-course" },
  { label: "Speak Japanese", href: "/speak-japanese" },
  { label: "Work in Japan", href: "/work-in-japan" },
  { label: "Study in Japan", href: "/study-in-japan" },
];

const results = [
  { label: "Vocabulary", value: 72 },
  { label: "Grammar", value: 64 },
  { label: "Reading", value: 78 },
  { label: "Listening", value: 52 },
  { label: "Kanji", value: 45 },
];

export function StartHere() {
  return (
    <section className="bg-surface py-16 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:gap-5 sm:px-6 lg:grid-cols-[1.25fr_1fr] lg:px-8">
        <div className="flex flex-col rounded-[44px_44px_16px_16px] bg-[#0f62ee] p-6 pt-10 text-white sm:rounded-[72px_72px_18px_18px] sm:p-12 sm:pt-14">
          <h2 className="text-[clamp(2.1rem,4.2vw,3.5rem)] leading-[1.02]">Japanese classes built around where you want to go</h2>
          <p className="mt-5 max-w-xl text-lg">
            Whether you&apos;re preparing for the JLPT, joining a Japanese client project, planning to study in Japan or just love the language, we start by finding your level, then give you a clear path, live teachers and regular practice to get there.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-auto lg:pt-12">
            {goals.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="flex h-32 items-end justify-center rounded-[50%_50%_12px_12px/42%_42%_12px_12px] bg-[#f7f1e3] px-3 pb-4 text-center text-lg font-bold leading-tight text-[#101c4d] transition-colors hover:bg-white sm:h-40">
                  {g.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-sun-100 p-6 pt-8 sm:p-9">
          <h2 className="text-3xl text-indigo-950 sm:text-4xl">Not sure which Japanese level is right for you?</h2>
          <p className="mt-4 text-charcoal-700">
            Take our free 25-question test, with 5 questions for every level from N5 to N1. Your answers decide which level you should start learning from, in about ten minutes.
          </p>
          <Button href="/level-test" className="mt-6 w-full sm:w-auto">Take Free Level Test</Button>
          <div className="mt-8 rounded-2xl bg-surface p-5 sm:p-6">
            <p className="font-bold text-indigo-950">Sample result</p>
            <dl className="mt-3 space-y-2.5">
              {results.map((r) => (
                <div key={r.label} className="grid grid-cols-[6rem_1fr_2.75rem] items-center gap-3">
                  <dt className="text-charcoal-700">{r.label}</dt>
                  <dd className="order-last text-right font-bold text-indigo-950">{r.value}%</dd>
                  <div aria-hidden className="h-2.5 rounded-[5px_5px_2px_2px] bg-bg-alt">
                    <div className="h-full rounded-[5px_5px_2px_2px] bg-indigo-700" style={{ width: `${r.value}%` }} />
                  </div>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-charcoal-100 pt-4 text-charcoal-700">Recommended: <strong className="text-indigo-950">JLPT N4 Preparation</strong></p>
          </div>
        </div>

        <WordOfDay className="lg:col-span-2" />
      </div>
    </section>
  );
}
