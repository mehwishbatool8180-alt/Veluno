import Image from "next/image";
import { Sparkles, ShieldCheck, Leaf, TrendingUp } from "lucide-react";
import { whyChooseUs, featureHighlights } from "@/data/homepage";

const icons = [ShieldCheck, Leaf, Sparkles, TrendingUp];

export function FeatureHighlights() {
  const [left1, right1, left2, right2] = featureHighlights;
  const IconL1 = icons[0];
  const IconR1 = icons[1];
  const IconL2 = icons[2];
  const IconR2 = icons[3];

  return (
    <section className="container section-py">
      <div className="relative flex flex-col items-center gap-6 md:flex-row md:justify-center">
        {/* Left cards */}
        <div className="order-2 flex w-full flex-col gap-4 md:order-1 md:w-56">
          <FeatureCard icon={IconL1} title={left1.title} description={left1.description} />
          <FeatureCard icon={IconL2} title={left2.title} description={left2.description} />
        </div>

        {/* Center rotated image */}
        <div className="relative order-1 h-64 w-64 shrink-0 overflow-hidden rounded-[40%] rotate-[-8deg] shadow-xl md:order-2 md:h-80 md:w-80">
          <Image
            src={whyChooseUs.image}
            alt="Skincare texture close-up"
            fill
            className="object-cover"
            sizes="320px"
          />
        </div>

        {/* Right cards */}
        <div className="order-3 flex w-full flex-col gap-4 md:w-56">
          <FeatureCard icon={IconR1} title={right1.title} description={right1.description} />
          <FeatureCard icon={IconR2} title={right2.title} description={right2.description} />
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm">
      <Icon size={18} className="mb-2 text-ink" />
      <p className="text-sm font-semibold text-ink">{title}</p>
      <p className="mt-1 text-xs text-stone">{description}</p>
    </div>
  );
}
