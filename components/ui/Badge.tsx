import type { ReactNode } from "react";

export function Badge({
  children,
  tone = "indigo",
}: {
  children: ReactNode;
  tone?: "indigo" | "red" | "neutral";
}) {
  const tones: Record<string, string> = {
    indigo: "bg-sun-100 text-indigo-800",
    red: "bg-red-600/10 text-red-600",
    neutral: "bg-bg-alt text-charcoal-700",
  };
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[10px_10px_4px_4px] px-2.5 py-0.5 text-[13px] font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
