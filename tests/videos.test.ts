import { describe, expect, it } from "vitest";
import { RECORDED_IN, videoSrc } from "@/lib/help/videos";

describe("a practice video in the person's language (plan 13, item 2)", () => {
  it("plays the recording in that language when there is one, else the English one", () => {
    RECORDED_IN.sell_card = ["ar", "ckb"];
    expect(videoSrc("sell_card", "ckb")).toBe("/help/videos/sell_card.ckb.webm");
    expect(videoSrc("sell_card", "ar")).toBe("/help/videos/sell_card.ar.webm");
    expect(videoSrc("sell_card", "en")).toBe("/help/videos/sell_card.webm");
    expect(videoSrc("sell_cash", "ckb")).toBe("/help/videos/sell_cash.webm");
    expect(videoSrc("sell_card")).toBe("/help/videos/sell_card.webm");
    delete RECORDED_IN.sell_card;
  });
});
