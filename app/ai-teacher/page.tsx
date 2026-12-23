import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { TeacherChat } from "@/components/teacher/TeacherChat";

export const metadata: Metadata = {
  title: "AI Japanese Teacher for N5 and N4",
  description: "Practise Japanese with an AI teacher: ask grammar questions, talk in everyday scenes, get your writing corrected and take quizzes at JLPT N5 or N4 level.",
  alternates: { canonical: "/ai-teacher" },
};

export default function AiTeacherPage() {
  return (
    <section className="bg-[radial-gradient(50%_420px_at_80%_120px,var(--glow),transparent)] pt-6 pb-16 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Breadcrumb items={[{ label: "AI Teacher", href: "/ai-teacher" }]} />
        <h1 className="mt-6 text-[clamp(2.3rem,5vw,4rem)] leading-none text-indigo-950">Your AI Japanese teacher</h1>
        <p className="mt-4 mb-8 max-w-2xl text-lg text-charcoal-700">Ask, talk, write and practise at N5 or N4 level, whenever you have a few minutes.</p>
        <TeacherChat />
      </div>
    </section>
  );
}
