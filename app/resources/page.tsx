import type { Metadata } from "next";
import Link from "next/link";
import { resourceTopics } from "@/lib/resourceTopics";
import { images } from "@/lib/site";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Free Japanese Learning Resources, Hiragana, Kanji, Grammar",
  description: "Free Japanese resources: interactive hiragana and katakana charts with audio, N5 kanji, grammar patterns, vocabulary, phrases and JLPT practice.",
  alternates: { canonical: "/resources" },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Start learning Japanese for free" intro="Interactive charts with audio, beginner kanji, grammar and practice questions, use them alongside your classes or on their own." image={images.books} crumbs={[{ label: "Resources", href: "/resources" }]} />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {resourceTopics.map((t) => (
            <Link key={t.slug} href={`/resources/${t.slug}`} className="group flex flex-col rounded-3xl bg-surface p-4 transition-colors hover:bg-sun-100">
              <div className="grid aspect-[16/9] place-items-center rounded-[28px_28px_10px_10px] bg-bg-alt text-center text-indigo-950">
                <span className="font-jp text-5xl font-bold">{t.jp}</span>
              </div>
              <div className="px-2 pb-3 pt-5">
                <h2 className="text-xl text-indigo-950 group-hover:underline underline-offset-4">{t.title}</h2>
                <p className="mt-1.5 text-charcoal-700">{t.desc}</p>
              </div>
            </Link>
          ))}
          <Link href="/blog" className="flex flex-col justify-end rounded-3xl bg-night p-7 pt-10 text-white">
            <h2 className="text-3xl">Guides on JLPT, grammar and careers</h2>
            <p className="link-strong mt-4">Read the blog</p>
          </Link>
        </div>
      </section>
    </>
  );
}
