import { expect, test } from "@playwright/test";

test.describe("User Story 3 - Lead Form", () => {
  test("formularío exibe erros e sucesso", async ({ page }) => {
    await page.goto("/#lead-form");

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Enter");

    await expect(page.getByText(/algo deu errado/i)).toBeVisible();

    await page.fill("input#fullName", "Professor Teste");
    await page.fill("input#email", "professor@universidade.edu");
    await page.fill("input#organization", "Universidade Exemplo");
    await page.selectOption("select#interest", "course-edition");
    await page.check("input#consent");

    await page.click("button[type='submit']");

    await expect(page.getByRole("status")).toBeVisible();
  });
});
