import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = { title: "Privacy Policy", alternates: { canonical: "/privacy-policy" } };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      slug="privacy-policy"
      sections={[
        { h: "What we collect", p: "When you submit a form we collect your name, mobile number, optional email, course interest and any message you write." },
        { h: "How we use it", p: "We use your details only to respond to your enquiry, arrange demo classes and manage enrolment. We do not sell your data." },
        { h: "Level test", p: "Level test answers are processed in your browser and are not stored unless you submit a form." },
        { h: "AI teacher", p: "What you write to the AI teacher is sent to Anthropic, the company whose AI model writes the answers, and is not saved in our database. Your chats are kept in your own browser until you clear them. If you use the microphone, your browser turns your speech into text, and some browsers send the audio to their maker to do that. Please don't share private details in a chat." },
        { h: "Your rights", p: "You can ask us to access, correct or delete your data at any time by contacting us." },
      ]}
    />
  );
}
