/**
 * Formats an ISO date string into a readable and relative format (e.g., 'Today at 5:30 PM').
 */
export function formatDate(isoString) {
  if (!isoString) return "";
  
  const date = new Date(isoString);
  if (isNaN(date.getTime())) return "";

  const now = new Date();
  const isToday = now.toDateString() === date.toDateString();
  
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  const isYesterday = yesterday.toDateString() === date.toDateString();

  const timeOptions = { hour: "numeric", minute: "2-digit", hour12: true };
  const timeStr = date.toLocaleTimeString(undefined, timeOptions);

  if (isToday) {
    return `Today, ${timeStr}`;
  } else if (isYesterday) {
    return `Yesterday, ${timeStr}`;
  } else {
    // If it's in the same year, omit year for clean look
    const sameYear = now.getFullYear() === date.getFullYear();
    const dateOptions = sameYear 
      ? { month: "short", day: "numeric" }
      : { month: "short", day: "numeric", year: "numeric" };
      
    const dateStr = date.toLocaleDateString(undefined, dateOptions);
    return `${dateStr} • ${timeStr}`;
  }
}
