# Anime Origins Guide

Independent beginner guide for the Roblox game **Anime Origins**.

- Production domain: `https://animeoriginsgame.wiki`
- Canonical source: `https://github.com/zhangtongxin888/anime-origins`
- Verified Roblox Game ID: `129932912185311`
- Verified Universe ID: `8946565814`
- Developer: Origins Project

This repository is the only long-term source for the website. It must not be
copied into or deployed from a shared multi-site repository.

## Product shape

The home page puts a five-step beginner route first. Supporting pages cover:

- getting started;
- the core gameplay loop;
- progression from Story Mode into harder modes;
- common mistakes;
- FAQ, glossary, and source notes.

Facts are separated from recommendations. The current Roblox listing and public
Roblox APIs are primary sources. Recent community references are labeled as
version-sensitive and never used to invent exact rates or unlock conditions.

## Local development

Requires Node.js `>=22.13.0`.

```bash
npm ci
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm test
```

`npm test` runs the type checker, creates a production vinext build, and checks
every public route, canonical metadata, structured data, security headers,
robots, sitemap coverage, and finished artwork.

## Cloudflare deployment

The formal host is prepared for Cloudflare Workers. The build generates the
worker configuration at `dist/server/wrangler.json`.

```bash
npm run deploy:cloudflare
```

Do not deploy from Sites. The existing Sites project
`appgprj_6a80196f14dc81919862e96aa85fefca` is design-only and must not receive the
production domain. Domain binding, DNS changes, and Search Console submission are
performed only during an explicitly released production window.
