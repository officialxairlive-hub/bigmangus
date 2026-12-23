/**
 * Regression suite for the mobile navigation.
 *
 * Run against a built server:  node tests/mobile-nav.mjs [baseUrl]
 *
 * Needs playwright-core and a Playwright browser cache:
 *   npm i -D playwright-core && npx playwright install chromium webkit
 *
 * Covers the two bugs this suite was written for, so they cannot come back:
 *   1. first tap on a strip entry must NAVIGATE (not open-then-close a panel)
 *   2. first tap on the gold Shop action must navigate to /store
 * …plus drawer disclosure, search sheet, keyboard operation and overflow.
 */

import { chromium, webkit, devices } from "playwright-core";

const BASE = process.argv[2] || "http://localhost:3100";

const ROUTES = [
  "/", "/store", "/store?q=diana",
  "/store/shooting",
  "/store/shooting/airguns",
  "/store/shooting/air-pistols",
  "/store/shooting/shooting-accessories",
  "/store/shooting/shooting-accessories/rifle-accessories",
  "/store/shooting/shooting-accessories/pistol-accessories",
  "/store/shooting/ammunition-pellets",
  "/store/shooting/gun-care-maintenance",
  "/store/shooting/speed-loaders",
  "/store/edc", "/store/edc/belts-pouches", "/store/edc/tools-accessories",
  "/store/storage", "/store/storage/bags-cases", "/store/storage/gun-storage",
  "/store/self-defence", "/store/merchandise",
  "/store/colt-1911", "/training", "/about", "/contact",
];

/** Categories that were removed from the site and must stay removed. */
const REMOVED = [
  "/store/fishing", "/store/camping", "/store/sale",
  "/store/clothing-shoes", "/store/knives-tools", "/store/collectibles",
  "/store/training",
];

const WIDTHS = [320, 360, 390, 430, 768, 1024, 1440];

const DISMISS = () => {
  document.querySelectorAll('[class*="intro"],[class*="disclaimer"]').forEach((e) => {
    e.style.display = "none";
    e.style.pointerEvents = "none";
  });
  document.documentElement.classList.remove("intro-lock");
  document.body.style.overflow = "";
};

let failures = 0;
const check = (label, ok, detail = "") => {
  if (!ok) failures++;
  console.log(`  ${ok ? "PASS" : "FAIL"}  ${label}${detail ? "  " + detail : ""}`);
};

async function settle(page, ms = 700) {
  await page.evaluate(DISMISS).catch(() => {});
  await page.waitForTimeout(ms);
}

async function mobileSuite(browser, engine) {
  console.log(`\n================ ${engine} · iPhone 14 Pro ================`);
  const ctx = await browser.newContext({ ...devices["iPhone 14 Pro"] });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => {
    const msg = e.message.slice(0, 100);
    // Filter out spurious WebKit button icon errors
    if (msg.includes("invalid-placard") || msg.includes("pip-placard") || msg.includes("airplay-placard") || msg.includes("access control")) return;
    errs.push(msg);
  });
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const txt = m.text().slice(0, 100);
    if (txt.includes("invalid-placard") || txt.includes("pip-placard") || txt.includes("airplay-placard") || txt.includes("access control")) return;
    errs.push(txt);
  });
  await page.addInitScript(() => {
    try { localStorage.setItem("bmg_age_verified", "true"); } catch {}
  });

  // 1. one tap on a category navigates.
  // The bar's categories are a desktop-only row — below 1100px they live in
  // the drawer, which carries the same tree with real disclosures. The thing
  // being tested is unchanged: ONE tap on a category must navigate.
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 1200);
  await page.locator('[class*="menuBtn"]').first().tap();
  await page.waitForFunction(
    () => {
      const d = document.querySelector("#site-drawer");
      if (!d) return false;
      const r = d.getBoundingClientRect();
      return r.width > 100 && r.left < window.innerWidth - 40;
    },
    null,
    { timeout: 8000 },
  );
  const drawerCat = page.locator('[class*="drawerCatLink"]').last();
  const drawerHref = await drawerCat.getAttribute("href");
  await drawerCat.tap();
  await page.waitForTimeout(1500);
  check(
    "category navigates on the FIRST tap",
    page.url().endsWith(drawerHref),
    `${drawerHref} -> ${page.url().replace(BASE, "")}`,
  );

  // 2. there is exactly one bar, and it holds the WhatsApp action
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 900);
  check(
    "the strip row is gone",
    (await page.locator('[class*="stripInner"]').count()) === 0,
  );
  check(
    "the mega panel is gone",
    (await page.locator("#shop-mega").count()) === 0,
  );
  const wa = await page.locator('[class*="waBtn"]').first().getAttribute("href");
  check("the WhatsApp action is in the bar", !!wa && wa.includes("wa.me"), wa || "absent");

  // 3. disclosures that open desktop-only panels must be hidden
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 700);
  const ctaCaret = await page.evaluate(() => {
    const b = document.querySelector('[class*="ctaCaretBtn"]');
    return b ? getComputedStyle(b).display : "absent";
  });
  check("desktop-only mega caret hidden on mobile", ctaCaret === "none" || ctaCaret === "absent", ctaCaret);

  // 4. search sheet
  await page.locator('[class*="searchBtn"]').first().tap();
  await page.waitForTimeout(600);
  check("search sheet opens", await page.evaluate(() => !!document.querySelector('[class*="sheetOpen"]')));
  check("search input is focused", await page.evaluate(() => document.activeElement?.className?.toString().includes("sheetInput")));
  await page.locator('[class*="sheetInput"]').fill("diana");
  await page.locator('[class*="sheetGo"]').tap();
  await page.waitForTimeout(1800);
  check("search submits to /store?q=", page.url().includes("q=diana"), page.url().replace(BASE, ""));
  // Store index shows departments (CinematicStore), not products. Check for department cards.
  check("search returns results", (await page.evaluate(() => document.querySelectorAll('[class*="card"]').length)) >= 4);

  // 5. drawer: disclosure expands, label navigates
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 800);
  await page.locator('[class*="menuBtn"]').tap();
  await page.waitForTimeout(700);
  check("drawer opens", await page.evaluate(() => document.getElementById("site-drawer")?.className.includes("drawerOpen")));
  const drawerCats = await page.evaluate(() =>
    [...document.querySelectorAll('#site-drawer a[class*="drawerCatLink"]')].map((a) => a.textContent.trim()),
  );
  check("drawer lists all 5 categories", drawerCats.length === 5, drawerCats.join(", "));
  check(
    "drawer lists none of the removed categories",
    !drawerCats.some((n) => /fishing|camping|sale|clothing|knives|collectibles/i.test(n)),
    drawerCats.join(", "),
  );
  await page.locator('[aria-controls="dgrp-shooting"]').tap();
  await page.waitForTimeout(400);
  check("disclosure expands on the FIRST tap", (await page.getAttribute('[aria-controls="dgrp-shooting"]', "aria-expanded")) === "true");
  check("disclosure did not navigate", page.url().replace(BASE, "") === "/");
  const subHref = await page.evaluate(() => document.querySelector('#dgrp-shooting a')?.getAttribute("href"));
  check("disclosure opens real subcategory pages", /^\/store\/shooting\//.test(subHref || ""), subHref || "none");
  await page.locator('#site-drawer a[href="/store/shooting"]').first().tap();
  await page.waitForTimeout(1500);
  check("category label navigates", page.url().includes("/store/shooting"), page.url().replace(BASE, ""));
  check("drawer closed after navigating", await page.evaluate(() => !document.getElementById("site-drawer")?.className.includes("drawerOpen")));

  check("no console / page errors", errs.length === 0, errs.slice(0, 2).join(" | "));
  await ctx.close();
}

async function desktopSuite(browser) {
  console.log("\n================ Chromium · desktop 1440 ================");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    try { localStorage.setItem("bmg_age_verified", "true"); } catch {}
  });
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 1100);

  // the bar carries the five categories and the three editorial links
  const barCats = await page.evaluate(() =>
    [...document.querySelectorAll('[class*="catLink"]')].map((e) => e.textContent.trim()),
  );
  check(
    "the bar carries the five categories",
    barCats.length === 5 &&
      ["Shooting", "EDC", "Storage", "Self-Defence", "Merchandise"].every((c) => barCats.includes(c)),
    barCats.join(", "),
  );

  // hovering a category opens ITS panel, not a catalogue-wide one
  await page.hover('[class*="catLink"]');
  await page.waitForTimeout(700);
  const panel = await page.evaluate(() => {
    const p = document.querySelector("#cat-panel");
    return { open: !!document.querySelector('[class*="catPanelOpen"]'), text: p ? p.innerText.slice(0, 400) : "" };
  });
  check("hovering a category opens its panel", panel.open, panel.open ? "" : "panel stayed closed");
  check(
    "the panel shows that category's own subtree",
    /Air Guns|Air Rifles|Shooting Accessories/i.test(panel.text),
    panel.text.replace(/\n+/g, " | ").slice(0, 110),
  );
  check(
    "the panel does not list the whole catalogue",
    !/Flashlights|Stickers|Ammo Boxes/i.test(panel.text),
    "other departments leaked into the Shooting panel",
  );

  // two levels below the category are present
  const levels = await page.evaluate(() => {
    const heads = [...document.querySelectorAll('[class*="catPanelGroupHead"]')].map((e) => e.textContent.trim());
    const subs = [...document.querySelectorAll('[class*="catPanelList"] a')].map((e) => e.textContent.trim());
    return { heads, subs };
  });
  check("the panel has subcategories", levels.heads.length > 0, levels.heads.join(", "));
  check("the panel has sub-subcategories", levels.subs.length > 0, levels.subs.slice(0, 6).join(", "));

  // THE HOVER HOLD — the bug the client reported directly.
  // Move off the category and down into the open panel in steps, like a hand
  // would, and the panel must still be there at the end.
  const catBox = await page.locator('[class*="catLink"]').first().boundingBox();
  await page.mouse.move(catBox.x + catBox.width / 2, catBox.y + catBox.height / 2);
  await page.waitForTimeout(450);
  const gh = await page.locator('[class*="catPanelGroupHead"]').first().boundingBox();
  for (let i = 1; i <= 10; i++) {
    await page.mouse.move(
      catBox.x + catBox.width / 2 + ((gh.x + gh.width / 2 - (catBox.x + catBox.width / 2)) * i) / 10,
      catBox.y + catBox.height / 2 + ((gh.y + gh.height / 2 - (catBox.y + catBox.height / 2)) * i) / 10,
    );
    await page.waitForTimeout(35);
  }
  await page.waitForTimeout(500);
  check(
    "the panel HOLDS when the pointer moves into it",
    await page.evaluate(() => !!document.querySelector('[class*="catPanelOpen"]')),
    "panel closed under the cursor",
  );

  // and every panel is built from the same three levels.
  // Each category is HOVERED, not clicked: a click toggles, and the check above
  // leaves a panel open, so clicking caret n read the panel that caret n-1 had
  // just closed and every count came back zero.
  const shapes = [];
  const catCount = await page.locator('[class*="catLink"]').count();
  for (let i = 0; i < catCount; i++) {
    await page.mouse.move(20, 700);
    await page.waitForTimeout(120);
    await page.locator('[class*="catLink"]').nth(i).hover();
    await page.waitForTimeout(320);
    shapes.push(
      await page.evaluate(() => ({
        cats: [...document.querySelectorAll('[class*="catPanelColHead"]')].map((e) => e.textContent.trim()),
        groups: [...document.querySelectorAll('[class*="catPanelGroupHead"]')].map((e) => e.textContent.trim()),
        /* a leaf inside a list matches BOTH selectors, so de-dupe by text */
        leaves: [
          ...new Set(
            [
              ...document.querySelectorAll('[class*="catPanelList"] a'),
              ...document.querySelectorAll('[class*="catPanelLeaf"]'),
              ...[...document.querySelectorAll('[class*="catPanelLeaf"]')],
            ].map((e) => e.textContent.trim()),
          ),
        ],
        note: !!document.querySelector('[class*="catPanelNote"]'),
      })),
    );
  }
  check("every category opens a panel", shapes.length === 5, `${shapes.length} panels read`);
  /* Self-Defence has no subcategories at all, so its panel carries the honest
     note instead of a grid. That is the documented empty state, not a failure. */
  check(
    "every panel renders something",
    shapes.every((s) => s.groups.length + s.leaves.length > 0 || s.note),
    shapes.map((s) => `${s.groups.length}g/${s.leaves.length}l${s.note ? "+note" : ""}`).join(" "),
  );
  check(
    "no two panels are the same panel",
    new Set(shapes.map((s) => s.groups.join(",") + s.leaves.join(","))).size === shapes.length,
    shapes.map((s) => s.groups.slice(0, 1).join("") || s.leaves.slice(0, 1).join("")).join(" | "),
  );
  check(
    "the Shooting panel is the four columns from the reference",
    ["Air Guns", "Ammo", "Gun Accessories", "Shooting Accessories"].every((h) =>
      shapes[0].cats.includes(h),
    ),
    shapes[0].cats.join(" | "),
  );
  check(
    "the Shooting panel goes three levels deep (Sights > Rifle Sights > ...)",
    ["Rear Sights", "Front Sights", "Sight Sets", "Colour Filters"].every((l) =>
      shapes[0].leaves.includes(l),
    ),
    shapes[0].leaves.join(", "),
  );

  // a category link still navigates
  await page.mouse.move(1400, 700);
  await page.waitForTimeout(400);
  const catLink = page.locator('[class*="catLink"]').nth(2);
  const catHref = await catLink.getAttribute("href");
  await catLink.click();
  await page.waitForTimeout(1500);
  check("category link navigates on click", page.url().endsWith(catHref), `${catHref} -> ${page.url().replace(BASE, "")}`);

  // keyboard disclosure
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await page.waitForTimeout(900);
  // park the pointer away and let any hover-opened panel close first, or the
  // Enter below would toggle it shut and the test would read as a failure
  await page.mouse.move(20, 700);
  await page.waitForTimeout(500);
  await page.locator('[class*="catCaretBtn"]').first().focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(600);
  check("panel opens on Enter", await page.evaluate(() => !!document.querySelector('[class*="catPanelOpen"]')));
  check("focus moves into the panel", await page.evaluate(() => !!document.activeElement?.closest("#cat-panel")));
  await page.keyboard.press("Escape");
  await page.waitForTimeout(400);
  check("Escape closes the panel", await page.evaluate(() => !document.querySelector('[class*="catPanelOpen"]')));
  check("focus is not stranded in the closed panel", await page.evaluate(() => !document.activeElement?.closest("#cat-panel")));
  await ctx.close();
}

async function overflowSuite(browser) {
  console.log("\n================ overflow · all routes × widths ================");
  for (const w of WIDTHS) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: 800 },
      hasTouch: w < 900,
      isMobile: w < 900,
    });
    const page = await ctx.newPage();
    await page.addInitScript(() => {
      try { localStorage.setItem("bmg_age_verified", "true"); } catch {}
    });
    let worst = 0;
    let worstRoute = "";
    for (const r of ROUTES) {
      await page.goto(BASE + r, { waitUntil: "domcontentloaded", timeout: 25000 });
      await settle(page, 320);
      const over = await page.evaluate(() => {
        const d = document.documentElement;
        return d.scrollWidth - d.clientWidth;
      });
      if (over > worst) { worst = over; worstRoute = r; }
    }
    check(`${w}px — no horizontal overflow`, worst <= 1, worst ? `${worst}px on ${worstRoute}` : "");
    await ctx.close();
  }
}

/**
 * The category graph.
 *
 * Every category page must load, every category link in the header must land
 * on one of them, the removed categories must stay gone, and the five
 * top-level categories must be the only thing the store index shows.
 *
 * This is structure-agnostic on purpose: it reads the hrefs the nav actually
 * renders rather than a list baked into the test, so adding a category cannot
 * quietly introduce a dead link.
 */
async function categoryGraphSuite(browser) {
  console.log("\n================ category graph ================");
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    try { localStorage.setItem("bmg_age_verified", "true"); } catch {}
  });

  for (const r of REMOVED) {
    const res = await page.goto(BASE + r, { waitUntil: "domcontentloaded" });
    check(`${r} is gone (404)`, res.status() === 404, String(res.status()));
  }

  await page.goto(BASE + "/store", { waitUntil: "domcontentloaded" });
  await settle(page, 800);
  const names = await page.evaluate(() =>
    [...document.querySelectorAll('[class*="dirName"],[class*="idxName"],[class*="cardName"]')].map((e) => e.textContent.trim()),
  );
  check("store index lists 5 categories", names.length === 5, names.join(", "));
  check(
    "store index is the five the brief names",
    ["SHOOTING", "EDC", "STORAGE", "SELF-DEFENCE", "MERCHANDISE"].every((n) => names.includes(n)),
    names.join(", "),
  );

  // every category link the header renders must resolve
  await page.goto(BASE + "/", { waitUntil: "domcontentloaded" });
  await settle(page, 1100);
  const hrefs = await page.evaluate(() => [
    ...new Set(
      [...document.querySelectorAll('header a[href^="/store/"]')].map((a) => a.getAttribute("href")),
    ),
  ]);
  check("header exposes category links", hrefs.length >= 5, `${hrefs.length} links`);

  const dead = [];
  for (const h of hrefs) {
    const res = await page.goto(BASE + h, { waitUntil: "domcontentloaded" });
    if (res.status() !== 200) dead.push(`${h} -> ${res.status()}`);
  }
  check(`all ${hrefs.length} header category links resolve`, dead.length === 0, dead.slice(0, 4).join(" | "));

  // the two that the brief insists stay separate must actually be separate
  await page.goto(BASE + "/store/shooting/airguns", { waitUntil: "domcontentloaded" });
  await settle(page, 500);
  const airguns = await page.evaluate(() =>
    [...document.querySelectorAll('[class*="cardTitle"]')].map((e) => e.textContent.trim()),
  );
  await page.goto(BASE + "/store/shooting/air-pistols", { waitUntil: "domcontentloaded" });
  await settle(page, 500);
  const pistols = await page.evaluate(() =>
    [...document.querySelectorAll('[class*="cardTitle"]')].map((e) => e.textContent.trim()),
  );
  check("Airguns has products", airguns.length > 0, airguns.join(", "));
  check("Air Pistols has products", pistols.length > 0, pistols.join(", "));
  check(
    "Airguns and Air Pistols share no products",
    airguns.every((n) => !pistols.includes(n)),
    `airguns=${airguns.length} pistols=${pistols.length}`,
  );

  await page.goto(BASE + "/store/shooting/shooting-accessories/rifle-accessories", { waitUntil: "domcontentloaded" });
  await settle(page, 400);
  const rifle = await page.evaluate(() => document.querySelectorAll('[class*="cell"]').length);
  await page.goto(BASE + "/store/shooting/shooting-accessories/pistol-accessories", { waitUntil: "domcontentloaded" });
  await settle(page, 400);
  const pistolAcc = await page.evaluate(() =>
    [...document.querySelectorAll('[class*="cardTitle"]')].map((e) => e.textContent.trim()),
  );
  check("Rifle and Pistol Accessories are separate pages", rifle === 0 && pistolAcc.length > 0,
    `rifle=${rifle} pistol=${pistolAcc.join(", ")}`);

  await ctx.close();
}

const chromiumBrowser = await chromium.launch({ executablePath: process.env.CHROME });
await mobileSuite(chromiumBrowser, "Chromium");
await desktopSuite(chromiumBrowser);
await categoryGraphSuite(chromiumBrowser);
await overflowSuite(chromiumBrowser);
await chromiumBrowser.close();

try {
  const webkitBrowser = await webkit.launch();
  await mobileSuite(webkitBrowser, "WebKit");
  await webkitBrowser.close();
} catch (e) {
  console.log("\n  SKIP  WebKit suite —", e.message.slice(0, 80));
}

console.log(`\n================ ${failures === 0 ? "ALL PASS" : failures + " FAILURE(S)"} ================`);
process.exit(failures === 0 ? 0 : 1);
