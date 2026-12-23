import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Refund Policy", alternates: { canonical: "/refund-policy" } };

export default function Page() {
  return (
    <LegalPage
      title="Refund Policy"
      slug="refund-policy"
      sections={[
        { h: "Before you start the course", p: "[To be defined by the business, e.g. refund window and any processing fee.]" },
        { h: "After you start the course", p: "[To be defined by the business, e.g. how much of the course can be watched before a refund closes.]" },
        { h: "How to request", p: "Contact admissions with your name, course and payment reference." },
      ]}
    />
  );
}
