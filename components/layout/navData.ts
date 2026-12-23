export interface NavLink {
  label: string;
  href: string;
}

export interface NavGroup {
  label: string;
  href: string;
  items: NavLink[];
}

export const navGroups: NavGroup[] = [
  {
    label: "Courses",
    href: "/learn-japanese-language-course",
    items: [
      { label: "All Courses", href: "/learn-japanese-language-course" },
      { label: "JLPT N5 Recorded Course", href: "/jlpt-n5" },
      { label: "JLPT N4 Recorded Course", href: "/jlpt-n4" },
    ],
  },
  {
    label: "Classroom",
    href: "/online-classroom",
    items: [
      { label: "Online Classroom", href: "/online-classroom" },
      { label: "N5 lessons", href: "/online-classroom/n5" },
      { label: "N4 lessons", href: "/online-classroom/n4" },
    ],
  },
  {
    label: "JLPT",
    href: "/jlpt-quiz",
    items: [
      { label: "JLPT Quiz (N5–N1)", href: "/jlpt-quiz" },
      { label: "Exam Dates & Fees", href: "/jlpt-exam-info" },
      { label: "Work in Japan", href: "/work-in-japan" },
      { label: "Study in Japan", href: "/study-in-japan" },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    items: [
      { label: "Hiragana", href: "/resources/hiragana" },
      { label: "Katakana", href: "/resources/katakana" },
      { label: "Kanji", href: "/resources/kanji" },
      { label: "Grammar notes", href: "/resources/grammar" },
      { label: "Vocabulary lists", href: "/resources/vocabulary" },
      { label: "Useful phrases", href: "/resources/phrases" },
      { label: "Flashcards", href: "/resources/flashcards" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    label: "About",
    href: "/about-us",
    items: [
      { label: "About Us", href: "/about-us" },
      { label: "Teachers", href: "/teachers" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const simpleLinks: NavLink[] = [{ label: "AI Teacher", href: "/ai-teacher" }];

