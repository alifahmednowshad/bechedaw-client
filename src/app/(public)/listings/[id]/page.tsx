"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { MapPin, Eye, Store } from "lucide-react";
import { apiGet } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Listing } from "@/types";

export default function ListingDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [listing, setListing] = useState<Listing | null>(null);
  const [state, setState] = useState<"loading" | "ok" | "notfound">("loading");
  const [active, setActive] = useState(0);

  useEffect(() => {
    apiGet<{ data: Listing }>(`/api/listings/${id}`)
      .then((r) => {
        setListing(r.data);
        setState("ok");
      })
      .catch(() => setState("notfound"));
  }, [id]);

  if (state === "loading") {
    return (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2">
        <div className="h-96 animate-pulse rounded-xl bg-muted" />
        <div className="space-y-4">
          <div className="h-8 w-2/3 animate-pulse rounded bg-muted" />
          <div className="h-6 w-1/3 animate-pulse rounded bg-muted" />
          <div className="h-32 animate-pulse rounded bg-muted" />
        </div>
      </div>
    );
  }

  if (state === "notfound" || !listing) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Listing not found</h1>
        <p className="mt-2 text-muted-foreground">
          It may have been removed or is not available.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/listings">Back to listings</Link>
        </Button>
      </div>
    );
  }

  const sold = listing.status === "sold";

  const buy = () => {
    if (!session?.user) {
      router.push(`/login?redirect=/listings/${listing._id}`);
      return;
    }
    router.push(`/checkout/${listing._id}`);
  };

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-10 md:grid-cols-2">
      <div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={listing.images[active]}
          alt={listing.title}
          className="h-96 w-full rounded-xl border object-cover"
        />
        {listing.images.length > 1 && (
          <div className="mt-3 flex gap-2">
            {listing.images.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={src}
                src={src}
                alt=""
                onClick={() => setActive(i)}
                className={`size-20 cursor-pointer rounded-lg border-2 object-cover ${
                  i === active ? "border-primary" : "border-transparent"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="capitalize">
            {listing.condition.replace("-", " ")}
          </Badge>
          {listing.categoryId && (
            <Badge variant="outline">{listing.categoryId.name}</Badge>
          )}
          {sold && <Badge variant="destructive">Sold</Badge>}
        </div>

        <h1 className="text-3xl font-bold">{listing.title}</h1>
        <p className="text-3xl font-bold text-primary">
          ৳ {listing.price.toLocaleString("en-US")}
        </p>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="size-4" />
            {listing.location}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="size-4" />
            {listing.views ?? 0} views
          </span>
        </div>

        <p className="whitespace-pre-line leading-relaxed text-muted-foreground">
          {listing.description}
        </p>

        {listing.sellerId && (
          <div className="flex items-center gap-3 rounded-xl border bg-soft p-4">
            <Store className="size-8 text-primary" />
            <div>
              <p className="font-semibold">
                {listing.sellerId.businessName || listing.sellerId.name}
              </p>
              <p className="text-sm text-muted-foreground">Verified seller</p>
            </div>
          </div>
        )}

        <Button size="lg" className="w-full" disabled={sold} onClick={buy}>
          {sold ? "Sold out" : "Buy Now"}
        </Button>
      </div>
    </div>
  );
}
