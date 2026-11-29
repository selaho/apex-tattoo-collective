import { DEMO_TENANT_IDS, TENANTS } from "@/tenants";

export const dynamic = "force-static";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://apex-tattoo-collective.vercel.app"
).replace(/\/$/, "");

/** Machine-readable demo catalog for the prospecting tool (and other COTGI apps). */
export function GET() {
  const VERTICAL_ONLY = new Set([
    "the",
    "and",
    "a",
    "of",
    "at",
    "in",
    "tattoo",
    "tattoos",
    "ink",
    "piercing",
    "piercings",
    "shop",
    "studio",
    "collective",
    "parlor",
    "salon",
  ]);
  const hasBrandToken = (alias: string) =>
    alias
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .some((w) => w.length > 1 && !VERTICAL_ONLY.has(w));

  const demos = DEMO_TENANT_IDS.map((slug) => {
    const tenant = TENANTS[slug];
    const shop = tenant.shop;
    const aliases = Array.from(
      new Set(
        [shop.shortName, shop.name, slug.replace(/-/g, " ")]
          .filter(Boolean)
          .map((s) => s.trim())
          .filter(hasBrandToken)
      )
    );
    return {
      slug,
      shop_name: shop.name,
      short_name: shop.shortName,
      address: shop.address,
      location_label: shop.locationLabel,
      google_place_id: null as string | null,
      aliases,
      demo_url: `${SITE_URL}/demo/${slug}`,
    };
  });

  return Response.json({
    vertical: "tattoo",
    label: "Tattoo shops",
    base_url: SITE_URL,
    path_template: "/demo/{slug}",
    keyword_hints: [
      "tattoo",
      "tattoo shop",
      "ink",
      "piercing",
      "tattoo parlor",
    ],
    count: demos.length,
    demos,
    updated_at: new Date().toISOString(),
  });
}
