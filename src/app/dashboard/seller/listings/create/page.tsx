"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { ListingForm } from "@/components/dashboard/listing-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CreateListingPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-3xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Create listing</CardTitle>
          <p className="text-sm text-muted-foreground">
            Your listing will be reviewed by an admin before it appears on the
            marketplace.
          </p>
        </CardHeader>
        <CardContent>
          <ListingForm
            submitLabel="Submit for approval"
            onSubmit={async (data) => {
              try {
                await api.post("/api/seller/listings", data);
                toast.success("Listing submitted for admin approval");
                router.push("/dashboard/seller/listings");
              } catch (e) {
                toast.error(
                  e instanceof Error ? e.message : "Could not create listing",
                );
              }
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
