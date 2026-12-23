import { images } from "@/lib/site";
import type { FAQItem, JLPTLevel } from "@/lib/types";

export interface CurriculumModule {
  title: string;
  points: string[];
}

export interface CourseDetail {
  slug: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  absoluteTitle?: boolean;
  metaDescription: string;
  keywords?: string[];
  image: string;
  intro: string;
  level?: JLPTLevel;
  whoFor: string[];
  outcomes: string[];
  curriculum: CurriculumModule[];
  skills: { label: string; detail: string }[];
  duration: string;
  format: string;
  schedule: string;
  materials: string[];
  practice: string[];
  faqs: FAQItem[];
  related: string[];
}

// Natsugo sells two recorded courses. Every other course, and all live batches, were retired in December 2026;
// their old addresses are redirected in next.config.ts.
export const recordedLevels = ["N5", "N4"] as const;
export type RecordedLevel = (typeof recordedLevels)[number];
export const isRecordedLevel = (l: string): l is RecordedLevel => (recordedLevels as readonly string[]).includes(l);

const commonFaqs: FAQItem[] = [
  {
    question: "Are there live classes or fixed timings?",
    answer: "No. The course is fully recorded, so there are no batches, start dates or class timings. Start today and study whenever it suits you.",
  },
  {
    question: "Can I try a lesson first?",
    answer: "Yes. Open the online classroom and start lesson 1. No sign-in is needed.",
  },
  {
    question: "Can I watch a lesson again?",
    answer: "Yes. Replay any lesson as many times as you like, and read or print its notes.",
  },
  {
    question: "Does this course give me an official JLPT certificate?",
    answer:
      "No. The official JLPT certificate is issued only after you sit and pass the JLPT exam, which is conducted by the Japan Foundation and JEES. This course prepares you for it.",
  },
];

export const courseDetails: CourseDetail[] = [
  {
    slug: "learn-japanese-language-course",
    navLabel: "Japanese Courses",
    eyebrow: "Recorded Courses",
    title: "Recorded Japanese Courses: N5 and N4",
    metaTitle: "Learn Japanese Language Course | Recorded N5 & N4",
    metaDescription:
      "Learn Japanese at your own pace with Natsugo's recorded JLPT N5 and N4 courses: step-by-step lessons, study notes, quizzes and full practice tests.",
    keywords: ["Learn Japanese Language Course", "Japanese Language Course Online", "Learn Japanese Online", "Recorded Japanese Course", "Japanese Course for Beginners", "JLPT N5 Recorded Course", "JLPT N4 Recorded Course"],
    image: images.writing,
    intro:
      "Two recorded courses that take you from your first hiragana to everyday Japanese. Start with N5, move on to N4, and study whenever you have time.",
    whoFor: [
      "Complete beginners with no Japanese knowledge",
      "Learners who finished N5 and want to reach N4",
      "Students and working professionals who can't follow a fixed class timetable",
      "Anyone preparing for the JLPT N5 or N4 exam",
    ],
    outcomes: [
      "Read and write hiragana, katakana and your first kanji",
      "Handle everyday conversations",
      "Use the core N5 and N4 grammar patterns",
      "Readiness to attempt the JLPT N5, then N4",
    ],
    curriculum: [
      { title: "JLPT N5: Foundation", points: ["Hiragana & katakana", "Basic sentence patterns", "Self-introduction and greetings"] },
      { title: "JLPT N4: Elementary", points: ["Verb forms", "Everyday conversation", "Short reading passages"] },
    ],
    skills: [
      { label: "Listening", detail: "Lessons with audio" },
      { label: "Reading", detail: "Notes and passages for your level" },
      { label: "Writing", detail: "Kana and kanji writing practice" },
      { label: "Grammar", detail: "N5 and N4 patterns" },
    ],
    duration: "Indicative 60 hours for N5, 70 for N4",
    format: "Recorded lessons",
    schedule: "Start any time, at your own pace",
    materials: ["Study notes for every lesson", "Printable handouts", "Vocabulary and kanji lists"],
    practice: ["Topic quizzes", "Flashcards", "Full practice test per level"],
    faqs: [
      { question: "Which course should I start with?", answer: "Start with N5 if you are new to Japanese. If you already know the basics, take the free level test to check whether you are ready for N4." },
      ...commonFaqs,
    ],
    related: ["jlpt-n5", "jlpt-n4"],
  },
];

const jlptMeta: Record<
  RecordedLevel,
  { hours: string; vocab: string; kanji: string; desc: string; can: string[]; img: string; metaTitle: string; metaDescription: string; keywords: string[] }
> = {
  N5: {
    hours: "Indicative 60 hours", vocab: "~800 words", kanji: "~100 kanji",
    desc: "The first JLPT level. Basic Japanese in hiragana, katakana and simple kanji.",
    can: ["Read simple sentences in kana and basic kanji", "Understand slow, short everyday conversations", "Introduce yourself and talk about daily routines"],
    img: images.writing,
    metaTitle: "JLPT N5 Course Online | Easy Japanese Exam Prep",
    metaDescription: "Prepare for JLPT N5 with Natsugo. Learn at your own pace with recorded lessons, practice tests, study notes, grammar, kanji, reading and listening practice.",
    keywords: ["JLPT N5 Course Online", "JLPT N5 Recorded Course", "JLPT N5 Preparation Online", "Japanese N5 Course Online", "JLPT N5 Japanese Course", "Japanese Language Course N5", "JLPT N5 Classes for Beginners", "Online Japanese N5 Classes"],
  },
  N4: {
    hours: "Indicative 70 hours", vocab: "~1,500 words", kanji: "~300 kanji",
    desc: "Everyday Japanese: understand basic conversations and read passages on familiar topics.",
    can: ["Read passages on familiar daily topics", "Follow everyday conversations at a slightly slow pace", "Use verb forms like て-form, potential and volitional"],
    img: images.onlinePair,
    metaTitle: "JLPT N4 Course Online | Easy Japanese Exam Prep",
    metaDescription: "Prepare for JLPT N4 with Natsugo. Learn at your own pace with recorded lessons, practice tests, study notes, grammar, kanji, reading and listening practice.",
    keywords: ["JLPT N4 Course Online", "JLPT N4 Recorded Course", "JLPT N4 Preparation Online", "Japanese N4 Course Online", "JLPT N4 Classes for Beginners", "Online Japanese N4 Classes"],
  },
};

for (const lvl of recordedLevels) {
  const m = jlptMeta[lvl];
  courseDetails.push({
    slug: `jlpt-${lvl.toLowerCase()}`,
    navLabel: `JLPT ${lvl}`,
    eyebrow: "Recorded Course",
    title: `JLPT ${lvl} Recorded Course`,
    metaTitle: m.metaTitle,
    metaDescription: m.metaDescription,
    keywords: m.keywords,
    image: m.img,
    level: lvl,
    intro: `${m.desc} Recorded lessons cover the grammar, vocabulary and kanji you need, and you study at your own pace.`,
    whoFor:
      lvl === "N5"
        ? ["Complete beginners", "Learners who know kana but want a structured N5 course"]
        : ["Learners who have completed N5 or equivalent", "Anyone targeting the JLPT N4 exam"],
    outcomes: m.can,
    curriculum: [
      { title: "Vocabulary & Kanji", points: [`${m.vocab} (commonly cited estimate)`, `${m.kanji} (commonly cited estimate)`, "Spaced-repetition review"] },
      { title: "Grammar", points: [`All core ${lvl} grammar patterns`, "Usage in context", "Common mistakes"] },
      { title: "Reading & Listening", points: ["Exam-format passages", "Exam-format audio tasks", "Strategy for each question type"] },
      { title: "Practice Tests", points: ["Topic quizzes", `Full ${lvl} test`, "An explanation for every answer"] },
    ],
    skills: [
      { label: "Vocabulary", detail: m.vocab },
      { label: "Kanji", detail: m.kanji },
      { label: "Grammar", detail: `${lvl} patterns` },
      { label: "Listening", detail: "Exam-format audio" },
    ],
    duration: m.hours,
    format: "Recorded lessons",
    schedule: "Start any time, at your own pace",
    materials: ["Study notes for every lesson", "Printable handouts", "Vocabulary and kanji lists"],
    practice: ["Topic quizzes", "Flashcards", `Full ${lvl} practice test`],
    faqs: [
      { question: `How long does it take to prepare for JLPT ${lvl}?`, answer: `It depends on your starting point and study time. As a guide, plan for around ${m.hours.replace(/\D/g, "")} hours of lessons and practice.` },
      ...commonFaqs,
    ],
    related: [lvl === "N5" ? "jlpt-n4" : "jlpt-n5", "learn-japanese-language-course"],
  });
}

export const getCourse = (slug: string) => courseDetails.find((c) => c.slug === slug);
