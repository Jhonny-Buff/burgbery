import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:5000";
const outputDir = path.resolve("artifacts/demo-screenshots");
const username = process.env.DEFAULT_ADMIN_USER || "demo-admin";
const password = process.env.DEFAULT_ADMIN_PASSWORD;

if (!password) {
  throw new Error("DEFAULT_ADMIN_PASSWORD must be set for the isolated screenshot run.");
}

await fs.mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({
  viewport: { width: 1440, height: 1100 },
  deviceScaleFactor: 1,
});

page.on("pageerror", (error) => {
  console.error("Browser page error:", error.message);
});

try {
  await page.goto(baseUrl, { waitUntil: "networkidle", timeout: 60000 });
  await page.locator('[data-testid^="card-product-"]').first().waitFor({ timeout: 30000 });
  await page.screenshot({
    path: path.join(outputDir, "01-storefront-home.png"),
    fullPage: true,
  });

  await page.getByTestId("link-nav-Меню").click();
  await page.locator('[data-testid^="card-product-"]').first().waitFor({ timeout: 20000 });
  await page.screenshot({
    path: path.join(outputDir, "02-storefront-menu.png"),
    fullPage: true,
  });

  await page.locator('[data-testid^="card-product-"]').first().click();
  await page.screenshot({
    path: path.join(outputDir, "03-product-details.png"),
    fullPage: true,
  });

  await page.goto(`${baseUrl}/admin/login`, { waitUntil: "networkidle" });
  await page.screenshot({
    path: path.join(outputDir, "04-admin-login.png"),
    fullPage: true,
  });

  await page.getByTestId("input-admin-username").fill(username);
  await page.getByTestId("input-admin-password").fill(password);
  await page.getByTestId("button-admin-login").click();
  await page.getByTestId("text-admin-overview-title").waitFor({ timeout: 30000 });
  await page.screenshot({
    path: path.join(outputDir, "05-admin-dashboard.png"),
    fullPage: true,
  });

  await page.getByText("Товары", { exact: true }).first().click();
  await page.getByTestId("text-admin-products-title").waitFor({ timeout: 20000 });
  await page.locator('[data-testid^="card-product-admin-"]').first().waitFor({ timeout: 20000 });
  await page.screenshot({
    path: path.join(outputDir, "06-admin-products.png"),
    fullPage: true,
  });
} finally {
  await browser.close();
}
