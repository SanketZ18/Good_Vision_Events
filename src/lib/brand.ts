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
export const DEFAULT_COMPANY_NAME = "Good Vision Events Management";
const DEFAULT_COMPANY_ADDRESS = "Jejuri, Maharashtra 412303, India";
const DEFAULT_MAP_EMBED_URL = "https://www.openstreetmap.org/export/embed.html?bbox=74.10%2C18.21%2C74.22%2C18.34&layer=mapnik&marker=18.2780997%2C74.1612194";
const DEFAULT_MAP_LINK_URL = "https://maps.app.goo.gl/ESJ3Pkh65LTDjyik9";

const configuredCompanyName = envValue(import.meta.env.VITE_COMPANY_NAME) || DEFAULT_COMPANY_NAME;
const configuredEnquiryEndpoint = envValue(import.meta.env.VITE_ENQUIRY_ENDPOINT);
const enquiryEndpoint = configuredEnquiryEndpoint?.includes("docs.google.com/spreadsheets/")
  ? null
  : configuredEnquiryEndpoint;

export const BRAND_CONFIG: BrandConfig = {
  companyName: configuredCompanyName,
  isSamplePlaceholder: false,
  primaryRegion: "Maharashtra",
  serviceCities: ["Pune", "Mumbai", "Nashik", "Nagpur"],
  supportedLanguages: ["en", "mr", "hi"],
  enquiryEndpoint,
  whatsappNumber: envValue(import.meta.env.VITE_WHATSAPP_NUMBER),
  companyPhone: envValue(import.meta.env.VITE_COMPANY_PHONE),
  companyEmail: envValue(import.meta.env.VITE_COMPANY_EMAIL),
  instagramUrl: envValue(import.meta.env.VITE_INSTAGRAM_URL),
  companyAddress: envValue(import.meta.env.VITE_COMPANY_ADDRESS) || DEFAULT_COMPANY_ADDRESS,
  mapEmbedUrl: envValue(import.meta.env.VITE_MAP_EMBED_URL) || DEFAULT_MAP_EMBED_URL,
  mapLinkUrl: envValue(import.meta.env.VITE_MAP_LINK_URL) || DEFAULT_MAP_LINK_URL,
};

export function getWhatsAppUrl(): string | null {
  const digits = BRAND_CONFIG.whatsappNumber?.replace(/\D/g, "") || "";
  return /^91[6-9]\d{9}$/.test(digits) ? `https://wa.me/${digits}` : null;
}
