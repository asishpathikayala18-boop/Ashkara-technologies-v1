export const CATEGORIES = [
  "All",
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "MERN Stack",
  "Android Development",
  "Cloud Computing",
  "Cyber Security",
  "Internet of Things",
] as const;

export type FilterCategory = (typeof CATEGORIES)[number];
