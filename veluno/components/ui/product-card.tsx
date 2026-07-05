import Image from "next/image";
import { Button } from "@/components/ui/button";

export interface ProductCardProps {
  image: string;
  name: string;
  description?: string;
  price: string;
  variant?: "standard" | "compact";
  ctaLabel?: string;
}

export function ProductCard({
  image,
  name,
  description,
  price,
  variant = "standard",
  ctaLabel,
}: ProductCardProps) {
  if (variant === "compact") {
    return (
      <div className="flex items-center gap-4 rounded-card bg-white p-4 shadow-sm">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
          <Image src={image} alt={name} fill className="object-cover" sizes="64px" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{name}</p>
          <p className="text-sm font-semibold">{price}</p>
        </div>
        {ctaLabel && (
          <Button size="sm" className="shrink-0">
            {ctaLabel}
          </Button>
        )}
      </div>
    );
  }

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden rounded-card bg-clay/30">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 1024px) 25vw, 50vw"
        />
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-semibold text-ink">{name}</h3>
        {description && (
          <p className="mt-0.5 text-xs text-stone">{description}</p>
        )}
        <p className="mt-1 text-sm font-semibold text-ink">{price}</p>
      </div>
    </article>
  );
}
