import Image from "next/image";
import type { ReactNode } from "react";
import { Breadcrumb, type Crumb } from "@/components/ui/Breadcrumb";

// Top of every inner page: big heading on cream, with the page's photo in a tall arch beside it.
export function PageHero({ title, intro, image, crumbs, children }: { title: string; intro?: string; image: string; crumbs: Crumb[]; children?: ReactNode }) {
  return (
    <section className="overflow-hidden bg-[radial-gradient(50%_90%_at_80%_60%,var(--glow),transparent)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 pt-6 pb-12 sm:px-6 sm:pb-16 md:grid-cols-[minmax(0,1fr)_16rem] md:items-end lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-16 lg:px-8">
        <div className="md:self-center">
          <Breadcrumb items={crumbs} />
          <h1 className="mt-8 max-w-3xl text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none text-indigo-950">{title}</h1>
          {intro ? <p className="mt-5 max-w-xl text-lg text-charcoal-700">{intro}</p> : null}
          {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div> : null}
        </div>
        <div className="relative hidden aspect-[4/5] overflow-hidden arch-photo bg-sun-100 md:block">
          <Image src={`${image}?w=900&q=75&auto=format&fit=crop`} alt="" fill priority sizes="(min-width:1024px) 21rem, 16rem" className="object-cover" />
        </div>
      </div>
    </section>
  );
}
