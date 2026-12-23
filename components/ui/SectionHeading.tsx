import type { ReactNode } from "react";

export function SectionHeading({ title, description, align = "left" }: { title: ReactNode; description?: string; align?: "left" | "center" }) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <h2 className="h-section">{title}</h2>
      {description ? <p className={`mt-4 max-w-xl text-lg text-charcoal-700 ${align === "center" ? "mx-auto" : ""}`}>{description}</p> : null}
    </div>
  );
}
