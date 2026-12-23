import { whatsappLink } from "@/lib/site";
import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Talk to Admissions on WhatsApp"
      title="Talk to Admissions"
      className="hidden lg:grid fixed bottom-6 right-6 z-40 h-12 w-12 place-items-center rounded-[24px_24px_9px_9px] bg-[#15803d] text-white transition hover:brightness-95"
    >
      <MessageCircle size={22} />
    </a>
  );
}
