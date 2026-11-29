// The tutorials (plan 13, items 2 and 3; docs/TUTORIALS.md), recorded in a
// practice café through the real screens, in each language the app speaks:
// for each task, someone whose role has it practises, the browser records
// them doing it, the normal way and what goes wrong, at a pace a new member of
// staff can follow, and each caption of the task (src/lib/help/tutorials.ts)
// is said as the screen reaches it. Each recording is shrunk with ffmpeg into
// public/help/videos/<task>.<locale>.webm; when each caption comes goes into
// src/lib/help/timings.json; the task is checked ticked. Not in the default
// list: run by hand to re-record,
//   scripts/test-e2e.sh tutorials
//   TUTORIALS_ONLY=sell_card,refund TUTORIAL_LANGS=ckb scripts/test-e2e.sh tutorials
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BASE, PASSWORD, chromium, check, done, sql } from "./lib.mjs";

const browser = await chromium.launch();
const SIZE = { width: 1024, height: 640 };
const OUT = "public/help/videos";
const TIMINGS = "src/lib/help/timings.json";
const RAW = mkdtempSync(join(tmpdir(), "sixties-tutorials-"));
mkdirSync(OUT, { recursive: true });
const only = (process.env.TUTORIALS_ONLY ?? process.env.VIDEOS_ONLY ?? "")
  .split(",")
  .filter(Boolean);
const LANGS = (process.env.TUTORIAL_LANGS ?? "en,ar,ckb").split(",").filter(Boolean);
const last = (q) => sql(q).split("\n").pop();
const made = [];
let failed = false;

// -------------------------------------------------------------- the words
/** The screens' words in Arabic and Kurdish, and the tutorials' captions. */
const { words: WORDS, cues: CUES } = JSON.parse(
  execFileSync("npx", ["vite-node", "-c", "vitest.config.ts", "scripts/help/phrase-map.ts"], {
    encoding: "utf8",
    maxBuffer: 256 * 1024 * 1024,
  }),
);
/** The language being recorded. */
let LANG = "en";
/** Every way the screen says an English text, in the language being recorded. */
function said(english) {
  if (LANG === "en") return [english];
  const w = WORDS[LANG]?.[english];
  if (!w?.length) throw new Error(`no ${LANG} words for "${english}"`);
  return w;
}
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** A screen's words, the first way they are said (to type, or to begin a label with). */
const Ls = (english) => said(english)[0];
/** A screen's words, any way they are said: a string when there is one. */
const L = (english) => {
  const all = said(english);
  return all.length === 1 ? all[0] : new RegExp(`(?:${all.map(escape).join("|")})`);
};
/** A screen's words, exactly, any way they are said. */
const Lx = (english) => new RegExp(`^\\s*(?:${said(english).map(escape).join("|")})\\s*$`);
/** A screen's words with {placeholders}, as a pattern, any way they are said. */
const Lre = (english, flags = "") =>
  new RegExp(
    said(english)
      .map((w) =>
        w
          .split(/\{[a-zA-Z]+\}/)
          .map(escape)
          .join(".+?"),
      )
      .map((x) => `(?:${x})`)
      .join("|"),
    flags,
  );
/** Any of several screen messages with {placeholders}, any way each is said. */
const Lany = (...englishes) => new RegExp(englishes.map((e) => `(?:${Lre(e).source})`).join("|"));
/** The longest a caption is in any language: how long it stays at the least. */
const cueSeconds = (english) =>
  Math.max(
    2.4,
    0.065 *
      Math.max(
        english.length,
        ...Object.values(WORDS).map((w) => Math.max(0, ...(w[english] ?? []).map((x) => x.length))),
      ),
  );
/** A name kept in three languages (a place, an item), as the screen shows it. */
const named = (table, english) =>
  LANG === "en"
    ? english
    : last(`select coalesce(name_${LANG}, name) from ${table} where name = '${english}' limit 1`);
/** Something typed, as someone working in that language would type it. */
const T = (by) => by[LANG] ?? by.en;
// -------------------------------------------------------------- the practice café
/** The practice café of a fixture person, and its places. */
function cafe(who) {
  const biz =
    last(`select w.business_id from practice_twin t join app_user u on u.id = t.app_user_id
                      join app_user w on w.id = t.twin_id where u.email = '${who}@example.com'`);
  const place = (kind) =>
    last(`select id from location where business_id = '${biz}' and kind = '${kind}'`);
  return { biz, branch: place("branch"), kitchen: place("central_kitchen") };
}
/** As the person, practising: a query the way their screens make it. */
const practising = (who, query) =>
  last(`select test.act_as('${who}@example.com');
        select set_config('request.headers', '{"x-sixties-practice": "1"}', false);
        ${query}`);
const variant = (biz, product, size) =>
  last(`select v.id from product_variant v join product p on p.id = v.product_id
         where p.business_id = '${biz}' and p.name = '${product}' and v.name = '${size}'`);
/** What the practice drawer holds: as counting it would find. */
const holds = (who) => {
  const { biz, branch } = cafe(who);
  return Number(
    last(`select trim_scale(d.carry + d.moved) from drawer_position('${biz}', '${branch}') d`),
  );
};
function ticked(who, task) {
  const state = JSON.parse(
    last(`select test.act_as('${who}@example.com'); select practice_tasks()`),
  );
  return state.tasks.some((t) => t.task === task && t.done_at);
}

// The barista is not among the fixtures' people: one of their own, as production's suite adds.
sql(`insert into auth.users (id, email) values ('a0000000-0000-0000-0000-00000000000e', 'barista@example.com')
       on conflict do nothing;
     insert into app_user (business_id, full_name, email, auth_user_id)
     select '00000000-0000-0000-0000-0000000000b1', 'Demo Barista', 'barista@example.com',
            'a0000000-0000-0000-0000-00000000000e'
      where not exists (select 1 from app_user where email = 'barista@example.com');
     insert into user_role (app_user_id, role)
     select id, 'barista' from app_user where email = 'barista@example.com'
        and not exists (select 1 from user_role r where r.app_user_id = app_user.id);`);

// -------------------------------------------------------------- a calm pace
/**
 * A pointer drawn on the page: the browser's own is not in its recording.
 * It follows the mouse, shrinks as it presses, and stays where it was when a
 * new page opens.
 */
function pointer() {
  const KEY = "__videoPointer";
  const el = () => {
    let c = document.getElementById(KEY);
    if (!c && document.body) {
      c = document.createElement("div");
      c.id = KEY;
      c.style.cssText =
        "position:fixed;z-index:2147483647;pointer-events:none;width:26px;height:26px;" +
        "margin:-13px 0 0 -13px;border-radius:50%;background:rgba(255,170,0,.35);" +
        "border:3px solid rgba(214,92,0,.95);box-shadow:0 0 0 2px rgba(255,255,255,.8);" +
        "transition:transform .12s ease-out;left:-60px;top:-60px";
      try {
        const at = JSON.parse(sessionStorage.getItem(KEY) ?? "null");
        if (at) Object.assign(c.style, { left: `${at.x}px`, top: `${at.y}px` });
      } catch {
        /* a pointer from nowhere, then */
      }
      document.body.appendChild(c);
    }
    return c;
  };
  addEventListener(
    "mousemove",
    (e) => {
      const c = el();
      if (!c) return;
      Object.assign(c.style, { left: `${e.clientX}px`, top: `${e.clientY}px` });
      try {
        sessionStorage.setItem(KEY, JSON.stringify({ x: e.clientX, y: e.clientY }));
      } catch {
        /* kept only on this page */
      }
    },
    true,
  );
  addEventListener("mousedown", () => el() && (el().style.transform = "scale(.65)"), true);
  addEventListener("mouseup", () => el() && (el().style.transform = "scale(1)"), true);
  addEventListener("load", () => el());
}

const wait = (page, ms = 600) => page.waitForTimeout(ms);
/** The pointer goes to it, and it is pressed. */
async function tap(page, loc, after = 700) {
  await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  if (b) {
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 14 });
    await wait(page, 300);
  }
  await loc.click();
  await wait(page, after);
}
/** Typed into, a key at a time. */
async function type(page, loc, text) {
  await tap(page, loc, 250);
  await loc.fill("");
  await loc.pressSequentially(String(text), { delay: 120 });
  await wait(page, 500);
}
/** A choice made from a list. */
async function choose(page, loc, option) {
  await loc.scrollIntoViewIfNeeded();
  const b = await loc.boundingBox();
  if (b) await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2, { steps: 14 });
  await wait(page, 400);
  await loc.selectOption(option);
  await wait(page, 700);
}

// -------------------------------------------------------------- recording
/** Signed in, in the language, practising in a fresh practice café. */
async function practice(who) {
  last(`select test.act_as('${who}@example.com'); select practice_reset()`);
  const ctx = await browser.newContext({ viewport: SIZE });
  await ctx.addCookies([{ name: "locale", value: LANG, url: BASE }]);
  const page = await ctx.newPage();
  await page.goto(`${BASE}/login`);
  await page.fill('input[name="email"]', `${who}@example.com`);
  await page.fill('input[name="password"]', PASSWORD);
  await Promise.all([
    page.waitForURL((u) => !u.pathname.startsWith("/login")),
    page.click('button[type="submit"]'),
  ]);
  await page.goto(`${BASE}/practice`);
  await page.getByTestId("practice-start").click();
  await page.getByTestId("practice-banner").waitFor({ timeout: 15000 });
  await page.waitForLoadState("networkidle");
  const state = await ctx.storageState();
  await ctx.close();
  return state;
}

/** No first-time tour offered while recording: each screen as it is used. */
function noTours() {
  const get = Storage.prototype.getItem;
  Storage.prototype.getItem = function (k) {
    return typeof k === "string" && k.startsWith("sixties.tour.") ? "no" : get.call(this, k);
  };
}

const timings = (() => {
  try {
    return JSON.parse(readFileSync(TIMINGS, "utf8"));
  } catch {
    return {};
  }
})();

/**
 * One task's tutorial, in each language: made ready (prep, not in the
 * video), recorded from the screen it begins on, its captions said on the
 * way, cut to begin there, shrunk, and its task checked ticked.
 */
async function record(task, who, path, steps, prep = async () => {}, around = {}) {
  if (only.length && !only.includes(task)) return;
  around.before?.();
  try {
    await recordEach(task, who, path, steps, prep);
  } finally {
    around.after?.();
  }
}

async function recordEach(task, who, path, steps, prep) {
  const want = CUES[task];
  if (!want) {
    check(false, `${task}: no captions in src/lib/help/tutorials.ts`);
    failed = true;
    return;
  }
  for (const lang of LANGS) {
    LANG = lang;
    console.log(`▸ ${task}, as the ${who}, in ${lang}`);
    const state = await practice(who);
    const ctx = await browser.newContext({
      viewport: SIZE,
      storageState: state,
      recordVideo: { dir: RAW, size: SIZE },
    });
    await ctx.addCookies([{ name: "locale", value: lang, url: BASE }]);
    await ctx.addInitScript(pointer);
    await ctx.addInitScript(noTours);
    const page = await ctx.newPage();
    const began = Date.now();
    page.on("pageerror", (e) => check(false, `${task} (${lang}): browser error: ${e.message}`));
    let ok = true;
    let from = 0;
    const at = [];
    let ready = 0;
    /** A caption, said as the screen reaches it; the one before has had its time. */
    page.say = async (english) => {
      const i = at.length;
      if (want[i] !== english)
        throw new Error(`caption ${i + 1} is "${want[i]}", not "${english}"`);
      const now = (Date.now() - began) / 1000 - from;
      if (now < ready) await page.waitForTimeout((ready - now) * 1000);
      const t = (Date.now() - began) / 1000 - from;
      at.push(Math.round(t * 10) / 10);
      ready = t + cueSeconds(english);
    };
    try {
      await page.goto(`${BASE}${path}`);
      await page.waitForLoadState("networkidle");
      await page.getByTestId("practice-banner").waitFor({ timeout: 10000 });
      await prep(page);
      await page.reload();
      await page.waitForLoadState("networkidle");
      from = (Date.now() - began) / 1000;
      await page.mouse.move(SIZE.width / 2, SIZE.height / 2);
      await wait(page, 900);
      await steps(page);
      if (at.length !== want.length)
        throw new Error(`said ${at.length} of its ${want.length} captions`);
      const now = (Date.now() - began) / 1000 - from;
      await wait(page, Math.max(1500, (ready - now) * 1000 + 1200));
    } catch (e) {
      ok = false;
      failed = true;
      check(false, `${task} (${lang}): ${e.message.split("\n")[0]}`);
      await page.screenshot({ path: join(RAW, `${task}.${lang}-failed.png`) }).catch(() => {});
      console.log(`    (what the screen showed: ${join(RAW, `${task}.${lang}-failed.png`)})`);
    }
    const raw = await page.video().path();
    await ctx.close();
    if (!ok) continue;
    check(ticked(who, task), `${task} (${lang}): ticked in ${who}'s practice`);
    const out = join(OUT, `${task}.${lang}.webm`);
    execFileSync("ffmpeg", [
      ...["-y", "-loglevel", "error", "-i", raw, "-ss", from.toFixed(2)],
      ...["-c:v", "libvpx-vp9", "-b:v", "0", "-crf", "40", "-an", "-r", "24"],
      ...["-deadline", "good", "-cpu-used", "5", "-threads", "4"],
      ...["-vf", "scale=1024:-2", "-row-mt", "1", out],
    ]);
    const seconds =
      Math.round(
        Number(
          execFileSync("ffprobe", [
            ...["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", out],
          ]).toString(),
        ) * 10,
      ) / 10;
    const kb = Math.round(statSync(out).size / 1024);
    check(seconds >= 5 && kb < 2048, `${task} (${lang}): ${seconds} s, ${kb} KB, in ${out}`);
    (timings[task] ??= {})[lang] = { seconds, at };
    writeFileSync(TIMINGS, JSON.stringify(timings, null, 2) + "\n");
    made.push({ task, lang, seconds, kb });
  }
  LANG = "en";
}

/** The till's parts, found the same way in every language. */
const tab = (page, english) => page.getByRole("tab", { name: Lx(english) });
const tile = (page, name) => page.locator(`.product-tile[data-name="${name}"]`);
const size = (page, name) => page.locator(`.variant-btn[data-size="${name}"]`);
const button = (scope, english, exact = false) =>
  scope.getByRole("button", { name: exact ? Lx(english) : Lre(english) });
const pay = (page, how) => page.getByRole("button", { name: Lre(how) }).first();
const recorded = (page) => page.getByText(L("Sale recorded")).first().waitFor({ timeout: 15000 });
/** A size chosen, then added if the sheet asks for it. */
async function addSize(page, name) {
  await tap(page, size(page, name));
  const add = page.locator(".options-sheet button.btn-primary, .modal button.btn-primary").filter({
    hasText: L("Add"),
  });
  if (
    await add
      .first()
      .isVisible()
      .catch(() => false)
  )
    await tap(page, add.first());
}
/** The practice drawer opened, as counting it would find (prep, not filmed). */
function openDrawer(who, counted = holds(who)) {
  const { branch } = cafe(who);
  practising(
    who,
    `select open_cash_session(${counted}, null, null, '${branch}', gen_random_uuid())`,
  );
}

// -------------------------------------------------------------- the till (a cashier)
await record("open_drawer", "cashier", "/pos", async (page) => {
  await page.say("A sale in cash goes into an open drawer.");
  await tap(page, tab(page, "Menu"));
  await tap(page, tile(page, "Espresso"));
  await tap(page, pay(page, "Cash"));
  const drawer = page.getByTestId("drawer-panel");
  await drawer.waitFor({ timeout: 10000 });
  await page.say("Paid in cash with the drawer shut, the till asks you to open it first.");
  await wait(page, 1500);
  await tap(page, button(drawer, "Open the drawer", true));
  await page.say("Count the cash in the drawer, and type what you counted.");
  await type(page, drawer.getByLabel(L("Cash counted"), { exact: true }), holds("cashier"));
  await tap(page, button(drawer, "Open the drawer", true));
  await drawer.getByTestId("drawer-answer").waitFor({ timeout: 15000 });
  await page.say("Open the drawer: cash sales go into it now.");
});

await record("sell_card", "cashier", "/pos", async (page) => {
  await page.say("Press Menu, and tap Latte.");
  await tap(page, tab(page, "Menu"));
  await tap(page, tile(page, "Latte"));
  await addSize(page, "Large");
  await page.say("Tapped the wrong size? Take the line off with −.");
  await tap(page, page.locator(`button[aria-label^="${Ls("One less")} "]`).first());
  await page.say("Choose Small, twice: two small lattes.");
  for (let i = 0; i < 2; i++) {
    await tap(page, tile(page, "Latte"));
    await addSize(page, "Small");
  }
  await page.say("Press Card, and confirm. The sale is recorded.");
  await tap(page, pay(page, "Card"));
  await tap(page, page.locator(".pay-confirm"));
  await recorded(page);
});

await record(
  "sell_cash",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Tap Espresso, then Cash.");
    await tap(page, tab(page, "Menu"));
    await tap(page, tile(page, "Espresso"));
    await tap(page, pay(page, "Cash"));
    await page.say("Type what the customer gave you: the till shows the change to give.");
    await type(page, page.locator("#cash-received"), "5000");
    await page.locator(".pay-modal .change-amt").waitFor({ timeout: 10000 });
    await wait(page, 1500);
    await page.say("Confirm, and give the change. The sale is recorded.");
    await tap(page, page.locator(".pay-confirm"));
    await recorded(page);
  },
  async () => openDrawer("cashier"),
);

await record("discount", "cashier", "/pos", async (page) => {
  await page.say("Add what the customer is buying, then press Discount.");
  await tap(page, tab(page, "Menu"));
  await tap(page, tile(page, "Espresso"));
  await tap(page, tile(page, "Croissant"));
  await tap(page, tile(page, "Water"));
  await tap(
    page,
    page.getByRole("button", {
      name: new RegExp(`^＋\\s*(?:${said("Discount").map(escape).join("|")})`),
    }),
  );
  await type(page, page.getByLabel(L("Discount as a percentage")), "20");
  await choose(page, page.getByLabel(L("Why?")), "regular");
  const ask = page.getByTestId("discount-needs-approval");
  await ask.waitFor({ timeout: 10000 });
  await ask.scrollIntoViewIfNeeded();
  await ask.hover();
  await page.say("Over your limit, the till asks for a manager's approval.");
  await wait(page, 2500);
  await type(page, page.getByLabel(L("Discount as a percentage")), "10");
  await page.say("Within it: 10%, and say why.");
  await choose(page, page.getByLabel(L("Why?")), "regular");
  await wait(page, 800);
  await page.say("Pay. The discount and its reason are on the sale.");
  await tap(page, pay(page, "Card"));
  await tap(page, page.locator(".pay-confirm"));
  await recorded(page);
});

await record("table_bill", "cashier", "/pos", async (page) => {
  await page.say("Tap the table, and add what they ordered.");
  const table = page.locator(".table-tile", { hasText: "Table 1" });
  await tap(page, table);
  await tap(page, tile(page, "Latte"));
  await addSize(page, "Large");
  await tap(page, tile(page, "Croissant"));
  await page.say("Save: the bill waits on its table.");
  await tap(page, button(page, "Save"));
  await page
    .getByText(new RegExp(`— (?:${said("saved").map(escape).join("|")})`))
    .first()
    .waitFor({ timeout: 15000 });
  await wait(page, 1200);
  await page.say("When they are ready to pay, tap the table again.");
  await tap(page, table);
  await page.say("Take payment. The table is free again.");
  await tap(page, pay(page, "Card"));
  await tap(page, page.locator(".pay-confirm"));
  await recorded(page);
});

await record(
  "close_drawer",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("At the end of the shift, open the drawer panel.");
    await tap(page, page.getByTestId("drawer-button"));
    const drawer = page.getByTestId("drawer-panel");
    await drawer.getByTestId("drawer-open").waitFor({ timeout: 10000 });
    await page.say("Bills still open? Take payment for them, or cancel them, before counting.");
    await wait(page, 1500);
    await page.say("Count the cash in the drawer, and type what you counted.");
    await tap(page, button(drawer, "Close the drawer", true));
    await type(page, drawer.getByLabel(L("Cash counted"), { exact: true }), holds("cashier"));
    await page.say("Close the drawer. Any difference goes to the manager.");
    await tap(page, button(drawer, "Close the drawer", true));
    await drawer.getByTestId("drawer-answer").waitFor({ timeout: 15000 });
  },
  async () => openDrawer("cashier"),
);

// -------------------------------------------------------------- stock (a barista, a counter)
await record("waste", "barista", "/inventory", async (page) => {
  const form = page.getByTestId("record-loss");
  await form.waitFor({ timeout: 10000 });
  await page.say("Something spoilt or dropped: choose the kind of loss, and the item.");
  await choose(page, form.getByLabel(L("What kind of loss")), "damaged");
  const { biz } = cafe("barista");
  const croissant = last(`select id from item where business_id = '${biz}' and name = 'Croissant'`);
  await choose(page, form.getByLabel(L("Item")).first(), croissant);
  await page.say("Type how much was lost, and why.");
  await type(page, form.getByLabel(L("Quantity lost")), "1");
  await type(
    page,
    form.getByLabel(L("Why (required)")),
    T({ en: "Dropped on the floor", ar: "سقط على الأرض", ckb: "کەوتە سەر زەوی" }),
  );
  await page.say("Record the loss. A big one waits for a manager's approval.");
  await tap(page, button(form, "Record the loss", true));
  await form
    .getByText(
      Lany(
        "Recorded, approved by {name} — {value} written off (journal {journal}).",
        "Recorded — {value} written off (journal {journal}).",
        "Recorded (journal {journal}).",
      ),
    )
    .first()
    .waitFor({ timeout: 15000 });
});

await record("batch", "barista", "/production", async (page) => {
  const form = page.locator(".pr-record");
  await form.waitFor({ timeout: 10000 });
  await page.say("Choose what you made, and how many batches.");
  const { biz } = cafe("barista");
  const base = last(`select id from recipe where business_id = '${biz}' and name = 'Vanilla base'`);
  await choose(page, form.getByLabel(L("What did you make")), base);
  await type(page, form.getByLabel(L("Batches")), "1");
  await wait(page, 1200);
  await page.say("Record the batch: what it used comes off the stock, and what it made goes in.");
  await tap(page, button(form, "Record batch", true));
  await page
    .getByText(
      Lany(
        "Recorded as batch {no}: {made} of {output} into stock.",
        "Recorded as batch {no}: {made} of {output} into stock. The ingredients cost {amount}.",
      ),
    )
    .first()
    .waitFor({ timeout: 15000 });
});

// Omar's count waits for review in the kitchen: the counter counts the branch.
await record("count", "counter", "/count", async (page) => {
  const { biz, branch } = cafe("counter");
  await page.say("Start the count.");
  await tap(page, button(page, "Start count", true));
  await page.getByText(L("Your count")).first().waitFor({ timeout: 15000 });
  await wait(page, 800);
  await page.say("Type what you find on the shelf, item by item.");
  const inputs = page.locator("input[data-item]");
  const n = await inputs.count();
  for (let i = 0; i < n; i++) {
    const item = await inputs.nth(i).getAttribute("data-item");
    const qty = last(`select coalesce(trim_scale(p.qty), 0)
                        from item_position('${biz}', '${item}', '${branch}') p`);
    await type(page, inputs.nth(i), qty || "0");
    await inputs.nth(i).blur();
  }
  await page.say("Every item counted: submit it. A manager reviews it.");
  await tap(page, button(page, "Submit count", true));
  await page
    .locator("tbody tr", {
      hasText: new RegExp(
        `${escape("Practice branch")}|${escape(named("location", "Practice branch"))}`,
      ),
    })
    .filter({ hasText: L("Waiting for review") })
    .waitFor({ timeout: 15000 });
});

// -------------------------------------------------------------- a manager
/** A sale by card in the manager's practice café (prep, not filmed). */
function managerSale() {
  const { biz } = cafe("manager");
  const lines = JSON.stringify([
    { variant_id: variant(biz, "Latte", "Small"), qty: 1 },
    { variant_id: variant(biz, "Croissant", "Each"), qty: 1 },
  ]);
  return practising(
    "manager",
    `select record_sale(gen_random_uuid(), 'dine_in', 'card', '${lines}') ->> 'order_id'`,
  );
}
let sale = "";
const orderRow = (page) => page.locator("tbody tr", { hasText: sale.slice(0, 8) });

await record(
  "refund",
  "manager",
  "/orders",
  async (page) => {
    await page.say("Find the sale, and press Refund.");
    await tap(page, button(orderRow(page), "Refund", true));
    const dialog = page.getByTestId("refund-dialog");
    await dialog.waitFor({ timeout: 10000 });
    await page.say("Say how many of each come back, and why.");
    const qty = dialog.locator("input[inputmode]");
    await type(page, qty.nth(0), "0");
    await type(page, qty.nth(1), "1");
    await choose(page, dialog.getByLabel(L("Why refund it?")), "quality");
    await page.say("Confirm: the money goes back the way it was paid.");
    await tap(page, button(dialog, "Confirm refund", true));
    await dialog.getByTestId("refund-answer").waitFor({ timeout: 15000 });
  },
  async (page) => {
    sale = managerSale();
    await page.reload();
    await page.waitForLoadState("networkidle");
  },
);

await record(
  "void",
  "manager",
  "/orders",
  async (page) => {
    await page.say("Find the sale, and press Void.");
    await tap(page, button(orderRow(page), "Void", true));
    const fix = page.getByTestId("order-correction");
    await wait(page, 500);
    await page.say("Choose why it is voided: a void needs a reason.");
    await choose(page, fix.getByLabel(L("Why void it?")), "rang_twice");
    await page.say("Confirm: the sale is cancelled, and what it took from stock comes back.");
    await tap(page, button(fix, "Confirm void", true));
    // Voided: the message, or the sale's row saying so once the list is fresh.
    await page
      .getByText(Lre("Voided (journal {no})."))
      .or(orderRow(page).getByText(L("Voided")))
      .first()
      .waitFor({ timeout: 15000 });
  },
  async (page) => {
    sale = managerSale();
    await page.reload();
    await page.waitForLoadState("networkidle");
  },
);

await record("approve_count", "manager", "/count", async (page) => {
  // Omar's count is the kitchen's.
  const { kitchen } = cafe("manager");
  await page.say("Choose the place, and open the count waiting for review.");
  await choose(page, page.getByTestId("place-choice"), kitchen);
  await page.waitForLoadState("networkidle");
  await wait(page, 600);
  await tap(page, page.getByRole("link", { name: L("Review") }).first());
  await page
    .getByTestId("count-review")
    .or(page.getByText(Lre("Review — count of {when} by {who}")))
    .first()
    .waitFor({ timeout: 15000 });
  await wait(page, 800);
  await page.say("Check what is short or over.");
  const short = page.locator("tr", { hasText: named("item", "Coffee beans") }).first();
  await short.scrollIntoViewIfNeeded().catch(() => {});
  await short.hover().catch(() => {});
  await wait(page, 1500);
  await page.say(
    "Approve it: the stock is corrected. A count is approved by someone other than who counted it.",
  );
  await tap(page, button(page, "Approve and post variances", true));
  await button(page, "Approve and post variances", true).waitFor({
    state: "detached",
    timeout: 15000,
  });
  await page
    .locator("tbody tr", { hasText: "Omar (practice)" })
    .filter({ hasText: L("Approved") })
    .first()
    .waitFor({ timeout: 15000 });
});

/** An order over the manager's limit, waiting for the owner (prep, not filmed). */
function bigOrder() {
  const { biz } = cafe("manager");
  const beans = last(`select id from item where business_id = '${biz}' and name = 'Coffee beans'`);
  const sup = last(
    `select id from supplier where business_id = '${biz}' and name = 'Practice supplier'`,
  );
  practising(
    "manager",
    `select save_po(null, '${sup}', '[{"item_id":"${beans}","qty":30,"unit_code":"kg","unit_price":10000}]'::jsonb)`,
  );
}

await record(
  "order",
  "manager",
  "/purchasing",
  async (page) => {
    const panel = page.getByTestId("po-panel");
    const { biz } = cafe("manager");
    await page.say("New order: choose the supplier, and what you need.");
    await tap(page, button(panel, "New order", true));
    const form = page.getByTestId("po-form");
    const sup = last(
      `select id from supplier where business_id = '${biz}' and name = 'Practice supplier'`,
    );
    await choose(page, form.getByLabel(L("Supplier"), { exact: true }), sup);
    const line = form.getByTestId("po-line").nth(0);
    const beans = last(
      `select id from item where business_id = '${biz}' and name = 'Coffee beans'`,
    );
    await choose(page, line.getByLabel(L("Item"), { exact: true }), beans);
    await type(page, line.getByLabel(L("Quantity"), { exact: true }), "2");
    await choose(page, line.getByLabel(L("Unit"), { exact: true }), "kg");
    await type(page, line.getByLabel(L("Price per unit"), { exact: true }), "20000");
    await page.say(
      "Save the draft, then approve it. Over your limit, someone whose limit covers it approves it.",
    );
    await tap(page, button(form, "Save the draft", true));
    await panel
      .getByText(Lre("Order {no} saved as a draft: {total}. A manager approves it next."))
      .first()
      .waitFor({ timeout: 15000 });
    const big = last(`select min(po_no) from purchase_order where business_id = '${biz}'`);
    const over = page.locator(`[data-testid="po-row"][data-po="${big}"]`);
    await over.scrollIntoViewIfNeeded();
    await over.hover();
    await wait(page, 1800);
    const no = last(`select max(po_no) from purchase_order where business_id = '${biz}'`);
    const row = page.locator(`[data-testid="po-row"][data-po="${no}"]`);
    await tap(page, button(row, "Approve", true));
    await row.getByText(Lre("Order {no} approved.")).waitFor({ timeout: 15000 });
    await page.say("Mark it as sent when the supplier has it.");
    await tap(page, button(row, "Mark as sent", true));
    await row.getByText(Lre("Order {no} marked as sent to the supplier.")).waitFor({
      timeout: 15000,
    });
  },
  async (page) => {
    bigOrder();
    await page.reload();
    await page.waitForLoadState("networkidle");
  },
);

/** An order sent to the supplier, to receive (prep, not filmed). */
function sentOrder() {
  const { biz } = cafe("manager");
  const beans = last(`select id from item where business_id = '${biz}' and name = 'Coffee beans'`);
  const sup = last(
    `select id from supplier where business_id = '${biz}' and name = 'Practice supplier'`,
  );
  const po = practising(
    "manager",
    `select save_po(null, '${sup}', '[{"item_id":"${beans}","qty":2,"unit_code":"kg","unit_price":20000}]'::jsonb) ->> 'po_id'`,
  );
  practising("manager", `select approve_po('${po}'); select send_po('${po}')`);
  return po;
}
let po = "";

await record(
  "receive",
  "manager",
  "/purchasing",
  async (page) => {
    const form = page.getByTestId("receive");
    await page.say("Choose the order the supplier delivered: what it said is filled in.");
    await choose(page, form.getByTestId("receive-order"), po);
    await form.getByTestId("receive-line").first().hover();
    await wait(page, 1500);
    await page.say("Check the quantities and the prices, then receive the goods.");
    await tap(page, button(form, "Receive goods", true));
    const ask = page.getByTestId("price-check");
    const said = form.getByText(
      Lany(
        "Receipt {no} — {value} into stock, awaiting its bill.",
        "Receipt {no} — {value} into stock against order {po}, awaiting its bill.",
      ),
    );
    await ask.or(said).first().waitFor({ timeout: 15000 });
    await page.say("A price far from the usual one is checked with you first.");
    if (await ask.isVisible()) {
      await wait(page, 1500);
      await tap(page, ask.locator("button.btn-primary"));
      await said.first().waitFor({ timeout: 15000 });
    }
  },
  async (page) => {
    po = sentOrder();
    await page.reload();
    await page.waitForLoadState("networkidle");
  },
);

await record("transfer", "manager", "/inventory/transfers", async (page) => {
  const { biz, branch, kitchen } = cafe("manager");
  const form = page.getByTestId("send-transfer");
  await page.say("Choose where the stock comes from, and where it goes.");
  await choose(page, form.getByTestId("transfer-from"), kitchen);
  await choose(page, form.getByTestId("transfer-to"), branch);
  await page.say("Add the item, and how much.");
  const line = form.getByTestId("transfer-line").nth(0);
  const beans = last(`select id from item where business_id = '${biz}' and name = 'Coffee beans'`);
  await choose(page, line.getByLabel(L("Item")), beans);
  await type(page, line.getByLabel(L("Quantity")), "1");
  await choose(page, line.getByLabel(L("Unit")), "kg");
  await page.say("Send it. The other place receives it when it arrives.");
  await tap(page, form.getByTestId("transfer-send"));
  await form
    .getByText(Lre("Transfer {no} is on its way to {to}: {value}."))
    .first()
    .waitFor({ timeout: 15000 });
});

await record("expense", "manager", "/expenses", async (page) => {
  await page.say("Describe the expense, and type the amount.");
  await type(
    page,
    page.getByTestId("expense-what").or(page.locator("input[placeholder]").first()).first(),
    T({ en: "Generator fuel", ar: "وقود المولدة", ckb: "سووتەمەنیی مۆلیدە" }),
  );
  await type(page, page.locator("input.amt").first(), "25000");
  await page.say("Choose where it was paid from. The account is suggested from the words.");
  await choose(page, page.getByLabel(L("Paid from"), { exact: true }), "bank");
  await choose(page, page.getByLabel(L("Account"), { exact: true }), "6200");
  await wait(page, 1200);
  await page.say("Post the expense.");
  await tap(page, button(page, "Post expense", true));
  await page
    .getByText(Lre("Posted to {account} {name} (journal {no})."))
    .first()
    .waitFor({ timeout: 15000 });
});

await record("reports", "manager", "/reports", async (page) => {
  await page.say("Reports: the sales, the week, the month.");
  for (const [id, path] of [
    ["to-analysis", "/reports/sales"],
    ["to-week", "/reports/week"],
    ["to-month", "/reports/month"],
  ]) {
    await tap(page, page.getByTestId(id), 0);
    await page.waitForURL((u) => u.pathname === path, { timeout: 15000 });
    await page.waitForLoadState("networkidle");
    if (path === "/reports/week")
      await page.say("Each opens with the latest figures. Choose other dates at the top.");
    await wait(page, 2200);
    if (path !== "/reports/month") {
      await page.goBack();
      await page.waitForLoadState("networkidle");
      await wait(page, 800);
    }
  }
});

// -------------------------------------------------------------- the owner
await record("price", "owner", "/products", async (page) => {
  await page.say("Open the product, then Sizes & prices.");
  await tap(page, page.locator('[data-testid="product-card"][data-name="Espresso"] > button'));
  const panel = page.getByTestId("product-panel");
  await panel.waitFor({ timeout: 10000 });
  await tap(page, panel.getByRole("tab", { name: L("Sizes & prices"), exact: true }));
  await page.say("Change a price, for each way of selling it.");
  await tap(page, button(panel, "Change a price…", true));
  for (const channel of ["dine_in", "takeaway"]) {
    await choose(
      page,
      panel.locator("label", { hasText: Lre("Channel") }).locator("select"),
      channel,
    );
    await type(page, panel.locator("label", { hasText: L("New price") }).locator("input"), "2500");
    await tap(page, button(panel, "Set price", true), 1200);
  }
  await page.say("The new price is on the till at once.");
});

// -------------------------------------------------------------- a restaurant, a supplier
/** As the owner of the real café: a part on or off, or its type (around a recording). */
const asOwner = (q) => last(`select test.act_as('owner@example.com'); ${q}`);
const restaurant = {
  before: () =>
    asOwner(`select set_business_part('kitchen', true, 'The tutorials are recorded');
             select set_business_part('reservations', true, 'The tutorials are recorded')`),
  after: () =>
    asOwner(`select set_business_part('kitchen', false, 'The tutorials are recorded');
             select set_business_part('reservations', false, 'The tutorials are recorded')`),
};
const supplier = {
  before: () => asOwner(`select set_business_type('bakery', 'The tutorials are recorded')`),
  after: () => asOwner(`select set_business_type('cafe', 'The tutorials are recorded')`),
};

await record(
  "kitchen_send",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Tap the table, and add what they ordered.");
    const table = page.locator(".table-tile", { hasText: "Table 2" });
    await tap(page, table);
    await tap(page, tile(page, "Croissant"));
    await tap(page, tile(page, "Espresso"));
    await page.say("Save the bill: what is new goes to the kitchen's screen by itself.");
    await tap(page, button(page, "Save"));
    await page
      .getByText(new RegExp(`— (?:${said("saved").map(escape).join("|")})`))
      .first()
      .waitFor({ timeout: 15000 });
    await wait(page, 1200);
    await page.goto(`${BASE}/kitchen`);
    await page.waitForLoadState("networkidle");
    const ticket = page.locator('[data-testid="kitchen-ticket"]').first();
    await ticket.waitFor({ timeout: 15000 });
    await ticket.hover();
    await page.say("On the kitchen's screen, it waits to be made.");
  },
  undefined,
  restaurant,
);

await record(
  "reservation",
  "cashier",
  "/reservations",
  async (page) => {
    await page.say("A party, and no table free: type the name, and how many they are.");
    await type(page, page.getByTestId("booking-name"), T({ en: "Lana", ar: "لانا", ckb: "لانە" }));
    await type(page, page.getByTestId("booking-party"), "3");
    await page.say("Add them to the waiting list, or book them for a time later.");
    await tap(page, page.getByTestId("booking-wait"));
    const row = page.locator('[data-testid="booking-row"]').first();
    await row.waitFor({ timeout: 10000 });
    await page.say("When a table is free, seat them.");
    await tap(page, row.getByTestId("booking-seat"));
    await wait(page, 1200);
  },
  undefined,
  restaurant,
);

/** A choice of a list made by the words of an option. */
async function pick(page, sel, text) {
  const v = await sel.locator("option", { hasText: text }).first().getAttribute("value");
  await choose(page, sel, v);
}

await record(
  "quote",
  "manager",
  "/wholesale",
  async (page) => {
    await page.say("Choose the customer on account, and what they want.");
    await pick(page, page.getByTestId("quote-customer").first(), "Hotel Lana");
    const { biz } = cafe("manager");
    await choose(page, page.getByTestId("quote-size").first(), variant(biz, "Croissant", "Each"));
    await type(page, page.getByTestId("quote-qty").first(), "20");
    await page.say("Save the quote, then mark it accepted when they agree.");
    await tap(page, page.getByTestId("quote-save"));
    const row = page.locator('[data-testid="quote-row"]').first();
    await row.waitFor({ timeout: 10000 });
    await tap(page, row.getByTestId("quote-accept"));
    await wait(page, 1000);
    await page.say("Invoice it: they owe it at the prices quoted.");
    await tap(page, page.locator('[data-testid="quote-row"]').first().getByTestId("quote-invoice"));
    await wait(page, 1500);
  },
  undefined,
  supplier,
);

/** An invoice for the hotel, from a quote (prep, not filmed). */
function hotelInvoice() {
  const { biz } = cafe("manager");
  const cust = last(
    `select id from customer where business_id = '${biz}' and full_name = 'Hotel Lana (practice)'`,
  );
  const lines = JSON.stringify([{ variant_id: variant(biz, "Croissant", "Each"), qty: 20 }]);
  const q = practising("manager", `select save_quote(null, '${cust}', '${lines}') ->> 'id'`);
  practising(
    "manager",
    `select set_quote_status('${q}', 'accepted'); select quote_to_invoice('${q}', gen_random_uuid())`,
  );
}

await record(
  "delivery_note",
  "manager",
  "/wholesale",
  async (page) => {
    await page.say("Choose the invoice, and who drives it.");
    await pick(page, page.getByTestId("delivery-invoice").first(), "Hotel Lana");
    await type(
      page,
      page.getByTestId("delivery-driver"),
      T({ en: "Hama", ar: "حمه", ckb: "حەمە" }),
    );
    await page.say("Make the delivery note, and mark it out with the driver.");
    await tap(page, page.getByTestId("delivery-make"));
    const dn = page.locator('[data-testid="delivery-row"]').first();
    await dn.waitFor({ timeout: 10000 });
    await tap(page, dn.getByTestId("delivery-out"));
    await wait(page, 1200);
    await page.say("When it arrives, type who signed for it: it is delivered.");
    const row = page.locator('[data-testid="delivery-row"]').first();
    await type(
      page,
      row.getByTestId("delivery-signer"),
      T({ en: "Reception", ar: "الاستقبال", ckb: "پێشوازی" }),
    );
    await tap(page, row.getByTestId("delivery-done"));
    await wait(page, 1500);
  },
  async () => hotelInvoice(),
  supplier,
);

// -------------------------------------------------------------- more of the till (0125)
/** What the customer is buying, on the quick sale. */
async function espressoAndCroissant(page) {
  await tap(page, tab(page, "Menu"));
  await tap(page, tile(page, "Espresso"));
  await tap(page, tile(page, "Croissant"));
}
const payModal = (page) => page.locator(".pay-modal");

await record(
  "split_pay",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Add what they are buying, and open the pay screen.");
    await espressoAndCroissant(page);
    await tap(page, pay(page, "Card"));
    await page.say("Press Split: take part in cash, and the rest by card.");
    await tap(page, page.getByTestId("pay-split"));
    // The first payment is by card; the last, in cash, takes what is left.
    const rows = page.getByTestId("split-row");
    await type(page, rows.nth(0).locator("input").first(), "3000");
    await wait(page, 1200);
    await page.say("The payments add up to the total: confirm.");
    await tap(page, page.locator(".pay-confirm"));
    await recorded(page);
  },
  async () => openDrawer("cashier"),
);

await record(
  "dollars",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Add what they are buying, and open the pay screen.");
    await espressoAndCroissant(page);
    await tap(page, pay(page, "Cash"));
    await page.say("Press Dollars, and type today's rate and the dollars handed over.");
    await tap(page, page.getByTestId("pay-usd"));
    await type(page, page.locator("#usd-rate"), "1700");
    await page.getByTestId("usd-rate-far").waitFor({ timeout: 10000 });
    await page.getByTestId("usd-rate-far").hover();
    await page.say("A rate far from the manager's needs a manager's approval.");
    await wait(page, 1500);
    await type(page, page.locator("#usd-rate"), "1500");
    await type(page, page.locator("#usd-received"), "5");
    await page.getByTestId("usd-change").waitFor({ timeout: 10000 });
    await page.say("Confirm, and give the change in dinars.");
    await tap(page, page.locator(".pay-confirm"));
    await recorded(page);
  },
  async () => openDrawer("cashier", 50000),
);

await record("loyalty", "cashier", "/pos", async (page) => {
  await page.say("Press Customer, and find them by name or phone.");
  await tap(page, button(page, "Customer", true));
  const dialog = page.getByTestId("customer-dialog");
  await type(page, dialog.getByTestId("customer-phone"), "07500000000");
  await tap(page, dialog.getByTestId("customer-find"));
  await dialog.getByTestId("customer-found").waitFor({ timeout: 10000 });
  await tap(page, dialog.getByTestId("customer-choose"));
  await page.say("Sell as usual: the points are added to them.");
  await espressoAndCroissant(page);
  await tap(page, pay(page, "Card"));
  await tap(page, page.locator(".pay-confirm"));
  await recorded(page);
});

await record("service_tip", "cashier", "/pos", async (page) => {
  await espressoAndCroissant(page);
  await tap(page, pay(page, "Card"));
  await page.say("On the pay screen, type the tip the customer leaves.");
  await type(page, page.getByTestId("pay-tip"), "1000");
  await page.say("Confirm. The tips are shared out with the pay.");
  await tap(page, page.locator(".pay-confirm"));
  await recorded(page);
});

/** The café uses a meal deal, so the tutorial is shown (around a recording). */
const withDeal = {
  before: () =>
    sql(`insert into deal (id, business_id, name, is_active)
         values ('d0000000-0000-0000-0000-00000000dea1', '00000000-0000-0000-0000-0000000000b1',
                 'Tutorial deal', true) on conflict do nothing`),
  after: () => sql(`delete from deal where id = 'd0000000-0000-0000-0000-00000000dea1'`),
};

await record(
  "deal_sale",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Tap the deal, and choose what goes in each place.");
    await tap(page, tab(page, "Menu"));
    const deal = page.locator(".product-tile, .deal-tile", {
      hasText: named("deal", "Coffee and croissant"),
    });
    await tap(page, deal.first());
    const sheet = page.locator(".modal, .options-sheet").last();
    for (const b of await sheet.locator(".variant-btn").all()) await tap(page, b);
    const add = sheet.locator("button.btn-primary");
    if (
      await add
        .first()
        .isVisible()
        .catch(() => false)
    )
      await tap(page, add.first());
    await page.say("It is one line at the deal's price: take payment.");
    await tap(page, pay(page, "Card"));
    await tap(page, page.locator(".pay-confirm"));
    await recorded(page);
  },
  undefined,
  withDeal,
);

const restaurantCourses = {
  before: () =>
    asOwner(`select set_business_part('kitchen', true, 'The tutorials are recorded');
             select set_business_part('courses', true, 'The tutorials are recorded')`),
  after: () =>
    asOwner(`select set_business_part('kitchen', false, 'The tutorials are recorded');
             select set_business_part('courses', false, 'The tutorials are recorded')`),
};

/** A table's order sent to the practice kitchen (prep, not filmed). */
function kitchenOrder(who) {
  const { biz, branch } = cafe(who);
  const table = last(
    `select id from dining_table where business_id = '${biz}' order by name limit 1`,
  );
  const lines = JSON.stringify([{ variant_id: variant(biz, "Croissant", "Each"), qty: 2 }]);
  const tabId = practising(
    who,
    `select open_tab('dine_in', '${table}', null, '${branch}', '${lines}') ->> 'tab_id'`,
  );
  practising(who, `select send_tab_to_kitchen('${tabId}')`);
}

await record(
  "kitchen_screen",
  "cashier",
  "/kitchen",
  async (page) => {
    const ticket = page.locator('[data-testid="kitchen-ticket"]').first();
    await ticket.waitFor({ timeout: 15000 });
    await ticket.hover();
    await page.say("New orders come in at the top, station by station.");
    await wait(page, 1200);
    await page.say("Made: mark it ready. Gone out: mark it done.");
    await tap(page, ticket.getByTestId("ticket-ready"));
    const ready = page.locator('[data-testid="kitchen-ticket"][data-status="ready"]').first();
    await ready.waitFor({ timeout: 10000 });
    await tap(page, ready.getByTestId("ticket-done"));
    await wait(page, 1200);
  },
  async () => kitchenOrder("cashier"),
  restaurantCourses,
);

await record(
  "courses",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Give each line its course and seat.");
    await tap(page, page.locator(".table-tile", { hasText: "Table 1" }));
    await tap(page, tile(page, "Croissant"));
    await tap(page, tile(page, "Espresso"));
    // Each line's note opens its course and seat.
    for (const [i, course] of [
      [0, "1"],
      [1, "2"],
    ]) {
      await tap(page, page.getByRole("button", { name: L("Add a note") }).nth(i));
      await choose(page, page.getByLabel(L("Course")).first(), course);
      await choose(page, page.getByLabel(L("Seat")).first(), "1");
      await tap(page, button(page, "OK", true));
    }
    await page.say("Send course 1: only the starters go to the kitchen.");
    await tap(page, page.getByRole("button", { name: Lre("Send course {n}") }).first());
    await wait(page, 1500);
    await page.say("When they are ready, send course 2.");
    await tap(page, page.getByRole("button", { name: Lre("Send course {n}") }).first());
    await wait(page, 1500);
  },
  undefined,
  restaurantCourses,
);

/** Two tables with a bill each (prep, not filmed). */
function twoBills(who) {
  const { biz, branch } = cafe(who);
  for (const [name, product, size] of [
    ["Table 1", "Latte", "Small"],
    ["Table 2", "Croissant", "Each"],
  ]) {
    const table = last(
      `select id from dining_table where business_id = '${biz}' and name = '${name}'`,
    );
    const lines = JSON.stringify([{ variant_id: variant(biz, product, size), qty: 1 }]);
    practising(who, `select open_tab('dine_in', '${table}', null, '${branch}', '${lines}')`);
  }
}

await record(
  "join_bills",
  "cashier",
  "/pos",
  async (page) => {
    await page.say("Open the table's bill, and press Join another bill.");
    await tap(page, page.locator(".table-tile", { hasText: "Table 1" }));
    await tap(page, button(page, "Join another bill"));
    const dialog = page.getByTestId("join-dialog");
    await dialog.waitFor({ timeout: 10000 });
    await page.say("Choose the other bill: it all becomes one bill.");
    await tap(page, dialog.getByTestId("join-choice").first());
    await wait(page, 1800);
    await page.say("A bill already printed is not joined: the customer has its total.");
  },
  async () => twoBills("cashier"),
);

await record(
  "preorder",
  "cashier",
  "/pos",
  async (page) => {
    await espressoAndCroissant(page);
    await page.say("Press Pre-orders, and add a new one.");
    await tap(page, button(page, "Pre-orders"));
    // With something on the bill, the dialog opens on a new pre-order.
    await page.getByTestId("preorder-form").waitFor({ timeout: 10000 });
    await page.say("The customer's name, what they want, and when they collect it.");
    await type(
      page,
      page.getByLabel(L("Whose order is it?")).first(),
      T({ en: "Shilan", ar: "شيلان", ckb: "شیلان" }),
    );
    await page
      .getByTestId("preorder-day")
      .hover()
      .catch(() => {});
    await wait(page, 1200);
    await page.say("Take the deposit: the rest is paid when they collect it.");
    await type(page, page.getByTestId("preorder-deposit"), "2000");
    await tap(page, page.getByTestId("preorder-take"));
    await page.getByTestId("preorder-row").first().waitFor({ timeout: 15000 });
  },
  async () => openDrawer("cashier"),
);

await record("customer_screen", "cashier", "/pos", async (page) => {
  await page.say("From the till's menu, open the customer's screen.");
  await espressoAndCroissant(page);
  await wait(page, 800);
  await page.goto(`${BASE}/pos/customer`);
  await page.waitForLoadState("networkidle");
  await page.say("On the second display, the customer sees what they are buying, and the total.");
  await wait(page, 2000);
});

await browser.close();
if (!failed) rmSync(RAW, { recursive: true, force: true });
if (made.length) {
  console.log("\n  For src/lib/help/videos.ts:");
  for (const m of made) console.log(`    ${m.task}: { seconds: ${m.seconds} },  // ${m.kb} KB`);
}
done("videos");
