import Link from "next/link";
import { FactCheckStamp } from "../components/FactCheckStamp";
import { RelatedGuides } from "../components/RelatedGuides";
import { faqs } from "../../lib/site-content";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins FAQ",
  description:
    "Verified answers about Anime Origins modes, platforms, multiplayer, creator, beginner route, and this guide's fact-checking policy.",
  path: "/faq",
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function FaqPage() {
  return (
    <main className="guide-page shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Verified answers</span>
          <h1>Anime Origins FAQ</h1>
          <p>
            Short answers for the live game. When a detail cannot be tied to a
            current source, the answer says so plainly.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <div className="faq-layout">
        <div className="faq-list large">
          {faqs.map((item, index) => (
            <details id={item.id} key={item.id} open={index === 0}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
              {item.id === "start" && (
                <Link href="/guides/getting-started">Follow the beginner route →</Link>
              )}
              {item.id === "verification" && (
                <Link href="/guides/common-mistakes">Avoid unverified advice →</Link>
              )}
            </details>
          ))}
        </div>
        <aside className="verification-panel">
          <span className="eyebrow">Source rule</span>
          <h2>Current beats confident.</h2>
          <p>
            The game&apos;s Roblox listing and Roblox&apos;s public game data are the
            baseline. Community details need a date and an independent check before
            they become instructions.
          </p>
          <Link className="text-link" href="/glossary">Open the verified glossary →</Link>
        </aside>
      </div>

      <RelatedGuides
        items={[
          {
            href: "/guides/getting-started",
            label: "Getting started",
            description: "Put the answers into a first-session plan.",
          },
          {
            href: "/guides/progression",
            label: "Progression roadmap",
            description: "Know when to branch into harder modes.",
          },
        ]}
      />
    </main>
  );
}
