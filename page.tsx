import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LandCard from "@/components/LandCard";
import type { LandWithRelations } from "@/lib/types";

const categories = [
  { key: "for_sale", label: "For Sale", desc: "Freehold parcels ready to own" },
  { key: "for_rent", label: "For Rent", desc: "Lease land short or long term" },
  { key: "residential", label: "Residential", desc: "Plots for building a home" },
  { key: "commercial", label: "Commercial", desc: "Sites for business & retail" },
  { key: "farm_land", label: "Farm Land", desc: "Agricultural & grazing land" },
];

export default async function HomePage() {
  const supabase = createClient();
  const { data } = await supabase
    .from("lands")
    .select("*, land_images(*), owner:profiles(*)")
    .eq("status", "approved")
    .eq("is_active", true)
    .order("created_at", { ascending: false })
    .limit(8);

  const listings = (data ?? []) as unknown as LandWithRelations[];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-charcoal-900/10 bg-sand-200 dark:border-sand-100/10 dark:bg-charcoal-950">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 30%, currentColor 1px, transparent 1px), radial-gradient(circle at 70% 60%, currentColor 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28">
          <span className="stamp-badge">Deed-verified listings</span>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Every parcel tells a story. Find the next chapter of yours.
          </h1>
          <p className="mt-4 max-w-xl text-charcoal-900/70 dark:text-sand-100/70">
            DhulMarket connects buyers, sellers, and renters of land across the
            country — with clear listings, real locations, and direct contact
            with owners.
          </p>
          <form action="/marketplace" className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <input
              name="q"
              placeholder="Search by city, district, or title…"
              className="input-field flex-1"
            />
            <button type="submit" className="btn-primary">
              Search land
            </button>
          </form>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/sell" className="btn-secondary">List your land</Link>
            <Link href="/marketplace" className="btn-secondary">Browse marketplace</Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <h2 className="font-display text-2xl font-semibold">Browse by category</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {categories.map((c) => (
            <Link
              key={c.key}
              href={`/marketplace?category=${c.key}`}
              className="card p-5 transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <p className="font-display text-lg font-semibold">{c.label}</p>
              <p className="mt-1 text-xs text-charcoal-900/60 dark:text-sand-100/60">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured listings */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">Newest listings</h2>
          <Link href="/marketplace" className="text-sm font-medium text-clay-500 hover:underline">
            View all
          </Link>
        </div>
        {listings.length === 0 ? (
          <p className="mt-8 text-sm text-charcoal-900/60 dark:text-sand-100/60">
            No listings yet — be the first to{" "}
            <Link href="/sell" className="text-clay-500 hover:underline">post land</Link>.
          </p>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((land) => (
              <LandCard key={land.id} land={land} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
