// Shared Tailwind class strings for the site's one link style:
// faint underline that darkens to the text color on hover.
export const underlineClass =
  "underline underline-offset-[3px] decoration-[1.5px] decoration-faint hover:decoration-current transition-colors";
export const linkClass = `text-accent ${underlineClass}`;
export const mutedLinkClass = `text-muted ${underlineClass}`;

// "2025" for a single year, "2025–2026" for a range, "2025–present" if ongoing.
// Dates like "2025-01-01" parse as UTC midnight, so read the year in UTC too
// (local time would turn Jan 1 into Dec 31 of the year before in the US).
export function yearRange(startDate: string, endDate: string): string {
  const startYear = new Date(startDate).getUTCFullYear().toString();
  const endYear =
    endDate === "present"
      ? "present"
      : new Date(endDate).getUTCFullYear().toString();
  return startYear === endYear ? startYear : `${startYear}–${endYear}`;
}

// Helper function to estimate read time
export function estimateReadTime(content: string): number {
  const wordsPerMinute = 200;
  const words = content.split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

// Helper function to format date
export function formatDate(timestamp: string): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}
