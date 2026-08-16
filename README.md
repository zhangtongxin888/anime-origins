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
npm test
```

`npm test` creates a production Next.js build, runs the type checker, and checks
every public route, canonical metadata, structured data, security headers,
robots, sitemap coverage, and finished artwork.

## Vercel deployment

The formal host is Vercel. Link this independent repository to its own Vercel
project and deploy the production branch from the repository root.

```bash
npm run deploy:vercel
```

Do not deploy from Sites. The existing Sites project
`appgprj_6a80196f14dc81919862e96aa85fefca` is design-only and must not receive the
production domain. The production domain uses the apex host, with `www`
permanently redirected to it.
