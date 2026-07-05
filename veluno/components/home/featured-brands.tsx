import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { Button } from "@/components/ui/button";
import { brands } from "@/data/homepage";

export function FeaturedBrands() {
  return (
    <section className="container section-py">
      <SectionHeader title="Featured Brands" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6">
        {brands.map((brand) => (
          <div
            key={brand.name}
            className="relative aspect-[4/3] overflow-hidden rounded-card"
          >
            <Image
              src={brand.image}
              alt={brand.name}
              fill
              className="object-cover"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-cream">{brand.name}</span>
              <Button size="sm">Shop Now</Button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
