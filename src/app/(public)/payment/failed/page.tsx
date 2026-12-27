import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentFailedPage() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <XCircle className="mx-auto size-16 text-destructive" />
      <h1 className="mt-4 text-3xl font-bold">Payment was not completed</h1>
      <p className="mt-2 text-muted-foreground">
        The payment was cancelled or did not go through. You have not been
        charged. You can try again from the listing page.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button asChild>
          <Link href="/listings">Browse listings</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    </div>
  );
}
