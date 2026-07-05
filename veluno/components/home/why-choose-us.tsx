import Image from "next/image";
import { ShieldCheck, Leaf, PawPrint, Lock } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { whyChooseUs } from "@/data/homepage";

const icons = [Leaf, ShieldCheck, PawPrint, Lock];

export function WhyChooseUs() {
  return (
    <section className="container section-py">
      <SectionHeader title="Why Choose Us" />
      <div className="grid gap-6 md:grid-cols-2 md:gap-10">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card md:aspect-auto">
          <Image
            src={whyChooseUs.image}
            alt="Skincare close-up"
            fill
            className="object-cover"
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          {whyChooseUs.points.map((point, i) => {
            const Icon = icons[i];
            return (
              <div key={point.title}>
                <Icon size={20} className="mb-3 text-ink" />
                <p className="text-sm font-semibold">{point.title}</p>
                <p className="mt-1 text-xs text-stone">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
