import { expect, test } from "@playwright/test";

const workshopTitle = "Vibe Coding: From Idea to Working Software";

test("mobile attendees can reach the workshop and its essential sections without JavaScript", async ({
  page,
}) => {
  await page.goto("./");
  await page.getByRole("link", { name: "Browse workshops" }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: "Workshops" }),
  ).toBeVisible();
  await page.getByRole("link", { name: workshopTitle }).click();
  await expect(
    page.getByRole("heading", { level: 1, name: workshopTitle }),
  ).toBeVisible();
  await expect(page.getByText("11 December 2026")).toBeVisible();

  await page
    .getByRole("link", { name: "Learning materials", exact: true })
    .click();
  await expect(page).toHaveURL(/#materials$/);
  const materials = page.getByRole("region", { name: "Learning materials" });
  const workbook = materials
    .getByRole("article")
    .filter({ hasText: "Participant workbook" });
  await expect(workbook.getByText("Available", { exact: true })).toBeVisible();
  await expect(
    workbook.getByRole("link", { name: "Participant workbook" }),
  ).toHaveAttribute("href", /\/resources\/participant-workbook\/$/);
  const presentation = materials
    .getByRole("article")
    .filter({ hasText: "Workshop presentation" });
  await expect(presentation.getByText("Coming soon")).toBeVisible();
  await expect(presentation.getByRole("link")).toHaveCount(0);

  await page.getByRole("link", { name: "Live demonstration vote" }).click();
  await expect(page).toHaveURL(/#vote$/);
  const voting = page.getByRole("region", {
    name: "Vote for the live demonstration",
  });
  await expect(voting.getByText("Coming soon")).toBeVisible();
  await expect(
    voting.getByRole("link", { name: /rank projects/i }),
  ).toHaveCount(0);
  await voting
    .getByRole("link", { name: "Browse demonstration projects" })
    .click();
  const projects = page.getByRole("region", { name: "Demonstration projects" });
  await expect(projects.getByRole("article")).toHaveCount(8);
  await expect(
    projects.getByRole("heading", { name: "SkillConnect" }),
  ).toBeVisible();
  await expect(
    projects.getByRole("heading", { name: "FoodLink" }),
  ).toBeVisible();
  expect(
    await page
      .locator("body")
      .evaluate((body) => body.scrollWidth <= window.innerWidth),
  ).toBe(true);
});

test("the workshop deep link and about page are public", async ({ page }) => {
  const response = await page.goto("workshops/vibe-coding-2026/");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: workshopTitle }),
  ).toBeVisible();
  await page.getByRole("link", { name: "About", exact: true }).click();
  const contact = page.getByRole("region", { name: "Resources and contact" });
  await expect(contact.getByRole("link")).toHaveCount(1);
  await expect(contact.getByRole("link")).toHaveAttribute(
    "href",
    "https://linkedin.com/company/dees-tech",
  );
});

test("the workshop links to both versioned starter downloads and their demos", async ({
  page,
}) => {
  const github = "https://github.com/dees-tech/dees-tech-app-starters";
  const kits = [
    {
      title: "Standalone web app starter",
      name: "standalone",
      zip: "standalone-web-app",
    },
    {
      title: "Full-stack web app starter",
      name: "full-stack",
      zip: "fullstack-web-app",
    },
  ];

  await page.goto("workshops/vibe-coding-2026/#further-learning");

  for (const { title, name, zip } of kits) {
    const tools = page.getByRole("region", {
      name: "Tools and further learning",
    });
    await tools.getByRole("link", { name: title, exact: true }).click();
    await expect(
      page.getByRole("link", { name: `Download the ${name} starter ZIP` }),
    ).toHaveAttribute(
      "href",
      `${github}/releases/download/v0.1.0/${zip}-v0.1.0.zip`,
    );
    await expect(
      page.getByRole("link", { name: `Try the ${name} demo` }),
    ).toHaveAttribute(
      "href",
      `https://workshop-${zip === "fullstack-web-app" ? "fullstack" : "standalone"}.dees-tech.com/`,
    );
    await expect(
      page.getByRole("link", { name: "participant quickstart" }),
    ).toHaveAttribute(
      "href",
      `${github}/blob/v0.1.0/docs/delivery/quickstart.md`,
    );
    await page
      .getByRole("link", { name: "Back to tools and further learning" })
      .click();
    await expect(page).toHaveURL(/#further-learning$/);
  }
});
