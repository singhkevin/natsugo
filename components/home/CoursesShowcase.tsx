import Image from "next/image";
import Link from "next/link";
import { getCourse } from "@/lib/courses";
import { Button } from "@/components/ui/Button";

const picks = [
  { slug: "jlpt-n5", bestFor: "Complete beginners starting from hiragana" },
  { slug: "jlpt-n4", bestFor: "Learners who know N5 and want everyday conversation" },
];

export function CoursesShowcase() {
  return (
    <section className="py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-wider text-sun-500">Courses</p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold text-indigo-950 tracking-tight">Two recorded courses: N5 and N4</h2>
          </div>
          <Button href="/learn-japanese-language-course" variant="outline">Compare the courses</Button>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 gap-6 lg:gap-8">
          {picks.map((p) => {
            const c = getCourse(p.slug)!;
            return (
              <Link key={p.slug} href={`/${c.slug}`} className="group flex flex-col">
                <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
                  <Image src={`${c.image}?w=1000&q=65&auto=format&fit=crop`} alt={`${c.navLabel} course`} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <h3 className="mt-4 text-xl font-bold text-indigo-950 group-hover:underline underline-offset-4">{c.navLabel} Recorded Course</h3>
                <p className="mt-1.5 text-charcoal-700">{p.bestFor}</p>
                <p className="mt-3 border-t border-charcoal-100 pt-3 text-sm text-charcoal-500">
                  <span className="font-semibold text-charcoal-800">Schedule:</span> {c.schedule}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
