import Link from "next/link";
import { MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Listing } from "@/types";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={listing.images[0]}
        alt={listing.title}
        className="h-48 w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <Badge variant="secondary" className="w-fit capitalize">
          {listing.condition.replace("-", " ")}
        </Badge>
        <h3 className="line-clamp-1 font-semibold">{listing.title}</h3>
        <p className="line-clamp-2 text-sm text-muted-foreground">
          {listing.description}
        </p>
        <p className="text-lg font-bold text-primary">
          ৳ {listing.price.toLocaleString("en-US")}
        </p>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="size-3.5" />
          {listing.location}
          {listing.categoryId && ` · ${listing.categoryId.name}`}
        </p>
        <Button asChild className="mt-auto">
          <Link href={`/listings/${listing._id}`}>View Details</Link>
        </Button>
      </div>
    </div>
  );
}
