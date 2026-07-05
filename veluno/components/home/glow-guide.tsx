import Image from "next/image";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/section-header";
import { PillTag } from "@/components/ui/pill-tag";
import { glowGuide } from "@/data/homepage";

export function GlowGuide() {
  return (
    <section className="bg-ink section-py">
      <div className="container">
        <SectionHeader title="Glow Guide" dark />
        <div className="grid gap-6 md:grid-cols-3">
          {glowGuide.map((article) => (
            <article key={article.title}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-card">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 33vw, 100vw"
                />
                <PillTag className="absolute left-3 top-3">{article.tag}</PillTag>
              </div>
              <h3 className="mt-4 font-serif text-lg text-cream">{article.title}</h3>
              <p className="mt-1 text-sm text-cream/70">{article.description}</p>
              <Link
                href="#"
                className="mt-3 inline-block text-xs font-medium text-cream underline underline-offset-4"
              >
                Read More
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
