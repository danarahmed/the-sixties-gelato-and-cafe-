import { describe, expect, it } from "vitest";
import { RECORDED_IN, videoSrc } from "@/lib/help/videos";
import { TUTORIAL_CUES } from "@/lib/help/tutorials";
import { PRACTICE_TASKS } from "@/lib/practice";
import { phrasesIn } from "@/lib/i18n/phrases";
import timings from "@/lib/help/timings.json";

describe("a practice video in the person's language (plan 13, item 2)", () => {
  it("plays the recording in that language when there is one, else the English one", () => {
    const kept = RECORDED_IN.sell_card;
    RECORDED_IN.sell_card = ["en", "ar", "ckb"];
    expect(videoSrc("sell_card", "ckb")).toBe("/help/videos/sell_card.ckb.webm");
    expect(videoSrc("sell_card", "ar")).toBe("/help/videos/sell_card.ar.webm");
    expect(videoSrc("sell_card", "en")).toBe("/help/videos/sell_card.en.webm");
    RECORDED_IN.sell_card = ["en"];
    expect(videoSrc("sell_card", "ckb")).toBe("/help/videos/sell_card.en.webm");
    delete RECORDED_IN.sell_card;
    expect(videoSrc("sell_card", "ckb")).toBe("/help/videos/sell_card.webm");
    if (kept) RECORDED_IN.sell_card = kept;
  });

  it("has every tutorial's captions in Arabic and Kurdish, for a task the database knows", () => {
    for (const [task, cues] of Object.entries(TUTORIAL_CUES)) {
      expect(PRACTICE_TASKS[task], task).toBeDefined();
      for (const locale of ["ar", "ckb"]) {
        const words = phrasesIn(locale);
        expect(
          cues.filter((c) => !words[c]),
          `${task} in ${locale}`,
        ).toEqual([]);
      }
    }
  });

  it("has a time for each caption of every recording", () => {
    const all = timings as Record<string, Record<string, { seconds: number; at: number[] }>>;
    for (const [task, by] of Object.entries(all))
      for (const [locale, t] of Object.entries(by)) {
        expect(t.at.length, `${task} ${locale}`).toBe(TUTORIAL_CUES[task]?.length);
        expect(t.at.every((x, i) => i === 0 || x >= t.at[i - 1]!)).toBe(true);
        expect(t.at.at(-1)!).toBeLessThan(t.seconds);
      }
  });
});
