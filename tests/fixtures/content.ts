export const exampleWorkshop = {
  id: "example-workshop",
  title: "Example workshop",
  event: "Example event",
  date: "2026-12-11",
  facilitator: { name: "Example Facilitator", designation: "Facilitator" },
  updated: "2026-12-09",
  status: "published",
};

export const exampleResource = {
  workshopId: exampleWorkshop.id,
  id: "example-resource",
  title: "Example resource",
  type: "workbook",
  summary: "Example metadata.",
  status: "published",
  order: 1,
  updated: exampleWorkshop.updated,
  version: "1.0.0",
  author: "Example Author",
};
