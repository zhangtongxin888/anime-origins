import { FactCheckStamp } from "../../components/FactCheckStamp";
import { RelatedGuides } from "../../components/RelatedGuides";
import { progressionStages } from "../../../lib/site-content";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Progression Roadmap",
  description:
    "A beginner-to-advanced Anime Origins progression route for Story Mode, roster building, Infinite Mode, Raids, and evolutions.",
  path: "/guides/progression",
});

export default function ProgressionPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Progression route · 7 minute read</span>
          <h1>Progress by solving the next problem—not every problem.</h1>
          <p>
            Use four phases to decide what deserves your time now and what can
            safely wait until your team is ready.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <article className="guide-article centered-article">
        <section>
          <h2>Your four progression phases</h2>
          <ol className="roadmap">
            {progressionStages.map((stage, index) => (
              <li id={stage.phase.toLowerCase()} key={stage.phase}>
                <div className="roadmap-marker">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="roadmap-card">
                  <span className="phase-label">{stage.phase}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                  <small><strong>Move on when:</strong> {stage.signal}</small>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section>
          <h2>Mode order is a recommendation, not an unlock claim</h2>
          <p>
            The current official description confirms Story Mode, Infinite Mode,
            and Raids, but does not document their exact unlock rules or rewards.
            This roadmap recommends Story first because it gives a beginner a
            clearer practice path; always follow the live game if a mode&apos;s access
            rules change.
          </p>
        </section>

        <section>
          <h2>When to evolve or chase a new unit</h2>
          <p>
            Upgrade and evolution are confirmed systems. The safe timing rule is
            simple: make an expensive commitment after you have seen the unit help
            across repeated runs. If the decision depends on an exact rate, material,
            or requirement, verify it in the current build before spending.
          </p>
        </section>
      </article>

      <RelatedGuides
        items={[
          {
            href: "/guides/getting-started",
            label: "First-session route",
            description: "Build the consistency this roadmap expects.",
          },
          {
            href: "/glossary",
            label: "Glossary",
            description: "Review every confirmed mode and system.",
          },
        ]}
      />
    </main>
  );
}
