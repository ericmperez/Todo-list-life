export const STATUSES = [
  { id: "todo", label: "To Do" },
  { id: "in_progress", label: "In Progress" },
  { id: "in_review", label: "In Review" },
  { id: "done", label: "Done" },
] as const;

export type StatusId = (typeof STATUSES)[number]["id"];

export const PRIORITIES = [
  { id: "highest", label: "Highest", color: "#CD1F1F" },
  { id: "high", label: "High", color: "#E97F33" },
  { id: "medium", label: "Medium", color: "#E2B203" },
  { id: "low", label: "Low", color: "#2684FF" },
  { id: "lowest", label: "Lowest", color: "#5E6C84" },
] as const;

export type PriorityId = (typeof PRIORITIES)[number]["id"];

export const TYPES = [
  { id: "task", label: "Task", color: "#4BADE8" },
  { id: "bug", label: "Bug", color: "#E5493A" },
  { id: "feature", label: "Feature", color: "#65BA43" },
  { id: "epic", label: "Epic", color: "#904EE2" },
] as const;

export type TypeId = (typeof TYPES)[number]["id"];

export const statusLabel = (id: string) =>
  STATUSES.find((s) => s.id === id)?.label ?? id;

export const priorityMeta = (id: string) =>
  PRIORITIES.find((p) => p.id === id) ?? PRIORITIES[2];

export const typeMeta = (id: string) =>
  TYPES.find((t) => t.id === id) ?? TYPES[0];
