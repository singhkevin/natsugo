import { faqs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

export function FAQSection() {
  return (
    <section className="bg-bg py-16 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-8">
        <SectionHeading
          title="Frequently Asked Questions"
        />
        <div>
          <FAQAccordion items={faqs} />
        </div>
      </div>
    </section>
  );
}
