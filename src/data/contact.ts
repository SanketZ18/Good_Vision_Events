export const EVENT_CATEGORY_IDS = [
  "personalFamily",
  "weddingPreWedding",
  "corporateBusiness",
  "specialCultural",
] as const;

export type EventCategoryId = (typeof EVENT_CATEGORY_IDS)[number];

export const BUDGET_IDS = ["essential", "premium", "royal"] as const;

export type BudgetId = (typeof BUDGET_IDS)[number];

export interface ContactFormState {
  name: string;
  phone: string;
  email: string;
  eventCategory: string;
  eventDate: string;
  eventLocation: string;
  guestCount: string;
  budget: string;
  requirements: string;
}

export const EMPTY_CONTACT_FORM: ContactFormState = {
  name: "",
  phone: "",
  email: "",
  eventCategory: "",
  eventDate: "",
  eventLocation: "",
  guestCount: "",
  budget: "",
  requirements: "",
};
