"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { useApiData } from "@/hooks/use-api-data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Listing } from "@/types";

export default function CheckoutPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const { data, loading, error } = useApiData<{ data: Listing }>(
    `/api/listings/${id}`,
  );

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!isPending && !user) {
      router.replace(`/login?redirect=/checkout/${id}`);
    }
  }, [isPending, user, id, router]);

  if (isPending || !user || loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="h-96 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  const listing = data?.data;
  if (error || !listing || listing.status === "sold") {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">This item is not available</h1>
        <p className="mt-2 text-muted-foreground">
          It may have been sold or removed.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/listings">Browse listings</Link>
        </Button>
      </div>
    );
  }

  const set = (k: keyof typeof form, v: string) =>
    setForm((p) => ({ ...p, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (form.fullName.trim().length < 2)
      next.fullName = "Full name is required";
    if (form.phone.trim().length < 7) next.phone = "Enter a valid phone number";
    if (form.address.trim().length < 5) next.address = "Address is required";
    if (form.city.trim().length < 2) next.city = "City is required";
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const r = await api.post<{ url: string }>("/api/orders/checkout", {
        listingId: listing._id,
        shippingAddress: form,
      });
      window.location.href = r.url;
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not start the payment",
      );
      setBusy(false);
    }
  };

  const err = (k: string) =>
    errors[k] ? <p className="text-sm text-destructive">{errors[k]}</p> : null;

  return (
    <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 md:grid-cols-[1fr_340px]">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Shipping details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={submit} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="fullName">Full name</Label>
              <Input
                id="fullName"
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder={user.name}
              />
              {err("fullName")}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="phone">Phone</Label>
              <Input
                id="phone"
                value={form.phone}
                onChange={(e) => set("phone", e.target.value)}
              />
              {err("phone")}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="address">Address</Label>
              <Input
                id="address"
                value={form.address}
                onChange={(e) => set("address", e.target.value)}
              />
              {err("address")}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
              />
              {err("city")}
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-cta text-cta-foreground hover:bg-cta/90"
              disabled={busy}
            >
              <Lock className="size-4" />
              {busy
                ? "Redirecting to payment..."
                : "Continue to secure payment"}
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              You will be redirected to Stripe to complete your payment
              securely.
            </p>
          </form>
        </CardContent>
      </Card>

      <Card className="h-fit">
        <CardHeader>
          <CardTitle>Order summary</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="h-40 w-full rounded-lg object-cover"
          />
          <p className="font-semibold">{listing.title}</p>
          <p className="text-sm text-muted-foreground">{listing.location}</p>
          <div className="flex justify-between border-t pt-3 text-lg font-bold">
            <span>Total</span>
            <span className="text-primary">
              ৳ {listing.price.toLocaleString("en-US")}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            The final amount is confirmed on our server from the listing price.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
