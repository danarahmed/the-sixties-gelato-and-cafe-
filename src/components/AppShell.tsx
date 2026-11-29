"use client";

import { practiceSeenAction, stopPracticeAction } from "@/lib/actions/practice";
import { leaveSupportAction } from "@/lib/actions/support";
import { use, useState, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useT } from "@/lib/i18n/I18nProvider";
import type { Locale } from "@/lib/i18n/core";
import { NAV, activeHref, holdsAny, offered, splitMenu } from "@/lib/auth/routes";
import { BrandMark, Icon, type IconName } from "@/components/Icon";
import { TourMenuItem, TourRunner } from "@/components/Tour";
import { ProblemButton } from "@/components/ProblemButton";
import { HelpButton } from "@/components/HelpButton";
import { DeviceNote } from "@/components/DeviceNote";
import { FindAnything, type Screen } from "@/components/FindAnything";
import { getDictionary } from "@/lib/i18n/dictionaries";

/** Each screen's icon in the menu, beside its name. */
const NAV_ICONS: Record<string, IconName> = {
  "/today": "compass",
  "/dashboard": "dashboard",
  "/approvals": "check",
  "/sales": "sales",
  "/platforms": "platforms",
  "/customers": "customers",
  "/vendors": "vendors",
  "/expenses": "expenses",
  "/purchasing": "purchasing",
  "/payroll": "payroll",
  "/pos": "cone",
  "/start-of-day": "sun",
  "/end-of-day": "sunset",
  "/orders": "orders",
  "/products": "cup",
  "/inventory": "box",
  "/count": "count",
  "/inventory/usage": "usage",
  "/inventory/transfers": "transfers",
  "/production": "bowl",
  "/staff": "staff",
  "/kitchen": "bowl",
  "/reservations": "clock",
  "/wholesale": "receipt",
  "/journals": "book",
  "/accounting": "ledger",
  "/reports": "reports",
  "/audit": "shield",
  "/settings": "settings",
};

export interface ShellMember {
  name: string;
  businessName: string;
  permissions: string[];
  /** What waits for their approval (0088), counted beside Approvals. */
  approvals?: number;
  /** Practising (0096): a banner on every screen, so practice is never taken for real. */
  practice?: boolean;
  /** How paying stands (0109): said on every screen while it is not paid. */
  subscription?: { state: "active" | "grace" | "read_only" | "closed"; graceLeft: number | null };
  /** A system administrator looking as this business's read-only support (0109). */
  support?: boolean;
}

/** Paying and support (0109), said on every screen while they matter. */
function StandingBanner({ member }: { member: ShellMember }) {
  const { t } = useT();
  const state = member.subscription?.state ?? "active";
  if (member.support)
    return (
      <div className="practice-banner" role="status" data-testid="support-banner">
        <strong>{t("SUPPORT")}</strong>
        <span>
          {t("You are looking at {business} as its support: nothing can be changed.", {
            business: member.businessName,
          })}
        </span>
        <form action={leaveSupportAction}>
          <button type="submit" data-testid="support-leave">
            {t("Leave")}
          </button>
        </form>
      </div>
    );
  if (state === "active") return null;
  return (
    <div className="practice-banner" role="status" data-testid="payment-banner">
      <span>
        {state === "grace"
          ? t("The payment is due: {n} days left before the system only shows what is kept.", {
              n: member.subscription?.graceLeft ?? 0,
            })
          : state === "read_only"
            ? t("The payment is overdue: the system only shows what is kept until it is paid.")
            : t("This business is closed. Its owner can still download its data.")}
      </span>
      {state !== "grace" && (
        <a href="/settings/export" className="practice-banner-go" data-testid="payment-export">
          {t("Download all of the business's data")}
        </a>
      )}
    </div>
  );
}

/** Practice, said on every screen, with the way back. */
function PracticeBanner() {
  const { t } = useT();
  // The screen open now: a task that is only looked at is ticked by it (0125).
  const path = usePathname();
  useEffect(() => {
    void practiceSeenAction(path).catch(() => {});
  }, [path]);
  return (
    <div className="practice-banner" role="status" data-testid="practice-banner">
      <strong>{t("PRACTICE")}</strong>
      <span>{t("Nothing here is real: no money, no stock, nothing in the books.")}</span>
      <Link href="/practice" className="practice-banner-go">
        {t("Your practice tasks")}
      </Link>
      <form action={stopPracticeAction}>
        <button type="submit" data-testid="practice-stop">
          {t("Stop practising")}
        </button>
      </form>
    </div>
  );
}

/** Whether the browser is online, kept current. */
export function useOnline(): boolean {
  const [online, setOnline] = useState(true);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    setOnline(navigator.onLine);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);
  return online;
}

let pageWhole = false;
let pageLoaded: Promise<void> | null = null;

/**
 * The page's own scripts that have not run yet. The root layout notes each
 * one as it runs (`self.__ran`); a browser without that note waits for none.
 */
function scriptsToCome(): HTMLScriptElement[] {
  const ran = (self as { __ran?: WeakSet<Element> }).__ran;
  if (!ran) return [];
  return Array.from(document.scripts).filter((s) => s.src !== "" && !s.noModule && !ran.has(s));
}

/** Once the document has loaded and every script of the page has run. */
function wholePage(): Promise<void> {
  const parsed =
    document.readyState === "loading"
      ? new Promise<void>((done) =>
          document.addEventListener("DOMContentLoaded", () => done(), { once: true }),
        )
      : Promise.resolve();
  const arrived = parsed.then(() =>
    Promise.all(
      scriptsToCome().map(
        (s) =>
          new Promise<void>((done) => {
            s.addEventListener("load", () => done(), { once: true });
            s.addEventListener("error", () => done(), { once: true });
          }),
      ),
    ),
  );
  // Never held for good: a script that never says it ran lets the page hydrate anyway.
  const enough = new Promise<void>((done) => setTimeout(done, 5000));
  return Promise.race([arrived, enough])
    .then(() => new Promise<void>((done) => setTimeout(done)))
    .then(() => {
      pageWhole = true;
    });
}

/**
 * Holds hydration back, before the menu and the page, until the whole page
 * has arrived: its document, and the code of every part of it. A page's data
 * comes after its HTML, in scripts at its end, and a long page (the audit
 * trail's 500 changes) is still arriving when React starts to hydrate; a
 * part's code can come late too (through the service worker, or on a slow
 * connection). React paused at an element for a part not there yet, and when
 * it came hydrated that element again from the wrong place: a hydration error
 * (React's #418), the page thrown away and drawn again. Nothing is missing
 * once both have arrived, so the page is hydrated once, whole; a page all here
 * already is not held at all. The server and the browser both draw nothing.
 */
function WholePage() {
  if (typeof document === "undefined" || pageWhole) return null;
  if (document.readyState !== "loading" && scriptsToCome().length === 0) {
    pageWhole = true;
    return null;
  }
  pageLoaded ??= wholePage();
  use(pageLoaded);
  return null;
}

/**
 * The connection state, stated honestly: nothing is queued while offline, so
 * the banner says a sale cannot be recorded until the connection returns
 * (audit H-04 — the old banner promised a queue that did not exist).
 */
function OfflineBanner() {
  const { t } = useT();
  const online = useOnline();
  if (online) return null;
  return (
    <div className="offline-banner" role="alert">
      {t("common.offline")}
    </div>
  );
}

function Controls({ locale, theme }: { locale: Locale; theme: "light" | "dark" }) {
  const { t, languages } = useT();
  const [cur, setCur] = useState(theme);
  const online = useOnline();

  function changeLocale(next: string) {
    document.cookie = `locale=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }
  function toggleTheme() {
    const next = cur === "dark" ? "light" : "dark";
    setCur(next);
    document.documentElement.dataset.theme = next;
    document.cookie = `theme=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <span className={`badge conn ${online ? "ok" : "err"}`}>
        {online ? t("common.online") : t("common.offlineShort")}
      </span>
      <label className="muted" style={{ fontSize: ".85rem" }}>
        <span className="sr-only">{t("common.language")}</span>
        <select
          aria-label={t("common.language")}
          value={locale}
          onChange={(e) => changeLocale(e.target.value)}
          style={{
            width: "auto",
            minHeight: 40,
            borderRadius: 8,
            padding: "0 8px",
            background: "var(--surface)",
            color: "var(--text)",
            border: "1px solid var(--border)",
          }}
        >
          {languages.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </label>
      <button
        onClick={toggleTheme}
        aria-label={t("common.theme")}
        title={t("common.theme")}
        className="icon-only"
      >
        <Icon name={cur === "dark" ? "moon" : "sun"} />
      </button>
    </div>
  );
}

/** The reports' own pages, found by name from anywhere. */
const REPORT_PAGES: [string, string][] = [
  ["/reports/sales", "Sales analysis"],
  ["/reports/statements", "Balance sheet and cash flow"],
  ["/reports/cash-ahead", "Cash ahead"],
  ["/reports/stuck", "Where people get stuck"],
  ["/reports/week", "The week at a glance"],
  ["/reports/month", "The month at a glance"],
  ["/reports/menu", "Menu matrix"],
  ["/reports/prices", "Price watch"],
  ["/reports/staffing", "Staffed when busy?"],
  ["/reports/waste", "Waste by recipe"],
  ["/reports/stock", "Stock value on a day"],
];

export function AppShell({
  locale,
  theme,
  member,
  children,
}: {
  locale: Locale;
  theme: "light" | "dark";
  member: ShellMember | null;
  children: ReactNode;
}) {
  const { t } = useT();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  // More in the menu, opened or closed by hand; until then, open on one of its screens.
  const [moreChosen, setMoreChosen] = useState<boolean | null>(null);

  // Signed out (sign-in, setup): no navigation, nothing about the business.
  // Nor on the shop's code on a whole screen (0068), a tablet by the door that
  // anyone passing can touch: no menu, nothing of whoever is signed in.
  if (!member || pathname === "/clock/screen") {
    return (
      <div className="app-shell">
        <WholePage />
        <header className="topbar">
          <BrandMark />
          <span className="brand">{t("app.name")}</span>
          <span className="spacer" />
          <Controls locale={locale} theme={theme} />
        </header>
        <OfflineBanner />
        <main className="content" id="content" tabIndex={-1}>
          {children}
        </main>
      </div>
    );
  }

  // Only the screens this person's roles open. The database enforces the
  // same limits on every read and write; this just keeps the menu honest.
  const nav = NAV.filter((n) => offered(member.permissions, n));
  // The till takes the whole screen, and so does the clock (0068); the menu
  // opens from the ☰ button.
  const posMode =
    pathname === "/pos" ||
    pathname?.startsWith("/pos/") ||
    pathname === "/clock" ||
    pathname?.startsWith("/clock/");
  // Every screen this person may open, for Find anything: the menu's, the
  // reports' own pages, and their own.
  const english = getDictionary("en");
  const screens: Screen[] = [
    ...nav.map((n) => ({ href: n.href, label: t(n.key), english: english[n.key] ?? n.key })),
    ...(nav.some((n) => n.href === "/reports") ? REPORT_PAGES : []).map(([href, name]) => ({
      href,
      label: t(name),
      english: name,
    })),
    { href: "/account", label: t("nav.account"), english: english["nav.account"] ?? "My account" },
    { href: "/devices", label: t("Test your devices"), english: "Test your devices" },
  ];
  const lit = activeHref(
    pathname,
    nav.map((n) => n.href),
  );
  // Each person's daily screens first; the rest under More (the simplification round).
  const { daily, more } = splitMenu(member.permissions, nav);
  const inMore = more.some((n) => n.href === lit);
  const moreOpen = moreChosen ?? inMore;
  const navLink = (n: (typeof nav)[number]) => {
    const active = n.href === lit;
    return (
      <Link
        href={n.href}
        className={active ? "active" : ""}
        aria-current={active ? "page" : undefined}
      >
        {NAV_ICONS[n.href] && <Icon name={NAV_ICONS[n.href]!} size={18} />}
        {t(n.key)}
        {n.href === "/approvals" && (member.approvals ?? 0) > 0 && (
          <span className="nav-count" data-testid="approvals-count">
            {member.approvals}
          </span>
        )}
      </Link>
    );
  };

  return (
    <div
      className={`app-shell${posMode ? " pos-mode" : ""}${member.practice ? " practising" : ""}`}
    >
      {/* The first place the keyboard reaches: past the menu, to the page (AL). */}
      <a href="#content" className="skip-link">
        {t("Skip to the content")}
      </a>
      <WholePage />
      <header className="topbar">
        <button
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={t("Menu")}
          aria-expanded={menuOpen}
          aria-controls="sidenav"
          style={{ minWidth: 44 }}
          className="menu-toggle icon-only"
        >
          <Icon name="menu" />
        </button>
        <BrandMark />
        <span className="brand" dir="auto">
          {member.businessName || t("app.name")}
        </span>
        <span className="spacer" />
        <FindAnything screens={screens} />
        <HelpButton />
        <Controls locale={locale} theme={theme} />
        <Link href="/account" className="badge account-badge" title={t("nav.account")}>
          <span className="account-name" dir="auto">
            {member.name}
          </span>
        </Link>
      </header>
      {member.practice && <PracticeBanner />}
      {!member.practice && <StandingBanner member={member} />}
      {!member.practice && <DeviceNote />}
      <OfflineBanner />
      <div className="layout">
        <nav
          id="sidenav"
          aria-label={t("Menu")}
          className={`sidenav ${menuOpen ? "open" : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          {daily.map((n, i) => {
            const heading = n.group && n.group !== daily[i - 1]?.group ? n.group : null;
            return (
              <div key={n.href}>
                {heading && <div className="navgroup">{t(heading)}</div>}
                {navLink(n)}
              </div>
            );
          })}
          {more.length > 0 && (
            // The screens a person opens now and then: one tap away, and open
            // by itself on one of them.
            <details className="nav-more" open={moreOpen} data-testid="nav-more">
              <summary
                className="navgroup"
                onClick={(e) => {
                  // Opening More keeps a phone's menu open.
                  e.stopPropagation();
                  e.preventDefault();
                  setMoreChosen(!moreOpen);
                }}
              >
                {t("nav.group.more")}
                <span className="nav-count nav-more-n">{more.length}</span>
              </summary>
              {more.map((n) => (
                <div key={n.href}>{navLink(n)}</div>
              ))}
            </details>
          )}
          <div>
            <div className="navgroup">{t("nav.group.you")}</div>
            <Link
              href="/account"
              className={pathname === "/account" ? "active" : ""}
              aria-current={pathname === "/account" ? "page" : undefined}
            >
              <Icon name="user" size={18} />
              {t("nav.account")}
            </Link>
            <TourMenuItem />
            <Link
              href="/devices"
              className={pathname === "/devices" ? "active" : ""}
              aria-current={pathname === "/devices" ? "page" : undefined}
              data-testid="devices-link"
            >
              <Icon name="print" size={18} />
              {t("Test your devices")}
            </Link>
            <ProblemButton />
            {holdsAny(member.permissions, ["audit.view", "settings.manage"]) && (
              <Link
                href="/problems"
                className={pathname === "/problems" ? "active" : ""}
                aria-current={pathname === "/problems" ? "page" : undefined}
                data-testid="problems-link"
              >
                <Icon name="orders" size={18} />
                {t("Reported problems")}
              </Link>
            )}
          </div>
        </nav>
        <main className="content" id="content" tabIndex={-1}>
          {children}
        </main>
      </div>
      <TourRunner />
    </div>
  );
}
