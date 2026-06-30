export function formatOrderDate(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  const time = date.toLocaleString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (target.getTime() === today.getTime()) {
    return `Today at ${time}`;
  }
  if (target.getTime() === yesterday.getTime()) {
    return `Yesterday at ${time}`;
  }
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function formatOrderDateShort(isoString: string): string {
  const date = new Date(isoString);
  const now = new Date();

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const yesterday = new Date(today.getTime() - 86400000);
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());

  if (target.getTime() === today.getTime()) return "Today";
  if (target.getTime() === yesterday.getTime()) return "Yesterday";
  return date.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
  });
}
