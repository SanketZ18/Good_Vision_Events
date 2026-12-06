import { HOMEPAGE_MEDIA } from "@/lib/homepageMedia";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesPreviewSection } from "@/components/sections/ServicesPreviewSection";
import { AdvantagesSection } from "@/components/sections/AdvantagesSection";
import { FeaturedThemesSection } from "@/components/sections/FeaturedThemesSection";
import { PortfolioPreviewSection } from "@/components/sections/PortfolioPreviewSection";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { CtaBannerSection } from "@/components/sections/CtaBannerSection";

export function HomePage() {
  return (
    <>
      <HeroSection heroImageSrc={HOMEPAGE_MEDIA.heroMandap} />
      <ServicesPreviewSection />
      <AdvantagesSection />
      <FeaturedThemesSection images={HOMEPAGE_MEDIA.themes} />
      <PortfolioPreviewSection images={HOMEPAGE_MEDIA.portfolio} />
      <BeforeAfterSection
        beforeSrc={HOMEPAGE_MEDIA.transform.before}
        afterSrc={HOMEPAGE_MEDIA.transform.after}
      />
      <CtaBannerSection />
    </>
  );
}
