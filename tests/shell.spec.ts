import { expect, test } from "@playwright/test";

const sizes = [
  [320, 568], [375, 667], [390, 844], [430, 932], [640, 320], [844, 390],
  [768, 1024], [1024, 600], [1120, 650], [1280, 720], [1366, 650],
  [1366, 768], [1440, 805], [1440, 900], [1440, 1005], [1440, 1024],
  [1536, 864], [1920, 1080], [2560, 1440], [3440, 1440],
];

test.beforeEach(async ({ page }, info) => {
  if (!info.title.includes("offer popup")) await page.addInitScript(() => sessionStorage.setItem("ladeena-offer-seen", "true"));
});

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
        const width = innerWidth;
        return {
          width: document.documentElement.scrollWidth,
          navGap: Math.min(...controlGaps),
          navClearance: box("h1").top - nav.bottom,
          heroBottom: hero.getBoundingClientRect().bottom,
          photoLeft: photo.left,
          photoHeight: hero.getBoundingClientRect().height,
          photoZoom: photo.width / width,
          photoGap: Math.max(photo.top - hero.getBoundingClientRect().top, hero.getBoundingClientRect().bottom - photo.top - photo.height * (width < 768 && width < innerHeight ? 1 : .88)),
          footerHeight: box("footer").height,
          navHeight: nav.height,
        };
      });
      const message = `${width}x${height} ${JSON.stringify(geometry)}`;
      expect.soft(geometry.width, message).toBe(width);
      expect.soft(geometry.navGap, message).toBeGreaterThan(3);
      expect.soft(geometry.navClearance, message).toBeGreaterThanOrEqual(0);
      expect.soft(geometry.heroBottom, message).toBeLessThanOrEqual(height + 1);
      expect.soft(geometry.photoLeft, message).toBeCloseTo(width < 768 && width < height ? .5 * width - 1.0694 * 1.0264 * geometry.photoHeight : 0, 0);
      expect.soft(geometry.photoGap, message).toBeLessThanOrEqual(1);
      if (width > height) {
        expect.soft(geometry.photoZoom, message).toBeGreaterThan(1.39);
        expect.soft(geometry.photoZoom, message).toBeLessThan(1.8);
      }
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
    const wordmark = page.locator("footer img[alt=Ladeena]");
    await expect(logo).toHaveCSS("width", width === 390 ? "80.3906px" : "124.812px");
    await wordmark.scrollIntoViewIfNeeded();
    await expect(wordmark).toHaveCSS("width", width === 390 ? "327.625px" : "1032.19px");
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

const singleScreen = { desktop: ["category", "scent", "glow", "spend", "about"], rows: ["offers", "ritual"], mobile: ["glow", "spend"] };

for (const locale of ["en", "ar"]) {
  test(`${locale} single-screen home sections fit every viewport`, async ({ page }) => {
    await page.goto(locale === "en" ? "/" : "/ar");
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      const geometry = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        sections: Object.fromEntries(Array.from(document.querySelectorAll("main section[aria-labelledby]"))
          .map(node => [node.getAttribute("aria-labelledby")!.replace("-title", ""), node.getBoundingClientRect().height])),
        cards: ["best", "gifts"].map(id => document.querySelector(`section[aria-labelledby=${id}-title] li`)!.getBoundingClientRect().height),
      }));
      const message = `${width}x${height} ${JSON.stringify(geometry)}`;
      expect.soft(geometry.width, message).toBe(width);
      for (const id of width < 768 ? singleScreen.mobile : [...singleScreen.desktop, ...(height >= 600 ? singleScreen.rows : [])]) {
        expect.soft(geometry.sections[id], `${id} ${message}`).toBeLessThanOrEqual(height + 1);
      }
      if (width >= 768) expect.soft(Math.max(...geometry.cards), `cards ${message}`).toBeLessThanOrEqual(height);
      if (width === 1440 && height >= 805) expect.soft(geometry.cards.map(Math.round), `cards ${message}`).toEqual([676, 540]);
    }
  });
}

test("home sections stay interactive and accessible", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const category = page.locator("section[aria-labelledby=category-title]");
  await expect(category.locator("ul[aria-hidden] a[tabindex='-1']")).toHaveCount(30);
  await expect(category.locator("ul:not([aria-hidden]) a")).toHaveCount(10);

  const wish = page.getByRole("button", { name: "Add to wishlist" }).first();
  await wish.click();
  await expect(wish).toHaveAttribute("aria-pressed", "true");
  await wish.click();
  await expect(wish).toHaveAttribute("aria-pressed", "false");

  const scents = page.locator("section[aria-labelledby=scent-title] li");
  await expect(scents.last()).toHaveAttribute("data-active", "true");
  await page.locator("section[aria-labelledby=scent-title] a").first().focus();
  await page.keyboard.press("Tab");
  await expect(scents.first().getByRole("link")).toBeFocused();
  await expect(scents.first()).toHaveAttribute("data-active", "true");
  await scents.nth(2).hover();
  await expect(scents.nth(2)).toHaveAttribute("data-active", "true");
  await scents.nth(2).getByRole("link").click();
  await expect(page).toHaveURL(/\/en\/powdery$/);
  await page.goBack();

  await expect(page.locator("section[aria-labelledby=spend-title] [data-state=waiting]")).toHaveCount(0);
  const chat = page.getByRole("link", { name: "Chat with us on WhatsApp" });
  await expect(chat).toHaveAttribute("href", /^https:\/\/wa.me\//);
  await expect(chat).toBeVisible();

  await page.getByRole("link", { name: "العربية" }).first().click();
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.locator("section[aria-labelledby=spend-title] h2")).toContainText("أنفق");
});

for (const locale of ["en", "ar"]) {
  const url = locale === "en" ? "/" : "/ar";

  test(`${locale} spend panel keeps its button, labels and gutters`, async ({ page }) => {
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [...sizes, [360, 640], [390, 664], [375, 900], [568, 320], [740, 360]]) {
      await page.setViewportSize({ width, height });
      const geometry = await page.evaluate(() => {
        const section = document.querySelector("section[aria-labelledby=spend-title]")!;
        const box = (node: Element) => node.getBoundingClientRect();
        const panel = box(section.firstElementChild!);
        const title = box(section.querySelector("h2")!);
        const gutter = box(document.querySelector("section[aria-labelledby=glow-title] > div")!);
        const labels = Array.from(section.querySelectorAll("p")).map(box);
        return {
          buttonSpace: panel.bottom - box(section.querySelector("a")!).bottom,
          left: panel.left - gutter.left,
          right: panel.right - gutter.right,
          hidden: labels.filter(label => label.left < panel.left || label.right > panel.right
            || (label.bottom > title.top && label.left < title.right && label.right > title.left)).length,
        };
      });
      const message = `${width}x${height} ${JSON.stringify(geometry)}`;
      expect.soft(geometry.buttonSpace, message).toBeGreaterThanOrEqual(12);
      expect.soft(Math.abs(geometry.left) + Math.abs(geometry.right), message).toBeLessThan(1);
      expect.soft(geometry.hidden, message).toBe(0);
    }
  });

  test(`${locale} scent panels expand on the first tap and open on the second`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await page.goto(url);
    const start = page.url();
    const panel = page.locator("section[aria-labelledby=scent-title] li").first();
    await panel.getByRole("link").tap();
    await expect(panel).toHaveAttribute("data-active", "true");
    await page.waitForTimeout(500);
    expect(page.url()).toBe(start);
    await panel.getByRole("link").tap();
    await expect(page).toHaveURL(new RegExp(`/${locale}/classic$`));
    await context.close();
  });

  test(`${locale} category loop fills the view, scrolls by hand and keeps keyboard focus visible`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(url);
    const view = page.locator("section[aria-labelledby=category-title] > div").last();
    const offset = () => view.evaluate(node => Math.abs(node.scrollLeft));
    const gap = () => view.evaluate(node => {
      const box = node.firstElementChild!.getBoundingClientRect();
      return Math.max(box.left, innerWidth - box.right);
    });
    for (const [width, height] of [[390, 844], [1440, 900], [3440, 600], [3440, 1440], [5120, 1440]]) {
      await page.setViewportSize({ width, height });
      for (const progress of [0, .5, 1]) {
        await view.evaluate((node, value) => {
          const sign = getComputedStyle(node).direction === "rtl" ? -1 : 1;
          node.scrollLeft = sign * value * (node.scrollWidth - node.clientWidth);
        }, progress);
        await page.waitForTimeout(100);
        expect.soft(await gap(), `${width}x${height} at ${progress}`).toBeLessThanOrEqual(1);
      }
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await view.scrollIntoViewIfNeeded();
    await page.mouse.move(2, 2);
    const idle = await offset();
    await expect.poll(offset).not.toBe(idle);
    const box = (await view.boundingBox())!;
    await page.mouse.move(700, box.y + 100);
    const before = await offset();
    await page.mouse.down();
    await page.mouse.move(locale === "ar" ? 900 : 500, box.y + 100, { steps: 8 });
    await page.mouse.up();
    expect(Math.abs(await offset() - before - 200)).toBeLessThanOrEqual(2);
    await expect(page).toHaveURL(new RegExp(`${url}$`));
    await page.mouse.move(2, 2);
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await view.getByRole("link").first().focus();
      for (let i = 0; i < 9; i++) {
        await page.keyboard.press("Tab");
        const rect = await page.evaluate(() => document.activeElement!.getBoundingClientRect().toJSON());
        const message = `${width}px, card ${i} ${JSON.stringify(rect)}`;
        expect.soft(rect.left, message).toBeGreaterThanOrEqual(-1);
        expect.soft(rect.right, message).toBeLessThanOrEqual(width + 1);
      }
    }
  });

  test(`${locale} product rail drags with a mouse without opening a card`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(url, { waitUntil: "networkidle" });
    const rail = page.locator("section[aria-labelledby=offers-title] ul[tabindex]").first();
    await rail.evaluate(node => node.scrollIntoView({ block: "center" }));
    const box = (await rail.boundingBox())!;
    const y = box.y + box.height / 2;
    await page.mouse.move(720, y);
    await page.mouse.down();
    await page.mouse.move(locale === "ar" ? 1020 : 420, y, { steps: 8 });
    await page.mouse.up();
    await page.waitForTimeout(200);
    expect(await rail.evaluate(node => Math.abs(node.scrollLeft))).toBeCloseTo(300, -1);
    await expect(page).toHaveURL(new RegExp(`${url}$`));
  });

  test(`${locale} open menu darkens the page and closes from the backdrop`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(url);
    const trigger = page.locator("header button[aria-expanded]").first();
    const backdrop = page.locator("header > div").first();
    await expect(backdrop).toHaveCSS("opacity", "0");
    await trigger.click();
    await expect(backdrop).toHaveCSS("opacity", "1");
    expect(await backdrop.evaluate(node => [node.clientWidth, node.clientHeight])).toEqual([1440, 900]);
    expect(await page.evaluate(() => getComputedStyle(document.querySelector("header nav")!, "::after").opacity)).toBe("1");
    await page.mouse.click(720, 700);
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(backdrop).toHaveCSS("opacity", "0");
  });

  test(`${locale} store pins sit in the middle of their circles`, async ({ page }) => {
    await page.goto(url);
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.locator("header button[aria-haspopup=dialog]").last().click();
      const drift = await page.locator("dialog a picture").evaluateAll(nodes => nodes.map(node => {
        const circle = node.getBoundingClientRect();
        const pin = node.querySelector("img")!.getBoundingClientRect();
        return Math.hypot(circle.x + circle.width / 2 - pin.x - pin.width / 2, circle.y + circle.height / 2 - pin.y - pin.height / 2);
      }));
      expect(drift).toHaveLength(5);
      expect(Math.max(...drift), `${width}px`).toBeLessThan(1);
      await page.keyboard.press("Escape");
    }
  });

  test(`${locale} home clips play in view, pause away and stay still under reduced motion`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(url);
    const clips = page.locator("section[aria-labelledby=creators-title] video");
    const playing = () => clips.evaluateAll(nodes => nodes.filter(node => !(node as HTMLVideoElement).paused).length);
    const show = () => clips.first().evaluate(node => node.scrollIntoView({ block: "center" }));
    await show();
    await page.waitForTimeout(300);
    expect(await playing()).toBe(0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.reload();
    await show();
    await expect.poll(playing).toBe(3);
    for (const [id, count] of [["ritual", 4], ["glow", 1], ["best", 3]] as const) {
      const section = page.locator(`section[aria-labelledby=${id}-title] video`);
      await section.first().evaluate(node => node.scrollIntoView({ block: "center", inline: "start" }));
      await expect.poll(() => section.evaluateAll(nodes => nodes.filter(node => !(node as HTMLVideoElement).paused).length), id).toBeGreaterThanOrEqual(count);
    }
    await page.evaluate(() => scrollTo(0, 0));
    await expect.poll(playing).toBe(0);
  });

  test(`${locale} Your Way loops four videos without playback controls`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(url);
    const steps = page.locator("section[aria-labelledby=ritual-title] ol");
    const clips = steps.locator("video");
    await steps.scrollIntoViewIfNeeded();
    await expect(clips).toHaveCount(4);
    await expect(steps.locator("button, video[controls]")).toHaveCount(0);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    const advancing = () => clips.evaluateAll(nodes => nodes.filter(node =>
      node instanceof HTMLVideoElement && node.muted && node.loop && node.playsInline &&
      !node.paused && node.currentTime > 0.1 && node.videoWidth > 0).length);
    await expect.poll(advancing).toBe(4);
    await steps.locator("li").first().hover();
    await expect(steps.locator("button, video[controls]")).toHaveCount(0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect.poll(advancing).toBe(0);
  });

  test(`${locale} club lines draw in again on every visit`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(url);
    const ribbon = page.locator("section[aria-labelledby=club-title] [data-state]");
    for (let visit = 0; visit < 2; visit++) {
      await expect(ribbon).toHaveAttribute("data-state", "waiting");
      await ribbon.evaluate(node => node.scrollIntoView({ block: "center" }));
      await expect(ribbon).toHaveAttribute("data-state", "playing");
      await expect(ribbon.locator("path").last()).toHaveCSS("stroke-dashoffset", "0px");
      await page.evaluate(() => scrollTo(0, 0));
    }
  });

  test(`${locale} glow heading wraps as designed`, async ({ page }) => {
    await page.goto(url);
    const lines = () => page.locator("#glow-title").evaluate(node => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return new Set(Array.from(range.getClientRects()).filter(rect => rect.width > 1).map(rect => Math.round(rect.top))).size;
    });
    for (const [width, height, count] of [[390, 844, 2], [768, 1024, locale === "ar" ? 1 : 2], [1440, 900, locale === "ar" ? 1 : 2]]) {
      await page.setViewportSize({ width, height });
      expect(await lines(), `${width}px`).toBe(count);
    }
  });
}

for (const locale of ["en", "ar"]) {
  for (const [slug, tiles] of [["shop", 14], ["scents", 6]] as const) {
    test(`${locale} /${slug} lays out tiles, filters and the product grid without overflow`, async ({ page }) => {
      await page.goto(`/${locale}/${slug}`);
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of [[390, 844], [844, 390], [768, 1024], [1024, 600], [1440, 900], [3440, 1440]]) {
        await page.setViewportSize({ width, height });
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}x${height}`).toBe(width);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
      await expect(page.locator("main h1")).toBeVisible();
      await expect(page.getByRole("list", { name: /./ }).locator("li a[href]").first()).toBeVisible();
      expect(await page.locator("main section ul > li > a[data-dim]").count()).toBe(tiles);
      await expect(page.locator("article")).toHaveCount(12);
      const chips = page.getByRole("list", { name: locale === "ar" ? "الفلاتر المطبّقة:" : "Active:" });
      await expect(chips).toBeVisible();
      await chips.getByRole("button").first().click();
      await expect(chips).toBeHidden();
    });
  }
}

test("mobile filters toggle and view switch", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/shop");
  const filters = page.getByRole("button", { name: "Filters" });
  await expect(page.getByLabel("Availability")).toBeHidden();
  await filters.click();
  await expect(filters).toHaveAttribute("aria-expanded", "true");
  await expect(page.getByLabel("Availability")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByLabel("Availability")).toBeHidden();
  await expect(filters).toBeFocused();
  await filters.click();
  await page.mouse.click(380, 700);
  await expect(filters).toHaveAttribute("aria-expanded", "false");
  await page.getByRole("button", { name: "List view" }).click();
  await expect(page.locator("ul[data-view=list]")).toBeVisible();
});

test("shop language switch keeps the page", async ({ page }) => {
  await page.goto("/en/scents");
  await page.getByRole("link", { name: "العربية" }).click();
  await expect(page).toHaveURL(/\/ar\/scents$/);
});

for (const locale of ["en", "ar"]) {
  test(`${locale} product page has no overflow and keeps the design layout`, async ({ page }) => {
    await page.goto(`/${locale}/products/body-lotion`);
    await page.evaluate(() => document.fonts.ready);
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 600], [1440, 900], [3440, 1440]]) {
      await page.setViewportSize({ width, height });
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}x${height}`).toBe(width);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    const box = await page.evaluate(() => {
      const rect = (selector: string) => document.querySelector(selector)!.getBoundingClientRect();
      const stage = rect("main [class*=stage]");
      return { stage: [stage.width, stage.height], h1: rect("main h1").left, stageLeft: stage.left };
    });
    expect(box.stage[0]).toBeCloseTo(671, 0);
    expect(box.stage[1]).toBeCloseTo(631, 0);
    if (locale === "en") expect(box.h1).toBeGreaterThan(box.stageLeft + 671);
    else expect(box.h1).toBeLessThan(box.stageLeft);
    await page.setViewportSize({ width: 390, height: 844 });
    expect(await page.evaluate(() => document.querySelector("main [class*=stage]")!.getBoundingClientRect().width)).toBeCloseTo(350, 0);
  });

  test(`${locale} product options, quantity, tabs, bundle and zoom work from the keyboard`, async ({ page }) => {
    const ar = locale === "ar";
    await page.goto(`/${locale}/products/body-lotion`);
    await page.setViewportSize({ width: 1440, height: 900 });
    const cart = page.locator("main form a").first();
    await expect(cart).toContainText("110.00 SAR");
    await page.getByRole("button", { name: ar ? "زيادة الكمية" : "Increase quantity" }).click();
    await expect(cart).toContainText("220.00 SAR");
    await page.getByRole("button", { name: ar ? "تقليل الكمية" : "Decrease quantity" }).click();
    await expect(page.getByRole("button", { name: ar ? "تقليل الكمية" : "Decrease quantity" })).toBeDisabled();
    const sizes = page.getByRole("radiogroup").first().getByRole("radio");
    await expect(sizes.nth(1)).toBeChecked();
    await sizes.first().check({ force: true });
    await expect(sizes.first()).toBeChecked();
    const tabs = page.getByRole("tab");
    await tabs.first().focus();
    await page.keyboard.press(ar ? "ArrowLeft" : "ArrowRight");
    await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
    await expect(page.getByRole("tabpanel")).toContainText(ar ? "قيد الإعداد" : "being prepared");
    const items = page.getByRole("checkbox");
    await items.first().click();
    await expect(items.first()).toHaveAttribute("aria-checked", "true");
    const zoom = page.getByRole("button", { name: ar ? "تكبير الصورة" : "Zoom image" });
    await zoom.click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(zoom).toBeFocused();
  });

  test(`${locale} customer reviews center the active card and related products scroll`, async ({ page }) => {
    for (const [width, height] of [[1440, 900], [390, 844]]) {
      await page.setViewportSize({ width, height });
      await page.goto(`/${locale}/products/body-lotion`);
      const track = page.getByRole("list", { name: ar(locale) ? "آراء العملاء" : "Customer reviews" });
      await track.scrollIntoViewIfNeeded();
      await expect.poll(() => track.evaluate(node => {
        const active = node.querySelector("li[data-active=true] article")!.getBoundingClientRect();
        return Math.abs(active.left + active.width / 2 - window.innerWidth / 2);
      }), `${width}px`).toBeLessThan(2);
      const rail = page.getByRole("list", { name: ar(locale) ? "منتجات ذات صلة" : "Related products" });
      expect(await rail.locator("article").count()).toBe(7);
    }
  });
}

function ar(locale: string) { return locale === "ar"; }

test("product cards open the product page and the language switch keeps it", async ({ page }) => {
  await page.goto("/en/shop");
  await page.locator("article h3 a").first().click();
  await expect(page).toHaveURL(/\/en\/products\/body-lotion$/);
  await expect(page.getByRole("heading", { level: 1, name: "Body Lotion" })).toBeVisible();
  await page.getByRole("link", { name: "العربية" }).click();
  await expect(page).toHaveURL(/\/ar\/products\/body-lotion$/);
});

for (const locale of ["en", "ar"]) {
  test(`${locale} gifts page lays out tabs, filters and gift cards as designed`, async ({ page }) => {
    await page.goto(`/${locale}/gifts`);
    await page.evaluate(() => document.fonts.ready);
    const cards = page.locator("article");
    await expect(cards).toHaveCount(6);
    for (const [width, height, columns] of [
      [320, 568, 2], [390, 844, 2], [844, 390, 3], [768, 1024, 3], [1024, 600, 4], [1440, 900, 4], [3440, 1440, 4],
    ]) {
      await page.setViewportSize({ width, height });
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}x${height}`).toBe(width);
      const boxes = await cards.evaluateAll(nodes => nodes.map(node => node.getBoundingClientRect()).map(({ x, y }) => ({ x, y })));
      expect.soft(boxes.filter(box => Math.abs(box.y - boxes[0].y) < 1).length, `${width}px columns`).toBe(columns);
      expect.soft(boxes[0].x > boxes[1].x, `${width}px order`).toBe(ar(locale));
    }
    const heart = cards.first().locator("button[aria-pressed]");
    await page.setViewportSize({ width: 390, height: 844 });
    expect((await heart.boundingBox())!.width).toBeCloseTo(28, 0);
    await page.setViewportSize({ width: 1440, height: 900 });
    expect((await heart.boundingBox())!.width).toBeCloseTo(36, 0);
    const card = (await cards.first().boundingBox())!;
    expect(card.width).toBeCloseTo(302, 0);
    if (locale === "en") {
      expect(card.y).toBeCloseTo(492, -1);
      expect(card.height).toBeCloseTo(425, 0);
    }

    await expect(page.getByRole("heading", { level: 1 })).toHaveText(ar(locale) ? "هدايا" : "Gifts");
    const tabs = page.getByRole("navigation", { name: ar(locale) ? "الفئات" : "Categories" }).getByRole("link");
    await expect(tabs).toHaveText(ar(locale) ?
      ["الكل", "مجموعات الهدايا", "بطاقات الهدايا", "هدايا الشركات"] :
      ["All", "Gift Sets", "Gift Cards", "Corporate Gifts"]);
    await expect(tabs.first()).toHaveAttribute("aria-current", "page");
    await expect(page.locator("main select:visible")).toHaveCount(3);
    for (const value of [100, 200, 300, 400, 500, 1000]) {
      await expect(page.getByRole("img", { name: `${ar(locale) ? "بطاقة هدية" : "Gift Card"} ${value} SAR`, exact: true })).toBeVisible();
    }
    const chips = page.getByRole("list", { name: ar(locale) ? "الفلاتر المطبّقة:" : "Active:" });
    await chips.getByRole("button").first().click();
    await expect(chips).toBeHidden();
  });
}

for (const locale of ["en", "ar"]) {
  test(`${locale} product rows, tiles and reviews fit one screen on short laptops`, async ({ page }) => {
    for (const [path, ids] of [
      ["story", ["story-products"]], ["your-way", ["routines"]], ["shop", ["shop-title"]],
      ["scents", ["shop-title"]], ["products/body-lotion", ["related-title", ""]],
    ] as const) {
      await page.goto(`/${locale}/${path}`);
      await page.evaluate(() => document.fonts.ready);
      for (const [width, height] of [[1024, 600], [1280, 720], [1366, 650], [1366, 768], [1440, 805], [1440, 900]]) {
        await page.setViewportSize({ width, height });
        for (const id of ids) {
          const box = await page.locator(id ? `section[aria-labelledby="${id}"]` : "main section:has(blockquote)").last().boundingBox();
          expect.soft(box!.height, `${path} ${id} ${width}x${height}`).toBeLessThanOrEqual(height + 1);
        }
      }
    }
  });

  test(`${locale} store popup opens under its pin and the gifts row starts as designed`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/${locale}`);
    const pin = page.getByRole("button", { name: locale === "ar" ? "مواقع المتاجر" : "Store Locations" });
    await pin.click();
    const popup = (await page.getByRole("dialog").boundingBox())!;
    const anchor = (await pin.boundingBox())!;
    expect(Math.round(popup.width)).toBe(500);
    expect(popup.y).toBeGreaterThan(anchor.y + anchor.height);
    expect(popup.x).toBeLessThan(anchor.x);
    expect(popup.x + popup.width).toBeGreaterThan(anchor.x + anchor.width);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}`);
    const card = page.locator("section[aria-labelledby=gifts-title] li").nth(locale === "ar" ? 1 : 0);
    await card.scrollIntoViewIfNeeded();
    await expect.poll(async () => Math.round((await card.boundingBox())!.x)).toBe(locale === "ar" ? 24 : 0);
  });
}

test("gift cards open from the artwork while the wishlist and cart stay separate", async ({ page }) => {
  await page.goto("/en/gifts");
  const card = page.locator("article").first();
  const wish = card.getByRole("button", { name: "Add to wishlist" });
  await wish.click();
  await expect(wish).toHaveAttribute("aria-pressed", "true");
  await expect(page).toHaveURL(/\/en\/gifts$/);
  await card.getByRole("button", { name: "Add to Cart" }).click();
  const stepper = card.getByRole("group");
  await expect(stepper.getByRole("status")).toHaveText("1");
  await stepper.getByRole("button").last().click();
  await expect(stepper.getByRole("status")).toHaveText("2");
  await stepper.getByRole("button").first().click();
  await stepper.getByRole("button").first().click();
  await expect(card.getByRole("button", { name: "Add to Cart" })).toBeFocused();
  await expect(page).toHaveURL(/\/en\/gifts$/);
  const box = (await card.boundingBox())!;
  await page.mouse.click(box.x + box.width / 3, box.y + 100);
  await expect(page).toHaveURL(/\/en\/gift-cards\/100$/);
  await page.goBack();
  await page.getByRole("link", { name: "العربية" }).click();
  await expect(page).toHaveURL(/\/ar\/gifts$/);
});

test("product card size select stays usable above the card link", async ({ page }) => {
  await page.goto("/en/shop");
  const size = page.locator("article").first().getByRole("combobox");
  await size.click();
  await expect(size).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(size).toHaveAttribute("aria-expanded", "false");
  await size.click();
  await page.getByRole("option", { name: "250 ml" }).click();
  await expect(size).toContainText("250 ml");
  await size.press("ArrowDown");
  await size.press("Home");
  await size.press("Enter");
  await expect(size).not.toContainText("250 ml");
  await expect(page).toHaveURL(/\/en\/shop$/);
});

const pageSizes = [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 600], [1366, 650], [1440, 900], [3440, 1440]];

async function noOverflow(page: import("@playwright/test").Page) {
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of pageSizes) {
    await page.setViewportSize({ width, height });
    expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}x${height}`).toBe(width);
  }
}

for (const locale of ["en", "ar"]) {
  test(`${locale} gift card page sends to someone and totals the value`, async ({ page }) => {
    const rtl = ar(locale);
    await page.goto(`/${locale}/gift-cards/500`);
    await noOverflow(page);
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(rtl ? "بطاقة هدايا" : "Gift Card");
    await expect(page.locator("main [data-cover=true] img").first()).toBeVisible();
    await expect(page.getByRole("tab")).toHaveCount(1);
    const cart = page.locator("main form a").first();
    await expect(cart).toContainText("500.00 SAR");
    await page.getByRole("button", { name: rtl ? "زيادة الكمية" : "Increase quantity" }).click();
    await expect(cart).toContainText("1000.00 SAR");

    const send = page.getByRole("radiogroup", { name: rtl ? "إرسال كهدية" : "Send to Someone" });
    const details = page.getByRole("button", { name: rtl ? "تفاصيل المرسل إليه" : "Receiver Details" });
    await expect(send.getByRole("radio").first()).toBeChecked();
    await expect(details).toHaveAttribute("aria-expanded", "false");
    await details.click();
    await expect(details).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByPlaceholder("name@domain.com")).toBeVisible();
    await send.getByText(rtl ? "لا" : "No").click();
    await expect(details).toHaveCount(0);

    await page.setViewportSize({ width: 390, height: 844 });
    const stage = (await page.locator("main [data-cover=true]").first().boundingBox())!;
    expect(stage.width).toBeCloseTo(350, 0);
  });

  test(`${locale} gift card listing marks its tab and opens each value`, async ({ page }) => {
    await page.goto(`/${locale}/gift-cards`);
    await noOverflow(page);
    const tabs = page.getByRole("navigation", { name: ar(locale) ? "الفئات" : "Categories" }).getByRole("link");
    await expect(tabs.nth(2)).toHaveAttribute("aria-current", "page");
    await expect(page.locator("article")).toHaveCount(6);
    await page.setViewportSize({ width: 1440, height: 900 });
    const box = (await page.locator("article").first().boundingBox())!;
    await page.mouse.click(box.x + box.width / 2, box.y + 100);
    await expect(page).toHaveURL(new RegExp(`/${locale}/gift-cards/100$`));
  });

  test(`${locale} corporate page lays out the strip and keeps the active tab in view`, async ({ page }) => {
    await page.goto(`/${locale}/corporate`);
    await noOverflow(page);
    for (const [width, height] of [[390, 844], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await page.reload();
      const tab = page.getByRole("navigation", { name: ar(locale) ? "الفئات" : "Categories" }).locator("[aria-current=page]");
      await expect(tab).toHaveText(ar(locale) ? "هدايا الشركات" : "Corporate Gifts");
      await expect(tab).toBeInViewport({ ratio: 1 });
      await expect(page.getByRole("list", { name: ar(locale) ? "لحظات هدايا الشركات" : "Corporate gifting moments" }).getByRole("img")).toHaveCount(5);
    }
  });

  test(`${locale} corporate and creator intros fit above centered, draggable photos`, async ({ page }) => {
    for (const path of ["corporate", "create"]) {
      await page.goto(`/${locale}/${path}`);
      await page.evaluate(() => document.fonts.ready);
      const rail = page.locator('main ul[dir="ltr"]');
      for (const [width, height] of [[768, 1024], [1280, 500], [1024, 600], [1500, 600], [1366, 768], [1440, 900], [3440, 1440]]) {
        await page.setViewportSize({ width, height });
        await expect(page.locator("main header nav").first()).toBeInViewport({ ratio: 1 });
        const intro = page.locator("main section").filter({ has: page.locator("h1") });
        await expect(intro).toBeInViewport({ ratio: 1 });
        await expect(intro.locator("p").last()).toBeInViewport({ ratio: 1 });
        expect((await rail.boundingBox())!.y).toBeGreaterThanOrEqual(height - 1);
        await expect.poll(() => rail.evaluate(el => {
          const first = el.firstElementChild!.getBoundingClientRect();
          const last = el.lastElementChild!.getBoundingClientRect();
          return first.left < 0 && first.left > -first.width / 5 &&
            Math.abs(first.left + last.right - el.clientWidth) < 2 &&
            Math.abs(first.height / first.width - 280 / 278) < .01;
        })).toBe(true);
      }
      await page.setViewportSize({ width: 1440, height: 900 });
      await rail.scrollIntoViewIfNeeded();
      const box = (await rail.boundingBox())!;
      for (const delta of [120, -120]) {
        await page.mouse.move(720, box.y + 140);
        await page.mouse.down();
        await page.mouse.move(720 + delta, box.y + 140, { steps: 6 });
        await page.mouse.up();
        await expect.poll(() => rail.evaluate((el, left) => left ? el.scrollLeft :
          el.scrollWidth - el.clientWidth - el.scrollLeft, delta > 0)).toBeLessThan(1);
      }
    }
  });

  test(`${locale} corporate options cross and desktop fields exchange columns`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(`/${locale}/corporate`);
    const form = page.locator("main form");
    const group = form.getByRole("radiogroup");
    for (const width of [390, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      await group.scrollIntoViewIfNeeded();
      const budget = form.locator('[name="budget"]');
      await budget.fill("100");
      for (const index of [1, 0]) {
        const travel = await group.evaluate(async (el, index) => {
          const started = new Promise<void>(resolve => {
            document.addEventListener("animationstart", function onStart(event) {
              if (!event.pseudoElement.startsWith("::view-transition-group")) return;
              document.removeEventListener("animationstart", onStart);
              resolve();
            });
          });
          el.querySelectorAll("input")[index].click();
          await started;
          const groups = document.getAnimations().filter(a =>
            (a.effect as KeyframeEffect).pseudoElement?.startsWith("::view-transition-group"));
          const distances: number[] = [];
          for (const animation of groups) {
            const effect = animation.effect as KeyframeEffect;
            if (effect.getTiming().duration !== 300) continue;
            const [from, to] = effect.getKeyframes();
            const x = (frame: ComputedKeyframe) => new DOMMatrix(String(frame.transform)).m41;
            distances.push(Math.round(x(to) - x(from)));
          }
          await Promise.all(groups.map(a => a.finished));
          return distances;
        }, index);
        expect(travel.filter(dx => dx > 0)).toHaveLength(width === 1440 ? 3 : 1);
        expect(travel.filter(dx => dx < 0)).toHaveLength(width === 1440 ? 3 : 1);
        if (width === 1440) expect(travel.filter(dx => Math.abs(dx) === 604)).toHaveLength(4);
        if (index) await expect(budget).toBeDisabled();
        else await expect(budget).toBeEnabled();
        await expect(budget).toHaveValue("100");
        expect(await form.evaluate(el => new FormData(el as HTMLFormElement).has("budget"))).toBe(index === 0);
      }
    }
  });

  test(`${locale} corporate form switches type, validates and thanks on submit`, async ({ page }) => {
    const rtl = ar(locale);
    await page.goto(`/${locale}/corporate`);
    await page.setViewportSize({ width: 1440, height: 900 });
    const form = page.locator("main form");
    const company = form.getByLabel(rtl ? "اسم الشركة" : "Company name");
    await company.fill("Ladeena");
    await expect(form.getByLabel(rtl ? "الميزانية (بالريال السعودي)" : "Budget ( SAR )")).toBeVisible();
    await form.getByRole("radiogroup").getByText(rtl ? "الشراكات" : "Partnership").click();
    await expect(form.getByLabel(rtl ? "الميزانية (بالريال السعودي)" : "Budget ( SAR )")).toBeHidden();
    await expect(company).toHaveValue("Ladeena");
    const submit = form.getByRole("button", { name: rtl ? "إرسال الطلب" : "Submit" });
    await submit.click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    await form.getByLabel(rtl ? "نوع الشراكة" : "Partnership type").selectOption({ index: 1 });
    await form.getByLabel(rtl ? "الاسم الكامل" : "Full Name").fill("Test");
    await form.getByLabel(rtl ? "رقم الجوال" : "Phone Number").fill("500000000");
    await submit.click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: rtl ? "العودة إلى الصفحة الرئيسية" : "Back to Home Page" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(submit).toBeFocused();
    await expect(company).toHaveValue("");

    for (const [width, height] of [[390, 844], [844, 390], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      await submit.evaluate(node => (node.closest("section")!.querySelector("dialog") as HTMLDialogElement).showModal());
      const box = (await dialog.boundingBox())!;
      expect.soft(box.x >= 0 && box.x + box.width <= width, `${width}x${height} dialog`).toBe(true);
      await dialog.getByRole("button", { name: rtl ? "إغلاق" : "Close" }).click();
      await expect(dialog).toBeHidden();
    }
  });
}

for (const locale of ["en", "ar"]) {
  test(`${locale} offer popup opens once, fits and dismisses`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const popup = page.locator("dialog[open]");
    await expect(popup).toBeVisible({ timeout: 10_000 });
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [1024, 600], [1440, 900], [3440, 1440]]) {
      await page.setViewportSize({ width, height });
      const message = `${width}x${height}`;
      const card = (await popup.locator("> div").boundingBox())!;
      const dismiss = (await popup.locator("> button").first().boundingBox())!;
      const text = (await popup.locator("p").boundingBox())!;
      expect.soft(card.y, message).toBeGreaterThanOrEqual(0);
      expect.soft(card.y + card.height, message).toBeLessThanOrEqual(dismiss.y + 1);
      expect.soft(dismiss.y + dismiss.height, message).toBeLessThanOrEqual(height);
      expect.soft(text.height, message).toBeLessThan(40);
    }
    await page.keyboard.press("Escape");
    await expect(popup).toHaveCount(0);
    await page.reload();
    await page.waitForTimeout(3500);
    await expect(popup).toHaveCount(0);
  });

  test(`${locale} blogs page and article have no overflow`, async ({ page }) => {
    for (const path of ["blogs", "blogs/layering-scent"]) {
      await page.goto(`/${locale}/${path}`);
      await expect(page.locator("html")).toHaveAttribute("dir", locale === "ar" ? "rtl" : "ltr");
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      for (const [width, height] of [[320, 568], [390, 844], [768, 1024], [844, 390], [1024, 600], [1120, 650], [1440, 900], [3440, 1440]]) {
        await page.setViewportSize({ width, height });
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${path} ${width}x${height}`).toBe(width);
      }
    }
  });

  test(`${locale} blog topics filter and cards lead to the article and back`, async ({ page }) => {
    await page.goto(`/${locale}/blogs`);
    const list = page.locator("main ul[aria-live]");
    const all = await list.locator("> li").count();
    const topic = page.locator("main [role=group] button").nth(1);
    await topic.click();
    await expect(topic).toHaveAttribute("aria-pressed", "true");
    expect(await list.locator("> li").count()).toBeLessThan(all);
    await list.getByRole("link").first().click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/blogs/layering-scent$`));
    await page.locator("main nav").last().getByRole("link").last().click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/blogs$`));
  });

  test(`${locale} product gallery follows the arrow keys`, async ({ page }) => {
    await page.goto(`/${locale}/products/body-lotion`);
    const dots = page.locator("[data-cover] button[aria-current]");
    const [next, back] = ar(locale) ? ["ArrowLeft", "ArrowRight"] : ["ArrowRight", "ArrowLeft"];
    await dots.first().press(next);
    await expect(dots.nth(1)).toHaveAttribute("aria-current", "true");
    await expect(dots.nth(1)).toBeFocused();
    await dots.nth(1).press(back);
    await dots.first().press(back);
    await expect(dots.first()).toHaveAttribute("aria-current", "true");
  });

  test(`${locale} product gallery shows the scent notes`, async ({ page }) => {
    await page.goto(`/${locale}/products/body-lotion`);
    const gallery = page.locator("[data-cover]");
    await gallery.locator("button[aria-current]").nth(1).click();
    const notes = gallery.locator("dl");
    await expect(notes.locator("dt")).toHaveCount(3);
    for (const [width, height] of [[320, 568], [390, 844], [1440, 900]]) {
      await page.setViewportSize({ width, height });
      expect.soft(await notes.evaluate(node => node.scrollHeight - node.clientHeight), `${width}`).toBeLessThanOrEqual(1);
    }
    await gallery.locator("button[aria-haspopup], button:not([aria-current])").first().click();
    await expect(page.locator("dialog[open] dl")).toBeVisible();
  });
}

test("Arabic pages load the self-hosted font", async ({ page }) => {
  await page.goto("/ar/blogs");
  await page.evaluate(() => document.fonts.ready);
  expect(await page.evaluate(() => Array.from(document.fonts).some(font => font.family.includes("Tajawal") && font.status === "loaded"))).toBe(true);
});

test("overlay menus use dark glass and inner pages use light glass", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const [path, color] of [["/", "rgb(255, 255, 255)"], ["/en/shop", "rgb(0, 0, 0)"]]) {
    await page.goto(path);
    await page.locator("#trigger-shop").click();
    await expect(page.locator("#links-shop")).toHaveCSS("color", color);
    await page.mouse.move(720, 700);
    await expect(page.locator("#trigger-shop")).toHaveCSS("color", "rgb(150, 150, 150)");
  }
  const pin = page.getByRole("button", { name: "Store Locations" });
  await expect(pin).toHaveAttribute("aria-expanded", "false");
  await pin.click();
  await expect(page.locator("header button[aria-haspopup=dialog][aria-expanded=true]")).toHaveCount(1);
});

test("scent strips return to the resting panel when the pointer leaves", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const strips = page.locator("section[aria-labelledby=scent-title] li");
  await strips.first().scrollIntoViewIfNeeded();
  await strips.first().hover();
  await expect(strips.first()).toHaveAttribute("data-active", "true");
  await page.locator("#scent-title").hover();
  await expect(strips.last()).toHaveAttribute("data-active", "true");
});

const newPages = ["your-way", "story", "contact", "faqs", "privacy", "shipping", "store-location", "scent-quiz", "create", "partnership"];

for (const locale of ["en", "ar"]) {
  test(`${locale} brand, help and quiz pages have one title and no overflow`, async ({ page }) => {
    test.setTimeout(120_000);
    for (const path of newPages) {
      await page.goto(`/${locale}/${path}`);
      await expect(page.locator("h1")).toHaveCount(1);
      for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1120, 650], [1440, 900], [3440, 1440]]) {
        await page.setViewportSize({ width, height });
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${path} ${width}`).toBe(width);
      }
    }
  });

  test(`${locale} story heroes and cards fit one screen and swap from the keyboard`, async ({ page }) => {
    await page.goto(`/${locale}/story`);
    for (const [width, height] of [[1024, 600], [1280, 720], [1366, 768], [1440, 900], [390, 844]]) {
      await page.setViewportSize({ width, height });
      const hero = await page.locator("main section").first().boundingBox();
      expect.soft(hero!.y + hero!.height + await page.evaluate(() => scrollY), `${width}x${height}`).toBeLessThanOrEqual(height + 1);
      const purpose = await page.locator("[data-purpose]").boundingBox();
      expect.soft(purpose!.height, `${width}x${height}`).toBeLessThanOrEqual(height);
      if (width > 767) expect.soft((await page.locator("section[aria-labelledby=values]").boundingBox())!.height, `values ${width}x${height}`).toBeLessThanOrEqual(height);
    }
    const vision = page.locator("[data-kind=vision]");
    await expect(page.locator("#mission-panel")).toBeVisible();
    await vision.getByRole("button").focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#vision-panel")).toBeFocused();
    await expect(page.locator("#mission-panel")).toBeHidden();
    await page.locator("[data-kind=mission]").getByRole("button").click();
    await expect(page.locator("#mission-panel")).toBeVisible();
  });

  test(`${locale} FAQs open and filter`, async ({ page }) => {
    await page.goto(`/${locale}/faqs`);
    const questions = page.locator("main h4 button");
    await expect(questions).toHaveCount(11);
    await questions.first().press("Enter");
    await expect(questions.first()).toHaveAttribute("aria-expanded", "true");
    await expect(page.getByText(locale === "ar" ? "راجعي المنتجات" : "Please check your items")).toBeInViewport();
    await questions.first().press("Enter");
    await expect(questions.first()).toHaveAttribute("aria-expanded", "false");
    const search = page.locator("main input[type=search]");
    await search.fill(locale === "ar" ? "العطور" : "fragrance");
    await expect(questions).toHaveCount(1);
    await search.fill("zzzz");
    await expect(questions).toHaveCount(0);
    await expect(page.locator("main [role=status]")).toHaveText(locale === "ar" ? "لا توجد أسئلة مطابقة" : "No matching questions");
  });

  test(`${locale} contact form validates and thanks on submit`, async ({ page }) => {
    await page.goto(`/${locale}/contact`);
    const submit = page.locator("main form button[type=submit]");
    await submit.click();
    await expect(page.locator("main dialog")).toBeHidden();
    await page.locator("main [name=name]").fill("Test");
    await page.locator("main [name=phone]").fill("501234567");
    await page.locator("main [name=message]").fill("Hello");
    await submit.click();
    await expect(page.locator("main dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("main dialog")).toBeHidden();
    await expect(page.locator("main [name=name]")).toHaveValue("");
    await expect(submit).toBeFocused();
  });

  test(`${locale} store picker gives directions and help tabs keep the active tab in view`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/store-location`);
    await expect(page.locator("main nav [aria-current=page]").last()).toBeInViewport({ ratio: .99 });
    await page.locator("main select").selectOption("Granada Mall");
    await expect(page.locator("main [role=status] a")).toHaveAttribute("href", /Granada/);
    await page.locator("footer").getByRole("link", { name: locale === "ar" ? "سياسة الخصوصية" : "Privacy Policy" }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/privacy$`));
  });

  test(`${locale} scent quiz matches every answer path`, async ({ page }) => {
    test.setTimeout(60_000);
    const arabic = locale === "ar";
    for (const [first, second, names] of [
      ["light", "daytime", arabic ? ["ريفييرا"] : ["Riviera"]], ["light", "shower", arabic ? ["البودرة", "نقاء"] : ["Powder", "Clean"]],
      ["soft", "elegant", arabic ? ["مارلين", "رِقّة"] : ["Marilyn", "Grace"]], ["soft", "playful", arabic ? ["سحابة وردية"] : ["Pink Cloud"]],
      ["warm", "sweet", arabic ? ["روح", "الدانتيل"] : ["Soul", "Lace"]], ["warm", "rich", arabic ? ["هيفاء"] : ["Haifa"]],
    ] as [string, string, string[]][]) {
      await page.goto(`/${locale}/scent-quiz`);
      await page.locator("main section button").press("Enter");
      await expect(page.locator("h1")).toBeFocused();
      const next = page.locator("main form button");
      await next.click();
      await expect(page.locator("input[value=light]")).toBeAttached();
      await page.locator(`input[value=${first}]`).press("Space");
      await next.click();
      await page.locator(`input[value=${second}]`).press("Space");
      await next.click();
      await expect(page.locator("h1")).toContainText(arabic ? "تحميل النتائج" : "Loading Results");
      await expect(page.locator("h1")).toBeFocused();
      await expect(page.locator("main section li")).toHaveCount(names.length);
      for (const name of names) await expect(page.locator("main section ul")).toContainText(name);
    }
    await page.locator("main section button").click();
    await expect(page.locator("main form")).toHaveCount(0);
    await expect(page.locator("main section button")).toBeVisible();
  });

  test(`${locale} scent quiz questions fit one screen`, async ({ page }) => {
    await page.goto(`/${locale}/scent-quiz`);
    await page.locator("main section button").click();
    for (const [width, height] of [[1024, 600], [1280, 720], [1366, 650], [1366, 768], [1440, 900], [1920, 1080], [3440, 1440], [320, 568], [375, 667], [390, 844], [844, 390], [768, 1024]]) {
      await page.setViewportSize({ width, height });
      const button = await page.locator("main form button").boundingBox();
      expect.soft(button!.y + button!.height, `${width}x${height}`).toBeLessThanOrEqual(height);
    }
  });
}

for (const locale of ["en", "ar"]) {
  test(`${locale} header and footer link to the quiz, partnership and creators pages`, async ({ page }) => {
    for (const [width, height] of [[1440, 900], [1120, 650], [390, 844], [320, 568]]) {
      await page.setViewportSize({ width, height });
      await page.goto(locale === "en" ? "/" : "/ar");
      const quiz = page.locator("header").getByRole("link", { name: locale === "ar" ? "اكتشفي عطرك" : "Scent Quiz" });
      await expect(quiz).toBeInViewport({ ratio: 1 });
      await quiz.click();
      await expect(page).toHaveURL(new RegExp(`/${locale}/scent-quiz$`));
    }
    const footer = page.locator("footer");
    await footer.getByRole("link", { name: locale === "ar" ? "شراكات" : "Partnership" }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/partnership$`));
    await expect(page.locator("main [value=partnership]")).toBeChecked();
    await footer.getByRole("link", { name: locale === "ar" ? "ابتكري مع لادينه" : "Create with Ladeena" }).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/create$`));
  });

  test(`${locale} creators form validates and thanks on submit`, async ({ page }) => {
    await page.goto(`/${locale}/create`);
    const submit = page.locator("main form button[type=submit]");
    await submit.click();
    await expect(page.locator("main dialog")).toBeHidden();
    await page.locator("main [name=name]").fill("Test");
    await page.locator("main [name=phone]").fill("501234567");
    await page.locator("main [name=budget]").fill("500");
    await submit.click();
    await expect(page.locator("main dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.locator("main [name=budget]")).toHaveValue("");
    await expect(submit).toBeFocused();
  });

  test(`${locale} short rails centre on ultrawide and filters wrap together`, async ({ page }) => {
    await page.setViewportSize({ width: 3440, height: 1440 });
    for (const path of ["scents", "your-way"]) {
      await page.goto(`/${locale}/${path}`);
      const tiles = page.locator("main ul[tabindex='0']").first().locator("li");
      const first = (await tiles.first().boundingBox())!, last = (await tiles.last().boundingBox())!;
      const left = Math.min(first.x, last.x), right = Math.max(first.x + first.width, last.x + last.width);
      expect(Math.abs((left + right) / 2 - 1720), path).toBeLessThan(8);
    }
    for (const width of [768, 844, 1023]) {
      await page.setViewportSize({ width, height: 700 });
      for (const path of ["shop", "scents", "your-way", "gifts"]) {
        await page.goto(`/${locale}/${path}`);
        const sort = (await page.locator("main [class*=sort] select").first().boundingBox())!;
        const views = (await page.locator("main [role=group]").first().boundingBox())!;
        expect(Math.abs(sort.y + sort.height / 2 - views.y - views.height / 2), `${path} at ${width}`).toBeLessThan(6);
      }
    }
  });

  test(`${locale} bag keeps chosen options, totals and language`, async ({ page }) => {
    const rtl = locale === "ar";
    await page.goto(`/${locale}/products/body-lotion`);
    const form = page.locator("main form").first();
    await form.locator("select").selectOption({ index: 1 });
    await form.locator("input[name=size]").first().check({ force: true });
    await form.locator("input[name=gift]").first().check({ force: true });
    await form.getByRole("button", { name: rtl ? "زيادة الكمية" : "Increase quantity" }).click();
    await form.getByRole("link").first().click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/bag$`));
    const lines = page.getByRole("list", { name: rtl ? "منتجات حقيبتكِ" : "Items in your bag" }).getByRole("listitem");
    await expect(lines).toHaveCount(1);
    await expect(lines).toContainText(rtl ? "ورد، 100 مل، مغلّف كهدية" : "Rose, 100 ml, Packed as a gift");
    await expect(lines).toContainText("220.00 SAR");
    await lines.getByRole("button", { name: rtl ? "تقليل الكمية" : "Decrease quantity" }).click();
    await expect(lines).toContainText("110.00 SAR");
    await page.reload();
    await expect(lines).toHaveCount(1);
    await page.getByRole("button", { name: rtl ? "إتمام الشراء" : "Checkout" }).click();
    await expect(page.getByRole("link", { name: rtl ? "اطلبي عبر واتساب" : "Order on WhatsApp" })).toBeVisible();
    for (const [width, height] of sizes) {
      await page.setViewportSize({ width, height });
      expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${width}`).toBe(width);
      const checkout = (await page.getByRole("button", { name: rtl ? "إتمام الشراء" : "Checkout" }).boundingBox())!;
      const chat = (await page.locator("a[class*=chat]").boundingBox())!;
      if (width >= 1024) expect.soft(checkout.y + checkout.height, `checkout ${width}x${height}`).toBeLessThanOrEqual(chat.y);
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole("link", { name: rtl ? "English" : "العربية" }).click();
    await expect(page.locator("main ul").first()).toContainText(rtl ? "Rose, 100 ml" : "ورد، 100 مل");
    await page.getByRole("button", { name: rtl ? /^Remove:/ : /^إزالة:/ }).click();
    await expect(page.getByRole("heading", { name: rtl ? "Your bag is empty" : "حقيبتكِ فارغة" })).toBeVisible();
  });

  test(`${locale} account forms fit, validate and say accounts are closed`, async ({ page }) => {
    const rtl = locale === "ar";
    for (const route of ["sign-in", "register"]) {
      await page.goto(`/${locale}/${route}`);
      const submit = page.locator("main button[type=submit]");
      for (const [width, height] of sizes) {
        await page.setViewportSize({ width, height });
        expect.soft(await page.evaluate(() => document.documentElement.scrollWidth), `${route} ${width}`).toBe(width);
        const box = (await submit.boundingBox())!;
        if (width >= 1024) expect.soft(box.y + box.height, `${route} ${width}x${height}`).toBeLessThanOrEqual(height);
      }
      const status = page.locator("main [role=status]");
      await submit.click();
      await expect(status).toBeEmpty();
      if (route === "register") {
        await page.locator("[name=name]").fill("Test");
        await page.locator("[name=phone]").fill("500000000");
      }
      await page.locator("main [name=email]").fill("test@example.com");
      const password = page.locator("[name=password]");
      await password.fill("example-password");
      await page.getByRole("button", { name: rtl ? "إظهار كلمة المرور" : "Show password" }).click();
      await expect(password).toHaveAttribute("type", "text");
      await submit.click();
      await expect(status).toContainText(rtl ? "الحسابات غير متاحة بعد" : "Accounts aren’t open yet");
      expect(page.url()).not.toContain("password");
    }
  });

  test(`${locale} phone field offers every country code`, async ({ page }) => {
    const rtl = locale === "ar";
    await page.goto(`/${locale}/register`);
    const trigger = page.locator("main form button[role=combobox]");
    const dial = page.locator("main [name=dial]");
    const search = page.getByPlaceholder(rtl ? "ابحثي عن الدولة أو الرمز" : "Search country or code");
    const options = page.getByRole("option");
    await expect(dial).toHaveValue("+966");
    for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1024, 600], [1440, 900], [3440, 1440]]) {
      await page.setViewportSize({ width, height });
      await trigger.click();
      await expect(options).toHaveCount(245);
      const box = (await page.getByRole("dialog").boundingBox())!;
      const message = `${width}x${height}`;
      expect.soft(box.x, message).toBeGreaterThanOrEqual(0);
      expect.soft(box.y, message).toBeGreaterThanOrEqual(0);
      expect.soft(box.x + box.width, message).toBeLessThanOrEqual(width);
      expect.soft(box.y + box.height, message).toBeLessThanOrEqual(height);
      expect.soft(box.height, message).toBeGreaterThan(150);
      await page.keyboard.press("Escape");
      await expect(search).toHaveCount(0);
      await expect(trigger).toBeFocused();
    }
    await page.keyboard.press("Enter");
    await search.fill("+44");
    await expect(options.filter({ hasText: rtl ? "المملكة المتحدة" : "United Kingdom" })).toBeVisible();
    await search.fill("zzzz");
    await expect(page.getByText(rtl ? "لا توجد نتائج" : "No countries found")).toBeVisible();
    await search.fill(rtl ? "الاردن" : "jordan");
    await expect(options).toHaveCount(1);
    await page.keyboard.press("Enter");
    await expect(dial).toHaveValue("+962");
    await expect(trigger).toContainText("+962");
    await expect(trigger).toBeFocused();
    await trigger.click();
    await expect(options).toHaveCount(245);
    await expect(options.and(page.locator("[aria-selected=true]"))).toContainText("+962");
    await page.keyboard.press("Escape");
    await page.locator("main form").evaluate(form => (form as HTMLFormElement).reset());
    await expect(dial).toHaveValue("+966");
  });

  test(`${locale} category links open their catalog templates`, async ({ page }) => {
    for (const [slugs, selector] of [
      [["offers", "best-seller", "body-care", "perfumes", "sets", "floral", "fresh"], "#shop-title"],
      [["gift-sets"], "main article"], [["starter", "eid"], "#routines"],
    ] as const) {
      for (const slug of slugs) {
        await page.goto(`/${locale}/${slug}`);
        await expect(page.locator(selector).first(), slug).toBeVisible();
        await expect(page.locator("h1")).toHaveCount(1);
      }
    }
    await page.goto(`/${locale}/body-care`);
    await expect(page.locator("main nav a[aria-current=page]")).toHaveText(locale === "ar" ? "العناية بالجسم" : "Body Care");
  });
}

test("quiz ribbon draws before the result", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/en/scent-quiz");
  await page.locator("main section button").click();
  await page.locator("input[value=warm]").check({ force: true });
  await page.locator("main form button").click();
  await page.locator("input[value=rich]").check({ force: true });
  await page.locator("main form button").click();
  const ribbon = page.locator("main section svg path");
  await expect(ribbon).toHaveCount(2);
  expect(await ribbon.last().evaluate(node => node.getAnimations().length)).toBe(1);
  await expect(page.locator("main section li")).toHaveCount(1);
});

for (const locale of ["en", "ar"]) {
  const rtl = locale === "ar";
  test(`${locale} mobile navigation and catalog match the prototype`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}/shop`);
    const menu = page.getByRole("button", { name: rtl ? "القائمة" : "Menu", exact: true }).first();
    await menu.click();
    const drawer = page.getByRole("dialog");
    const box = (await drawer.boundingBox())!;
    expect(box.width).toBe(rtl ? 320 : 360);
    expect(box.x).toBe(rtl ? 70 : 0);
    await drawer.locator("summary").nth(1).click();
    await expect(drawer.locator('a[href$="/gift-cards"]')).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await page.getByRole("button", { name: rtl ? "الفلاتر" : "Filters" }).click();
    const controls = page.locator("main select:visible");
    await expect(controls).toHaveCount(4);
    await expect(controls.nth(1)).toHaveAccessibleName(rtl ? "المنتج" : "Product");
    await controls.nth(1).selectOption({ index: 1 });
    await page.keyboard.press("Escape");
    await expect(controls).toHaveCount(0);
    for (const path of ["shop", "scents", "your-way"]) {
      await page.goto(`/${locale}/${path}`);
      await expect(page.getByRole("article")).toHaveCount(6);
    }
    await page.goto(`/${locale}/gifts`);
    const last = page.getByRole("article").last();
    await expect(last.getByRole("heading")).toHaveText(rtl ? "بطاقة هدايا" : "Gift Card");
    await expect(last).toContainText("1000 SAR");
    await page.goto(`/${locale}/blogs`);
    const list = page.locator("main ul[aria-live]");
    await expect(list.getByRole("listitem")).toHaveCount(3);
    await page.locator("main [role=group] button").last().click();
    await expect(list.getByRole("listitem")).toHaveCount(1);
  });

  test(`${locale} mobile motion follows preference changes without reloading`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`/${locale}`);
    const ticker = page.locator("aside [aria-hidden]").first();
    const track = page.locator("section[aria-labelledby=category-title] > div").last();
    const offset = () => track.evaluate(node => Math.abs(node.scrollLeft));
    await track.scrollIntoViewIfNeeded();
    await page.mouse.move(1, 1);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await expect(ticker).toHaveCSS("animation-duration", "10s");
    await expect.poll(offset).toBeGreaterThan(0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(ticker).toHaveCSS("animation-name", "none");
    await expect(page.locator("main [data-state=waiting]")).toHaveCount(0);
    const stopped = await offset();
    await page.waitForTimeout(200);
    expect(await offset()).toBe(stopped);
  });
}

test("Arabic search tolerates missing marks and article text stays Arabic", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/ar");
  await page.getByRole("button", { name: "بحث", exact: true }).click();
  await page.getByRole("searchbox").fill("تسوق");
  await expect(page.getByRole("dialog").locator('a[href="/ar/shop"]')).toBeVisible();
  for (const slug of ["evening-unwind", "layering-scent"]) {
    await page.goto(`/ar/blogs/${slug}`);
    const body = page.locator("main > article");
    await expect(body.locator("section")).toHaveCount(4);
    await expect(body).not.toContainText(/lorem|ipsum|الألم نفسه/i);
    await expect(body.locator("section h2")).toHaveText([/\p{Script=Arabic}/u, /\p{Script=Arabic}/u, /\p{Script=Arabic}/u, /\p{Script=Arabic}/u]);
  }
});
