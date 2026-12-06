import stoneReceptionImg from "@/assets/images/portfolio-reception.jpg";
import lotusMandapImg from "@/assets/images/floral-lotus-toran.jpg";
import palaceMandapImg from "@/assets/images/theme-rajasthani.jpg";
import marigoldHaldiImg from "@/assets/images/theme-haldi.jpg";
import emeraldSangeetImg from "@/assets/images/theme-sangeet.jpg";
import chandelierBanquetImg from "@/assets/images/portfolio-banquet.jpg";
import corporateAwardsImg from "@/assets/images/portfolio-corporate.jpg";
import deepotsavCulturalImg from "@/assets/images/festive-rangoli-diya.jpg";
import transformBeforeImg from "@/assets/images/transform-before.jpg";
import type { PortfolioProjectId } from "@/data/portfolio";

export const PORTFOLIO_MEDIA: Record<PortfolioProjectId, string> = {
  stoneReception: stoneReceptionImg,
  lotusMandap: lotusMandapImg,
  palaceMandap: palaceMandapImg,
  marigoldHaldi: marigoldHaldiImg,
  emeraldSangeet: emeraldSangeetImg,
  chandelierBanquet: chandelierBanquetImg,
  corporateAwards: corporateAwardsImg,
  deepotsavCultural: deepotsavCulturalImg,
};

export const PORTFOLIO_TRANSFORMATION_MEDIA = {
  before: transformBeforeImg,
  after: corporateAwardsImg,
} as const;
