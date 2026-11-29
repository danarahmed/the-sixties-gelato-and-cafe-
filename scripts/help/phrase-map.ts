/**
 * The screens' words, from English to Arabic and Kurdish, for the recorder of
 * the practice videos (tests/e2e/videos.e2e.mjs): it finds a button by its
 * English words and presses it in the language being recorded.
 *
 *   npx vite-node -c vitest.config.ts scripts/help/phrase-map.ts > out.json
 */
import { getDictionary } from "@/lib/i18n/dictionaries";
import { phrasesIn } from "@/lib/i18n/phrases";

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
process.stdout.write(JSON.stringify(map));
