"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Facebook, Twitter, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { footerColumns } from "@/data/homepage";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="border-t border-line bg-cream">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div className="md:col-span-2">
            <h3 className="text-sm font-semibold">Subscribe to Newsletter</h3>
            <form className="mt-4 flex max-w-xs gap-2">
              <label htmlFor="footer-email" className="sr-only">
                Email Address
              </label>
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address"
                className="h-10 flex-1 rounded-pill border border-line bg-white px-4 text-sm outline-none placeholder:text-stone"
              />
              <Button type="submit" size="sm">
                Submit
              </Button>
            </form>
          </div>

          {footerColumns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="mt-4 space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-stone hover:text-ink">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-line pt-6 text-xs text-stone md:flex-row">
          <p>© {new Date().getFullYear()} Veluno. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Twitter size={16} />
            <Facebook size={16} />
            <Instagram size={16} />
            <Linkedin size={16} />
          </div>
        </div>
      </div>
    </footer>
  );
}
