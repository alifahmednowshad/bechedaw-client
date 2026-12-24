import Link from "next/link";
import { Clock, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PendingSeller({ status }: { status?: string }) {
  const rejected = status === "rejected";
  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      {rejected ? (
        <XCircle className="mx-auto size-16 text-destructive" />
      ) : (
        <Clock className="mx-auto size-16 text-cta" />
      )}
      <h1 className="mt-4 text-2xl font-bold">
        {rejected
          ? "Seller application rejected"
          : "Seller account under review"}
      </h1>
      <p className="mt-3 text-muted-foreground">
        {rejected
          ? "Your seller account was not approved by the admin. You can still browse and buy products."
          : "An admin is reviewing your account. You will get a notification once it is approved. Until then you cannot create listings."}
      </p>
      <div className="mt-6 flex justify-center gap-3">
        <Button asChild>
          <Link href="/listings">Browse Listings</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
