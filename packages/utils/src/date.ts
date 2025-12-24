/**
 * Formats a date string into a localized format.
 * Default format: DD.MM.YYYY
 *
 * @param dateString - The ISO date string or Date object to format
 * @param locale - The locale to use (defaults to tr-TR)
 * @returns Formatted date string
 */
export const formatDate = (
  dateString: Date | string,
  locale: string = "tr-TR",
): string => {
  if (!dateString) return "";

  try {
    const date =
      typeof dateString === "string" ? new Date(dateString) : dateString;

    // Check if the date is valid
    if (isNaN(date.getTime())) {
      return "";
    }

    return new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(date);
  } catch (error) {
    console.error("Error formatting date:", error);
    return "";
  }
};
