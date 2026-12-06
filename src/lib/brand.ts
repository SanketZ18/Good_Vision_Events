export interface BrandConfig {
  companyName: string;
  isSamplePlaceholder: boolean;
  primaryRegion: string;
  serviceCities: readonly string[];
  supportedLanguages: readonly ("en" | "mr" | "hi")[];
  enquiryEndpoint: string | null;
  whatsappNumber: string | null;
  companyPhone: string | null;
  companyEmail: string | null;
  instagramUrl: string | null;
  companyAddress: string | null;
  mapEmbedUrl: string | null;
  mapLinkUrl: string | null;
}

const envValue = (value: string | undefined): string | null => value?.trim() || null;

export const BRAND_CONFIG: BrandConfig = {
  companyName: envValue(import.meta.env.VITE_COMPANY_NAME) || "Utsav & Co. Events",
  isSamplePlaceholder: !envValue(import.meta.env.VITE_COMPANY_NAME),
  primaryRegion: "Maharashtra",
  serviceCities: ["Pune", "Mumbai", "Nashik", "Nagpur"],
  supportedLanguages: ["en", "mr", "hi"],
  enquiryEndpoint: envValue(import.meta.env.VITE_ENQUIRY_ENDPOINT),
  whatsappNumber: envValue(import.meta.env.VITE_WHATSAPP_NUMBER),
  companyPhone: envValue(import.meta.env.VITE_COMPANY_PHONE),
  companyEmail: envValue(import.meta.env.VITE_COMPANY_EMAIL),
  instagramUrl: envValue(import.meta.env.VITE_INSTAGRAM_URL),
  companyAddress: envValue(import.meta.env.VITE_COMPANY_ADDRESS),
  mapEmbedUrl: envValue(import.meta.env.VITE_MAP_EMBED_URL),
  mapLinkUrl: envValue(import.meta.env.VITE_MAP_LINK_URL),
};

export function getWhatsAppUrl(): string | null {
  const digits = BRAND_CONFIG.whatsappNumber?.replace(/\D/g, "") || "";
  return /^91[6-9]\d{9}$/.test(digits) ? `https://wa.me/${digits}` : null;
}
