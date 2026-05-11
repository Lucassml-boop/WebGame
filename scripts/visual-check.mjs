import { mkdirSync, writeFileSync } from "node:fs";
import { chromium } from "playwright";

const url = process.env.VISUAL_URL ?? "http://127.0.0.1:5173";
const outDir = "output/web-game";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader"],
});

const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
const errors = [];
page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
page.on("pageerror", (error) => errors.push(String(error)));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(900);
const canvas = page.locator("canvas").first();
await canvas.screenshot({ path: `${outDir}/initial.png` });

const box = await canvas.boundingBox();
if (!box) throw new Error("Canvas not found");
await page.mouse.click(box.x + box.width * 0.752, box.y + box.height * 0.906);
await page.waitForTimeout(4700);
await canvas.screenshot({ path: `${outDir}/after-spin.png` });

const state = await page.evaluate(() => window.render_game_to_text?.() ?? "{}");
writeFileSync(`${outDir}/state.json`, state);
if (errors.length > 0) {
  writeFileSync(`${outDir}/errors.json`, JSON.stringify(errors, null, 2));
  throw new Error(`Browser errors: ${errors.join("\n")}`);
}

await browser.close();
console.log(state);
