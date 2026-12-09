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

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(date));
}
