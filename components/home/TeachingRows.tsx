import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/site";

const rows = [
  {
    title: "Recorded lessons, on your time",
    body: "No batches, no fixed timings. Open a lesson whenever you have time, pause it, replay it, and keep the study notes beside you.",
    link: { href: "/online-classroom", label: "Open the classroom" },
    media: <Image src={`${images.online}?w=1100&q=70&auto=format&fit=crop`} alt="Student learning Japanese online" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />,
  },
  {
    title: "One clear path, N5 then N4",
    body: "Start with hiragana and your first sentences in N5, then build everyday Japanese in N4. Lessons are grouped into short units, so you always know what comes next.",
    link: { href: "/learn-japanese-language-course", label: "See both courses" },
    media: <Image src={`${images.onlinePair}?w=1100&q=70&auto=format&fit=crop`} alt="Two learners studying together" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />,
  },
  {
    title: "Progress you can see",
    body: "Topic quizzes and full practice tests show exactly where you're strong and what to work on next, so you're never guessing whether you're ready.",
    link: { href: "/jlpt-quiz", label: "Try a free JLPT quiz" },
    media: <Image src={`${images.writing}?w=1100&q=70&auto=format&fit=crop`} alt="Learner writing Japanese practice notes" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />,
  },
];

export function TeachingRows() {
  return (
    <section className="bg-bg-alt py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
        {rows.map((r, i) => (
          <div key={r.title} className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-lg ${i % 2 ? "lg:order-2" : ""}`}>{r.media}</div>
            <div>
              <p className="font-jp text-5xl font-bold text-sun-400/80">0{i + 1}</p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-semibold text-indigo-950 tracking-tight">{r.title}</h3>
              <p className="mt-4 text-lg text-charcoal-700 leading-relaxed">{r.body}</p>
              <Link href={r.link.href} className="mt-4 inline-block py-2 font-bold text-indigo-900 hover:underline decoration-sun-400 decoration-2 underline-offset-4">
                {r.link.label} →
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
