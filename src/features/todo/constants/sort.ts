export const SORT = {
  NEWEST: "newest",
  OLDEST: "oldest",
  ALPHABETICAL: "alphabetical",
  COMPLETED: "completed",
} as const;

export type Sort =
  (typeof SORT)[keyof typeof SORT];