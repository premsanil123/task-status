export const STATUS_COLORS = {
  "To Do": { bg: "#e5e7eb", fg: "#374151" },
  "In Progress": { bg: "#dbeafe", fg: "#1d4ed8" },
  "In Review": { bg: "#fef3c7", fg: "#92400e" },
  Done: { bg: "#dcfce7", fg: "#166534" },
  Blocked: { bg: "#fee2e2", fg: "#b91c1c" },
};

export function colorsForStatus(status) {
  return STATUS_COLORS[status] || STATUS_COLORS["To Do"];
}
