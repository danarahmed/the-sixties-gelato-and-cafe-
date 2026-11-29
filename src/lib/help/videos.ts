/**
 * The short videos of the practice tasks (G5), recorded by the browser in a
 * practice café (tests/e2e/videos.e2e.mjs) into public/help/videos/<task>.webm.
 * Each task here has one; its captions are made from the task's own words in
 * each language (src/app/api/captions/[task]/[locale]).
 */
export const VIDEOS: Record<string, { seconds: number }> = {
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

/**
 * The languages each task is recorded in besides English, the app itself in
 * that language (plan 13, item 2): <task>.<locale>.webm. A language not
 * recorded yet plays the English recording, with captions in the person's.
 */
export const RECORDED_IN: Record<string, string[]> = {};

export const videoSrc = (task: string, locale = "en") =>
  locale !== "en" && RECORDED_IN[task]?.includes(locale)
    ? `/help/videos/${task}.${locale}.webm`
    : `/help/videos/${task}.webm`;
export const captionsSrc = (task: string, locale: string) => `/api/captions/${task}/${locale}`;
