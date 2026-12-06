import heroMandap from "@/assets/images/theme-maharashtrian.jpg";
import themeCourtyard from "@/assets/images/portfolio-reception.jpg";
import themeHaldi from "@/assets/images/theme-haldi.jpg";
import themeSangeet from "@/assets/images/theme-sangeet.jpg";
import portfolioFloral from "@/assets/images/floral-lotus-toran.jpg";
import portfolioBanquet from "@/assets/images/portfolio-banquet.jpg";
import portfolioFestival from "@/assets/images/festive-rangoli-diya.jpg";
import transformBefore from "@/assets/images/transform-before.jpg";
import transformAfter from "@/assets/images/portfolio-corporate.jpg";

export const HOMEPAGE_MEDIA = {
  heroMandap,
  themes: {
    themeCourtyard,
    themeHaldi,
    themeSangeet,
  },
  portfolio: {
    portfolioFloral,
    portfolioBanquet,
    portfolioFestival,
  },
  transform: {
    before: transformBefore,
    after: transformAfter,
  },
} as const;
