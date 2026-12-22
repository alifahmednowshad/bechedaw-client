import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center gap-4 bg-soft">
      <Button>Explore Listings</Button>
      <Button className="bg-cta text-cta-foreground hover:bg-cta/90">
        Start Selling
      </Button>
    </main>
  );
}
