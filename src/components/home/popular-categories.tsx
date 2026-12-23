"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Tag } from "lucide-react";
import { apiGet } from "@/lib/api";
import type { Category } from "@/types";

export function PopularCategories() {
  const [items, setItems] = useState<Category[] | null>(null);

  useEffect(() => {
    apiGet<{ data: Category[] }>("/api/categories")
      .then((r) => setItems(r.data))
      .catch(() => setItems([]));
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-3xl font-bold">Popular Categories</h2>
      <p className="mt-2 text-muted-foreground">Find what you need, faster.</p>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
        {items === null
          ? Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-32 animate-pulse rounded-xl bg-muted" />
            ))
          : items.map((c) => (
              <Link
                key={c._id}
                href={`/listings?category=${c._id}`}
                className="flex h-32 flex-col items-center justify-center gap-3 rounded-xl border bg-card text-center transition hover:-translate-y-1 hover:border-primary hover:shadow-md"
              >
                <span className="rounded-full bg-soft p-3 text-primary">
                  <Tag className="size-6" />
                </span>
                <span className="text-sm font-medium">{c.name}</span>
              </Link>
            ))}
      </div>
    </section>
  );
}
