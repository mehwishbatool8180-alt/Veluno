import Image from "next/image";
import { SectionHeader } from "@/components/ui/section-header";
import { hotRightNow } from "@/data/homepage";

export function HotRightNow() {
  const { featured, limitedEdition } = hotRightNow;

  return (
    <section className="container section-py">
      <SectionHeader title="Hot Right Now" />
      <div className="grid gap-6 md:grid-cols-2">
        {/* Left: featured product overlay */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-card">
          <Image
            src={featured.image}
            alt={featured.name}
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl bg-ink/60 p-3 backdrop-blur">
            <div>
              <p className="text-sm font-semibold text-cream">{featured.name}</p>
              <p className="text-xs text-cream/80">{featured.description}</p>
            </div>
            <span className="ml-auto shrink-0 text-sm font-semibold text-cream">
              {featured.price}
            </span>
          </div>
        </div>

        {/* Right: limited edition cluster */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[2/1] overflow-hidden rounded-card md:aspect-[16/9]">
            <Image
              src={limitedEdition.centerImage}
              alt="Limited edition products"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
              <span className="rounded-pill bg-white/90 px-4 py-2 text-xs font-medium text-ink">
                {limitedEdition.badge}
              </span>
            </div>
          </div>
          {limitedEdition.images.map((img, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-card">
              <Image
                src={img}
                alt="Limited edition item"
                fill
                className="object-cover"
                sizes="25vw"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
