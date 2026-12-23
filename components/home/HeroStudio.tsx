"use client";

import { useState } from "react";
import { Languages, PenLine, RotateCcw, Volume2 } from "lucide-react";
import { StrokeOrder } from "@/components/japan/StrokeOrder";
import { KanjiPractice } from "@/components/japan/KanjiPractice";
import { speakJapanese } from "@/components/ui/SpeakButton";
import { TranslateCard } from "@/components/home/TranslateCard";

const kanji = [
  { k: "学", r: "まなぶ", romaji: "manabu", m: "to learn" },
  { k: "夢", r: "ゆめ", romaji: "yume", m: "dream" },
  { k: "話", r: "はなす", romaji: "hanasu", m: "to speak" },
  { k: "道", r: "みち", romaji: "michi", m: "the way, path" },
  { k: "友", r: "とも", romaji: "tomo", m: "friend" },
];

const tabs = [
  { id: "name", label: "Translate", icon: Languages },
  { id: "kanji", label: "Brush kanji", icon: PenLine },
] as const;

// The panel under the hero: translate a name or word into the three scripts, or watch a kanji being brushed.
export function HeroStudio() {
  const [tab, setTab] = useState<"name" | "kanji">("name");
  const [pick, setPick] = useState(0);
  const [speed, setSpeed] = useState(0.6);
  const [replay, setReplay] = useState(0);
  const [practise, setPractise] = useState(false);
  const k = kanji[pick];

  return (
    <div className="relative z-10 grid overflow-hidden rounded-[28px_28px_0_0] bg-surface shadow-[0_-10px_60px_rgb(70_52_16/0.16)] md:grid-cols-[250px_minmax(0,1fr)]">
      <div className="bg-night p-5 text-night-text md:p-6">
        <h2 className="text-2xl text-white md:text-[1.75rem]">Your name in Japanese</h2>
        <div role="tablist" aria-label="Try Japanese" className="mt-4 grid grid-cols-2 gap-1.5 md:mt-6 md:grid-cols-1">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              id={`studio-tab-${id}`}
              aria-controls="studio-panel"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
              className={`flex min-h-[44px] items-center gap-2.5 rounded-[10px] px-3.5 font-semibold transition-colors ${tab === id ? "bg-indigo-700 text-white" : "hover:bg-night-2 hover:text-white"}`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>
      </div>

      <div role="tabpanel" id="studio-panel" aria-labelledby={`studio-tab-${tab}`} className="p-5 pb-8 sm:p-7 sm:pb-10 md:min-h-[24rem]">
        {tab === "name" ? (
          <TranslateCard />
        ) : (
          <div className="grid gap-6 sm:grid-cols-[15rem_minmax(0,1fr)] sm:gap-8">
            <div>
              <button type="button" onClick={() => speakJapanese(k.r)} aria-label={`Hear ${k.k}`} className="relative mx-auto block aspect-square w-full max-w-[15rem] rounded-2xl bg-bg-alt text-indigo-950">
                <span aria-hidden className="absolute inset-x-0 top-1/2 border-t border-dashed border-charcoal-300" />
                <span aria-hidden className="absolute inset-y-0 left-1/2 border-l border-dashed border-charcoal-300" />
                <StrokeOrder ch={k.k} speed={speed} replay={replay} className="relative h-full w-full p-5" />
              </button>
              <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                {([[0.35, "Very slow"], [0.6, "Slow"], [1, "Normal"]] as const).map(([v, l]) => (
                  <button key={v} type="button" onClick={() => setSpeed(v)} aria-pressed={speed === v} className={`min-h-[36px] rounded-[10px] px-2.5 text-sm font-semibold ${speed === v ? "bg-sun-100 text-indigo-800" : "text-charcoal-700 hover:bg-bg-alt"}`}>{l}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-jp text-4xl font-bold text-indigo-950">{k.r}</p>
              <p className="mt-1 text-lg text-charcoal-700">{k.romaji}, {k.m}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" onClick={() => speakJapanese(k.r)} className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-charcoal-300 px-4 font-semibold text-indigo-950 hover:bg-sun-100"><Volume2 size={17} /> Hear it</button>
                <button type="button" onClick={() => setReplay((r) => r + 1)} className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-charcoal-300 px-4 font-semibold text-indigo-950 hover:bg-sun-100"><RotateCcw size={16} /> Replay</button>
              </div>
              <div className="mt-6 grid max-w-md grid-cols-5 gap-2">
                {kanji.map((x, i) => (
                  <button
                    key={x.k}
                    type="button"
                    onClick={() => {
                      setPick(i);
                      speakJapanese(x.r);
                    }}
                    aria-pressed={i === pick}
                    aria-label={`${x.k}: ${x.m}`}
                    className={`kana-tile aspect-square font-jp text-2xl font-bold sm:text-3xl ${i === pick ? "is-active" : ""}`}
                  >
                    {x.k}
                  </button>
                ))}
              </div>
              <button type="button" onClick={() => setPractise(true)} className="mt-5 inline-flex min-h-[50px] items-center justify-center gap-2 rounded-lg bg-indigo-700 px-6 font-bold text-white hover:bg-press-hover">
                <PenLine size={17} /> Practise writing {k.k}
              </button>
              {practise ? <KanjiPractice item={{ ch: k.k, reading: k.r, meaning: k.m }} onClose={() => setPractise(false)} nav={{ index: pick, total: kanji.length, onPrev: () => setPick((pick + kanji.length - 1) % kanji.length), onNext: () => setPick((pick + 1) % kanji.length) }} /> : null}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
