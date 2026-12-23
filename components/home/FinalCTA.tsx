import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/Button";

// Closing call: runs straight into the footer. The daruma has both eyes here, because the goal is reached.
export function FinalCTA() {
  return (
    <section className="final-cta overflow-hidden bg-[#101c4d] text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 pt-16 sm:px-6 sm:pt-24 md:grid-cols-[1.35fr_1fr] md:gap-10 lg:px-8">
        <div className="md:pb-24">
          <h2 className="text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.98]">Ready to start your Japanese journey?</h2>
          <p className="mt-6 max-w-lg text-lg text-[#c3cbea]">
            Find your level in about ten minutes, then start the recorded N5 or N4 course today. You paint the second eye when you get there.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <Button href="/level-test" size="lg" className="w-full sm:w-auto">Take Free Level Test <ArrowRight size={20} strokeWidth={2.5} /></Button>
            <Link href="/learn-japanese-language-course" className="link-strong inline-block py-2 text-lg">See the N5 and N4 courses</Link>
          </div>
          <p className="mt-6 text-[#c3cbea]">
            Or <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-white underline underline-offset-4">talk to us on WhatsApp</a>.
          </p>
        </div>
        <Image src="/brand/daruma-done.webp" alt="The daruma with both eyes painted" width={900} height={900} sizes="(min-width:768px) 40vw, 80vw" className="mx-auto w-full max-w-[340px] md:max-w-none" />
      </div>
    </section>
  );
}
