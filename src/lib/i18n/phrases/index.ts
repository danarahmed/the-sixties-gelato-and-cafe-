/**
 * Every phrase of the screens, by area, in Arabic and Kurdish. Read on the
 * server only: a page is given the words of its reader's language.
 */
import type { PhraseBook } from "./types";
import common from "./common";
import books from "./books";
import sales from "./sales";
import stock from "./stock";
import reports from "./reports";
import menu from "./menu";
import platforms from "./platforms";
import settings from "./settings";
import db from "./db";
import alerts from "./alerts";
import ledger from "./ledger";
import languages from "./languages";
import staff from "./staff";
import customers from "./customers";
import analysis from "./analysis";
import statements from "./statements";
import documents from "./documents";
import places from "./places";
import dashboard from "./dashboard";
import insights from "./insights";
import endofday from "./endofday";
import tour from "./tour";
import setup from "./setup";
import clock from "./clock";
import payments from "./payments";
import learning from "./learning";
import staffcheck from "./staffcheck";
import menumatrix from "./menumatrix";
import phonewarnings from "./phonewarnings";
import offline from "./offline";
import sections from "./sections";
import weight from "./weight";
import preOrders from "./preOrders";
import accounts from "./accounts";
import barcodes from "./barcodes";
import markdowns from "./markdowns";
import equipment from "./equipment";
import problems from "./problems";
import branchBooks from "./branchBooks";
import find from "./find";
import approvals from "./approvals";
import deals from "./deals";
import tips from "./tips";
import receipt from "./receipt";
import smartBuying from "./smartBuying";
import cashAhead from "./cashAhead";
import watch from "./watch";
import simplify from "./simplify";
import devices from "./devices";
import twoStep from "./twoStep";
import findings from "./findings";
import practice from "./practice";
import tutorials from "./tutorials";
import stuck from "./stuck";
import useBy from "./useBy";
import security from "./security";
import speed from "./speed";
import tax from "./tax";
import dollarBills from "./dollarBills";
import scorecard from "./scorecard";
import targets from "./targets";
import saleDays from "./saleDays";
import packing from "./packing";
import plans from "./plans";
import support from "./support";
import restaurant from "./restaurant";
import wholesale from "./wholesale";
import socialInsurance from "./socialInsurance";
import loyaltyOwed from "./loyaltyOwed";
import smallGaps from "./smallGaps";
import supplierGaps from "./supplierGaps";
import dollarRate from "./dollarRate";
import budgets from "./budgets";
import phoneMenu from "./phoneMenu";
import today from "./today";
import help from "./help";

/**
 * The areas' phrase books; "db" holds what the database refuses with, "alerts"
 * what it tells unasked, "ledger" the words it writes into the books itself.
 */
export const BOOKS: Record<string, PhraseBook> = {
  common,
  books,
  sales,
  stock,
  reports,
  menu,
  platforms,
  settings,
  db,
  alerts,
  ledger,
  languages,
  staff,
  customers,
  analysis,
  statements,
  documents,
  places,
  dashboard,
  insights,
  endofday,
  tour,
  setup,
  clock,
  payments,
  learning,
  staffcheck,
  menumatrix,
  phonewarnings,
  offline,
  sections,
  weight,
  preOrders,
  accounts,
  barcodes,
  markdowns,
  equipment,
  problems,
  branchBooks,
  find,
  approvals,
  deals,
  tips,
  receipt,
  smartBuying,
  cashAhead,
  watch,
  simplify,
  devices,
  twoStep,
  findings,
  practice,
  stuck,
  today,
  help,
  useBy,
  security,
  speed,
  tax,
  dollarBills,
  scorecard,
  targets,
  saleDays,
  packing,
  plans,
  support,
  restaurant,
  wholesale,
  socialInsurance,
  loyaltyOwed,
  smallGaps,
  supplierGaps,
  dollarRate,
  budgets,
  phoneMenu,
  tutorials,
};

const byLocale = new Map<string, Record<string, string>>();

/** A built-in language's phrases (Arabic, Kurdish), by their English text. */
export function phrasesIn(locale: string): Record<string, string> {
  if (locale !== "ar" && locale !== "ckb") return {};
  let words = byLocale.get(locale);
  if (!words) {
    words = {};
    for (const book of Object.values(BOOKS))
      for (const [en, t] of Object.entries(book)) words[en] = t[locale];
    byLocale.set(locale, words);
  }
  return words;
}
