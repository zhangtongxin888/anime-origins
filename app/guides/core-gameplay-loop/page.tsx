import { FactCheckStamp } from "../../components/FactCheckStamp";
import { RelatedGuides } from "../../components/RelatedGuides";
import { coreLoop } from "../../../lib/site-content";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Core Gameplay Loop",
  description:
    "Learn the confirmed Anime Origins loop: summon, build a team, defend waves, strengthen your roster, and review each run.",
  path: "/guides/core-gameplay-loop",
});

export default function CoreGameplayLoopPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Core systems · 6 minute read</span>
          <h1>The gameplay loop that makes every run useful.</h1>
          <p>
            Anime Origins connects collecting, team-building, wave defense, and
            long-term unit progression. Use the loop to decide what to do next.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <article className="guide-article centered-article">
        <section>
          <h2>Four confirmed parts of the loop</h2>
          <ol className="loop-list">
            {coreLoop.map((item, index) => (
              <li key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="review">
          <h2>The 60-second run review</h2>
          <p>
            A loss is only useful when it changes your next decision. Before you
            queue again, answer these four questions:
          </p>
          <ul className="review-list">
            <li>At which wave did the plan stop feeling controlled?</li>
            <li>Which unit or upgrade received most of your attention?</li>
            <li>Was the problem early stability or late pressure?</li>
            <li>What single decision will you change on the replay?</li>
          </ul>
          <div className="callout warning">
            <strong>Do not turn a diagnosis into a tier claim</strong>
            <p>
              A unit struggling in one team or mode does not prove that it is
              universally weak. Record the situation, not an absolute ranking.
            </p>
          </div>
        </section>

        <section>
          <h2>Why the loop changes as you progress</h2>
          <p>
            Early on, most of your attention goes to learning waves and building a
            dependable core. Later, the same loop helps you choose when an evolution,
            a new unit, Infinite Mode, or a Raid is worth your time. The mode changes;
            the decision process stays useful.
          </p>
        </section>
      </article>

      <RelatedGuides
        items={[
          {
            href: "/guides/progression",
            label: "Progression roadmap",
            description: "Match the loop to your current phase.",
          },
          {
            href: "/guides/common-mistakes",
            label: "Common mistakes",
            description: "Spot decisions that slow the loop down.",
          },
        ]}
      />
    </main>
  );
}
