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
            <h1 className="text-[clamp(2.9rem,5.9vw,5.4rem)] leading-[0.97] text-indigo-950">Learn Japanese with an AI teacher.</h1>
            <p className="mt-6 max-w-[34rem] text-lg text-charcoal-700 sm:text-xl">
              Recorded JLPT N5 and N4 courses, with a teacher in every lesson that explains, talks with you and corrects your Japanese. Start any time, from anywhere in India.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Button href="/ai-teacher" size="lg" className="w-full sm:w-auto">
                Try the AI Teacher <ArrowRight size={20} strokeWidth={2.5} />
              </Button>
              <Link href="/level-test" className="link-strong inline-block py-2 text-lg text-indigo-950">Take the free level test</Link>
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
