import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FactCheckStamp } from "./components/FactCheckStamp";
import { GuideProgress } from "./components/GuideProgress";
import { RelatedGuides } from "./components/RelatedGuides";
import {
  coreLoop,
  faqs,
  SITE_NAME,
  SITE_URL,
} from "../lib/site-content";

export const metadata: Metadata = {
  title: "Anime Origins Beginner Guide: Your First Clear Route",
  description:
    "Start Anime Origins with a verified five-step route, learn the core tower-defense loop, avoid early mistakes, and plan your progression.",
  alternates: { canonical: "/" },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "An independent beginner guide for the Roblox tower-defense game Anime Origins.",
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.slice(0, 5).map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="hero shell">
        <div className="hero-copy">
          <FactCheckStamp compact />
          <p className="eyebrow">The beginner route, without the guesswork</p>
          <h1>New to Anime Origins? Start with a clear first win.</h1>
          <p className="hero-lede">
            Learn the live game&apos;s confirmed systems, follow a practical
            five-step route, and know exactly when to move from Story Mode into
            harder challenges.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#quick-start">
              Start the 5-step guide
            </a>
            <Link className="button secondary" href="/guides/common-mistakes">
              Avoid beginner mistakes
            </Link>
          </div>
          <ul className="trust-row" aria-label="Guide highlights">
            <li>7 focused pages</li>
            <li>No invented rates</li>
            <li>Mobile-friendly</li>
          </ul>
        </div>
        <div className="hero-art" aria-label="Official Anime Origins game artwork">
          <Image
            src="/anime-origins-thumbnail.webp"
            alt="Anime Origins game artwork from its Roblox listing"
            width={768}
            height={432}
            priority
            unoptimized
          />
          <div className="hero-art-caption">
            <span>Confirmed live modes</span>
            <strong>Story · Infinite · Raids</strong>
          </div>
        </div>
      </section>

      <section className="route-finder shell" aria-labelledby="choose-route">
        <div>
          <span className="eyebrow">Choose your situation</span>
          <h2 id="choose-route">Find the shortest useful answer.</h2>
        </div>
        <div className="route-grid">
          <Link href="/guides/getting-started">
            <span>01</span>
            <strong>I&apos;m brand new</strong>
            <small>Follow the first-session route</small>
          </Link>
          <Link href="/guides/common-mistakes">
            <span>02</span>
            <strong>I&apos;m stuck</strong>
            <small>Diagnose the decision, not just the unit</small>
          </Link>
          <Link href="/guides/progression">
            <span>03</span>
            <strong>I want to progress</strong>
            <small>Know what to improve next</small>
          </Link>
        </div>
      </section>

      <section className="quick-start-section shell" id="quick-start">
        <GuideProgress />
      </section>

      <section className="loop-section shell" aria-labelledby="core-loop">
        <div className="section-heading">
          <div>
            <span className="eyebrow">The confirmed foundation</span>
            <h2 id="core-loop">One loop connects every run.</h2>
          </div>
          <p>
            The official game listing confirms this foundation. Exact currencies,
            rates, and unlock conditions are left out until a current source can
            verify them.
          </p>
        </div>
        <ol className="loop-grid">
          {coreLoop.map((item, index) => (
            <li key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item.title}</strong>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
        <Link className="text-link" href="/guides/core-gameplay-loop">
          See how to review and improve each run →
        </Link>
      </section>

      <section className="mode-section">
        <div className="shell mode-inner">
          <div className="mode-copy">
            <span className="eyebrow">Mode order for beginners</span>
            <h2>Story first. Branch out with a reason.</h2>
            <p>
              Story Mode, Infinite Mode, and Raids are all confirmed. We recommend
              using Story as your practice route, then choosing a harder mode only
              when it serves a clear progression goal.
            </p>
            <Link className="button primary" href="/guides/progression">
              Plan your progression
            </Link>
          </div>
          <div className="mode-stack" aria-label="Recommended mode order">
            <div className="mode-card active">
              <span>Start</span>
              <strong>Story Mode</strong>
              <p>Learn waves, upgrades, and your first dependable team.</p>
            </div>
            <div className="mode-card">
              <span>Expand</span>
              <strong>Infinite Mode</strong>
              <p>Test how long your plan stays stable.</p>
            </div>
            <div className="mode-card">
              <span>Challenge</span>
              <strong>Raids + co-op</strong>
              <p>Enter with a tested core and a purpose for the run.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-preview shell" aria-labelledby="faq-heading">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Quick answers</span>
            <h2 id="faq-heading">What new players ask first.</h2>
          </div>
          <Link className="text-link" href="/faq">Open the full FAQ →</Link>
        </div>
        <div className="faq-list">
          {faqs.slice(0, 5).map((item, index) => (
            <details key={item.id} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <RelatedGuides
        items={[
          {
            href: "/guides/getting-started",
            label: "Getting started",
            description: "Turn the five steps into your first session.",
          },
          {
            href: "/guides/common-mistakes",
            label: "Common mistakes",
            description: "Avoid bad information and scattered upgrades.",
          },
          {
            href: "/glossary",
            label: "Plain-English glossary",
            description: "Understand each confirmed mode and system.",
          },
        ]}
      />
    </main>
  );
}
