"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, XCircle } from "lucide-react";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

type Order = { _id: string; listingTitle: string; amount: number };
type Result =
  | { state: "ok"; order: Order }
  | { state: "error"; message: string };

function SuccessContent() {
  const router = useRouter();
  const sessionId = useSearchParams().get("session_id");
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!sessionId) return;

    let active = true;
    api
      .post<{ data: Order }>("/api/orders/verify", { sessionId })
      .then((r) => active && setResult({ state: "ok", order: r.data }))
      .catch(
        (e) =>
          active &&
          setResult({
            state: "error",
            message:
              e instanceof Error ? e.message : "Could not verify the payment",
          }),
      );
    return () => {
      active = false;
    };
  }, [isPending, user, sessionId, router]);

  const role = (user as { role?: string } | undefined)?.role ?? "user";
  const ordersHref =
    role === "seller"
      ? "/dashboard/seller/purchases"
      : "/dashboard/user/orders";

  if (!sessionId || result?.state === "error") {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <XCircle className="mx-auto size-16 text-destructive" />
        <h1 className="mt-4 text-2xl font-bold">
          We could not confirm your payment
        </h1>
        <p className="mt-2 text-muted-foreground">
          {result?.state === "error"
            ? result.message
            : "Missing payment information."}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild>
            <Link href={ordersHref}>My orders</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/">Back to Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <div className="mx-auto size-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="mt-4 text-muted-foreground">Confirming your payment...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <CheckCircle2 className="mx-auto size-16 text-primary" />
      <h1 className="mt-4 text-3xl font-bold">Payment successful</h1>
      <p className="mt-2 text-muted-foreground">
        Thank you! Your order for{" "}
        <b className="text-foreground">{result.order.listingTitle}</b> is
        confirmed. The seller has been notified.
      </p>
      <p className="mt-4 text-2xl font-bold text-primary">
        ৳ {result.order.amount.toLocaleString("en-US")}
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild>
          <Link href={ordersHref}>View my orders</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/listings">Keep browsing</Link>
        </Button>
      </div>
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense>
      <SuccessContent />
    </Suspense>
  );
}
