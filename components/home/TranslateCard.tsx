"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, Loader2, Share2, Volume2 } from "lucide-react";
import { speakJapanese } from "@/components/ui/SpeakButton";
import { toKatakana } from "@/lib/katakana";
import { toRomaji } from "@/lib/kanaConvert";
import { toHiragana } from "@/lib/kanaConvert";
import { site } from "@/lib/site";

interface Match {
  kanji: string | null;
  hiragana: string;
  katakana: string;
  loan: boolean;
  meaning: string;
}

interface Result {
  q: string;
  mode: "word" | "name" | "offline";
  matches: Match[];
}

interface Row {
  id: string;
  jp: string;
  en: string;
  value: string | null;
  note?: string;
  hear: string;
  say?: string;
}

const blank: Row[] = [
  { id: "hira", jp: "ひらがな", en: "Hiragana", value: null, hear: "" },
  { id: "kanji", jp: "漢字", en: "Kanji", value: null, hear: "" },
  { id: "kata", jp: "カタカナ", en: "Katakana", value: null, hear: "" },
];

const examples = ["water", "Priya", "thank you", "friend"];

// Type a name or an English word and see it in hiragana, kanji and katakana.
// Words come from a dictionary; names are spelled by sound in katakana.
export function TranslateCard() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [pick, setPick] = useState(0);
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  useEffect(() => {
    const q = text.trim();
    abort.current?.abort();
    if (!q) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setResult(null);
      setBusy(false);
      return;
    }
    const ctl = new AbortController();
    abort.current = ctl;
    setBusy(true);
    const t = window.setTimeout(async () => {
      try {
        const res = await fetch(`/api/translate?q=${encodeURIComponent(q)}`, { signal: ctl.signal });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error ?? "failed");
        setResult({ q, mode: data.mode, matches: data.matches });
        setPick(0);
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        // Dictionary not reachable: still give a sound-based katakana spelling.
        setResult({ q, mode: "offline", matches: [] });
      } finally {
        if (!ctl.signal.aborted) setBusy(false);
      }
    }, 450);
    return () => {
      window.clearTimeout(t);
      ctl.abort();
    };
  }, [text]);

  const nameKana = result && result.mode !== "word" ? toKatakana(result.q) : "";
  const m: Match | null = result?.mode === "word" ? result.matches[pick] ?? null : nameKana ? { kanji: null, hiragana: toHiragana(nameKana), katakana: nameKana, loan: false, meaning: "" } : null;

  const copy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(value);
      setTimeout(() => setCopied(null), 1400);
    } catch {}
  };

  const rows: Row[] = m
    ? [
        { id: "hira", jp: "ひらがな", en: "Hiragana", value: m.hiragana, hear: m.hiragana, say: toRomaji(m.hiragana) },
        {
          id: "kanji",
          jp: "漢字",
          en: "Kanji",
          value: m.kanji,
          hear: m.hiragana,
          say: m.kanji ? toRomaji(m.hiragana) : undefined,
          note: m.kanji ? undefined : result?.mode === "word" ? "This word is written without kanji" : "Foreign names have no kanji. Japanese names do, so try Tanaka or Yamada.",
        },
        {
          id: "kata",
          jp: "カタカナ",
          en: "Katakana",
          value: m.katakana,
          // The loanword says its own katakana (ウォーター), which is not the same sound as the kanji word (みず).
          hear: m.katakana,
          say: toRomaji(m.katakana),
          note: result?.mode === "word" ? (m.loan ? (toRomaji(m.katakana) !== toRomaji(m.hiragana) ? "A different word: the loanword Japanese also uses, so it sounds different" : "The loanword Japanese uses") : "Same reading, written in katakana") : "Sound-based, how Japan writes foreign names",
        },
      ]
    : [];

  const shown = rows.length ? rows : blank;

  return (
    <div>
      <label htmlFor="hero-name" className="font-bold text-indigo-950">Type a name or an English word</label>
      <div className="relative mt-2">
        <input
          id="hero-name"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 40))}
          placeholder="Priya, water, thank you"
          autoComplete="off"
          className="h-14 w-full rounded-[12px] border border-charcoal-300 bg-surface px-4 pr-12 text-lg text-indigo-950 outline-none placeholder:text-charcoal-500 focus:border-indigo-700"
        />
        {busy ? <Loader2 size={18} className="absolute right-4 top-1/2 -translate-y-1/2 animate-spin text-charcoal-500" aria-label="Looking up" /> : null}
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-1 gap-y-1">
        <span className="mr-1 text-charcoal-600">Try</span>
        {examples.map((x) => (
          <button key={x} type="button" onClick={() => setText(x)} className="min-h-[36px] rounded-[10px] px-2.5 font-semibold text-indigo-800 hover:bg-sun-100">{x}</button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3" aria-live="polite">
        {shown.map((r) => (
          <div key={r.id} className="flex min-w-0 flex-col rounded-[24px_24px_10px_10px] bg-bg-alt p-4 sm:min-h-[11rem] sm:rounded-[44px_44px_14px_14px] sm:p-5">
            <p className="font-semibold text-charcoal-700 sm:text-center">{r.en} <span className="font-jp text-charcoal-500">{r.jp}</span></p>
            {r.value ? (
              <button type="button" onClick={() => speakJapanese(r.hear)} aria-label={`Hear ${r.value}`} key={r.value} className="pop-in mt-2 max-w-full break-all text-left font-jp text-3xl font-bold leading-tight text-indigo-950 hover:text-indigo-700 sm:text-center lg:text-4xl">{r.value}</button>
            ) : (
              <p className={`mt-2 font-jp text-3xl font-bold leading-tight sm:text-center lg:text-4xl ${rows.length ? "text-charcoal-500" : "text-charcoal-300"}`}>{rows.length ? "なし" : r.jp}</p>
            )}
            {r.say ? <p className="mt-1 font-semibold text-indigo-800 sm:text-center">{r.say}</p> : null}
            {r.note ? <p className="mt-1 text-sm leading-snug text-charcoal-600 sm:text-center">{r.note}</p> : null}
            {r.value ? (
              <div className="mt-auto flex gap-1 pt-2 sm:justify-center">
                <button type="button" onClick={() => speakJapanese(r.hear)} aria-label={`Hear ${r.value}`} className="grid h-10 w-10 place-items-center rounded-[10px] text-indigo-700 hover:bg-surface"><Volume2 size={18} /></button>
                <button type="button" onClick={() => copy(r.value!)} aria-label={`Copy ${r.value}`} className="grid h-10 w-10 place-items-center rounded-[10px] text-indigo-700 hover:bg-surface">{copied === r.value ? <Check size={18} className="text-success" /> : <Copy size={18} />}</button>
              </div>
            ) : null}
          </div>
        ))}
      </div>

      {m ? (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            {result?.mode === "word" && result.matches.length > 1 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-sm text-charcoal-600">Other meanings</span>
                {result.matches.map((x, i) => (
                  <button key={`${x.kanji}-${x.hiragana}`} type="button" onClick={() => setPick(i)} aria-pressed={i === pick} className={`min-h-[34px] rounded-[10px] px-2.5 font-jp text-sm font-bold ${i === pick ? "bg-indigo-700 text-white" : "bg-bg-alt text-indigo-950 hover:bg-sun-100"}`}>{x.kanji ? `${x.kanji} ${x.hiragana}` : x.hiragana}</button>
                ))}
              </div>
            ) : null}
            {m.meaning ? <p className="mt-1 text-sm text-charcoal-600">Meaning: {m.meaning}</p> : null}
            {result?.mode === "offline" ? <p className="mt-1 text-sm text-charcoal-600">The dictionary could not be reached, so this is a sound-based spelling only.</p> : null}
          </div>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${result?.q} in Japanese: ${m.kanji ? `${m.kanji} / ` : ""}${m.hiragana} / ${m.katakana}. Try yours at ${site.url}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#15803d] px-5 font-bold text-white hover:brightness-95"
          >
            <Share2 size={16} /> Share on WhatsApp
          </a>
        </div>
      ) : null}
    </div>
  );
}
