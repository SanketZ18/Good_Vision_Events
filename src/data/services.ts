import type { AppIconName } from "@/components/common/IconByName";

export type ServiceSegment = "all" | "weddingsFamily" | "corporateCultural";

export type ServiceImageKey =
  | "weddings"
  | "birthdays"
  | "traditional"
  | "prewedding"
  | "corporate"
  | "college"
  | "festivals"
  | "destination";

export interface ServiceCategorySpec {
  id: ServiceImageKey;
  code: "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H";
  segment: Exclude<ServiceSegment, "all">;
  iconName: AppIconName;
  imageKey: ServiceImageKey;
  itemKeys: readonly string[];
}

export interface EventSolutionSpec {
  id:
    | "stage"
    | "mandap"
    | "floral"
    | "catering"
    | "photography"
    | "entertainment"
    | "sound"
    | "led"
    | "invitations"
    | "venue";
  iconName: AppIconName;
}

export interface PackageTierSpec {
  id: "essential" | "premium" | "royal";
  featured?: boolean;
  featureKeys: readonly string[];
}

export interface PlanningStepSpec {
  id: "discovery" | "concept" | "vendors" | "logistics" | "execution";
  stepNumber: string;
}

export interface FaqItemSpec {
  id: "custom" | "budget" | "maharashtra" | "catering" | "partial" | "timeline";
}

export const SERVICE_SEGMENTS: readonly ServiceSegment[] = [
  "all",
  "weddingsFamily",
  "corporateCultural",
];

export const SERVICE_CATEGORIES: readonly ServiceCategorySpec[] = [
  {
    id: "weddings",
    code: "A",
    segment: "weddingsFamily",
    iconName: "heart",
    imageKey: "weddings",
    itemKeys: [
      "complete",
      "traditional",
      "destination",
      "sakharpuda",
      "haldiMehendi",
      "sangeet",
      "ceremonyReception",
      "hospitality",
    ],
  },
  {
    id: "birthdays",
    code: "B",
    segment: "weddingsFamily",
    iconName: "cake",
    imageKey: "birthdays",
    itemKeys: [
      "kids",
      "firstBirthday",
      "milestone",
      "surprise",
      "anniversary",
      "jubilee",
    ],
  },
  {
    id: "traditional",
    code: "C",
    segment: "weddingsFamily",
    iconName: "sparkles",
    imageKey: "traditional",
    itemKeys: [
      "dohale",
      "barse",
      "munj",
      "grihaPravesh",
      "religious",
      "familyGetTogether",
    ],
  },
  {
    id: "prewedding",
    code: "D",
    segment: "weddingsFamily",
    iconName: "flower",
    imageKey: "prewedding",
    itemKeys: ["ring", "roka", "sakharpuda", "couple", "preWedding"],
  },
  {
    id: "corporate",
    code: "E",
    segment: "corporateCultural",
    iconName: "briefcase",
    imageKey: "corporate",
    itemKeys: [
      "conferences",
      "annual",
      "awards",
      "launches",
      "exhibitions",
      "dealerMeets",
    ],
  },
  {
    id: "college",
    code: "F",
    segment: "corporateCultural",
    iconName: "graduationCap",
    imageKey: "college",
    itemKeys: [
      "annualGathering",
      "freshersFarewell",
      "culturalFest",
      "graduation",
      "schoolFunctions",
    ],
  },
  {
    id: "festivals",
    code: "G",
    segment: "corporateCultural",
    iconName: "flame",
    imageKey: "festivals",
    itemKeys: ["ganesh", "navratri", "diwali", "dahiHandi", "community"],
  },
  {
    id: "destination",
    code: "H",
    segment: "weddingsFamily",
    iconName: "gem",
    imageKey: "destination",
    itemKeys: ["weddings", "resort", "multiDay", "travelStay"],
  },
];

export const COMPLETE_SOLUTIONS: readonly EventSolutionSpec[] = [
  { id: "stage", iconName: "palette" },
  { id: "mandap", iconName: "sparkles" },
  { id: "floral", iconName: "flower" },
  { id: "catering", iconName: "utensils" },
  { id: "photography", iconName: "camera" },
  { id: "entertainment", iconName: "music" },
  { id: "sound", iconName: "volume" },
  { id: "led", iconName: "monitor" },
  { id: "invitations", iconName: "mail" },
  { id: "venue", iconName: "mapPinned" },
];

export const PACKAGE_TIERS: readonly PackageTierSpec[] = [
  {
    id: "essential",
    featureKeys: ["decor", "coordination", "vendorSupport", "timeline"],
  },
  {
    id: "premium",
    featured: true,
    featureKeys: ["multiFunction", "bespokeMandap", "hospitality", "photoTeam"],
  },
  {
    id: "royal",
    featureKeys: ["destination", "fullConcierge", "production", "dedicatedLead"],
  },
];

export const PLANNING_STEPS: readonly PlanningStepSpec[] = [
  { id: "discovery", stepNumber: "01" },
  { id: "concept", stepNumber: "02" },
  { id: "vendors", stepNumber: "03" },
  { id: "logistics", stepNumber: "04" },
  { id: "execution", stepNumber: "05" },
];

export const FAQ_ITEMS: readonly FaqItemSpec[] = [
  { id: "custom" },
  { id: "budget" },
  { id: "maharashtra" },
  { id: "catering" },
  { id: "partial" },
  { id: "timeline" },
];
