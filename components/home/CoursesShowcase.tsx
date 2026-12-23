import Image from "next/image";
import Link from "next/link";
import { getCourse } from "@/lib/courses";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const picks = [
  { slug: "jlpt-n5", bestFor: "Complete beginners starting from hiragana" },
  { slug: "jlpt-n4", bestFor: "Learners who know N5 and want everyday conversation" },
];

export function CoursesShowcase() {
  return (
    <section className="py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading title="Two recorded courses: N5 and N4" />
          <Button href="/learn-japanese-language-course" variant="outline" className="self-start md:self-auto">Compare the courses</Button>
        </div>
        <div className="mt-12 grid gap-10 sm:grid-cols-2 sm:gap-8 lg:gap-14">
          {picks.map((p) => {
            const c = getCourse(p.slug)!;
            return (
              <Link key={p.slug} href={`/${c.slug}`} className="group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden arch-photo bg-sun-100">
                  <Image src={`${c.image}?w=1000&q=70&auto=format&fit=crop`} alt={`${c.navLabel} course`} fill sizes="(min-width:640px) 50vw, 100vw" className="object-cover" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-indigo-950 decoration-2 underline-offset-4 group-hover:underline">{c.navLabel} Recorded Course</h3>
                <p className="mt-2 text-charcoal-700">{p.bestFor}</p>
                <p className="mt-2 text-charcoal-600">{c.schedule}</p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
