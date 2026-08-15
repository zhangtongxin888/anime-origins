import Link from "next/link";
import { FactCheckStamp } from "../../components/FactCheckStamp";
import { RelatedGuides } from "../../components/RelatedGuides";
import { mistakes } from "../../../lib/site-content";
import { createPageMetadata } from "../../../lib/metadata";

export const metadata = createPageMetadata({
  title: "Anime Origins Beginner Mistakes to Avoid",
  description:
    "Avoid unverified tier lists, scattered upgrades, random mode choices, and other early Anime Origins progression mistakes.",
  path: "/guides/common-mistakes",
});

export default function CommonMistakesPage() {
  return (
    <main className="guide-page shell">
      <header className="guide-hero">
        <div>
          <span className="eyebrow">Troubleshooting · 6 minute read</span>
          <h1>Five beginner mistakes that hide the real problem.</h1>
          <p>
            Most early stalls are decision problems before they are roster problems.
            Fix the process and every future unit becomes easier to evaluate.
          </p>
        </div>
        <FactCheckStamp />
      </header>

      <article className="guide-article centered-article">
        <section>
          <h2>What to stop—and what to do instead</h2>
          <div className="mistake-list">
            {mistakes.map((mistake, index) => (
              <article className="mistake-card" key={mistake.title}>
                <div className="mistake-number">{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h3>{mistake.title}</h3>
                  <p><strong>Why it hurts:</strong> {mistake.consequence}</p>
                  <p><strong>Better move:</strong> {mistake.fix}</p>
                  <Link href={mistake.href}>{mistake.linkLabel} →</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section>
          <div className="callout">
            <strong>The safest launch-week habit</strong>
            <p>
              Separate observations from claims. “This unit helped my Story clear”
              is an observation. “This unit has a specific hidden rate and is S-tier
              everywhere” needs a current source.
            </p>
          </div>
        </section>
      </article>

      <RelatedGuides
        items={[
          {
            href: "/guides/core-gameplay-loop#review",
            label: "Run review checklist",
            description: "Turn one failed wave into one useful test.",
          },
          {
            href: "/faq#verification",
            label: "Verification policy",
            description: "See which facts we publish and which we hold back.",
          },
        ]}
      />
    </main>
  );
}
