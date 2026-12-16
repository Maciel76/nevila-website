import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath: process.env.CHROME,
  args: ["--no-sandbox"],
});
const p = await b.newPage({
  viewport: {
    width: +process.argv[2] || 1440,
    height: +process.argv[3] || 1000,
  },
  deviceScaleFactor: +process.env.SCALE || 0.72,
});
p.on("pageerror", (e) => console.error(e.message));
await p.goto(
  (process.env.BASE || "http://localhost:3010") + (process.argv[4] || "/"),
);
await p.waitForTimeout(1300);
if (process.argv[5])
  await p.evaluate((y) => window.scrollTo(0, y), +process.argv[5]);
await p.waitForTimeout(400);
await p.screenshot({ path: "/tmp/nav.png" });
await b.close();
