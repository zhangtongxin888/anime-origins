import { FactCheckStamp } from "../components/FactCheckStamp";
import { RelatedGuides } from "../components/RelatedGuides";
import { glossary } from "../../lib/site-content";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Glossary",
  description:
    "Plain-English definitions for confirmed Anime Origins modes and systems, including Story, Infinite, Raids, summons, upgrades, and evolution.",
  path: "/glossary",
});

export default function GlossaryPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Plain-English reference</span>
          <h1>Anime Origins glossary</h1>
          <p>
            A compact reference for systems confirmed by the live listing, with
            clear boundaries around details that still need verification.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <dl className="glossary-grid">
        {glossary.map((item) => (
          <div key={item.term}>
            <dt>{item.term}</dt>
            <dd>{item.meaning}</dd>
          </div>
        ))}
      </dl>

      <RelatedGuides
        items={[
          {
            href: "/guides/core-gameplay-loop",
            label: "Core gameplay loop",
            description: "See how these systems connect.",
          },
          {
            href: "/faq",
            label: "FAQ",
            description: "Get verified answers to beginner questions.",
          },
        ]}
      />
    </main>
  );
}
