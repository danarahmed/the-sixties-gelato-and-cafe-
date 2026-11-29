/**
 * What a meal deal costs and gives away, while it is being made (plan 13,
 * item 1): the full price of what is in it, what it costs to make, what the
 * deal gives away, the margin left at its price, and the lowest price that
 * keeps the target margin.
 *
 * A place of the deal is a size ("v:<size>") or any size of a category on
 * sale that way ("c:<category>"): a category's place is a range, from its
 * cheapest size to its dearest, and the margin is read at its worst.
 */

/** A size the menu sells, with its price and cost on each way of selling. */
export interface DealSizeCost {
  id: string;
  productId: string;
  categoryId: string | null;
  /** Its price on each way of selling it is sold on. */
  prices: Record<string, number>;
  /** What one costs to make, on each way of selling (packaging differs); null: cannot be costed. */
  costs: Record<string, number | null>;
  /** The product's target margin, in percent (its own, its category's or the café's). */
  target: number;
}

export interface Range {
  min: number;
  max: number;
}

export type DealFigures =
  | { kind: "empty" }
  /** A place of the deal is not sold on this way of selling. */
  | { kind: "not_sold"; place: number }
  | {
      kind: "ok";
      full: Range;
      /** Null when something in it cannot be costed. */
      cost: Range | null;
      /** The deal's target margin: its things' targets, weighed by their full prices. */
      target: number;
      /** The lowest price that keeps the target margin, at the worst cost; null without a cost. */
      suggested: number | null;
      /** Whether the suggested price is still below the full price (a deal at all). */
      suggestedIsDeal: boolean;
      /** At the price typed, if one is. */
      atPrice: {
        price: number;
        given: Range;
        /** Margin in percent, worst first; null without a cost. */
        margin: Range | null;
        belowCost: boolean;
        belowTarget: boolean;
        dearerThanApart: boolean;
      } | null;
    };

/** A clean price: up to the next 250. */
export const PRICE_STEP = 250;
export const roundUpPrice = (x: number) => Math.ceil(x / PRICE_STEP - 1e-9) * PRICE_STEP;

export function dealFigures(
  places: string[],
  sizes: DealSizeCost[],
  channel: string,
  priceText: string,
): DealFigures {
  const picked = places.filter((p) => p !== "");
  if (picked.length === 0) return { kind: "empty" };
  let fullMin = 0;
  let fullMax = 0;
  let costMin = 0;
  let costMax = 0;
  let costKnown = true;
  let targetWeighted = 0;
  let weight = 0;
  for (let i = 0; i < places.length; i++) {
    const pick = places[i];
    if (!pick) continue;
    const id = pick.slice(2);
    const options = sizes.filter(
      (s) =>
        (pick.startsWith("v:") ? s.id === id : s.categoryId === id) &&
        s.prices[channel] !== undefined,
    );
    if (options.length === 0) return { kind: "not_sold", place: i };
    const prices = options.map((s) => s.prices[channel] ?? 0);
    const costs = options.map((s) => s.costs[channel] ?? null);
    fullMin += Math.min(...prices);
    fullMax += Math.max(...prices);
    if (costs.some((c) => c === null)) costKnown = false;
    else {
      costMin += Math.min(...(costs as number[]));
      costMax += Math.max(...(costs as number[]));
    }
    // Each place's target: its sizes' average, weighed by its dearest price.
    const t = options.reduce((s, o) => s + o.target, 0) / options.length;
    targetWeighted += t * Math.max(...prices);
    weight += Math.max(...prices);
  }
  const target = weight > 0 ? Math.round((targetWeighted / weight) * 10) / 10 : 0;
  const cost = costKnown ? { min: costMin, max: costMax } : null;
  const suggested = cost && target < 100 ? roundUpPrice(cost.max / (1 - target / 100)) : null;
  const price = priceText.trim() === "" ? NaN : Number(priceText);
  const atPrice =
    Number.isFinite(price) && price > 0
      ? {
          price,
          given: { min: fullMin - price, max: fullMax - price },
          margin: cost
            ? {
                min: Math.round(((price - cost.max) / price) * 1000) / 10,
                max: Math.round(((price - cost.min) / price) * 1000) / 10,
              }
            : null,
          belowCost: cost !== null && price < cost.max,
          belowTarget: cost !== null && (price - cost.max) / price < target / 100 - 1e-9,
          dearerThanApart: price > fullMin,
        }
      : null;
  return {
    kind: "ok",
    full: { min: fullMin, max: fullMax },
    cost,
    target,
    suggested,
    suggestedIsDeal: suggested !== null && suggested < fullMin,
    atPrice,
  };
}
