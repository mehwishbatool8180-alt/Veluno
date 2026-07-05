import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CarouselArrows } from "@/components/ui/carousel-arrows";
import { hotNewLaunch } from "@/data/homepage";

export function HotNewLaunches() {
  const { heading, description, circularImage, product } = hotNewLaunch;

  return (
    <section className="container section-py">
      <div className="grid items-center gap-8 md:grid-cols-3">
        {/* Left text */}
        <div>
          <h2 className="font-serif text-3xl">{heading}</h2>
          <p className="mt-3 max-w-xs text-sm text-stone">{description}</p>
          <CarouselArrows className="mt-6" />
        </div>

        {/* Center circular image with badge ring */}
        <div className="relative mx-auto flex h-56 w-56 items-center justify-center">
          <div className="absolute inset-0 animate-[spin_20s_linear_infinite] rounded-full border border-dashed border-ink/20" />
          <div className="relative h-44 w-44 overflow-hidden rounded-full">
            <Image
              src={circularImage}
              alt="Featured new launch"
              fill
              className="object-cover"
              sizes="176px"
            />
          </div>
        </div>

        {/* Right product card */}
        <div className="flex items-center gap-4 rounded-card bg-white p-5 shadow-sm">
          <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <div>
            <p className="font-medium text-ink">{product.name}</p>
            <p className="mt-1 text-xs text-stone">{product.description}</p>
            <p className="mt-2 font-semibold">{product.price}</p>
            <Button size="sm" className="mt-2">
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
