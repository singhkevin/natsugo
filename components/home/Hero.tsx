import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { DarumaPaint } from "@/components/home/DarumaPaint";
import { HeroStudio } from "@/components/home/HeroStudio";

// Home hero: headline and daruma on cream, with the translator rising out of the fold as the thing to try first.
export function Hero() {
  return (
    <section className="overflow-hidden bg-[radial-gradient(60%_520px_at_74%_300px,var(--glow),transparent)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center pt-10 md:min-h-[620px] md:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] md:pt-4">
          <div className="relative z-10 md:pb-14">
            <h1 className="text-[clamp(2.9rem,5.9vw,5.4rem)] leading-[0.97] text-indigo-950">Learn Japanese the structured way.</h1>
            <p className="mt-6 max-w-[33rem] text-lg text-charcoal-700 sm:text-xl">
              Live classes with real teachers, a clear path from N5 to N1, and practice you can measure. Join from anywhere in India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="/level-test" size="lg" className="w-full sm:w-auto">
                Take Free Level Test <ArrowRight size={20} strokeWidth={2.5} />
              </Button>
              <Link href="/free-japanese-demo-class" className="link-strong inline-block py-2 text-lg text-indigo-950">Book a free demo</Link>
            </div>
            <p className="mt-6 max-w-[27rem] text-charcoal-600">
              In Japan you paint one eye of a daruma when you set a goal, and the other when you reach it.
            </p>
          </div>
          <DarumaPaint className="mx-auto mt-2 w-full max-w-[420px] md:-mt-10 md:-mr-[6%] md:-mb-6 md:ml-0 md:w-[112%] md:max-w-none" />
        </div>
        <HeroStudio />
      </div>
    </section>
  );
}
