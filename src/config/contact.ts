import { companyLinkedIn, companyName } from "./site.mjs";

const destinations: {
  companyLinkedIn: string;
  companyWebsite?: string;
  facilitatorLinkedIn?: string;
  facilitatorContactCard?: string;
  businessEnquiries?: string;
  repository?: string;
} = { companyLinkedIn };

export const contactLinks = [
  {
    label: `${companyName} on LinkedIn`,
    href: destinations.companyLinkedIn,
  },
  { label: "Company website", href: destinations.companyWebsite },
  { label: "Facilitator on LinkedIn", href: destinations.facilitatorLinkedIn },
  {
    label: "Facilitator contact card",
    href: destinations.facilitatorContactCard,
  },
  { label: "Business enquiries", href: destinations.businessEnquiries },
  { label: "GitHub repository", href: destinations.repository },
].filter(({ href }) => href);
