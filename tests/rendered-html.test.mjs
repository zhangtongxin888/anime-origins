import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const publicRoutes = [
  ["/", "New to Anime Origins? Start with a clear first win.", "Anime Origins Beginner Guide"],
  ["/guides/getting-started", "Start Anime Origins without wasting your first session.", "Anime Origins Getting Started Guide"],
  ["/guides/core-gameplay-loop", "The gameplay loop that makes every run useful.", "Anime Origins Core Gameplay Loop"],
  ["/guides/progression", "Progress by solving the next problem", "Anime Origins Progression Roadmap"],
  ["/guides/common-mistakes", "Five beginner mistakes", "Anime Origins Beginner Mistakes to Avoid"],
  ["/faq", "Anime Origins FAQ", "Anime Origins FAQ"],
  ["/glossary", "Anime Origins glossary", "Anime Origins Glossary"],
  ["/sources", "What this guide knows", "Anime Origins Sources and Verification Notes"],
];

async function getWorker() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  return (await import(workerUrl.href)).default;
}

async function render(pathname) {
  const worker = await getWorker();
  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders every public guide route", async () => {
  for (const [pathname, expected] of publicRoutes) {
    const response = await render(pathname);
    assert.equal(response.status, 200, pathname);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, new RegExp(expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"));
    assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
  }
});

test("home ships production metadata and structured data", async () => {
  const response = await render("/");
  const html = await response.text();

  assert.match(html, /<link rel="canonical" href="https:\/\/animeoriginsgame\.wiki"/i);
  assert.match(html, /property="og:image" content="https:\/\/animeoriginsgame\.wiki\/og\.png"/i);
  assert.match(html, /"@type":"WebSite"/);
  assert.match(html, /"@type":"FAQPage"/);
  assert.match(html, /Independent, fact-checked beginner resource/i);
  assert.doesNotMatch(html, /noindex/i);
});

test("each public page has page-specific social metadata", async () => {
  for (const [pathname, , expectedTitle] of publicRoutes) {
    const response = await render(pathname);
    const html = await response.text();
    const expectedUrl = `https://animeoriginsgame.wiki${pathname === "/" ? "" : pathname}`;

    assert.match(
      html,
      new RegExp(`property="og:title" content="${expectedTitle.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`, "i"),
      pathname,
    );
    assert.match(
      html,
      new RegExp(`property="og:url" content="${expectedUrl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`, "i"),
      pathname,
    );
  }
});

test("adds security headers without blocking same-origin site assets", async () => {
  const response = await render("/");

  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(
    response.headers.get("referrer-policy"),
    "strict-origin-when-cross-origin",
  );
  assert.match(response.headers.get("content-security-policy") ?? "", /default-src 'self'/);
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
});

test("publishes robots and a route-complete sitemap", async () => {
  const worker = await getWorker();
  const env = {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  };
  const ctx = { waitUntil() {}, passThroughOnException() {} };

  const robotsResponse = await worker.fetch(new Request("http://localhost/robots.txt"), env, ctx);
  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/animeoriginsgame\.wiki\/sitemap\.xml/);

  const sitemapResponse = await worker.fetch(new Request("http://localhost/sitemap.xml"), env, ctx);
  assert.equal(sitemapResponse.status, 200);
  const sitemap = await sitemapResponse.text();
  for (const [pathname] of publicRoutes) {
    const canonical = `https://animeoriginsgame.wiki${pathname === "/" ? "" : pathname}`;
    assert.match(sitemap, new RegExp(canonical.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  }
});

test("uses finished, local artwork and removes starter assets", async () => {
  const [og, icon, thumbnail] = await Promise.all([
    readFile(new URL("public/og.png", root)),
    readFile(new URL("public/anime-origins-icon.webp", root)),
    readFile(new URL("public/anime-origins-thumbnail.webp", root)),
  ]);

  assert.equal(og.readUInt32BE(16), 1200);
  assert.equal(og.readUInt32BE(20), 630);
  assert.ok(icon.length > 10_000);
  assert.ok(thumbnail.length > 10_000);
  await assert.rejects(access(new URL("app/_sites-preview", root)));
  await assert.rejects(access(new URL("public/favicon.svg", root)));

  const packageJson = await readFile(new URL("package.json", root), "utf8");
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
