import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import { has, requirePart, requirePermission } from "@/lib/auth/session";
import { getAdvances, getPayrollRuns, getStaff } from "@/lib/db/staff";
import { getCashOnHand } from "@/lib/db/books";
import { tillForWrite } from "@/lib/place";
import { RUN_STATUS_LABEL, monthText } from "@/lib/staff";
import { fmtIQD } from "@/lib/format";
import { addDays, businessToday, dateTimeIn, monthStart } from "@/lib/dates";
import { Advances, DraftPayroll } from "@/components/payroll/PayrollHome";
import { PageIntro } from "@/components/PageIntro";
import { TipsCard } from "@/components/payroll/TipsCard";
import { getTipsMonth } from "@/lib/db/tips";
import { getSocialInsurance, getSocialInsuranceMonth } from "@/lib/db/socialInsurance";
import { SocialInsuranceCard } from "@/components/payroll/SocialInsuranceCard";

export const dynamic = "force-dynamic";

const BADGE: Record<string, string> = { draft: "badge warn", approved: "badge", paid: "badge ok" };

/**
 * Payroll (0049): each month's pay from the hours and the pay set on Staff,
 * drafted, adjusted and approved once the month is over, then paid; and the
 * advances given on pay, which the next payroll takes back.
 */
export default async function PayrollPage() {
  const profile = await requirePermission("payroll.view");
  requirePart(profile, "staff");
  const t = await getT();
  const canRun = has(profile, "payroll.run");
  const today = businessToday(profile.timezone);
  // What the safe and this device's drawer hold, for an advance paid out of
  // them (AK); to those who may read them (the drawer's status asks for
  // cost.view or day.close).
  const seesCash = canRun && (has(profile, "cost.view") || has(profile, "day.close"));
  const thisMonth = monthStart(today);
  const [runs, { advances, owed }, people, cash, tips, si] = await Promise.all([
    getPayrollRuns(),
    getAdvances(),
    getStaff(),
    seesCash ? tillForWrite().then(getCashOnHand) : Promise.resolve(null),
    // This month's tips, and who shares them (0090); null before it is applied.
    getTipsMonth(thisMonth),
    // Social insurance (0112); null before it is applied.
    getSocialInsurance(),
  ]);
  // The approved months, the last six, each with what it owes the government.
  const siMonths = si
    ? (
        await Promise.all(
          [...new Set(runs.filter((r) => r.status !== "draft").map((r) => r.month))]
            .sort()
            .reverse()
            .slice(0, 6)
            .map(getSocialInsuranceMonth),
        )
      )
        .filter((m): m is NonNullable<typeof m> => m !== null && m.owed > 0)
        .map((m) => ({ ...m, label: monthText(m.month) }))
    : [];
  const lastMonth = monthStart(addDays(thisMonth, -1));
  // Last month only when someone worked here in it: a café that opened this
  // month has nothing to draft for the one before.
  const workedLastMonth = people.some(
    (p) => p.hiredOn < thisMonth && (!p.leftOn || p.leftOn >= lastMonth),
  );
  const months = (workedLastMonth ? [lastMonth, thisMonth] : [thisMonth]).map((m) => ({
    month: m,
    label: monthText(m),
  }));
  // An advance goes to someone who works here today (the database refuses anyone else).
  const working = people.filter((p) => p.worksNow).map((p) => ({ id: p.id, name: p.name }));

  return (
    <div className="grid" style={{ gap: 16 }}>
      <h1 style={{ margin: 0 }}>{t("nav.payroll")}</h1>
      <PageIntro
        text={t(
          "Each month's pay comes from the pay set on Staff and the hours worked. A draft is checked, adjusted with what is added or deducted and why, and approved once the month is over: the salaries are then owed, and paid from the bank, the safe, the till or by the owner.",
        )}
        more={t("How this works")}
      />

      {canRun && (
        <section className="card grid" style={{ gap: 8 }}>
          <h2 style={{ margin: 0 }}>{t("Draft a payroll")}</h2>
          <DraftPayroll months={months} />
        </section>
      )}

      <section className="card grid" style={{ gap: 8 }}>
        <h2 style={{ margin: 0 }}>{t("The payrolls")}</h2>
        {runs.length === 0 ? (
          <p className="muted" style={{ margin: 0 }}>
            {t("No payroll has been drafted yet.")}
          </p>
        ) : (
          <div className="tw">
            <table data-testid="payroll-runs">
              <thead>
                <tr>
                  <th>{t("No.")}</th>
                  <th>{t("Month")}</th>
                  <th>{t("Status")}</th>
                  <th className="right">{t("People")}</th>
                  <th className="right">{t("Gross")}</th>
                  <th className="right">{t("To be paid")}</th>
                  <th className="right">{t("Paid")}</th>
                  <th>{t("Approved")}</th>
                </tr>
              </thead>
              <tbody>
                {runs.map((r) => (
                  <tr key={r.id} data-testid="payroll-run-row" data-month={monthText(r.month)}>
                    <td className="mono">
                      <Link href={`/payroll/${r.id}`}>{r.runNo}</Link>
                    </td>
                    <td>
                      <Link href={`/payroll/${r.id}`}>{monthText(r.month)}</Link>
                    </td>
                    <td>
                      <span className={BADGE[r.status] ?? "badge"}>
                        {t(RUN_STATUS_LABEL[r.status] ?? r.status)}
                      </span>
                    </td>
                    <td className="right">{r.people}</td>
                    <td className="right money">{fmtIQD(r.gross)}</td>
                    <td className="right money">{fmtIQD(r.net)}</td>
                    <td className="right money">{r.paid ? fmtIQD(r.paid) : "—"}</td>
                    <td style={{ fontSize: ".85rem" }}>
                      {r.approvedAt
                        ? t("{name}, {at}", {
                            name: r.approvedBy ?? "—",
                            at: dateTimeIn(profile.timezone, r.approvedAt),
                          })
                        : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {tips && (
        <section className="card grid" style={{ gap: 8 }} id="tips">
          <h2 style={{ margin: 0 }}>{t("Tips")}</h2>
          <p className="muted" style={{ margin: 0, fontSize: ".85rem" }}>
            {t(
              "Each day's tips are shared at the end of that day, equally, between the people ticked here who clocked in that day (all of them, when nobody did). Each one's share is added to their pay for the month.",
            )}
          </p>
          <TipsCard tips={tips} people={working} canRun={canRun} />
        </section>
      )}

      {si && (
        <section className="card grid" style={{ gap: 8 }} id="social-insurance">
          <h2 style={{ margin: 0 }}>{t("Social insurance")}</h2>
          <SocialInsuranceCard
            si={si}
            months={siMonths}
            people={working}
            canRun={canRun}
            isOwner={profile.roles.includes("owner")}
          />
        </section>
      )}

      <section className="card grid" style={{ gap: 8 }} id="advances">
        <h2 style={{ margin: 0 }}>{t("Advances on pay")}</h2>
        <Advances advances={advances} owed={owed} people={working} canRun={canRun} cash={cash} />
      </section>

      <p className="muted" style={{ margin: 0, fontSize: ".85rem" }}>
        <Link href="/staff">{t("Staff, the schedule and the hours →")}</Link>
      </p>
    </div>
  );
}
