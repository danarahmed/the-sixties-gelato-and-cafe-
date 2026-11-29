import Link from "next/link";
import { cookies } from "next/headers";
import { getT } from "@/lib/i18n/server";
import { has, requirePart, requirePermission } from "@/lib/auth/session";
import { getOpenBills, getPosAddons, getPosCatalogue, getTables } from "@/lib/db/pos";
import { getChannels } from "@/lib/db/channels";
import { getMenuNextChange, getPosDeals } from "@/lib/db/deals";
import { getServiceCharges } from "@/lib/db/tips";
import { getReceiptSetup } from "@/lib/db/receipt";
import { getDrawerState } from "@/lib/db/cash";
import { getFxStatus } from "@/lib/db/fx";
import { PosClient } from "@/components/pos/PosClient";
import { getTillMarks } from "@/lib/db/useBy";
import { getTillLockMinutes } from "@/lib/db/security";
import { getOfflineKey } from "@/lib/db/offline";
import { getSaleDayNow } from "@/lib/db/saleDays";
import { getPackingSetup } from "@/lib/db/packing";
import { partOn } from "@/lib/auth/routes";
import { TillLock } from "@/components/pos/TillLock";
import { ChannelsProvider } from "@/components/ChannelsProvider";
import { EmptyState } from "@/components/ui";
import { BranchPicker, PlaceSwitch } from "@/components/PlaceSwitch";
import { getPlace, tillChoice } from "@/lib/place";
import { getScreenCheck } from "@/lib/db/clock";
import { getPaymentMethods } from "@/lib/db/paymentMethods";
import { getPreOrders } from "@/lib/db/preOrders";

export const dynamic = "force-dynamic";

export default async function PosPage() {
  const profile = await requirePermission("sale.create");
  requirePart(profile, "till");
  const t = await getT();
  // The till sells at its branch (0055): the device's place when it is a
  // branch, the café's only branch when there is one. A device at the central
  // kitchen, with more than one branch to sell at, is asked which.
  const { branches, branch, at } = await tillChoice();
  if (!branch) {
    const place = await getPlace();
    return (
      <div className="grid" style={{ gap: 16 }} data-testid="till-no-branch">
        <h1 style={{ margin: 0 }}>{t("pos.title")}</h1>
        <EmptyState
          title={t("{place} does not sell: the till is at a branch", {
            place: place?.name ?? t("This place"),
          })}
          hint={branches.length > 0 ? t("Choose the branch this till is at.") : undefined}
        />
        {branches.length > 0 && <BranchPicker branches={branches} />}
      </div>
    );
  }
  // The view this device was left on: Tables or the menu.
  const startView = (await cookies()).get("pos_view")?.value;
  const [
    items,
    addons,
    tables,
    bills,
    channels,
    drawer,
    fx,
    clockScreen,
    methods,
    preOrders,
    deals,
    nextChange,
    service,
    receipt,
    useByMarks,
    lockMinutes,
    offlineKey,
    saleDay,
    packing,
  ] = await Promise.all([
    getPosCatalogue(at),
    getPosAddons(at),
    getTables(at),
    getOpenBills(at),
    getChannels(),
    getDrawerState(at),
    getFxStatus(),
    getScreenCheck(),
    // The café's own ways to pay (0069); none before it is applied.
    getPaymentMethods(),
    // The open pre-orders (0076); none before it is applied.
    getPreOrders(at),
    // The meal deals on now, and when the menu next changes by itself (0089).
    getPosDeals(at),
    getMenuNextChange(at),
    // The service charge on each way of selling (0090); null before it: no tips either.
    getServiceCharges(),
    // The café's own receipt (0091); null before it: the app's own.
    getReceiptSetup(),
    // What is near or past its use-by (0098), marked on its tile; none before it.
    getTillMarks(at),
    // How long the till may sit untouched before it locks (0099); 0, never.
    getTillLockMinutes(at),
    // The café's key for what the till keeps on the device (0101); null before it.
    getOfflineKey(),
    // The sale day on now (0106); none before it.
    getSaleDayNow(),
    // The café's packing (0107); none before it.
    getPackingSetup(),
  ]);

  if (items.length === 0) {
    return (
      <div className="grid" style={{ gap: 16 }}>
        <h1 style={{ margin: 0 }}>{t("pos.title")}</h1>
        <EmptyState title={t("pos.noProducts")} hint={t("pos.noProductsHint")} />
        {has(profile, "recipe.edit") && (
          <p className="muted" style={{ fontSize: ".85rem" }}>
            <Link href="/products">{t("nav.products")}</Link>
          </p>
        )}
      </div>
    );
  }

  return (
    <ChannelsProvider channels={channels}>
      <TillLock minutes={lockMinutes} name={profile.name} />
      {branches.length > 1 && (
        <div className="till-at" data-testid="till-at">
          <PlaceSwitch places={branches} current={branch.id} kind="till" />
        </div>
      )}
      <PosClient
        items={items}
        addons={addons}
        deals={deals}
        nextChange={nextChange}
        useByMarks={useByMarks}
        tables={tables}
        initialBills={bills}
        canSeeCost={has(profile, "cost.view")}
        canVoid={has(profile, "sale.void")}
        canManageTables={has(profile, "settings.manage") || has(profile, "day.close")}
        businessName={profile.businessName}
        cashierName={profile.name}
        timezone={profile.timezone}
        canDiscount={has(profile, "discount.apply")}
        canAddCustomer={has(profile, "customer.edit")}
        discountRules={{ cap: profile.discountCap, canApprove: has(profile, "discount.approve") }}
        money={{ decimals: profile.currencyDecimals, discountStep: profile.discountRoundTo }}
        initialDrawer={drawer}
        fx={
          fx.usable && fx.rate !== null
            ? {
                rate: fx.rate,
                roundTo: fx.roundTo,
                typed: fx.typed,
                bandPercent: fx.bandPercent,
                ageHours: fx.ageHours,
              }
            : null
        }
        dollarsOffHours={!fx.usable && fx.rate !== null ? fx.ageHours : null}
        startView={startView === "floor" || startView === "menu" ? startView : null}
        clockScreen={clockScreen}
        payMethods={(methods ?? []).filter((m) => m.active).map(({ id, name }) => ({ id, name }))}
        cashierId={profile.id}
        tillPlace={branch.id}
        preOrders={preOrders}
        service={service}
        receiptSetup={receipt}
        offlineKey={offlineKey}
        packing={packing}
        restaurant={{
          kitchen: partOn(profile.permissions, "kitchen"),
          courses: partOn(profile.permissions, "courses"),
        }}
        saleDay={
          saleDay
            ? {
                id: saleDay.id,
                name: saleDay.name,
                percent: saleDay.percent,
                excludedCategories: saleDay.excludedCategories,
                endsAt: saleDay.endsAt,
              }
            : null
        }
      />
    </ChannelsProvider>
  );
}
