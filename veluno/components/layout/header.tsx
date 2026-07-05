"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Sparkle } from "lucide-react";
import { navLinks } from "@/data/homepage";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between md:h-20">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 text-lg font-semibold tracking-tight">
          <Sparkle size={18} className="fill-ink" />
          <span className="font-serif text-xl">Veluno</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="flex items-center gap-1 text-sm font-medium text-ink/80 transition-colors hover:text-ink"
            >
              {link.label}
              {link.label === "Categories" && <ChevronDown size={14} />}
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-3 md:gap-4">
          <div className="relative hidden md:block">
            <Search
              size={16}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-stone"
            />
            <input
              type="search"
              placeholder="Search"
              aria-label="Search products"
              className="h-9 w-40 rounded-pill border border-line bg-white/60 pl-9 pr-3 text-sm outline-none placeholder:text-stone lg:w-56"
            />
          </div>
          <button aria-label="Wishlist" className="text-ink/80 hover:text-ink">
            <Heart size={20} />
          </button>
          <button aria-label="Cart" className="text-ink/80 hover:text-ink">
            <ShoppingBag size={20} />
          </button>
          <div className="hidden h-8 w-8 overflow-hidden rounded-full bg-clay sm:block" aria-hidden />
          <button
            aria-label="Toggle menu"
            className="lg:hidden"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-line bg-cream px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm font-medium text-ink/80"
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
