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

test("approved logo, token colours and navigation survive narrow and wide screens", async ({
  page,
}) => {
  await page.goto("vibe-coding-2026/");
  await expect(page).toHaveTitle(/Dee’s Technology Solutions$/);
  const logo = page.getByRole("img", {
    name: "Dee’s Technology Solutions",
    exact: true,
  });
  await expect(logo).toHaveAttribute("src", /\/brand\/dees-logo-primary\.svg$/);
  await expect(page.locator("footer a").first()).toHaveAttribute(
    "href",
    "https://www.dees-tech.com/",
  );
  await expect(page.locator("body")).toHaveCSS("color", "rgb(16, 39, 51)");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(246, 247, 245)",
  );
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(logo).toHaveCSS("width", width === 1440 ? "160px" : "112px");
    expect(
      await logo.evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    await page.locator('.stage-nav a[href="#materials"]').click();
    const top = await page.locator("#materials").boundingBox();
    const bar = await page.locator(".stage-nav").boundingBox();
    expect(top!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height - 1);
  }
});

test("BUILD table scrolls by keyboard independently of the page", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("vibe-coding-2026/resources/build-framework/");
  const region = page.getByRole("region", { name: "Resource table 1" });
  await expect(
    region.getByRole("columnheader", { name: "Question" }),
  ).toBeVisible();
  await region.focus();
  await page.keyboard.press("ArrowRight");
  await expect
    .poll(() => region.evaluate((node) => node.scrollLeft))
    .toBeGreaterThan(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test.describe("participant tools", () => {
  test.use({ javaScriptEnabled: true });
  test("copy controls work with the polling provider offline", async ({
    page,
  }) => {
    await page.route("https://strawpoll.com/**", (route) => route.abort());
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (value: string) => {
            document.body.dataset.copied = value;
          },
        },
      });
    });
    await page.goto("vibe-coding-2026/");
    await expect(page.locator("#vote .status")).toHaveText("Closed");
    await expect(page.locator('#vote a[href*="strawpoll"]')).toHaveCount(0);
    await page.goto("vibe-coding-2026/resources/prompt-library/");
    const expected = await page
      .locator("[data-copy-code] pre code")
      .first()
      .textContent();
    expect(expected?.length).toBeGreaterThan(0);
    await page
      .getByRole("button", { name: /^Copy / })
      .first()
      .click();
    expect(await page.locator("body").getAttribute("data-copied")).toBe(
      expected,
    );
    await expect(page.getByText("Copied.", { exact: true })).toBeVisible();
  });
});
