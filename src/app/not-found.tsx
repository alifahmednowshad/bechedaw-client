import Link from "next/link";
import { Home, Search } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex min-h-[70vh] items-center justify-center bg-soft px-4">
        <div className="max-w-lg text-center">
          <p className="text-8xl font-bold text-primary">404</p>
          <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
          <p className="mt-3 text-muted-foreground">
            The page you are looking for does not exist, was moved, or the link
            is incorrect.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/">
                <Home className="size-4" />
                Back to Home
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/listings">
                <Search className="size-4" />
                Browse Listings
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
