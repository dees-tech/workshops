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
  await expect(workbook.getByText("Coming soon")).toBeVisible();
  await expect(workbook.getByRole("link")).toHaveCount(0);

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
