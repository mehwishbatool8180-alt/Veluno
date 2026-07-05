import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { categories } from "@/data/homepage";

export function CategoryGrid() {
  return (
    <section className="container section-py">
      <SectionHeader title="Explore By Category" />
      <div className="grid grid-cols-3 gap-3 md:grid-cols-6 md:gap-4">
        {categories.map((cat) => (
          <div
            key={cat.label}
            className="group relative aspect-square overflow-hidden rounded-2xl"
          >
            <Image
              src={cat.image}
              alt={cat.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(min-width: 768px) 16vw, 30vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs font-medium text-cream">
              {cat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
