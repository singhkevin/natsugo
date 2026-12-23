import Image from "next/image";
import Link from "next/link";
import { getCourse } from "@/lib/courses";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

const picks = [
  { slug: "japanese-for-beginners", bestFor: "Complete beginners starting from hiragana" },
  { slug: "jlpt-japanese-preparation-course", bestFor: "Learners working towards a JLPT level, N5 to N1" },
  { slug: "speak-japanese", bestFor: "Anyone who reads Japanese but freezes when speaking" },
  { slug: "business-japanese", bestFor: "IT and working professionals with Japanese clients" },
];

export function CoursesShowcase() {
  return (
    <section className="py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading title="Explore our Japanese courses" />
          <Button href="/learn-japanese-language-course" variant="outline" className="self-start md:self-auto">Browse all courses</Button>
        </div>
        <div className="swipe-row mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((p) => {
            const c = getCourse(p.slug)!;
            return (
              <Link key={p.slug} href={`/${c.slug}`} className="group flex flex-col">
                <div className="relative aspect-[4/5] overflow-hidden arch-photo bg-sun-100">
                  <Image src={`${c.image}?w=700&q=70&auto=format&fit=crop`} alt={`${c.navLabel} course`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 82vw" className="object-cover" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-indigo-950 decoration-2 underline-offset-4 group-hover:underline">{c.navLabel}</h3>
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
