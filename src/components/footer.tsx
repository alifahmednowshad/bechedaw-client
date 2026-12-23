import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Logo } from "@/components/navbar";

export function Footer() {
  return (
    <footer className="bg-forest text-soft">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="text-sm text-soft/80">
            A trusted community marketplace for pre-owned goods across
            Bangladesh.
          </p>
          <div className="flex gap-3">
            <a
              href="#"
              aria-label="X"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
            >
              <FaXTwitter />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="rounded-full bg-white/10 p-2 hover:bg-white/20"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-soft/80">
            <li>
              <Link href="/listings" className="hover:text-white">
                Browse Listings
              </Link>
            </li>
            <li>
              <Link href="/categories" className="hover:text-white">
                Categories
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-white">
                Become a Seller
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Company</h4>
          <ul className="space-y-2 text-sm text-soft/80">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-white">
                Terms
              </Link>
            </li>
          </ul>
          <ul className="mt-4 space-y-2 text-sm text-soft/80">
            <li className="flex items-center gap-2">
              <Mail className="size-4" /> support@bechedaw.com
            </li>
            <li className="flex items-center gap-2">
              <Phone className="size-4" /> +880 1234-567890
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4" /> Dhaka, Bangladesh
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-semibold text-white">Newsletter</h4>
          <p className="mb-3 text-sm text-soft/80">
            Get new listings and tips in your inbox.
          </p>
          <form className="flex gap-2">
            <Input
              type="email"
              placeholder="Your email"
              className="bg-white/10 text-white placeholder:text-soft/60"
            />
            <Button
              type="button"
              className="bg-cta text-cta-foreground hover:bg-cta/90"
            >
              Join
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-soft/70">
        © 2026 Bechedaw.com. All rights reserved.
      </div>
    </footer>
  );
}
