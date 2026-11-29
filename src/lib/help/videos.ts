import timings from "./timings.json";
import { TUTORIAL_CUES } from "./tutorials";

/**
 * The short videos of the practice tasks (G5; plan 13, items 2 and 3),
 * recorded by the browser in a practice café (tests/e2e/tutorials.e2e.mjs)
 * into public/help/videos/<task>.<locale>.webm, the app itself in each
 * language. Each recording's length and when each caption comes are in
 * timings.json, written by the recorder.
 */
export type Timing = { seconds: number; at: number[] };
const TIMINGS = timings as Record<string, Record<string, Timing>>;

/** The tasks first recorded in English only (G5), before the tutorials: <task>.webm. */
const FIRST: Record<string, { seconds: number }> = {
  open_drawer: { seconds: 9 },
  sell_card: { seconds: 13 },
  sell_cash: { seconds: 12 },
  discount: { seconds: 17 },
  table_bill: { seconds: 15 },
  refund: { seconds: 11 },
  void: { seconds: 8 },
  close_drawer: { seconds: 10 },
  waste: { seconds: 13 },
  batch: { seconds: 9 },
  count: { seconds: 21 },
  approve_count: { seconds: 12 },
  order: { seconds: 17 },
  receive: { seconds: 9 },
  transfer: { seconds: 12 },
  expense: { seconds: 13 },
  price: { seconds: 18 },
  reports: { seconds: 14 },
};

/** Each task with a video, and how long its English one is. */
export const VIDEOS: Record<string, { seconds: number }> = {
  ...FIRST,
  ...Object.fromEntries(
    Object.entries(TIMINGS)
      .filter(([, by]) => by.en)
      .map(([task, by]) => [task, { seconds: Math.round(by.en!.seconds) }]),
  ),
};

/** The languages each task is recorded in: the app itself in that language. */
export const RECORDED_IN: Record<string, string[]> = Object.fromEntries(
  Object.entries(TIMINGS).map(([task, by]) => [task, Object.keys(by)]),
);

/** The recording a person sees: in their language, else in English. */
export function recordingOf(task: string, locale = "en"): string | null {
  const langs = RECORDED_IN[task];
  if (!langs?.length) return null;
  return langs.includes(locale) ? locale : langs.includes("en") ? "en" : langs[0]!;
}

export const videoSrc = (task: string, locale = "en") => {
  const lang = recordingOf(task, locale);
  return lang ? `/help/videos/${task}.${lang}.webm` : `/help/videos/${task}.webm`;
};
export const captionsSrc = (task: string, locale: string) => `/api/captions/${task}/${locale}`;

/** A recorded tutorial's captions: its words and when each comes, in the recording played. */
export function tutorialCues(
  task: string,
  locale: string,
): { start: number; end: number; text: string }[] | null {
  const lang = recordingOf(task, locale);
  const words = TUTORIAL_CUES[task];
  const time = lang ? TIMINGS[task]?.[lang] : undefined;
  if (!words || !time || time.at.length !== words.length) return null;
  return words.map((text, i) => ({
    start: time.at[i]!,
    end: i + 1 < words.length ? time.at[i + 1]! : time.seconds,
    text,
  }));
}
