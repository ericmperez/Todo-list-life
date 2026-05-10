import { priorityMeta, typeMeta } from "@/lib/constants";

export function TypeIcon({ type, size = 14 }: { type: string; size?: number }) {
  const meta = typeMeta(type);
  return (
    <span
      className="inline-flex items-center justify-center rounded-sm text-white font-bold"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.7,
        background: meta.color,
      }}
      title={meta.label}
    >
      {meta.label[0]}
    </span>
  );
}

export function PriorityIcon({
  priority,
  size = 14,
}: {
  priority: string;
  size?: number;
}) {
  const meta = priorityMeta(priority);
  const bars =
    priority === "highest" || priority === "high"
      ? 3
      : priority === "medium"
      ? 2
      : 1;
  const arrow = priority === "highest" || priority === "high" ? "▲" : priority === "lowest" || priority === "low" ? "▼" : "=";
  return (
    <span
      className="inline-flex items-center justify-center text-xs font-bold"
      style={{ color: meta.color, width: size, height: size }}
      title={`Priority: ${meta.label}`}
      aria-label={`Priority: ${meta.label}`}
      data-bars={bars}
    >
      {arrow}
    </span>
  );
}
