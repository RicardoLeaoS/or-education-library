import { test, expect } from "@playwright/test";

test.describe("User Story 1 - Hero CTA", () => {
  test("CTA 'Ver Documentação' visível e funcional", async ({ page }) => {
    await page.goto("/");
    const cta = page.getByRole("link", { name: "Ver Documentação" });
    await expect(cta).toBeVisible();
    await expect(page.locator("h1")).toHaveText(/Domine Operations Research/i);
    await cta.click();
    await expect(page).toHaveURL(/#docs/);
  });
});
