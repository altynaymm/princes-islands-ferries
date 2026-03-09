import { chromium } from "playwright";


(async () => {
  const browser = await chromium.launch({
  headless: false,
  args: [
    "--disable-blink-features=AutomationControlled"
  ]
});

  const context = await browser.newContext({
  userAgent:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
});
  const page = await context.newPage();

  // ❌ без networkidle
  await page.goto(
    "https://sehirhatlari.istanbul/tr/seferler/ic-hatlar/adalar-hatlari/kabatas-adalar-177",
    { waitUntil: "domcontentloaded", timeout: 60000 }
  );

  console.log("Проходи verification вручную...");

  // ждем пока ты пройдёшь Cloudflare
  await page.waitForTimeout(120000);

  await context.storageState({ path: "auth.json" });

  console.log("auth.json saved");

  await browser.close();
})();