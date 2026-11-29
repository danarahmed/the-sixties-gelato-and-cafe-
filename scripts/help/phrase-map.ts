/**
 * For the tutorial recorder (tests/e2e/tutorials.e2e.mjs): the screens' words
 * from English to Arabic and Kurdish, so it finds a button by its English
 * words and presses it in the language being recorded; and each tutorial's
 * captions, which it says as the screen reaches them.
 *
 *   npx vite-node -c vitest.config.ts scripts/help/phrase-map.ts > out.json
 */
import { getDictionary } from "@/lib/i18n/dictionaries";
import { phrasesIn } from "@/lib/i18n/phrases";
import { TUTORIAL_CUES } from "@/lib/help/tutorials";

const map: Record<string, Record<string, string>> = {};
const en = getDictionary("en") as Record<string, string>;
for (const locale of ["ar", "ckb"]) {
  const words: Record<string, string> = { ...phrasesIn(locale) };
  const dict = getDictionary(locale) as Record<string, string>;
  // A dotted key's English text, to the same key's words (the first such key wins).
  for (const [key, text] of Object.entries(en))
    if (dict[key] && words[text] === undefined) words[text] = dict[key];
  map[locale] = words;
}
process.stdout.write(JSON.stringify({ words: map, cues: TUTORIAL_CUES }));
