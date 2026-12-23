import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TeacherReply } from "@/components/teacher/TeacherReply";

const can = [
  { title: "Explains", body: "Ask why it's は and not が, and get a short answer with examples you can listen to." },
  { title: "Talks with you", body: "Order coffee, ask the way or introduce yourself, by voice or by typing." },
  { title: "Corrects you", body: "Write a sentence and see exactly what to change, and why." },
  { title: "Quizzes you", body: "One question at a time, easier or harder depending on how you do." },
];

const sample = `FIX: 友達を会いました。 => 友達に会いました。
会う takes **に** for the person you meet, not を.
> 昨日、友達に会いました。 | きのう、ともだちに あいました。 | I met a friend yesterday.`;

export function AiTeacherSection() {
  return (
    <section className="bg-surface pt-16 sm:pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8">
        <div>
          <h2 className="h-section">An AI teacher that answers whenever you&apos;re stuck</h2>
          <dl className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {can.map((c) => (
              <div key={c.title}>
                <dt className="text-xl font-bold text-indigo-950">{c.title}</dt>
                <dd className="mt-1 text-charcoal-700">{c.body}</dd>
              </div>
            ))}
          </dl>
          <Button href="/ai-teacher" size="lg" className="mt-9 w-full sm:w-auto">Try the AI teacher <ArrowRight size={20} strokeWidth={2.5} /></Button>
        </div>
        <div className="rounded-[44px_44px_16px_16px] bg-sun-100 p-5 pt-8 sm:rounded-[72px_72px_18px_18px] sm:p-10 sm:pt-14">
          <p className="ml-auto w-fit max-w-[85%] rounded-[20px_20px_6px_20px] bg-indigo-700 px-4 py-2.5 font-jp text-white">昨日、友達を会いました。</p>
          <div className="mt-4 rounded-2xl bg-surface p-4 sm:p-5">
            <TeacherReply text={sample} />
          </div>
          <p className="mt-4 text-charcoal-700">A sample correction at N4 level.</p>
        </div>
      </div>
    </section>
  );
}
