import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { AiTeacherSection } from "@/components/home/AiTeacherSection";
import { StartHere } from "@/components/home/StartHere";
import { CoursesShowcase } from "@/components/home/CoursesShowcase";
import { HowClassesWork } from "@/components/home/HowClassesWork";
import { JLPTRoadmap } from "@/components/home/JLPTRoadmap";
import { BatchesSection } from "@/components/home/BatchesSection";
import { TeachersSection } from "@/components/home/TeachersSection";
import { Testimonials } from "@/components/home/Testimonials";
import { FreeResources } from "@/components/home/FreeResources";
import { FAQSection } from "@/components/home/FAQSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/ui/JsonLd";
import { site } from "@/lib/site";
import { faqs } from "@/lib/data";
import { getBatches } from "@/lib/repo";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const batches = await getBatches();
  return (
    <>
      <Hero />
      <AiTeacherSection />
      <StartHere />
      <CoursesShowcase />
      <HowClassesWork />
      <JLPTRoadmap />
      <BatchesSection batches={batches} />
      <TeachersSection />
      <Testimonials />
      <FreeResources />
      <FAQSection />
      <FinalCTA />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          mainEntityOfPage: { "@type": "WebPage", "@id": `${site.url}/` },
          headline: "Learn Japanese. Know your level. Follow your path",
          image: `${site.url}/brand/natsugo-stacked.png`,
          author: { "@type": "Organization", name: "Natsugo", url: `${site.url}/` },
          publisher: { "@type": "Organization", name: "Natsugo", logo: { "@type": "ImageObject", url: `${site.url}/brand/natsugo-mark.png` } },
          datePublished: "2026-09-28",
          dateModified: new Date().toISOString().slice(0, 10),
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
        }}
      />
    </>
  );
}
