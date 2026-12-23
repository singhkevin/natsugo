import type { MetadataRoute } from "next";
import { courseDetails, isRecordedLevel, recordedLevels } from "@/lib/courses";
import { blogPosts } from "@/lib/data";
import { resourceTopics } from "@/lib/resourceTopics";
import { site } from "@/lib/site";
import { levelQuizSets, quizLevels } from "@/lib/quizBank";
import { lessonSeeds } from "@/lib/curriculum";
import { kanjiLevelOrder } from "@/lib/kanjiLevels";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "",
    "/level-test",
    "/ai-teacher",
    "/resources",
    "/blog",
    "/about-us",
    "/contact",
    "/teachers",
    "/success-stories",
    "/work-in-japan",
    "/study-in-japan",
  ];
  const paths = [
    ...staticPaths,
    ...courseDetails.map((c) => `/${c.slug}`),
    ...resourceTopics.map((t) => `/resources/${t.slug}`),
    ...kanjiLevelOrder.map((l) => `/resources/kanji/${l.toLowerCase()}`),
    ...blogPosts.map((p) => `/blog/${p.slug}`),
    "/jlpt-quiz",
    "/jlpt-exam-info",
    "/online-classroom",
    ...recordedLevels.map((l) => `/online-classroom/${l.toLowerCase()}`),
    ...lessonSeeds.filter((l) => l.isFree && isRecordedLevel(l.level)).map((l) => `/online-classroom/${l.level.toLowerCase()}/${l.id}`),
    ...quizLevels.flatMap((l) => levelQuizSets.map((d) => `/jlpt-quiz/${l.toLowerCase()}/${d.id}`)),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
