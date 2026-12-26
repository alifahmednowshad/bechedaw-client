"use client";

import { useEffect, useState } from "react";
import { z } from "zod";
import { apiGet } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUploader } from "@/components/image-uploader";
import type { Category } from "@/types";

export type ListingFormValues = {
  title: string;
  description: string;
  categoryId: string;
  condition: string;
  price: string;
  location: string;
  images: string[];
};

const schema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(120),
  description: z.string().min(10, "Description must be at least 10 characters"),
  categoryId: z.string().min(1, "Select a category"),
  condition: z.enum(["new", "like-new", "used", "refurbished"], {
    message: "Select the condition",
  }),
  price: z.coerce
    .number({ message: "Enter a valid price" })
    .positive("Price must be greater than 0"),
  location: z.string().min(2, "Location is required"),
  images: z.array(z.string()).min(1, "Add at least one image").max(6),
});

const selectCls =
  "h-9 w-full rounded-md border border-input bg-white px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring";

const empty: ListingFormValues = {
  title: "",
  description: "",
  categoryId: "",
  condition: "",
  price: "",
  location: "",
  images: [],
};

export function ListingForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial?: Partial<ListingFormValues>;
  submitLabel: string;
  onSubmit: (data: z.infer<typeof schema>) => Promise<void>;
}) {
  const [v, setV] = useState<ListingFormValues>({ ...empty, ...initial });
  const [categories, setCategories] = useState<Category[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    let active = true;
    apiGet<{ data: Category[] }>("/api/categories")
      .then((r) => active && setCategories(r.data))
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const set = <K extends keyof ListingFormValues>(
    k: K,
    val: ListingFormValues[K],
  ) => setV((p) => ({ ...p, [k]: val }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(v);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      parsed.error.issues.forEach((i) => {
        const key = String(i.path[0]);
        if (!next[key]) next[key] = i.message;
      });
      setErrors(next);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await onSubmit(parsed.data);
    } finally {
      setBusy(false);
    }
  };

  const err = (k: string) =>
    errors[k] ? <p className="text-sm text-destructive">{errors[k]}</p> : null;

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="space-y-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={v.title}
          onChange={(e) => set("title", e.target.value)}
        />
        {err("title")}
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="desc">Description</Label>
        <Textarea
          id="desc"
          rows={5}
          value={v.description}
          onChange={(e) => set("description", e.target.value)}
        />
        {err("description")}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Category</Label>
          <select
            className={selectCls}
            value={v.categoryId}
            onChange={(e) => set("categoryId", e.target.value)}
          >
            <option value="">Select category</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>
                {c.name}
              </option>
            ))}
          </select>
          {err("categoryId")}
        </div>
        <div className="space-y-1.5">
          <Label>Condition</Label>
          <select
            className={selectCls}
            value={v.condition}
            onChange={(e) => set("condition", e.target.value)}
          >
            <option value="">Select condition</option>
            <option value="new">New</option>
            <option value="like-new">Like new</option>
            <option value="used">Used</option>
            <option value="refurbished">Refurbished</option>
          </select>
          {err("condition")}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="price">Price (৳)</Label>
          <Input
            id="price"
            type="number"
            min={1}
            value={v.price}
            onChange={(e) => set("price", e.target.value)}
          />
          {err("price")}
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="loc">Location</Label>
          <Input
            id="loc"
            value={v.location}
            onChange={(e) => set("location", e.target.value)}
            placeholder="e.g. Dhaka"
          />
          {err("location")}
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Images (up to 6)</Label>
        <ImageUploader
          value={v.images}
          onChange={(urls) => set("images", urls)}
          max={6}
        />
        {err("images")}
      </div>
      <Button type="submit" disabled={busy}>
        {busy ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
}
