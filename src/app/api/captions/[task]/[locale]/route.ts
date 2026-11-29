import { PRACTICE_TASKS } from "@/lib/practice";
import { VIDEOS, tutorialCues } from "@/lib/help/videos";
import { phrasesIn } from "@/lib/i18n/phrases";

/**
 * A practice task's video captions (G5; plan 13), in WebVTT, in the language
 * asked for. A tutorial recorded with its captions (src/lib/help/tutorials.ts)
 * shows each as the screen reaches it; one recorded before them shows its
 * title, then how it is done, the same words the Practice page shows.
 */
export async function GET(
  _req: Request,
  ctx: { params: Promise<{ task: string; locale: string }> },
) {
  const { task, locale } = await ctx.params;
  const info = PRACTICE_TASKS[task];
  const video = VIDEOS[task];
  if (!info || !video) return new Response("Not found", { status: 404 });
  const words = phrasesIn(locale);
  const say = (s: string) => (words[s] ?? s).replace(/\n/g, " ");
  const at = (s: number) => {
    const ms = Math.round(s * 1000);
    const mm = Math.floor(ms / 60000);
    const ss = Math.floor((ms % 60000) / 1000);
    return `00:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}.${String(ms % 1000).padStart(3, "0")}`;
  };
  const cues = tutorialCues(task, locale) ?? [
    { start: 0, end: Math.min(4, Math.max(1, video.seconds - 1)), text: info.title },
    { start: Math.min(4, Math.max(1, video.seconds - 1)), end: video.seconds, text: info.how },
  ];
  const body = [
    "WEBVTT",
    "",
    ...cues.flatMap((c, i) => [`${i + 1}\n${at(c.start)} --> ${at(c.end)}\n${say(c.text)}`, ""]),
  ].join("\n");
  return new Response(body, {
    headers: { "content-type": "text/vtt; charset=utf-8", "cache-control": "public, max-age=3600" },
  });
}
