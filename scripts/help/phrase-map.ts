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

// Every way each English text is said: a word can have more than one, from
// the phrase books and from the dotted keys (a button and a heading, say).
const map: Record<string, Record<string, string[]>> = {};
const en = getDictionary("en") as Record<string, string>;
for (const locale of ["ar", "ckb"]) {
  const words: Record<string, string[]> = {};
  const add = (english: string, said: string | undefined) => {
    if (!said) return;
    const all = (words[english] ??= []);
    if (!all.includes(said)) all.push(said);
  };
  for (const [english, said] of Object.entries(phrasesIn(locale))) add(english, said);
  const dict = getDictionary(locale) as Record<string, string>;
  for (const [key, text] of Object.entries(en)) add(text, dict[key]);
  map[locale] = words;
}
process.stdout.write(JSON.stringify({ words: map, cues: TUTORIAL_CUES }));
