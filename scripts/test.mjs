import { chromium } from "playwright";
import { readFileSync, mkdirSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";

const videos = JSON.parse(readFileSync("data/videos.json"));
const localVideos = videos.filter((v) =>
  existsSync("public/media/" + v.id + "/preview.mp4"),
);
assert(localVideos.length === videos.length, "No local preview videos found to test");

const proc = spawn("python3", ["scripts/serve.py", "--quiet"], {
  env: { ...process.env, PORT: "4288" },
});
const base = "http://127.0.0.1:4288/",
  dir = "public/screenshots/";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
  args: ["--no-sandbox"],
});

try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    // Allow 404 only for another agent's media not imported on this machine
    if (r.status() >= 400 && !r.url().includes("/media/")) errors.push(r.url());
  });
  page.setDefaultTimeout(7000);
  const snap = async (name) => {
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(260);
    await page.screenshot({ path: dir + name + ".png" });
  };
  const route = async (hash) => {
    await page.goto(base + "#/" + hash);
    await page.waitForTimeout(120);
  };

  await page.goto(base);
  await page.waitForSelector("h1");
  await snap("homepage");

  for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 940 });
    for (const routeName of [
      "",
      "showcase",
      "compare",
      "watch/" + localVideos[0].id,
      "methodology",
      "downloads",
    ]) {
      await route(routeName);
      const extra = await page.evaluate(
        () => document.documentElement.scrollWidth - innerWidth,
      );
      assert(extra <= 1, routeName + " overflow " + extra + " @" + width);
      if (width === 390 && !routeName) await snap("mobile");
      if (width === 390 && routeName === "compare") await snap("mobile-compare");
    }
    console.log("Responsive", width);
  }

  await page.setViewportSize({ width: 1440, height: 940 });
  await route("showcase");
  await snap("gallery");
  for (const [label, count] of [
    ["Codex", videos.filter((v) => v.agent === "Codex").length],
    ["Gemini", videos.filter((v) => v.agent === "Gemini").length],
    ["All videos", videos.length],
    ["Final edits", videos.filter((v) => v.kind === "final").length],
    ["Alternative hooks", videos.filter((v) => v.kind === "alt").length],
    ["Clean versions", videos.filter((v) => v.kind === "clean").length],
  ]) {
    await page.getByRole("button", { name: label, exact: true }).click();
    assert.equal(await page.locator("article").count(), count, label);
    if (label === "Gemini") await snap("gemini-gallery");
  }
  await page.locator("select").selectOption("Duration");

  await route("methodology");
  await snap("methodology-dashboard");

  await route("downloads");
  const links=await page.locator(".line a").evaluateAll(els=>els.map(a=>a.href))
  for(const v of videos){
    const tag=v.agent==="Codex"?"v1.0.0":"v1.1.0"
    assert(links.some(url=>url.endsWith("/releases/download/"+tag+"/"+v.id+".mp4")),v.id)
    for(const f of ["poster.webp","preview.mp4",...(v.captions?["captions.vtt","captions.srt"]:[]),...(v.cover?["cover.png"]:[])]){
      assert((await fetch(base+"media/"+v.id+"/"+f,{method:"HEAD"})).ok,v.id+"/"+f)
    }
  }
  for (const v of localVideos) {
    await route("watch/" + v.id);
    await page.waitForFunction((id) => {
      const el = document.querySelector("video");
      return el?.src.includes(id + "/") && el.readyState >= 2;
    }, v.id);
    await page.locator("video").evaluate(async (el) => {
      el.muted = true;
      await el.play();
    });
    await page.waitForFunction(
      () => document.querySelector("video").currentTime > 0.08,
    );
    if (v === localVideos[0]) {
      await page.keyboard.press("ArrowRight");
      await page.waitForFunction(
        () => document.querySelector("video").currentTime > 4,
      );
      await page.keyboard.press("Space");
      await snap("player");
      await page.keyboard.press("Escape");
    }
  }
  console.log("Verified local playback and downloads:", localVideos.length);

  // Side-by-side comparison (two locally playable Gemini variants + cross-agent default)
  await route("compare");
  await snap("comparison");
  const pairIds = JSON.parse(readFileSync("data/comparisons.json")).find(p=>p.ids[0].startsWith("codex")&&p.ids[1].startsWith("gemini")).ids;
  await route("compare/" + pairIds.join("/"));
  await page.getByLabel("Sync mode").selectOption("source");
  await page.getByLabel("Play both").click();
  await page.waitForFunction(() =>
    [...document.querySelectorAll("video")].every((el) => el.currentTime > 0.35),
  );
  await page.getByLabel("Pause both").click();
  await page.getByLabel("Next frame").click();
  await snap("paired");
  await page.getByLabel("Sync mode").selectOption("independent");
  await page.getByText("Blind review", { exact: true }).click();
  await page.waitForSelector(".ratings");
  await snap("blind-review");
  const assignment = await page.evaluate(() =>
    localStorage.getItem("edit-review-v1"),
  );
  await page.reload();
  await page.waitForSelector(".ratings");
  assert.equal(
    await page.evaluate(() => localStorage.getItem("edit-review-v1")),
    assignment,
  );
  for (const s of await page.locator(".score select").all())
    await s.selectOption("8");
  await page.getByRole("button", { name: "Tie", exact: true }).click();
  await page.getByText("Reveal editors").click();
  await page.getByText(/A average/).waitFor();
  for (const ext of ["JSON", "CSV"]) {
    const download = page.waitForEvent("download");
    await page.getByText("Export " + ext).click();
    assert((await download).suggestedFilename().endsWith(ext.toLowerCase()));
  }
  await page.getByText("Reset ratings").click();
  await page.waitForFunction(() => !localStorage.getItem("edit-review-v1"));
  assert.deepEqual(errors, []);
  console.log("Review, tie, export, reset and local storage OK");
} finally {
  await browser.close();
  proc.kill();
}
