# Product requirements

Attendees scan a QR code and land directly on the workshop page. From there they can orient themselves, vote while the poll is open, find learning materials and continue learning on a phone without signing in. The facilitator can update voting and resource availability through configuration and a static redeploy. Additional workshops use the same routes, schemas and layouts.

## Pages and actions

- Home introduces the hub and links to the featured workshop and directory. The workshop directory lists public workshops. About explains Dee's Technologies and presents confirmed resource and contact links. A static 404 provides links back to the hub and directory.
- The first workshop lives at `/workshops/vibe-coding-2026/` relative to the site base. The landing page shows overview, agenda, voting and learning-material entry points near the top. Use anchored sections and detail pages only where the material warrants one.
- Provide sections or resource entries for the BUILD framework, understanding working software, prompt library, participant workbook, product definition canvas, working software checklist, hackathon execution playbook, demonstration projects, tools and further learning, and continue the conversation.
- Display availability in words and expose actionable destinations only when available. Confirmed placeholders can appear without a download or detail page. Missing agenda details, workshop materials and external resources require facilitator input.
- Configure company LinkedIn, company site, facilitator LinkedIn, facilitator digital contact card, business enquiries and GitHub repository independently. Initially only the supplied company LinkedIn URL is confirmed. Access to materials is unconditional.

## Event and candidate catalogue

Use the event facts in the repository README. The brief supplies these eight public candidate summaries, pending catalogue sign-off. Detailed specs are a separate input.

- P01 SkillConnect — Community skills marketplace.
- P02 SmartSpend — Personal expense tracking and budgeting.
- P03 StockWise — Small business inventory management.
- P04 EventHub — Event registration and attendance management.
- P05 CommunityCare — Community needs and resource matching.
- P06 StudyBuddy — AI-powered learning and study assistance.
- P07 BizAssist — Small business customer enquiry management.
- P08 FoodLink — Surplus food and donation matching.

Participants rank their preferences. The provider applies its documented scoring. The facilitator identifies the top three and selects one of them, considering time, tooling and infrastructure. Approve the provider's tie handling and rank limits before opening voting. Keep facilitator difficulty ratings out of public records, assets and poll copy.

Use mobile-first typography and spacing, semantic navigation, visible focus, high contrast, reusable cards, text status labels and quiet visual treatment. Make long-form resources print-friendly where practical. Use provisional neutral tokens and a text name until workshop brand treatment is approved. The local design-system guidelines, theme and approved artwork are candidate sources for that review.
