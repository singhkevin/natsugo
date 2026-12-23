import Image from "next/image";
import { getTestimonials } from "@/lib/repo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BadgeCheck } from "lucide-react";
import { placeholderPhoto } from "@/lib/site";

export async function Testimonials() {
  const testimonials = await getTestimonials();
  return (
    <section className="bg-bg-alt py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="What Students Say" />
        <div className="swipe-row mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="flex flex-col rounded-3xl bg-surface p-6 pt-8 sm:p-8"
            >
              <p className={`text-lg ${t.isPlaceholder ? "italic text-charcoal-500" : "text-charcoal-800"}`}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-auto flex items-center gap-3 pt-6">
                <Image src={t.photo ?? placeholderPhoto(t.id, 120)} alt="" width={48} height={48} className="h-12 w-12 rounded-[50%_50%_8px_8px] object-cover" />
                <div>
                  <p className="font-semibold text-indigo-950">
                    {t.name}
                  </p>
                  <p className="text-sm text-charcoal-600">
                    {t.course}, {t.level}
                  </p>
                </div>
              </div>
              {t.verified ? (
                <p className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-success">
                  <BadgeCheck size={14} /> Verified Review
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
