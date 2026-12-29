export function getInitials(name, fallback = "MQ") {
  return (
    String(name ?? "")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || fallback
  );
}

export function countWords(value) {
  const normalized = String(value ?? "").trim();
  return normalized ? normalized.split(/\s+/).length : 0;
}
