import { expect, test } from "@playwright/test";

test("the foundation loads on mobile without JavaScript and exposes keyboard navigation", async ({
  page,
}) => {
  const response = await page.goto("./");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { name: "Workshop resources" }),
  ).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to main content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
  await expect(page.getByRole("link", { name: /on LinkedIn/ })).toHaveAttribute(
    "href",
    "https://linkedin.com/company/dees-tech",
  );
  expect(await page.locator("script").count()).toBe(0);
  expect(
    await page
      .locator("body")
      .evaluate((body) => body.scrollWidth <= window.innerWidth),
  ).toBe(true);
});

test("a missing route offers recovery under the configured base", async ({
  page,
}) => {
  const response = await page.goto("missing-workshop/");
  expect(response?.status()).toBe(404);
  await page
    .getByRole("link", { name: "Return to workshop resources" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Workshop resources" }),
  ).toBeVisible();
});
