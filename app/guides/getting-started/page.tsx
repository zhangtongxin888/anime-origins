import Link from "next/link";
import { FactCheckStamp } from "../../components/FactCheckStamp";
import { GuideProgress } from "../../components/GuideProgress";
import { RelatedGuides } from "../../components/RelatedGuides";
import { quickStartSteps } from "../../../lib/site-content";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Getting Started Guide",
  description:
    "A practical first-session walkthrough for Anime Origins, from your first team and Story Mode clear to reviewing failed waves.",
  path: "/guides/getting-started",
});

export default function GettingStartedPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Beginner route · 8 minute read</span>
          <h1>Start Anime Origins without wasting your first session.</h1>
          <p>
            This route separates confirmed game systems from practical advice,
            so you can learn quickly without relying on made-up rates, codes, or
            unit rankings.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <div className="guide-layout">
        <aside className="guide-toc" aria-label="On this page">
          <strong>On this page</strong>
          <a href="#route">The five-step route</a>
          <a href="#first-team">Your first team</a>
          <a href="#first-clear">Your first clear</a>
          <a href="#after">After Story</a>
        </aside>
        <article className="guide-article">
          <section id="route">
            <h2>The five-step route</h2>
            <ol className="article-steps">
              {quickStartSteps.map((step) => (
                <li key={step.number}>
                  <span>{step.number}</span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="first-team">
            <h2>Build your first team around evidence</h2>
            <p>
              The official listing confirms summoning and team-building, but it
              does not publish a complete live unit table, exact rates, or a pity
              system. That means your safest first move is to work with the roster
              you actually own.
            </p>
            <div className="role-grid" aria-label="Current community role labels">
              <div><strong>Ground</strong><span>Build your basic lane coverage.</span></div>
              <div><strong>Hill</strong><span>Keep an option for targets your ground team may not cover.</span></div>
              <div><strong>Support</strong><span>Add utility after you have dependable damage.</span></div>
              <div><strong>Farm</strong><span>Use economy units only when the stage gives them time to pay off.</span></div>
            </div>
            <p className="source-note">
              These four current roster labels were cross-checked against a
              same-day community roster review; balance and exact unit roles can
              change after updates. <Link href="/sources">See source notes.</Link>
            </p>
            <div className="callout">
              <strong>Use this decision rule</strong>
              <p>
                Keep a unit in your early core when it repeatedly helps a clear.
                Replace it when a tested alternative solves a specific problem—not
                because an unsourced list uses a higher letter grade.
              </p>
            </div>
          </section>

          <section id="first-clear">
            <h2>Turn a failed wave into one useful change</h2>
            <p>
              After a loss, write down the wave where control disappeared. On the
              next run, change one decision: the timing of an upgrade, which unit
              receives attention, or when you add another defender. A one-change
              replay teaches you more than rebuilding the entire team at once.
            </p>
            <Link className="text-link" href="/guides/core-gameplay-loop#review">
              Open the run review checklist →
            </Link>
          </section>

          <section id="after">
            <h2>Know when to leave the beginner route</h2>
            <p>
              Move beyond early Story runs when your wins are repeatable and you
              can explain your main upgrade choices. Infinite Mode, Raids, and
              playing with friends are confirmed options; use them as the next
              test of a stable plan.
            </p>
          </section>

          <GuideProgress />
        </article>
      </div>

      <RelatedGuides
        items={[
          {
            href: "/guides/core-gameplay-loop",
            label: "Core gameplay loop",
            description: "Understand what to change between runs.",
          },
          {
            href: "/guides/progression",
            label: "Progression roadmap",
            description: "Move from Story consistency to harder modes.",
          },
        ]}
      />
    </main>
  );
}
