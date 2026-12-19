import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const baseUrl = process.env.BASE_URL || "http://127.0.0.1:5000";
const outputDir = path.resolve("artifacts/demo-screenshots");

async function assertNoPublicContactDetails(page) {
  const visibleText = await page.locator("body").innerText();
  const contactHrefs = await page.locator('a[href^="tel:"], a[href^="mailto:"]').evaluateAll(
    (links) => links.map((link) => link.getAttribute("href") || ""),
  );
  const iframeSources = await page.locator("iframe").evaluateAll(
    (frames) => frames.map((frame) => frame.getAttribute("src") || ""),
  );

  const containsPhoneNumber =
    /(?:\+?7|8)[\s().-]*\d{3}(?:[\s().-]*\d{2,3}){3,4}/.test(visibleText);
  const containsStreetOrCity =
    /(?:ул(?:ица)?\.?\s+[А-ЯЁ][а-яё-]+|проспект\s+[А-ЯЁ][а-яё-]+|г\.\s*[А-ЯЁ][а-яё-]+|город\s+[А-ЯЁ][а-яё-]+)/iu.test(visibleText);
  const containsMapEmbed = iframeSources.some((src) => /map|geo|maps/i.test(src));

  if (containsPhoneNumber || containsStreetOrCity || contactHrefs.length > 0 || containsMapEmbed) {
    throw new Error("Public contact details or a location embed were detected in the rendered page.");
  }
}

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
  await assertNoPublicContactDetails(page);
  await page.locator('[data-testid^="card-product-"]').first().waitFor({ timeout: 30000 });
  await page.screenshot({
    path: path.join(outputDir, "01-storefront-home.png"),
    fullPage: true,
  });

  await page.getByTestId("link-nav-Меню").click();
  await assertNoPublicContactDetails(page);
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
  await assertNoPublicContactDetails(page);
  await page.screenshot({
    path: path.join(outputDir, "04-admin-login.png"),
    fullPage: true,
  });

  await page.getByTestId("input-admin-username").fill(username);
  await page.getByTestId("input-admin-password").fill(password);
  await page.getByTestId("button-admin-login").click();
  await assertNoPublicContactDetails(page);
  await page.getByTestId("text-admin-overview-title").waitFor({ timeout: 30000 });
  await page.screenshot({
    path: path.join(outputDir, "05-admin-dashboard.png"),
    fullPage: true,
  });

  await page.getByText("Товары", { exact: true }).first().click();
  await assertNoPublicContactDetails(page);
  await page.getByTestId("text-admin-products-title").waitFor({ timeout: 20000 });
  await page.locator('[data-testid^="card-product-admin-"]').first().waitFor({ timeout: 20000 });
  await page.waitForFunction(
    () => Array.from(document.querySelectorAll('[data-testid^="card-product-admin-"] img'))
      .every((img) => img.complete),
    { timeout: 30000 },
  );
  const imageHealth = await page.locator('[data-testid^="card-product-admin-"] img').evaluateAll(
    (images) => images.map((img) => ({
      alt: img.alt,
      src: img.currentSrc || img.src,
      loaded: img.complete && img.naturalWidth > 0,
    })),
  );
  const brokenImages = imageHealth.filter((image) => !image.loaded);
  if (brokenImages.length > 0) {
    throw new Error(`Demo product images failed to load: ${JSON.stringify(brokenImages)}`);
  }
  await page.screenshot({
    path: path.join(outputDir, "06-admin-products.png"),
    fullPage: true,
  });
} finally {
  await browser.close();
}
