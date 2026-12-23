import type { ReactNode } from "react";
import { SpeakButton } from "@/components/ui/SpeakButton";

const inline = (text: string): ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*)/g).map((p, i) => (p.startsWith("**") && p.endsWith("**") && p.length > 4 ? <strong key={i}>{p.slice(2, -2)}</strong> : p));

const parts = (line: string) => line.replace(/^>\s*/, "").split(/\s*[|｜]\s*/);

// The Japanese in a reply's example lines, for reading aloud.
export const spokenJapanese = (text: string) =>
  text.split("\n").filter((l) => l.startsWith(">")).map((l) => parts(l)[0].replace(/\*\*/g, "")).join(" ");

// Turns the teacher's plain text into example cards, corrections, quiz buttons and paragraphs. No raw HTML.
export function TeacherReply({ text, onAnswer }: { text: string; onAnswer?: (answer: string) => void }) {
  return (
    <div className="space-y-3">
      {text.split("\n").map((raw, i) => {
        const line = raw.trim();
        if (!line) return null;

        if (line.startsWith(">")) {
          const [ja, reading, en] = parts(line);
          if (!ja) return null;
          return (
            <div key={i} className="flex items-start gap-2 rounded-xl bg-bg-alt py-3 pr-2 pl-4">
              <div className="min-w-0 flex-1">
                <p lang="ja" className="font-jp text-xl font-bold leading-snug text-indigo-950">{inline(ja)}</p>
                {reading ? <p className="text-charcoal-600">{reading}</p> : null}
                {en ? <p className="text-charcoal-800">{en}</p> : null}
              </div>
              <SpeakButton text={ja.replace(/\*\*/g, "")} className="min-h-11 min-w-11" />
            </div>
          );
        }

        const fix = line.match(/^FIX:\s*(.+?)\s*=>\s*(.+)$/);
        if (fix)
          return (
            <div key={i} className="rounded-xl border border-charcoal-300 px-4 py-3 font-jp text-lg">
              <p className="text-red-600"><span className="sr-only">You wrote: </span><s>{fix[1]}</s></p>
              <p className="font-bold text-success"><span className="sr-only">Better: </span>{fix[2]}</p>
            </div>
          );

        const option = line.match(/^([A-D])[).]\s+(.+)$/);
        if (option)
          return (
            <button
              key={i}
              type="button"
              disabled={!onAnswer}
              onClick={() => onAnswer?.(`${option[1]}) ${option[2].replace(/\*\*/g, "")}`)}
              className="flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-charcoal-300 bg-surface px-4 py-2 text-left text-indigo-950 enabled:hover:border-indigo-700 enabled:hover:bg-sun-100"
            >
              <span className="font-bold">{option[1]}</span>
              <span className="font-jp text-lg">{inline(option[2])}</span>
            </button>
          );

        const bullet = line.match(/^(?:[-*]|\d+\.)\s+(.+)$/);
        if (bullet) return <p key={i} className="relative pl-5 before:absolute before:left-1 before:content-['•']">{inline(bullet[1])}</p>;
        return <p key={i}>{inline(line.replace(/^#+\s*/, ""))}</p>;
      })}
    </div>
  );
}
