"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PackageOpen } from "lucide-react";
import { apiGet } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ListingCard } from "@/components/listing-card";
import type { Listing } from "@/types";

export function FeaturedListings() {
  const [items, setItems] = useState<Listing[] | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    apiGet<{ data: Listing[] }>("/api/listings/featured")
      .then((r) => setItems(r.data))
      .catch(() => {
        setError(true);
        setItems([]);
      });
  }, []);

  return (
    <section className="bg-soft py-16">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">Featured Listings</h2>
            <p className="mt-2 text-muted-foreground">
              Hand-picked, admin-approved items.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/listings">View all</Link>
          </Button>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items === null &&
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-96 animate-pulse rounded-xl bg-muted" />
            ))}
          {items?.map((l) => (
            <ListingCard key={l._id} listing={l} />
          ))}
        </div>

        {items?.length === 0 && (
          <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed bg-card py-16 text-center">
            <PackageOpen className="size-10 text-muted-foreground" />
            <p className="font-medium">
              {error
                ? "Could not load listings. Please try again later."
                : "No featured listings yet."}
            </p>
            <Button asChild>
              <Link href="/listings">Explore Listings</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
