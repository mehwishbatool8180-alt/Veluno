"use client";

import { useState, useMemo } from "react";
import { SectionHeader } from "@/components/ui/section-header";
import { FilterTabs } from "@/components/ui/filter-tabs";
import { ProductCard } from "@/components/ui/product-card";
import { concernFilters, concernProducts } from "@/data/homepage";

export function ConcernFilterGrid() {
  const [active, setActive] = useState(concernFilters[0]);

  const filtered = useMemo(
    () => concernProducts.filter((p) => p.tags.includes(active)),
    [active]
  );

  const list = filtered.length > 0 ? filtered : concernProducts;

  return (
    <section className="container section-py">
      <SectionHeader title="Made for Your Concern" />
      <FilterTabs options={concernFilters} active={active} onChange={setActive} />
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
        {list.map((product) => (
          <ProductCard
            key={product.name}
            image={product.image}
            name={product.name}
            price={product.price}
          />
        ))}
      </div>
    </section>
  );
}
