import { getDemoTenants } from "@/tenants";
import { GateSignOut } from "@/components/gate-sign-out";
import { DemoHubSearch } from "@/components/demo-hub-search";

export default function DemoHub() {
  const demos = getDemoTenants().map((tenant) => ({
    id: tenant.id,
    shortName: tenant.shop.shortName,
    name: tenant.shop.name,
    locationLabel: tenant.shop.locationLabel,
    tagline: tenant.shop.tagline,
    address: tenant.shop.address,
    heroImage: tenant.shop.heroImage,
  }));

  return (
    <main className="min-h-svh bg-charcoal text-offwhite">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 70% 50% at 20% -10%, rgb(225 29 72 / 18%), transparent), radial-gradient(ellipse 50% 40% at 90% 10%, rgb(249 115 22 / 10%), transparent)",
        }}
      />
      <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 py-16 sm:px-6">
        <div className="mb-6 flex justify-end">
          <GateSignOut />
        </div>
        <p className="text-xs uppercase tracking-[0.35em] text-brass">
          COTGI · Tattoo shop outreach demos
        </p>
        <h1 className="mt-3 font-display text-5xl uppercase tracking-wide text-offwhite sm:text-6xl">
          Tattoo demos with shareable URLs
        </h1>
        <p className="mt-4 max-w-2xl text-offwhite/65">
          Portfolio-first booking with consultations, deposits, reference uploads, and private station rentals — ready to pitch high-end shops.
        </p>

        <DemoHubSearch
          demos={demos}
          gridClassName="mt-6 grid gap-5 sm:grid-cols-2"
          titleClassName="mt-1 font-display text-3xl uppercase tracking-wide text-offwhite group-hover:text-brass"
        />

        <a
          href="https://www.cotgi.com/"
          target="_blank"
          rel="noreferrer"
          className="mt-10 inline-block rounded-xl border border-white/20 px-4 py-3 transition hover:border-white/40"
        >
          <p className="font-medium text-offwhite">COTGI</p>
          <p className="mt-1 text-xs text-offwhite/70">www.cotgi.com/</p>
        </a>
      </div>
    </main>
  );
}
