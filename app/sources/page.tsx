import Link from "next/link";
import { FactCheckStamp } from "../components/FactCheckStamp";
import { RelatedGuides } from "../components/RelatedGuides";
import { createPageMetadata } from "../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Sources and Verification Notes",
  description:
    "See the official and current community sources used to fact-check this independent Anime Origins beginner guide.",
  path: "/sources",
});

const sources = [
  {
    tier: "Primary",
    title: "Anime Origins Roblox listing",
    href: "https://www.roblox.com/games/129932912185311/Anime-Origins",
    use: "Game identity, developer, modes, team play, platforms, and free private servers.",
  },
  {
    tier: "Primary",
    title: "Roblox public game data",
    href: "https://games.roblox.com/v1/games?universeIds=8946565814",
    use: "Universe-to-place match, current creator attribution, genre, and live description.",
  },
  {
    tier: "Primary",
    title: "Roblox game-pass data",
    href: "https://apis.roblox.com/game-passes/v1/universes/8946565814/game-passes?passView=Full&limit=100",
    use: "Cross-checking live system names such as AFK Chamber Gems and optional paid conveniences.",
  },
  {
    tier: "Current community check",
    title: "MrGuider roster and trait review",
    href: "https://www.mrguider.org/articles/anime-origins-tier-list/",
    use: "Current Ground, Hill, Support, and Farm labels. Rankings are treated as versioned opinions, not permanent facts.",
  },
  {
    tier: "Current community check",
    title: "MrGuider codes and system notes",
    href: "https://www.mrguider.org/roblox/anime-origins-codes/",
    use: "Cross-checking current resource names and the existence of the in-game code flow. Code validity is not guaranteed here.",
  },
];

export default function SourcesPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Source transparency</span>
          <h1>What this guide knows—and what it refuses to guess.</h1>
          <p>
            Primary Roblox data sets the baseline. Community sources only add
            details when they match the current game and carry a recent date.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <div className="sources-layout">
        <section>
          <h2>Sources used</h2>
          <div className="source-list">
            {sources.map((source) => (
              <a href={source.href} key={source.href} rel="noreferrer">
                <span>{source.tier}</span>
                <h3>{source.title}</h3>
                <p>{source.use}</p>
                <small>Open source ↗</small>
              </a>
            ))}
          </div>
        </section>

        <aside className="source-warning">
          <span className="eyebrow">Name collision</span>
          <h2>Do not mix in the old game.</h2>
          <p>
            Search results include another Anime Origins tied to a different Game
            ID and Universe ID. Unit data, rates, maps, and progression details from
            that older listing were excluded from this guide.
          </p>
          <dl>
            <div><dt>Current Game ID</dt><dd>129932912185311</dd></div>
            <div><dt>Current Universe ID</dt><dd>8946565814</dd></div>
            <div><dt>Current creator</dt><dd>Origins Project</dd></div>
          </dl>
          <Link className="text-link" href="/faq#verification">
            Read the verification policy →
          </Link>
        </aside>
      </div>

      <RelatedGuides
        items={[
          {
            href: "/guides/getting-started",
            label: "Start the guide",
            description: "Use the verified facts in your first session.",
          },
          {
            href: "/guides/common-mistakes",
            label: "Avoid bad information",
            description: "Spot claims that need a current source.",
          },
        ]}
      />
    </main>
  );
}
