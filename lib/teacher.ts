// What the AI teacher can do, shared by the page and the API route. Natsugo teaches N5 and N4.

export const teacherLevels = ["N5", "N4"] as const;
export type TeacherLevel = (typeof teacherLevels)[number];

export const teacherModes = ["ask", "talk", "check", "quiz"] as const;
export type TeacherMode = (typeof teacherModes)[number];

export interface TeacherMessage {
  role: "user" | "assistant";
  content: string;
}

export interface Starter {
  label: string;
  send: string;
}

export interface ModeInfo {
  label: string;
  title: string;
  intro: string;
  placeholder: string;
  // Language the microphone listens for.
  speech: "en-IN" | "ja-JP";
  starters: Record<TeacherLevel, Starter[]>;
}

const same = (s: Starter[]): Record<TeacherLevel, Starter[]> => ({ N5: s, N4: s });
const plain = (list: string[]): Starter[] => list.map((s) => ({ label: s, send: s }));

export const modeInfo: Record<TeacherMode, ModeInfo> = {
  ask: {
    label: "Ask anything",
    title: "What would you like to understand?",
    intro: "Ask about a word, a kanji or a grammar point. You get a short explanation with examples you can listen to.",
    placeholder: "Ask in English or Japanese",
    speech: "en-IN",
    starters: {
      N5: plain(["When do I use は and when が?", "Teach me to introduce myself", "How do I count things in Japanese?"]),
      N4: plain(["How do I make the て-form?", "What is the difference between たら and ば?", "When do I use あげる, くれる and もらう?"]),
    },
  },
  talk: {
    label: "Talk in Japanese",
    title: "Where shall we talk?",
    intro: "Pick a scene. The teacher plays the other person, keeps to your level and corrects you as you go.",
    placeholder: "Reply in Japanese (romaji is fine)",
    speech: "ja-JP",
    starters: same([
      { label: "Meeting someone new", send: "Let's role-play: we are meeting for the first time. You start." },
      { label: "Ordering at a café", send: "Let's role-play: you work at a café and I am ordering. You start." },
      { label: "Asking the way", send: "Let's role-play: I am lost near a station and you are a passer-by. You start." },
      { label: "Shopping at a konbini", send: "Let's role-play: you are the clerk at a convenience store and I am a customer. You start." },
    ]),
  },
  check: {
    label: "Check my writing",
    title: "Write something in Japanese",
    intro: "Write one sentence or a short paragraph. The teacher shows what to fix and why.",
    placeholder: "Write your Japanese here",
    speech: "ja-JP",
    starters: {
      N5: [
        { label: "Try: わたしは学生がです。", send: "わたしは学生がです。" },
        { label: "Give me a topic to write about", send: "Give me one easy topic to write two sentences about." },
      ],
      N4: [
        { label: "Try: 昨日、友達を会って映画が見ました。", send: "昨日、友達を会って映画が見ました。" },
        { label: "Give me a topic to write about", send: "Give me one topic to write a short paragraph about." },
      ],
    },
  },
  quiz: {
    label: "Quiz me",
    title: "What shall we practise?",
    intro: "One question at a time. Wrong answers get explained, and the next question follows from how you did.",
    placeholder: "Type A, B, C or D, or ask why",
    speech: "en-IN",
    starters: {
      N5: [
        { label: "Particles", send: "Quiz me on particles." },
        { label: "Everyday words", send: "Quiz me on everyday vocabulary." },
        { label: "First kanji", send: "Quiz me on basic kanji." },
      ],
      N4: [
        { label: "Verb forms", send: "Quiz me on verb forms." },
        { label: "Grammar patterns", send: "Quiz me on N4 grammar patterns." },
        { label: "N4 kanji", send: "Quiz me on N4 kanji." },
      ],
    },
  },
};

export const lessonStarters: Starter[] = [
  { label: "Explain this lesson simply", send: "Explain the main idea of this lesson in simple words." },
  { label: "Give me more examples", send: "Give me three new example sentences that use what this lesson teaches." },
  { label: "Quiz me on this lesson", send: "Quiz me on this lesson, one question at a time." },
];

// Limits, checked in the browser and again on the server.
export const MAX_INPUT = 800;
export const MAX_REPLY = 6000;
export const MAX_HISTORY = 16;

// The most recent part of a chat, always starting with something the student said.
export function recentHistory(messages: TeacherMessage[]): TeacherMessage[] {
  const tail = messages.slice(-MAX_HISTORY + 1);
  const first = tail.findIndex((m) => m.role === "user");
  return first < 0 ? [] : tail.slice(first);
}
