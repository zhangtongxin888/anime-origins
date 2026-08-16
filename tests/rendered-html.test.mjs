import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import { request } from "node:http";
import test, { after, before } from "node:test";
import { setTimeout as delay } from "node:timers/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const repositoryRoot = fileURLToPath(root);
const port = 3137;
const baseUrl = `http://127.0.0.1:${port}`;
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

let server;
let serverOutput = "";

before(async () => {
  server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
    {
      cwd: repositoryRoot,
      env: { ...process.env, NODE_ENV: "production" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  server.stdout.on("data", (chunk) => { serverOutput += chunk.toString(); });
  server.stderr.on("data", (chunk) => { serverOutput += chunk.toString(); });

  for (let attempt = 0; attempt < 60; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js server exited early.\n${serverOutput}`);
    }
    try {
      const response = await fetch(baseUrl);
      if (response.ok) return;
    } catch {
      // The production server is still starting.
    }
    await delay(250);
  }

  throw new Error(`Next.js server did not become ready.\n${serverOutput}`);
}, { timeout: 30_000 });

after(async () => {
  if (server && server.exitCode === null) {
    server.kill("SIGTERM");
    await Promise.race([
      new Promise((resolve) => server.once("exit", resolve)),
      delay(3_000),
    ]);
  }
});

async function render(pathname, options = {}) {
  return fetch(`${baseUrl}${pathname}`, options);
}

function renderWithHost(pathname, host) {
  return new Promise((resolve, reject) => {
    const req = request(
      {
        hostname: "127.0.0.1",
        port,
        path: pathname,
        headers: { host },
      },
      (response) => {
        response.resume();
        response.once("end", () => resolve(response));
      },
    );
    req.once("error", reject);
    req.end();
  });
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

test("adds security headers and removes the framework signature", async () => {
  const response = await render("/");

  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("referrer-policy"), "strict-origin-when-cross-origin");
  assert.equal(response.headers.get("x-powered-by"), null);
  assert.match(response.headers.get("strict-transport-security") ?? "", /max-age=31536000/);
  assert.match(response.headers.get("content-security-policy") ?? "", /default-src 'self'/);
  assert.match(response.headers.get("content-security-policy") ?? "", /frame-ancestors 'none'/);
});

test("redirects the www host permanently to the apex and keeps the path", async () => {
  const response = await renderWithHost(
    "/guides/getting-started?from=www",
    "www.animeoriginsgame.wiki",
  );

  assert.equal(response.statusCode, 308);
  assert.equal(
    response.headers.location,
    "https://animeoriginsgame.wiki/guides/getting-started?from=www",
  );
});

test("publishes robots and a route-complete sitemap", async () => {
  const robotsResponse = await render("/robots.txt");
  assert.equal(robotsResponse.status, 200);
  const robots = await robotsResponse.text();
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/animeoriginsgame\.wiki\/sitemap\.xml/);

  const sitemapResponse = await render("/sitemap.xml");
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
  assert.doesNotMatch(packageJson, /react-loading-skeleton|vinext|wrangler/);
});
