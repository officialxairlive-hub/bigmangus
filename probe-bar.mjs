import { chromium } from "playwright-core";
const b = await chromium.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.addInitScript(() => { try { localStorage.setItem("bmg_age_verified","true"); } catch {} });
await page.goto("http://localhost:3100/", { waitUntil: "domcontentloaded" });
await page.waitForTimeout(2000);

console.log(JSON.stringify(await page.evaluate(() => {
  const inner = document.querySelector('[class*="barInner"]');
  const kids = [...inner.children].map(c => ({
    cls: (c.className||"").toString().slice(-24),
    w: Math.round(c.getBoundingClientRect().width),
  }));
  const cs = getComputedStyle(inner);
  return {
    viewport: window.innerWidth,
    barInnerWidth: Math.round(inner.getBoundingClientRect().width),
    gap: cs.gap, padding: cs.padding,
    kids,
    sum: kids.reduce((a,k)=>a+k.w,0),
  };
}, null), null, 2));

// keyboard: focus the first caret, press Enter
const caret = page.locator('[class*="catCaretBtn"]').first();
await caret.focus();
console.log("focused caret aria-expanded:", await caret.getAttribute("aria-expanded"));
await page.keyboard.press("Enter");
await page.waitForTimeout(600);
console.log("after Enter -> expanded:", await caret.getAttribute("aria-expanded"));
console.log("panel open class present:", await page.evaluate(() => !!document.querySelector('[class*="catPanelOpen"]')));
await b.close();
