import { expect, test } from "@playwright/test";

const sizes = [
  [320, 568], [375, 667], [390, 844], [430, 932], [640, 320], [844, 390],
  [768, 1024], [1024, 600], [1120, 650], [1280, 720], [1366, 650],
  [1366, 768], [1440, 805], [1440, 900], [1440, 1005], [1440, 1024],
  [1536, 864], [1920, 1080], [2560, 1440], [3440, 1440],
];

for (const locale of ["en", "ar"]) {
  test(`${locale} keeps the first screen and header controls visible`, async ({ page }) => {
    await page.goto(locale === "en" ? "/" : "/ar");
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const geometry = await page.evaluate(() => {
        const box = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
        const nav = box("header nav");
        const children = Array.from(document.querySelectorAll("header nav > div"))
          .map(node => node.getBoundingClientRect()).filter(rect => rect.width).sort((a, b) => a.x - b.x);
        const controlGaps = children.slice(1).map((item, i) => item.left - children[i].right);
        const hero = document.querySelector("main section")!;
        const photo = hero.querySelector("img")!.getBoundingClientRect();
        return {
          width: document.documentElement.scrollWidth,
          navGap: Math.min(...controlGaps),
          navClearance: box("h1").top - nav.bottom,
          heroBottom: hero.getBoundingClientRect().bottom,
          photoLeft: photo.left,
          footerHeight: box("footer").height,
          navHeight: nav.height,
        };
      });
      const message = `${width}x${height} ${JSON.stringify(geometry)}`;
      expect.soft(geometry.width, message).toBe(width);
      expect.soft(geometry.navGap, message).toBeGreaterThan(3);
      expect.soft(geometry.navClearance, message).toBeGreaterThanOrEqual(0);
      expect.soft(geometry.heroBottom, message).toBeLessThanOrEqual(height + 1);
      expect.soft(geometry.photoLeft, message).toBeCloseTo(width < 768 && width < height ? -1.7239 * width : 0, 0);
      if ((height >= 720 && width >= 1280) || (height >= 1024 && width >= 768)) {
        expect.soft(geometry.footerHeight, message).toBeLessThanOrEqual(height + 1);
      }
    }
  });
}

test("desktop menus, keyboard dismissal, search and locale switching", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 805 });
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Main" });
  for (const [menu, item] of [
    ["Shop All", "Body Care"], ["Shop by Scent", "Oriental & Oud"],
    ["Gifts", "Gift Cards"], ["Ladeena Your Way", "Bride"],
  ]) {
    const trigger = nav.getByRole("button", { name: menu });
    await trigger.click();
    await expect(nav.getByRole("link", { name: item })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  }
  await nav.getByRole("button", { name: "Search" }).click();
  await page.getByRole("searchbox").fill("powder");
  await page.getByRole("dialog").getByRole("link", { name: "Powdery & Clean" }).click();
  await expect(page).toHaveURL(/\/en\/powdery$/);
  await nav.getByRole("link", { name: "العربية" }).click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page).toHaveURL(/\/ar\/powdery$/);
  await page.locator("footer").getByRole("link", { name: "Ladeena", exact: true }).click();
  await expect(page).toHaveURL(/\/ar$/);
});

test("brand marks and the complete color palette load on both layouts", async ({ page }) => {
  for (const [width, height] of [[1440, 1024], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    const logo = page.locator("header picture img[alt=Ladeena]");
    const wordmark = page.locator("footer picture img[alt=Ladeena]");
    await expect(logo).toHaveCSS("width", width === 390 ? "119px" : "153px");
    await wordmark.scrollIntoViewIfNeeded();
    await expect(wordmark).toHaveCSS("width", width === 390 ? "342px" : "1344px");
    const missing = await page.evaluate(async () => {
      const images = Array.from(document.images).filter(img => img.offsetWidth);
      await Promise.all(images.map(img => {
        img.loading = "eager";
        return img.decode().catch(() => undefined);
      }));
      return images.filter(img => !img.naturalWidth).map(img => img.currentSrc);
    });
    expect(missing).toEqual([]);
    const swatches = await page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      return ["peachy-pink", "blush", "petal", "apricot", "clay", "cream", "sage", "sky", "lilac", "ink", "muted", "white"]
        .map(color => style.getPropertyValue("--color-" + color).trim());
    });
    expect(swatches).not.toContain("");
  }
});

test("mobile drawer, store dialog and footer", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 667 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  await menu.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByText("Gifts", { exact: true }).click();
  await expect(dialog.getByText("Gift Sets")).toBeVisible();
  await dialog.getByText("Shop by Scent").click();
  await expect(dialog.getByText("Gift Sets")).toBeHidden();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await page.getByRole("button", { name: "Store Locations" }).click();
  await expect(dialog.getByRole("link")).toHaveCount(5);
  await expect(dialog.getByText("Panorama Mall")).toBeVisible();
  await dialog.getByRole("button", { name: "Close" }).click();
  await expect(dialog).toHaveCount(0);
  const footer = page.locator("footer");
  await expect(footer.getByRole("heading", { level: 3 })).toHaveCount(7);
  await footer.getByRole("button", { name: "Join" }).click();
  await expect(footer.locator("input:invalid")).toHaveCount(1);
  await expect(footer.getByRole("link", { name: "WhatsApp" })).toHaveAttribute("href", /^https:\/\/wa.me\//);
  await footer.getByRole("link", { name: "FAQs" }).click();
  await expect(page).toHaveURL(/\/en\/faqs$/);
});
