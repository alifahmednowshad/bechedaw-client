"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  UserPlus,
  PackagePlus,
  ShieldCheck,
  Star,
  BadgeCheck,
  ClipboardCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PopularCategories } from "@/components/home/popular-categories";
import { FeaturedListings } from "@/components/home/featured-listings";

const steps = [
  {
    icon: UserPlus,
    title: "Create your account",
    text: "Join as a buyer or apply to sell.",
  },
  {
    icon: PackagePlus,
    title: "List or browse",
    text: "Post a product or search by price and location.",
  },
  {
    icon: ShieldCheck,
    title: "Pay securely",
    text: "Checkout online, verified on our server.",
  },
  {
    icon: Star,
    title: "Receive and review",
    text: "Confirm delivery and rate the seller.",
  },
];

const reasons = [
  {
    icon: BadgeCheck,
    title: "Verified Sellers",
    text: "Every seller is approved by an admin first.",
  },
  {
    icon: ClipboardCheck,
    title: "Moderated Listings",
    text: "Each listing is reviewed before it goes live.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payments",
    text: "Payments are verified on the server.",
  },
  {
    icon: Star,
    title: "Community Reviews",
    text: "Real ratings from real buyers.",
  },
  {
    icon: Sparkles,
    title: "AI Shopping Assistant",
    text: "Describe what you need and get matches.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 lg:grid-cols-2 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Verified sellers · Secure payments
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Give good things a second home.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              Buy and sell pre-owned goods in one trusted community marketplace.
              Every seller is approved and every listing is reviewed.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-cta text-cta-foreground hover:bg-cta/90"
                asChild
              >
                <Link href="/register">Start Selling</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/listings">Explore Listings</Link>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-4"
          >
            {["Electronics", "Furniture", "Vehicles", "Books"].map((n, i) => (
              <div
                key={n}
                className={`flex h-40 items-end rounded-2xl p-4 text-lg font-semibold ${
                  i % 3 === 0
                    ? "bg-primary text-white"
                    : i === 1
                      ? "bg-cta text-cta-foreground"
                      : "bg-forest text-white"
                }`}
              >
                {n}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <PopularCategories />
      <FeaturedListings />

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">
          How Bechedaw.com works
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-xl border bg-card p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-primary text-white">
                <s.icon className="size-6" />
              </span>
              <h3 className="mt-4 font-semibold">
                {i + 1}. {s.title}
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-soft py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">
            Why choose Bechedaw.com?
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="rounded-xl border bg-card p-5 text-center transition hover:shadow-md"
              >
                <r.icon className="mx-auto size-8 text-primary" />
                <h3 className="mt-3 font-semibold">{r.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-cta p-10 text-cta-foreground md:flex-row">
          <div>
            <h2 className="text-3xl font-bold">
              Got something you no longer need?
            </h2>
            <p className="mt-2">Turn it into cash in a few minutes.</p>
          </div>
          <Button
            size="lg"
            className="bg-primary text-white hover:bg-primary/90"
            asChild
          >
            <Link href="/register">Become a Seller</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
