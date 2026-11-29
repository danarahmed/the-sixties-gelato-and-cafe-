import { describe, expect, it } from "vitest";
import { dealFigures, roundUpPrice, type DealSizeCost } from "@/lib/dealCost";

const latte: DealSizeCost = {
  id: "latte",
  productId: "p-latte",
  categoryId: "hot",
  prices: { dine_in: 3500, takeaway: 3500 },
  costs: { dine_in: 900, takeaway: 1010 },
  target: 70,
};
const espresso: DealSizeCost = {
  id: "esp",
  productId: "p-esp",
  categoryId: "hot",
  prices: { dine_in: 2000, takeaway: 2000 },
  costs: { dine_in: 500, takeaway: 610 },
  target: 70,
};
const croissant: DealSizeCost = {
  id: "cro",
  productId: "p-cro",
  categoryId: "bakery",
  prices: { dine_in: 2000 },
  costs: { dine_in: 700 },
  target: 60,
};
const sizes = [latte, espresso, croissant];

describe("a meal deal's figures (plan 13, item 1)", () => {
  it("says nothing until something is chosen", () => {
    expect(dealFigures(["", ""], sizes, "dine_in", "")).toEqual({ kind: "empty" });
  });

  it("adds up the full price and the cost, and weighs the targets by price", () => {
    const f = dealFigures(["v:latte", "v:cro"], sizes, "dine_in", "");
    expect(f.kind).toBe("ok");
    if (f.kind !== "ok") return;
    expect(f.full).toEqual({ min: 5500, max: 5500 });
    expect(f.cost).toEqual({ min: 1600, max: 1600 });
    // (70 × 3500 + 60 × 2000) / 5500
    expect(f.target).toBe(66.4);
    // 1600 / (1 − 0.664) = 4761.9…, up to the next 250
    expect(f.suggested).toBe(5000);
    expect(f.suggestedIsDeal).toBe(true);
    expect(f.atPrice).toBeNull();
  });

  it("reads the price typed: what it gives away and the margin left", () => {
    const f = dealFigures(["v:latte", "v:cro"], sizes, "dine_in", "5000");
    if (f.kind !== "ok" || !f.atPrice) throw new Error("expected figures");
    expect(f.atPrice.given).toEqual({ min: 500, max: 500 });
    expect(f.atPrice.margin).toEqual({ min: 68, max: 68 });
    expect(f.atPrice.belowTarget).toBe(false);
    expect(f.atPrice.belowCost).toBe(false);
  });

  it("warns below the target margin, below cost, and dearer than apart", () => {
    const low = dealFigures(["v:latte", "v:cro"], sizes, "dine_in", "4000");
    if (low.kind !== "ok" || !low.atPrice) throw new Error("expected figures");
    expect(low.atPrice.belowTarget).toBe(true);
    expect(low.atPrice.belowCost).toBe(false);
    const loss = dealFigures(["v:latte", "v:cro"], sizes, "dine_in", "1500");
    if (loss.kind !== "ok" || !loss.atPrice) throw new Error("expected figures");
    expect(loss.atPrice.belowCost).toBe(true);
    const dear = dealFigures(["v:latte", "v:cro"], sizes, "dine_in", "6000");
    if (dear.kind !== "ok" || !dear.atPrice) throw new Error("expected figures");
    expect(dear.atPrice.dearerThanApart).toBe(true);
    expect(dear.atPrice.given).toEqual({ min: -500, max: -500 });
  });

  it("gives a range for any of a category, and reads the margin at its worst", () => {
    const f = dealFigures(["c:hot", "v:cro"], sizes, "dine_in", "4500");
    if (f.kind !== "ok" || !f.atPrice) throw new Error("expected figures");
    expect(f.full).toEqual({ min: 4000, max: 5500 });
    expect(f.cost).toEqual({ min: 1200, max: 1600 });
    // worst: (4500 − 1600) / 4500 = 64.4 %; best: (4500 − 1200) / 4500 = 73.3 %
    expect(f.atPrice.margin).toEqual({ min: 64.4, max: 73.3 });
    expect(f.atPrice.dearerThanApart).toBe(true);
  });

  it("says when a place is not sold that way", () => {
    expect(dealFigures(["v:latte", "v:cro"], sizes, "takeaway", "")).toEqual({
      kind: "not_sold",
      place: 1,
    });
  });

  it("has no cost, and no suggestion, when something cannot be costed", () => {
    const unknown = { ...croissant, costs: { dine_in: null } };
    const f = dealFigures(["v:latte", "v:cro"], [latte, unknown], "dine_in", "5000");
    if (f.kind !== "ok" || !f.atPrice) throw new Error("expected figures");
    expect(f.cost).toBeNull();
    expect(f.suggested).toBeNull();
    expect(f.atPrice.margin).toBeNull();
    expect(f.atPrice.given).toEqual({ min: 500, max: 500 });
  });

  it("says when no price below the full price keeps the target", () => {
    const thin = { ...espresso, costs: { dine_in: 1800 }, target: 70 };
    const f = dealFigures(["v:esp"], [thin], "dine_in", "");
    if (f.kind !== "ok") throw new Error("expected figures");
    expect(f.suggested).toBe(6000);
    expect(f.suggestedIsDeal).toBe(false);
  });

  it("rounds a suggestion up to a clean price", () => {
    expect(roundUpPrice(4761.9)).toBe(5000);
    expect(roundUpPrice(5000)).toBe(5000);
    expect(roundUpPrice(5001)).toBe(5250);
  });
});
