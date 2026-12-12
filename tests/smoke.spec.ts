import { expect, test } from "@playwright/test";

test.describe("smoke", () => {
  // Behave like a returning visitor so the intro loader does not run in every test
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => sessionStorage.setItem("aurevia-intro-seen", "1"));
  });

  test("home page renders every section", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("works the first time");
    for (const id of ["work", "services", "process", "team", "contact"]) {
      await expect(page.locator(`#${id}`)).toBeAttached();
    }
  });

  test("navigation links reach their sections", async ({ page, isMobile }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .locator("#mobile-menu")
        .getByRole("link", { name: /Contact/ })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Main" })
        .getByRole("link", { name: "Contact" })
        .click();
    }
    await expect(page.locator("#contact")).toBeInViewport({ timeout: 5000 });
  });

  test("project slider and detail page", async ({ page }) => {
    await page.goto("/");
    await page.locator("#work").scrollIntoViewIfNeeded();
    await page.getByRole("button", { name: "Next project" }).click();
    await expect(page.getByRole("group", { name: /2 of 4/ })).toBeVisible();
    await page.getByRole("link", { name: "View project" }).click();
    await expect(page).toHaveURL(/\/projects\/better-butter/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Better Butter Bakery");
  });

  test("theme toggle switches and is remembered", async ({ page, isMobile }) => {
    await page.emulateMedia({ colorScheme: "dark" });
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveClass(/dark/);
    // On phones the toggle lives in the full screen menu
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await page.getByRole("button", { name: "Switch to light theme" }).click();
    await expect(html).toHaveClass(/light/);
    await page.reload();
    await expect(html).toHaveClass(/light/);
  });

  test("contact form shows inline errors for empty or invalid fields", async ({ page }) => {
    await page.goto("/#contact");
    const form = page.getByRole("form", { name: "Project enquiry" });
    await form.getByLabel("Email").fill("not-an-email");
    await page.getByRole("button", { name: /Send enquiry/ }).click();
    await expect(page.getByText("Please tell us your name.")).toBeVisible();
    await expect(page.getByText("That email doesn't look right.")).toBeVisible();
    await expect(page.getByText("Please choose the service you need.")).toBeVisible();
    await expect(form.getByLabel("Name")).toHaveAttribute("aria-invalid", "true");
  });

  test("build yours estimates a timeline and fills the contact form", async ({ page }) => {
    await page.goto("/#build");
    const build = page.locator("#build");
    await build.getByRole("button", { name: "Web application" }).click();
    await build.getByRole("button", { name: "Payments" }).click();
    await expect(build.getByText("6 to 7 weeks")).toBeVisible();
    await build.getByRole("button", { name: "Send this to us" }).click();
    const form = page.getByRole("form", { name: "Project enquiry" });
    await expect(form.getByLabel("Service needed")).toHaveValue("Web applications");
    await expect(form.getByLabel(/Tell us about your project/)).toHaveValue(/Payments/);
  });

  test("unknown pages show the custom 404", async ({ page }) => {
    const res = await page.goto("/this-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByText("This page took a different path.")).toBeVisible();
  });
});

test("first visit plays the intro loader, then reveals the page", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("Loading the experience")).toBeVisible();
  await expect(page.getByText("Loading the experience")).toBeHidden({ timeout: 10_000 });
  await expect(page.getByRole("heading", { level: 1 })).toContainText("works the first time");
});
