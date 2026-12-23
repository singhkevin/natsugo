import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/site";

const rows = [
  {
    title: "Live classes, 100% online",
    body: "Every batch is taught live by a teacher on Zoom or Google Meet, no pre-recorded videos. Join from anywhere in India. Weekday evening and weekend options suit students and working professionals.",
    link: { href: "/batches", label: "See batch timings" },
  },
  {
    title: "Speak from the first class",
    body: "The JLPT doesn't test speaking, but real life does. Every class includes conversation, roleplay and pronunciation practice, and our Speaking Lab adds focused sessions for interviews and the workplace.",
    link: { href: "/speak-japanese", label: "Explore the Speaking Lab" },
  },
  {
    title: "Progress you can see",
    body: "Quizzes, section tests and JLPT mock tests show exactly where you're strong and what to work on next, so you're never guessing whether you're ready.",
    link: { href: "/jlpt-quiz", label: "Try a free JLPT quiz" },
  },
];

export function HowClassesWork() {
  return (
    <section className="bg-night py-16 text-white sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-[clamp(2rem,4.2vw,3.5rem)] leading-[1.04]">A real teacher, every class.</h2>
          <div className="relative mt-10 aspect-[5/4] overflow-hidden rounded-[72px_72px_18px_18px] bg-night-2 lg:aspect-[4/5] lg:max-h-[34rem]">
            <Image src={`${images.online}?w=1100&q=75&auto=format&fit=crop`} alt="Student in a live online Japanese class" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
        <ul className="self-end">
          {rows.map((r) => (
            <li key={r.title} className="border-t-2 border-white py-8 last:pb-0">
              <h3 className="font-display text-2xl sm:text-[1.75rem]">{r.title}</h3>
              <p className="mt-3 max-w-xl text-lg text-night-text">{r.body}</p>
              <Link href={r.link.href} className="link-strong mt-3 inline-block py-2">{r.link.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
