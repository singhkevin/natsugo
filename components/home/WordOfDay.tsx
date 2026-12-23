import Link from "next/link";
import { getWordOfDay } from "@/lib/repo";
import { SpeakButton } from "@/components/ui/SpeakButton";
import { FuriganaToggle } from "@/components/japan/FuriganaToggle";

export async function WordOfDay({ className = "" }: { className?: string }) {
  const w = await getWordOfDay();
  const hasKanji = /[一-龯]/.test(w.jp);

  return (
    <div className={`grid items-center gap-8 rounded-3xl bg-sand p-6 pt-8 sm:p-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] md:gap-12 ${className}`}>
      <div>
        <h2 className="text-2xl text-indigo-950">Word of the day</h2>
        <p className="mt-8 font-jp text-[clamp(4rem,9vw,7rem)] font-bold leading-[1.15] text-indigo-950">
          {hasKanji ? (
            <ruby>
              {w.jp}
              <rt className="text-lg font-medium text-charcoal-700">{w.reading}</rt>
            </ruby>
          ) : (
            w.jp
          )}
        </p>
      </div>
      <div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <p className="text-3xl font-bold text-indigo-950">{w.meaning}</p>
          <span className="text-lg text-charcoal-700">{w.romaji}, {w.level}</span>
          <SpeakButton text={w.reading} label={`Listen to ${w.romaji}`} />
        </div>
        <div className="mt-4 flex items-start gap-2 rounded-xl bg-surface p-5">
          <div className="flex-1">
            <p className="font-jp text-xl text-charcoal-900">{w.example_jp}</p>
            <p className="mt-1 text-charcoal-700">{w.example_en}</p>
          </div>
          <SpeakButton text={w.example_jp} label="Listen to the example sentence" />
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {hasKanji ? <FuriganaToggle /> : null}
          <Link href="/resources/flashcards" className="link-strong inline-block py-2 text-indigo-950">Practise with daily flashcards</Link>
        </div>
      </div>
    </div>
  );
}
