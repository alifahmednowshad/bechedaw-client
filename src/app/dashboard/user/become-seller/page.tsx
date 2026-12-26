"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageUploader } from "@/components/image-uploader";

type Application = {
  _id: string;
  businessName: string;
  status: "pending" | "approved" | "rejected";
} | null;

export default function BecomeSellerPage() {
  const [app, setApp] = useState<Application | undefined>(undefined);
  const [businessName, setBusinessName] = useState("");
  const [businessDescription, setBusinessDescription] = useState("");
  const [docs, setDocs] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    let active = true;
    api
      .get<{ data: Application }>("/api/seller-applications")
      .then((r) => active && setApp(r.data))
      .catch(() => active && setApp(null));
    return () => {
      active = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (businessName.trim().length < 2)
      next.businessName = "Business name is required";
    if (businessDescription.trim().length < 10)
      next.businessDescription = "Description must be at least 10 characters";
    if (docs.length === 0)
      next.docs = "Please upload your NID or business document";
    setErrors(next);
    if (Object.keys(next).length) return;

    setBusy(true);
    try {
      const r = await api.post<{ data: Application }>(
        "/api/seller-applications",
        {
          businessName,
          businessDescription,
          nidOrDocument: docs[0],
        },
      );
      setApp(r.data);
      toast.success("Application submitted. An admin will review it soon.");
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not submit application",
      );
    } finally {
      setBusy(false);
    }
  };

  if (app === undefined) {
    return <div className="h-64 animate-pulse rounded-xl bg-muted" />;
  }

  const showForm = !app || app.status === "rejected";

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Become a Seller</h1>

      {app && (
        <Card>
          <CardContent className="flex items-center gap-4 p-5">
            {app.status === "pending" && <Clock className="size-10 text-cta" />}
            {app.status === "approved" && (
              <CheckCircle2 className="size-10 text-success" />
            )}
            {app.status === "rejected" && (
              <XCircle className="size-10 text-destructive" />
            )}
            <div>
              <p className="font-semibold">{app.businessName}</p>
              <p className="text-sm capitalize text-muted-foreground">
                Application status: {app.status}
              </p>
              {app.status === "pending" && (
                <p className="text-sm text-muted-foreground">
                  An admin is reviewing your application.
                </p>
              )}
              {app.status === "rejected" && (
                <p className="text-sm text-muted-foreground">
                  Your application was rejected. You can update your details and
                  apply again.
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Seller application</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={submit} className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="bn">Business name</Label>
                <Input
                  id="bn"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                />
                {errors.businessName && (
                  <p className="text-sm text-destructive">
                    {errors.businessName}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="bd">Business description</Label>
                <Textarea
                  id="bd"
                  rows={4}
                  value={businessDescription}
                  onChange={(e) => setBusinessDescription(e.target.value)}
                />
                {errors.businessDescription && (
                  <p className="text-sm text-destructive">
                    {errors.businessDescription}
                  </p>
                )}
              </div>
              <div className="space-y-1.5">
                <Label>NID or business document (image)</Label>
                <ImageUploader value={docs} onChange={setDocs} max={1} />
                {errors.docs && (
                  <p className="text-sm text-destructive">{errors.docs}</p>
                )}
              </div>
              <Button type="submit" disabled={busy}>
                {busy ? "Submitting..." : "Submit application"}
              </Button>
            </form>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
