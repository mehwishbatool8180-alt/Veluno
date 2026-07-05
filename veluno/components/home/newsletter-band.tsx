"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function NewsletterBand() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  }

  return (
    <section className="bg-ink pb-16 pt-4">
      <div className="container">
        <div className="rounded-card bg-charcoal px-6 py-12 text-center md:px-16">
          <h2 className="font-serif text-3xl text-cream md:text-4xl">Join the Community</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-cream/70">
            Subscribe to get exclusive access to new product launches, beauty tips, and
            member-only offers from Veluno.
          </p>
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="h-11 flex-1 rounded-pill border border-cream/20 bg-cream/10 px-4 text-sm text-cream outline-none placeholder:text-cream/50"
            />
            <Button type="submit" variant="inverse" size="md">
              Subscribe
            </Button>
          </form>
          {submitted && (
            <p role="status" className="mt-3 text-xs text-cream/70">
              Thanks for subscribing — check your inbox soon.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
