const COLORS = [
  "#0052CC",
  "#36B37E",
  "#FF5630",
  "#FFAB00",
  "#6554C0",
  "#00B8D9",
  "#E97F33",
];

function colorFor(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash << 5) - hash + name.charCodeAt(i);
    hash |= 0;
  }
  return COLORS[Math.abs(hash) % COLORS.length];
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .map((p) => p[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function Avatar({
  name,
  size = 24,
  title,
}: {
  name: string | null | undefined;
  size?: number;
  title?: string;
}) {
  if (!name) {
    return (
      <span
        className="inline-flex items-center justify-center rounded-full bg-jira-bg border border-jira-border text-jira-subtle"
        style={{ width: size, height: size, fontSize: size * 0.45 }}
        title={title ?? "Unassigned"}
      >
        ?
      </span>
    );
  }
  return (
    <span
      className="inline-flex items-center justify-center rounded-full text-white font-medium"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        background: colorFor(name),
      }}
      title={title ?? name}
    >
      {initials(name)}
    </span>
  );
}
