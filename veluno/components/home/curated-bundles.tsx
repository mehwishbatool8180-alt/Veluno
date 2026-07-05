import { SectionHeader } from "@/components/ui/section-header";
import { ProductCard } from "@/components/ui/product-card";
import { bundles } from "@/data/homepage";

export function CuratedBundles() {
  return (
    <section className="container section-py">
      <SectionHeader title="Curated Beauty Bundles" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {bundles.map((bundle) => (
          <ProductCard
            key={bundle.name}
            image={bundle.image}
            name={bundle.name}
            description={bundle.description}
            price={bundle.price}
          />
        ))}
      </div>
    </section>
  );
}
