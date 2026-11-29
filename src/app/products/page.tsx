import Link from "next/link";
import { getT } from "@/lib/i18n/server";
import type { T } from "@/lib/i18n/core";
import { has, requirePermission } from "@/lib/auth/session";
import { partOn } from "@/lib/auth/routes";
import { getItems } from "@/lib/db/read";
import { getAddonSetup, getMenuSetup, type MenuProduct } from "@/lib/db/menu";
import {
  getItemCosts,
  getMenuBranchPrices,
  getMenuCosting,
  getMenuRecipeLines,
  getMenuScheduled,
  type BranchPrice,
  type MenuCostRow,
  type RecipeLineRow,
  type ScheduledChange,
} from "@/lib/db/reports";
import { getCafePlaces } from "@/lib/place";
import { fmtIQD, fmtQty } from "@/lib/format";
import { getChannelNames } from "@/lib/db/channels";
import { ChannelsProvider } from "@/components/ChannelsProvider";
import { businessToday } from "@/lib/dates";
import { AddProductForm, PriceChange } from "@/components/AddProductForm";
import { ChangeRecipe } from "@/components/menu/ChangeRecipe";
import type { ItemOpt } from "@/components/menu/RecipeLines";
import { CategoriesManager } from "@/components/menu/CategoriesManager";
import { SectionsManager } from "@/components/menu/SectionsManager";
import { getSectionSetup } from "@/lib/db/sections";
import { getWeighedSizes } from "@/lib/db/weighed";
import { WeighedSizes } from "@/components/menu/WeighedSizes";
import { getBarcodes } from "@/lib/db/barcodes";
import { BarcodeSizes } from "@/components/menu/BarcodeSizes";
import { CostWarning, ScheduledChanges } from "@/components/menu/MenuChanges";
import { ProductSetup } from "@/components/menu/ProductSetup";
import { SizesPanel } from "@/components/menu/SizesPanel";
import { ProductAddonGroups } from "@/components/menu/ProductAddons";
import { ProductGrid, type ProductTile, type TileSection } from "@/components/menu/ProductGrid";
import type { PanelTab } from "@/components/SidePanel";
import { EmptyState } from "@/components/ui";
import { namesMatch, SEARCH_MAX, searchText } from "@/lib/find";
import { DealsManager } from "@/components/menu/DealsManager";
import type { DealSizeCost } from "@/lib/dealCost";
import { TimePricesManager } from "@/components/menu/TimePricesManager";
import { getDeals, getTimePrices } from "@/lib/db/deals";
import { getProductTargets } from "@/lib/db/targets";
import { TargetMargin } from "@/components/menu/TargetMargin";
import { TARGET_MARGIN as CAFE_TARGET } from "@/components/menu/recipeCost";
import { MenuPhotos } from "@/components/menu/MenuPhotos";
import { PageIntro } from "@/components/PageIntro";

export const dynamic = "force-dynamic";

interface Costing {
  rows: MenuCostRow[];
  recipe: RecipeLineRow[];
}

interface PartProps {
  /** The reader's words, from the page. */
  t: T;
  name: string | null;
  costing: Costing | undefined;
  variantId: string;
  canEdit: boolean;
  today: string;
  /** A channel's name in the reader's language. */
  channelName: (code: string) => string;
  /** The channels in use. */
  inUse: ReadonlySet<string>;
}

/** A size's recipe in force, what it warns of, and the way to change it. */
function RecipePart({
  t,
  name,
  costing,
  variantId,
  canEdit,
  today,
  editor,
  soldAsBought,
  noStockReason,
  itemCosts,
  channelName,
}: PartProps & {
  /** For those who edit recipes: the items a recipe may use, costed. Null when sold as bought. */
  editor: { items: ItemOpt[]; decimals: number } | null;
  soldAsBought: boolean;
  noStockReason: string | null;
  /** Each item's cost per base unit today, by id ("0" when it has none). */
  itemCosts: Map<string, string>;
}) {
  const recipe = costing?.recipe ?? [];
  const zeroCostItems = recipe
    .filter((l) => l.itemId !== null && Number(itemCosts.get(l.itemId) ?? "0") === 0)
    .map((l) => l.component);
  return (
    <div className="grid" style={{ gap: 8 }} data-testid="recipe-part">
      {name && <h4 style={{ margin: "6px 0 0" }}>{name}</h4>}
      {!soldAsBought && (
        <CostWarning
          variantId={variantId}
          noRecipe={recipe.length === 0}
          noStockReason={noStockReason}
          zeroCostItems={zeroCostItems}
          canEdit={canEdit}
        />
      )}
      <div className="tw">
        <h4 className="muted" style={{ margin: "0 0 6px" }}>
          {recipe[0]
            ? t("Recipe in force (version {version}, from {from})", {
                version: recipe[0].versionNo,
                from: recipe[0].effectiveFrom,
              })
            : t("Recipe in force")}
        </h4>
        {recipe.length === 0 ? (
          <p className="muted" style={{ fontSize: ".85rem" }}>
            {t("No recipe — sold as bought, or not yet set up.")}
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{t("Component")}</th>
                <th className="right">{t("Qty")}</th>
                <th>{t("Applies to")}</th>
              </tr>
            </thead>
            <tbody>
              {recipe.map((l, i) => (
                <tr key={i}>
                  <td>{l.component}</td>
                  <td className="right mono">
                    {fmtQty(l.quantity)} {l.unitCode}
                  </td>
                  <td className="muted" style={{ fontSize: ".85rem" }}>
                    {l.channels ? l.channels.map(channelName).join(", ") : t("all channels")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      {editor && (
        <ChangeRecipe
          variantId={variantId}
          current={recipe.map((l) => ({
            itemId: l.itemId,
            quantity: l.quantity,
            unitCode: l.unitCode,
            channels: l.channels,
          }))}
          items={editor.items}
          decimals={editor.decimals}
          today={today}
        />
      )}
    </div>
  );
}

/** A size's price and margin on each channel, the way to change a price, and what waits. */
function PricesPart({
  t,
  name,
  costing,
  variantId,
  canEdit,
  today,
  scheduled,
  channelName,
  inUse,
  branchPrices,
  branches,
  priceStep,
  target,
}: PartProps & {
  scheduled: ScheduledChange[];
  /** Each branch's own price in force today (0055). */
  branchPrices: BranchPrice[];
  /** The café's branches, when it has more than one (0055). */
  branches: { id: string; name: string }[];
  /** The step a suggested price is rounded up to. */
  priceStep: number;
  /** The margin it aims for (0105): its own, its category's, or the café's. */
  target: number;
}) {
  // Priced where it sells today: a platform out of use sells nothing.
  const rows = (costing?.rows ?? []).filter((m) => inUse.has(m.channel));
  return (
    <div className="grid" style={{ gap: 8 }} data-testid="prices-part">
      {name && <h4 style={{ margin: "6px 0 0" }}>{name}</h4>}
      <div className="tw">
        <h4 className="muted" style={{ margin: "0 0 6px" }}>
          {t("Price & margin by channel")}
        </h4>
        {rows.length === 0 ? (
          <p className="muted" style={{ fontSize: ".85rem" }}>
            {t("No price yet: the till cannot sell it until it has one.")}
          </p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>{t("Channel")}</th>
                <th className="right">{t("Price")}</th>
                <th className="right">{t("Cost")}</th>
                <th className="right">{t("Margin")}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((m) => {
                const margin = m.unitCost === null ? null : m.price - m.unitCost;
                return (
                  <tr key={m.channel}>
                    <td>{channelName(m.channel)}</td>
                    <td className="right mono">{fmtIQD(m.price)}</td>
                    <td className="right mono">
                      {m.unitCost === null ? t("unknown") : fmtIQD(m.unitCost)}
                    </td>
                    <td
                      className="right mono"
                      data-under={
                        margin !== null && m.price > 0 && (margin / m.price) * 100 < target
                          ? "yes"
                          : undefined
                      }
                      title={
                        margin !== null && m.price > 0 && (margin / m.price) * 100 < target
                          ? t("Under its target")
                          : undefined
                      }
                      style={{
                        color:
                          margin === null
                            ? undefined
                            : margin < 0 || (m.price > 0 && (margin / m.price) * 100 < target)
                              ? "var(--err)"
                              : "var(--ok)",
                      }}
                    >
                      {margin === null
                        ? "—"
                        : `${fmtIQD(margin)} (${m.price > 0 ? ((margin / m.price) * 100).toFixed(1) : "0"}%)`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
        {branchPrices.length > 0 && (
          <ul
            className="muted"
            style={{ margin: "6px 0 0", paddingInlineStart: 18, fontSize: ".85rem" }}
            data-testid="branch-prices"
          >
            {branchPrices.map((b) => (
              <li key={`${b.channel}-${b.locationId}`}>
                {t("At {place}: {channel} {price}", {
                  place: b.location,
                  channel: channelName(b.channel),
                  price: fmtIQD(b.price),
                })}
              </li>
            ))}
          </ul>
        )}
        {canEdit && (
          <PriceChange
            variantId={variantId}
            today={today}
            branches={branches}
            costs={Object.fromEntries((costing?.rows ?? []).map((m) => [m.channel, m.unitCost]))}
            priceStep={priceStep}
            targetMargin={target}
          />
        )}
      </div>
      <ScheduledChanges changes={scheduled} canEdit={canEdit} />
    </div>
  );
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const profile = await requirePermission("cost.view");
  const t = await getT();
  // Find a product (the September audit's P2-20): by its name or a size's, in any language.
  const sp = await searchParams;
  const find = typeof sp.q === "string" ? (searchText(sp.q) ?? "") : "";
  const today = businessToday(profile.timezone);
  const canEdit = has(profile, "recipe.edit");
  // Recipes and costing (0124): a Starter café edits its products and prices without them.
  const recipesOn = partOn(profile.permissions, "recipes");
  const [
    menu,
    lines,
    items,
    itemCosts,
    setup,
    scheduled,
    channels,
    addons,
    branchPrices,
    places,
    sectionSetup,
    weighed,
    barcodes,
    deals,
    timePrices,
    targets,
  ] = await Promise.all([
    getMenuCosting(),
    getMenuRecipeLines(),
    canEdit ? getItems() : Promise.resolve([]),
    getItemCosts(),
    getMenuSetup(),
    getMenuScheduled(),
    getChannelNames(),
    getAddonSetup(today),
    getMenuBranchPrices(),
    getCafePlaces(),
    // The café's and the bakery's parts of the menu (0074); null before it.
    getSectionSetup(),
    // The sizes sold by the kilo (0075); null before it.
    getWeighedSizes(),
    // Each size's barcode (0078); null before it.
    getBarcodes(),
    // Meal deals and prices by the hour (0089); null before it.
    getDeals(),
    getTimePrices(),
    // Each product's target margin (0105); none before it.
    getProductTargets(),
  ]);
  const targetsOn = targets.size > 0;
  // A price can be one branch's own once the café has more than one (0055).
  const branches = places.filter((p) => p.kind === "branch");
  const branchChoice = branches.length > 1 ? branches.map((b) => ({ id: b.id, name: b.name })) : [];

  const inUse = new Set(channels.channels.filter((c) => c.active).map((c) => c.code));
  const costing = new Map<string, Costing>();
  for (const m of menu) {
    const c = costing.get(m.variantId) ?? { rows: [], recipe: [] };
    c.rows.push(m);
    costing.set(m.variantId, c);
  }
  for (const l of lines) costing.get(l.variantId)?.recipe.push(l);

  const itemOpts: ItemOpt[] = items.map((i) => ({
    id: i.id,
    name: i.name,
    baseUnit: i.baseUnit,
    units: i.units,
    unitCost: itemCosts.get(i.id) || "0",
  }));
  const decimals = profile.currencyDecimals;

  const { categories, products } = setup;
  // Each size once, by its product's name, for a deal's places and a price by the hour (0089).
  const sizeCount = new Map<string, number>();
  const seenSize = new Map<
    string,
    { id: string; label: string; productId: string; variant: string }
  >();
  for (const m of menu)
    if (!seenSize.has(m.variantId))
      seenSize.set(m.variantId, {
        id: m.variantId,
        label: m.productName,
        productId: m.productId,
        variant: m.variantName,
      });
  for (const v of seenSize.values())
    sizeCount.set(v.productId, (sizeCount.get(v.productId) ?? 0) + 1);
  const dealSizes = [...seenSize.values()]
    .map((v) => ({
      id: v.id,
      label: (sizeCount.get(v.productId) ?? 0) > 1 ? `${v.label} — ${v.variant}` : v.label,
    }))
    .sort((a, b) => a.label.localeCompare(b.label));
  // Each size's price, cost and target on every way it is sold: what a deal
  // being made costs and gives away (plan 13, item 1).
  const productCategory = new Map(products.map((p) => [p.id, p.categoryId ?? null]));
  const dealCosts = new Map<string, DealSizeCost>();
  for (const m of menu) {
    const d = dealCosts.get(m.variantId) ?? {
      id: m.variantId,
      productId: m.productId,
      categoryId: productCategory.get(m.productId) ?? null,
      prices: {},
      costs: {},
      target: targets.get(m.productId)?.target ?? CAFE_TARGET,
    };
    d.prices[m.channel] = m.price;
    d.costs[m.channel] = m.unitCost;
    dealCosts.set(m.variantId, d);
  }
  const counts = new Map<string, number>();
  for (const p of products)
    if (p.categoryId) counts.set(p.categoryId, (counts.get(p.categoryId) ?? 0) + 1);

  // Those a search names, or all of them.
  const listed = find
    ? products.filter((p) =>
        namesMatch(
          [
            p.name,
            p.nameAr,
            p.nameCkb,
            ...p.variants.flatMap((v) => [v.name, v.nameAr, v.nameCkb]),
          ],
          find,
        ),
      )
    : products;

  // The groups of add-ons each product offers.
  const offeredGroups = (p: MenuProduct) =>
    new Set(addons.offers.filter((o) => o.productId === p.id).map((o) => o.groupId)).size;
  const editor = canEdit && recipesOn ? { items: itemOpts, decimals } : null;
  const priceStep = profile.discountRoundTo;

  /** A product as a tile, and each part of its panel. */
  const tileOf = (p: MenuProduct): ProductTile => {
    const sizes = p.variants.filter((v) => v.isActive);
    // Its cheapest size's price on the first channel in use that sells it:
    // a product in two sizes is "from" the smaller.
    const priced = sizes
      .map((v) => ({
        v,
        row: (costing.get(v.id)?.rows ?? []).find((m) => inUse.has(m.channel)),
      }))
      .filter((x) => x.row !== undefined);
    const cheapest = priced.reduce<(typeof priced)[number] | null>(
      (best, x) => (!best || x.row!.price < best.row!.price ? x : best),
      null,
    );
    const first = cheapest?.v ?? sizes[0] ?? null;
    const row = cheapest?.row;
    const costPct =
      row && row.unitCost !== null && row.price > 0 ? (row.unitCost / row.price) * 100 : null;
    const many = sizes.length > 1;
    const sizeName = (v: (typeof sizes)[number]) => (many || v.name !== p.name ? v.name : null);
    const tabs: PanelTab[] = [
      {
        id: "basics",
        label: t("Basics"),
        content: <ProductSetup product={p} categories={categories} canEdit={canEdit} />,
      },
      ...(p.isActive
        ? [
            {
              id: "recipe",
              label: t("Recipe"),
              content: (
                <div className="grid" style={{ gap: 16 }}>
                  {sizes.map((v) => (
                    <RecipePart
                      key={v.id}
                      t={t}
                      name={sizeName(v)}
                      costing={costing.get(v.id)}
                      variantId={v.id}
                      canEdit={canEdit}
                      today={today}
                      channelName={channels.name}
                      inUse={inUse}
                      editor={v.soldAsBought ? null : editor}
                      soldAsBought={v.soldAsBought}
                      noStockReason={v.noStockReason}
                      itemCosts={itemCosts}
                    />
                  ))}
                </div>
              ),
            },
            {
              id: "prices",
              label: t("Sizes & prices"),
              content: (
                <div className="grid" style={{ gap: 16 }}>
                  <SizesPanel
                    product={p}
                    items={itemOpts}
                    decimals={decimals}
                    canEdit={canEdit}
                    recipes={recipesOn}
                  />
                  {weighed && sizes.length > 0 && (
                    <WeighedSizes
                      sizes={sizes.map((v) => ({
                        id: v.id,
                        name: v.name,
                        weighed: weighed.has(v.id),
                      }))}
                      canEdit={canEdit}
                    />
                  )}
                  {barcodes && sizes.length > 0 && (
                    <BarcodeSizes
                      sizes={sizes.map((v) => ({
                        id: v.id,
                        name: v.name,
                        barcode: barcodes.get(v.id) ?? null,
                        weighed: weighed?.has(v.id) ?? false,
                      }))}
                      canEdit={canEdit}
                    />
                  )}
                  {sizes.map((v) => (
                    <PricesPart
                      key={v.id}
                      t={t}
                      name={sizeName(v)}
                      costing={costing.get(v.id)}
                      variantId={v.id}
                      canEdit={canEdit}
                      today={today}
                      channelName={channels.name}
                      inUse={inUse}
                      scheduled={scheduled.filter((x) => x.variantId === v.id)}
                      branchPrices={branchPrices.filter(
                        (b) => b.variantId === v.id && inUse.has(b.channel),
                      )}
                      branches={branchChoice}
                      priceStep={priceStep}
                      target={targets.get(p.id)?.target ?? CAFE_TARGET}
                    />
                  ))}
                  {sizes.length > 0 && targetsOn && recipesOn && (
                    <TargetMargin
                      productId={p.id}
                      own={targets.get(p.id)?.own ?? null}
                      target={targets.get(p.id)?.target ?? CAFE_TARGET}
                      canEdit={canEdit}
                    />
                  )}
                </div>
              ),
            },
            {
              id: "addons",
              label: t("Add-ons"),
              content: (
                <ProductAddonGroups
                  product={p}
                  groups={addons.groups}
                  offers={addons.offers}
                  products={products}
                  editor={canEdit ? { items: itemOpts, decimals, today } : null}
                />
              ),
            },
          ]
        : []),
    ].filter((tab) => recipesOn || tab.id !== "recipe");
    return {
      id: p.id,
      name: p.name,
      category: categories.find((c) => c.id === p.categoryId)?.name ?? null,
      categoryId: p.categoryId,
      imageUrl: p.imageUrl,
      isActive: p.isActive,
      isFavourite: p.isFavourite,
      price: row?.price ?? null,
      costPct,
      soldAsBought: first?.soldAsBought ?? false,
      sizes: Math.max(sizes.length, 1),
      addons: offeredGroups(p),
      tabs,
    };
  };

  // On the till, by category in the till's order; then everything hidden from it.
  const onTill = listed.filter((p) => p.isActive);
  const hidden = listed.filter((p) => !p.isActive);
  const sections: TileSection[] = [
    ...categories.map((c) => ({
      key: c.id,
      title: c.name,
      hidden: !c.isActive,
      tiles: onTill.filter((p) => p.categoryId === c.id).map(tileOf),
    })),
    {
      key: "none",
      title: t("No category"),
      hidden: false,
      tiles: onTill.filter((p) => !p.categoryId).map(tileOf),
    },
    {
      key: "hidden",
      title: t("Hidden from the till"),
      note: t(
        "Not offered on the till. Their recipes, prices and sales history are kept; tick “On the till” to sell one again.",
      ),
      hidden: false,
      tiles: hidden.map(tileOf),
    },
  ].filter((g) => g.tiles.length > 0);
  const chips = [...categories.filter((c) => onTill.some((p) => p.categoryId === c.id))].map(
    (c) => ({ id: c.id, name: c.name }),
  );
  if (onTill.some((p) => !p.categoryId)) chips.push({ id: "none", name: t("No category") });

  const search =
    products.length > 0 ? (
      <form role="search" className="menu-find">
        <input
          type="search"
          name="q"
          defaultValue={find}
          maxLength={SEARCH_MAX}
          dir="auto"
          aria-label={t("Find a product")}
          data-testid="find-product"
          placeholder={t("Part of its name, or a size's, in any language")}
        />
        <button type="submit">{t("Find")}</button>
        {find && (
          <Link className="badge" href="/products">
            {t("Every product")}
          </Link>
        )}
      </form>
    ) : null;

  return (
    <ChannelsProvider channels={channels.channels}>
      <div className="grid" style={{ gap: 16 }}>
        <h1 style={{ margin: 0 }}>{t("nav.products")}</h1>
        <PageIntro
          text={t(
            "Tap a product to see and change its recipe, prices, sizes and add-ons. Costs are today's, worked out exactly as a sale posts them; a price or recipe changed from a date leaves the sales before it as they were.",
          )}
          more={t("How this works")}
        />

        <ProductGrid
          sections={sections}
          categories={chips}
          search={search}
          newProduct={
            canEdit ? (
              <AddProductForm
                inPanel
                recipes={recipesOn}
                items={itemOpts}
                categories={categories
                  .filter((c) => c.isActive)
                  .map((c) => ({ id: c.id, name: c.name }))}
                money={{ decimals: profile.currencyDecimals, priceStep }}
              />
            ) : null
          }
        />

        {products.length === 0 ? (
          <EmptyState
            title={t("No products yet")}
            hint={canEdit ? t("Add the first one with Add menu product.") : undefined}
          />
        ) : (
          listed.length === 0 && (
            <EmptyState
              title={t("No product matches “{q}”", { q: find })}
              hint={t("Type part of its name, or of a size's, in English, Arabic or Kurdish.")}
            />
          )
        )}

        {canEdit && <MenuPhotos products={products} />}

        {canEdit && deals && (
          <DealsManager
            deals={deals}
            sizes={dealSizes}
            costs={[...dealCosts.values()]}
            categories={categories
              .filter((c) => c.isActive)
              .map((c) => ({ id: c.id, name: c.name }))}
          />
        )}
        {canEdit && timePrices && (
          <TimePricesManager prices={timePrices} sizes={dealSizes} branches={branchChoice} />
        )}

        {sectionSetup && (
          <SectionsManager
            sections={sectionSetup.sections}
            categories={categories}
            categorySection={sectionSetup.categorySection}
            canEdit={canEdit}
          />
        )}

        <CategoriesManager categories={categories} counts={counts} canEdit={canEdit} />
      </div>
    </ChannelsProvider>
  );
}
