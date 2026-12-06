import weddingsImg from "@/assets/images/theme-maharashtrian.jpg";
import birthdaysImg from "@/assets/images/portfolio-banquet.jpg";
import traditionalImg from "@/assets/images/floral-lotus-toran.jpg";
import preweddingImg from "@/assets/images/theme-haldi.jpg";
import corporateImg from "@/assets/images/service-conference-panel.jpg";
import collegeImg from "@/assets/images/theme-sangeet.jpg";
import festivalsImg from "@/assets/images/service-marigold-garlands.jpg";
import destinationImg from "@/assets/images/service-destination-palace.jpg";
import type { ServiceImageKey } from "@/data/services";

export const SERVICES_MEDIA: Record<ServiceImageKey, string> = {
  weddings: weddingsImg,
  birthdays: birthdaysImg,
  traditional: traditionalImg,
  prewedding: preweddingImg,
  corporate: corporateImg,
  college: collegeImg,
  festivals: festivalsImg,
  destination: destinationImg,
};
