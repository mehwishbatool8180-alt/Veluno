import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroBanner } from "@/components/home/hero-banner";
import { CategoryGrid } from "@/components/home/category-grid";
import { FeatureHighlights } from "@/components/home/feature-highlights";
import { HotNewLaunches } from "@/components/home/hot-new-launches";
import { CuratedBundles } from "@/components/home/curated-bundles";
import { FeaturedBrands } from "@/components/home/featured-brands";
import { WhyChooseUs } from "@/components/home/why-choose-us";
import { HotRightNow } from "@/components/home/hot-right-now";
import { GlowGuide } from "@/components/home/glow-guide";
import { ConcernFilterGrid } from "@/components/home/concern-filter-grid";
import { NewsletterBand } from "@/components/home/newsletter-band";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroBanner />
        <CategoryGrid />
        <FeatureHighlights />
        <HotNewLaunches />
        <CuratedBundles />
        <FeaturedBrands />
        <WhyChooseUs />
        <HotRightNow />
        <GlowGuide />
        <ConcernFilterGrid />
        <NewsletterBand />
      </main>
      <Footer />
    </>
  );
}
