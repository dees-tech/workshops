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

  await page.getByRole("link", { name: "All materials", exact: true }).click();
  await expect(page).toHaveURL(/#materials$/);
  const materials = page.getByRole("region", { name: "Learning path" });
  await expect(
    materials.getByRole("link", { name: "Software development foundations" }),
  ).toBeVisible();
  const start = page.getByRole("region", { name: "Start here" });
  await expect(
    start.getByRole("link", { name: "Participant workbook" }),
  ).toHaveAttribute("href", /\/resources\/participant-workbook\/$/);
  await expect(page.getByText("Available", { exact: true })).toHaveCount(0);
  await expect(
    page
      .getByRole("region", { name: "Additional resources" })
      .getByRole("link", { name: "Workshop slides", exact: true }),
  ).toBeVisible();

  await page
    .getByRole("navigation", { name: "On this workshop page" })
    .getByRole("link", { name: "Projects", exact: true })
    .click();
  await expect(page).toHaveURL(/#projects$/);
  const voting = page.getByRole("region", {
    name: "Live demonstration poll",
  });
  await expect(voting.getByText("Closed", { exact: true })).toBeVisible();
  await expect(
    page.locator('a[href*="strawpoll.com"], img[src*="project-vote"]'),
  ).toHaveCount(0);
  await expect(
    page.getByText(
      /before voting|rank your preferred|proposed curriculum|coming soon/i,
    ),
  ).toHaveCount(0);
  await expect(page.getByText(/120-minute session/)).toBeVisible();
  await voting
    .getByRole("link", { name: "How project selection worked" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("closed");
  await page.goBack();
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
  const response = await page.goto("vibe-coding-2026/");
  expect(response?.status()).toBe(200);
  await expect(
    page.getByRole("heading", { level: 1, name: workshopTitle }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Continue the conversation" }),
  ).toHaveCount(0);
  await expect(
    page.getByRole("contentinfo").getByRole("link", { name: /on LinkedIn/ }),
  ).toHaveAttribute("href", "https://linkedin.com/company/dees-tech");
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

  await page.goto("vibe-coding-2026/#materials");

  for (const { title, name, zip } of kits) {
    const build = page.getByRole("region", { name: "Build" });
    await build.getByRole("link", { name: title, exact: true }).click();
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

test("beginners can start a project and find both additional guides", async ({
  page,
}) => {
  await page.goto("vibe-coding-2026/#start");
  const start = page.getByRole("region", { name: "Start here" });
  await start.getByRole("link", { name: "Set up your project" }).click();
  await expect(
    page.getByRole("heading", { name: "Draft your project specification" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Open the same folder in your coding agent",
    }),
  ).toBeVisible();

  await page
    .getByRole("link", {
      name: "comprehensive BUILD prompt library",
      exact: true,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "Start with no project context" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Set up your project" }),
  ).toHaveAttribute("href", "../project-setup/");

  await page.goto("vibe-coding-2026/#more");
  const resources = page.getByRole("region", { name: "Additional resources" });
  await resources.getByRole("link", { name: "How to prompt" }).click();
  await expect(
    page.getByRole("heading", { name: "Make the task specific" }),
  ).toBeVisible();

  await page.goto("vibe-coding-2026/#more");
  await resources
    .getByRole("link", { name: "Git and GitHub with an AI agent" })
    .click();
  await expect(
    page.getByRole("heading", { name: "Save a working checkpoint" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Recover from a mistake" }),
  ).toBeVisible();
});

test("legacy workshop links redirect to the single-prefix URLs", async ({
  page,
  browser,
  baseURL,
}) => {
  const base = new URL(baseURL ?? "/");
  const workshop = new URL("vibe-coding-2026/", base);
  const library = new URL("resources/comprehensive-prompt-library/", workshop);

  await page.goto("workshops/");
  await expect(page).toHaveURL(new URL("catalogue/", base).href);
  await page.goto("workshops/vibe-coding-2026/");
  await expect(page).toHaveURL(workshop.href);
  await page.goto(
    "workshops/vibe-coding-2026/resources/comprehensive-prompt-library/",
  );
  await expect(page).toHaveURL(library.href);

  const withScripts = await browser.newPage({ javaScriptEnabled: true });
  try {
    const legacy = new URL("workshops/vibe-coding-2026/?source=qr#start", base);
    await withScripts.goto(legacy.href);
    await expect(withScripts).toHaveURL(
      new URL("?source=qr#start", workshop).href,
    );
  } finally {
    await withScripts.close();
  }
});

test("the workshop presentation serves the participant PDF", async ({
  page,
}) => {
  await page.goto("vibe-coding-2026/#more");
  await page
    .getByRole("link", { name: "Workshop slides", exact: true })
    .click();
  const download = page.getByRole("link", {
    name: "Download slides (PDF)",
  });
  await expect(download).toBeVisible();
  const href = await download.getAttribute("href");

  expect(
    href?.endsWith(
      "/downloads/vibe-coding-2026/presentation/1.3.1/vibe-coding-workshop-participants-v1.3.1.pdf",
    ),
  ).toBe(true);
  const response = await page.request.get(new URL(href ?? "", page.url()).href);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-");
});

test("the completed session and linked participant materials agree", async ({
  page,
}) => {
  await page.goto("vibe-coding-2026/");
  await page
    .getByRole("link", { name: "View the workshop curriculum" })
    .click();
  const main = page.getByRole("main");
  await expect(main).toContainText("120-minute workshop");
  await expect(main).not.toContainText(
    /proposed|90-minute|subject to organiser/i,
  );
  const minutes = await main
    .locator("tbody tr td:nth-child(2)")
    .allTextContents();
  expect(minutes.map(Number)).toEqual([5, 20, 10, 15, 15, 35, 10, 10, 120]);
  for (const [slug, version] of [
    ["workshop-curriculum", "1.1.0"],
    ["workshop-overview", "1.1.0"],
    ["participant-workbook", "1.1.1"],
  ]) {
    await page.goto("vibe-coding-2026/resources/" + slug + "/");
    await expect(main).toContainText("Version " + version);
    await expect(main).not.toContainText(
      /proposed curriculum|90-minute session/i,
    );
  }
});
