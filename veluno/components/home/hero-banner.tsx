"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CarouselArrows } from "@/components/ui/carousel-arrows";
import { heroSlides } from "@/data/homepage";

export function HeroBanner() {
  const [active, setActive] = useState(0);
  const slide = heroSlides[active];
  const total = heroSlides.length;

  const next = () => setActive((i) => (i + 1) % total);
  const prev = () => setActive((i) => (i - 1 + total) % total);

  return (
    <section className="container pt-4 md:pt-6">
      <div className="relative h-[520px] overflow-hidden rounded-card md:h-[560px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt={slide.headline}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-ink/10 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Gallery view link */}
        <button className="absolute right-6 top-6 z-10 flex items-center gap-2 rounded-pill bg-white/90 px-4 py-2 text-xs font-medium text-ink">
          <Play size={12} className="fill-ink" />
          Gallery View
        </button>

        {/* Headline block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="absolute bottom-8 left-6 z-10 max-w-md md:bottom-10 md:left-10"
        >
          <h1 className="font-serif text-4xl leading-tight text-cream md:text-5xl">
            {slide.headline}
          </h1>
          <p className="mt-4 max-w-sm text-sm text-cream/85">{slide.subtext}</p>
          <Button className="mt-6" size="lg">
            {slide.ctaText}
          </Button>
        </motion.div>

        {/* Floating product card */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute right-6 top-1/2 z-10 hidden w-64 -translate-y-1/2 rounded-2xl bg-white/95 p-3 shadow-lg md:flex md:items-center md:gap-3"
        >
          <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
            <Image
              src={slide.product.image}
              alt={slide.product.name}
              fill
              className="object-cover"
              sizes="64px"
            />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold">{slide.product.name}</p>
            <p className="line-clamp-2 text-xs text-stone">{slide.product.description}</p>
            <p className="mt-1 text-sm font-semibold">{slide.product.price}</p>
          </div>
        </motion.div>

        {/* Bottom controls: dots + counter + arrows */}
        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-4">
          <div className="flex items-center gap-2">
            {heroSlides.map((_, i) => (
              <span
                key={i}
                className={`h-1.5 rounded-pill transition-all ${
                  i === active ? "w-6 bg-cream" : "w-1.5 bg-cream/40"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-cream/80">
            {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
          <CarouselArrows onPrev={prev} onNext={next} inverse />
        </div>
      </div>
    </section>
  );
}
