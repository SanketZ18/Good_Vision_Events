export interface AboutValue {
  id: "care" | "clarity" | "craft" | "respect";
  iconName: "heartHandshake" | "clipboardCheck" | "sparkles" | "usersRound";
}

export const ABOUT_VALUES: readonly AboutValue[] = [
  { id: "care", iconName: "heartHandshake" },
  { id: "clarity", iconName: "clipboardCheck" },
  { id: "craft", iconName: "sparkles" },
  { id: "respect", iconName: "usersRound" },
];

