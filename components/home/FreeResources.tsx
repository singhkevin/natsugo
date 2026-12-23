import Link from "next/link";
import { blogPosts, resources } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "lucide-react";

export function FreeResources() {
  return (
    <section className="bg-surface py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Start Learning Japanese for Free"
          description="Charts, kanji, quizzes and guides, free for everyone."
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {resources.map((r) => (
            <Link
              key={r.id}
              href={r.href}
              className="group flex flex-col rounded-3xl bg-bg-alt p-4 pt-6 sm:p-6 sm:pt-8 transition-colors hover:bg-sun-100"
            >
              <h3 className="font-display text-xl text-indigo-950 sm:text-2xl">{r.title}</h3>
              <p className="mt-2 text-charcoal-700">{r.description}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-bold text-indigo-800">
                Start <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <h3 className="font-display text-2xl text-indigo-950 sm:text-3xl">Latest from the blog</h3>
          <Link href="/blog" className="link-strong inline-block py-2 text-indigo-950">All articles</Link>
        </div>
        <ul className="mt-5">
          {blogPosts.slice(0, 3).map((p) => (
            <li key={p.id} className="border-t-2 border-indigo-950">
              <Link href={`/blog/${p.slug}`} className="group grid gap-1 py-5 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-8">
                <span className="text-lg font-bold text-indigo-950 underline-offset-4 group-hover:underline sm:text-xl">{p.title}</span>
                <span className="text-charcoal-600">{p.category}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
