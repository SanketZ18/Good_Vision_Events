import corporateHall from "@/assets/images/andy-wang-5mwo_CgCXaA-unsplash.jpg";
import productionOne from "@/assets/images/anubhav-event-productions-KTEtxTbW3zo-unsplash.jpg";
import productionTwo from "@/assets/images/anubhav-event-productions-vA7c_aEqKnk-unsplash.jpg";
import productionThree from "@/assets/images/anubhav-event-productions-yfhXPFnP14Y-unsplash.jpg";
import celebration from "@/assets/images/ben-rosett-nYugmV-SY6s-unsplash.jpg";
import floralTable from "@/assets/images/chuttersnap-aEnH4hJ_Mrs-unsplash.jpg";
import weddingMandap from "@/assets/images/roshan-pms-2XXQkrL0k-Q-unsplash.jpg";
import banquetHall from "@/assets/images/sr-engineers-and-consultants-S3Qh6mNZbLc-unsplash.jpg";
import conferenceStage from "@/assets/images/service-conference-panel.jpg";
import destinationPalace from "@/assets/images/service-destination-palace.jpg";
import marigoldDecor from "@/assets/images/service-marigold-garlands.jpg";
import engagementTheme from "@/assets/images/theme-engagement.jpg";
import haldiTheme from "@/assets/images/theme-haldi.jpg";
import maharashtrianTheme from "@/assets/images/theme-maharashtrian.jpg";
import floralTheme from "@/assets/images/theme-modern-floral.jpg";
import rajasthaniTheme from "@/assets/images/theme-rajasthani.jpg";
import sangeetTheme from "@/assets/images/theme-sangeet.jpg";
import southIndianTheme from "@/assets/images/theme-south-indian.jpg";
import servicesCenter from "@/assets/images/2.png";
import servicePromiseBackground from "@/assets/images/1.jpg";
import servicesShowcaseBackground from "@/assets/images/2.jpeg";
import heroChuttersnap from "@/assets/images/chuttersnap-aEnH4hJ_Mrs-unsplash.jpg";
import heroEngagement from "@/assets/images/theme-engagement.jpg";
import heroLalit from "@/assets/images/lalit-jakhar-h7nP2FOQIPY-unsplash.jpg";
import heroHamza from "@/assets/images/hamza-nouasria--3pvRUfQc-c-unsplash.jpg";
import heroReception from "@/assets/images/portfolio-reception.jpg";
import pageHeroHome from "@/assets/images/bg1.jpeg";
import pageHeroAbout from "@/assets/images/bg2.jpg";
import pageHeroServices from "@/assets/images/bg3.jpg";
import pageHeroThemes from "@/assets/images/bg4.jpg";
import pageHeroPackages from "@/assets/images/bg5.jpeg";
import pageHeroPortfolio from "@/assets/images/bg6.jpg";
import pageHeroTestimonials from "@/assets/images/bg7.jpg";
import pageHeroBlog from "@/assets/images/bg8.jpeg";
import pageHeroContact from "@/assets/images/bg9.jpg";

export const LOCAL_MEDIA = {
  servicesBackground: servicePromiseBackground,
  servicesShowcaseBackground,
  servicesCenter,
  heroSlides: [heroHamza, heroChuttersnap, heroEngagement, heroLalit, heroReception],
  heroBackgroundSlides: [pageHeroHome, pageHeroAbout, pageHeroServices, pageHeroThemes, pageHeroPackages, pageHeroPortfolio, pageHeroTestimonials, pageHeroBlog, pageHeroContact],
  pageHeroes: {
    home: pageHeroHome,
    about: pageHeroAbout,
    services: heroHamza,
    themes: pageHeroThemes,
    packages: pageHeroHome,
    portfolio: pageHeroPortfolio,
    testimonials: pageHeroTestimonials,
    blog: pageHeroBlog,
    contact: pageHeroContact,
  },
  homePortfolio: [weddingMandap, corporateHall, celebration, productionOne, floralTable, banquetHall],
  serviceImages: [conferenceStage, destinationPalace, marigoldDecor, productionTwo],
  themeImages: [engagementTheme, haldiTheme, maharashtrianTheme, floralTheme, rajasthaniTheme, sangeetTheme, southIndianTheme],
  testimonialAvatars: [weddingMandap, floralTable, celebration, productionThree, banquetHall],
  blogImages: [weddingMandap, corporateHall, floralTable, banquetHall, marigoldDecor, conferenceStage, celebration],
} as const;
