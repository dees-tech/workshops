export function isListed(status: string) {
  return status === "published" || status === "coming-soon";
}

export function canPublish(workshopStatus: string, resourceStatus: string) {
  return workshopStatus === "published" && resourceStatus === "published";
}

export function resourceAvailability(
  workshopStatus: string,
  resource: { status: string; unavailable?: true },
) {
  if (resource.unavailable) return "Unavailable";
  return canPublish(workshopStatus, resource.status)
    ? "Available"
    : "Coming soon";
}

export function formatDate(date: string, locale = "en-GB") {
  let language = "en-GB";
  try {
    language = Intl.DateTimeFormat.supportedLocalesOf([locale])[0] ?? language;
  } catch (error) {
    if (!(error instanceof RangeError)) throw error;
  }
  return new Intl.DateTimeFormat(language, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
