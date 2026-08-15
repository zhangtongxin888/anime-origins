import Link from "next/link";

type RelatedGuide = {
  href: string;
  label: string;
  description: string;
};

export function RelatedGuides({ items }: { items: RelatedGuide[] }) {
  return (
    <aside className="related-block" aria-labelledby="keep-going">
      <span className="eyebrow">Keep your run moving</span>
      <h2 id="keep-going">Read next</h2>
      <div className="related-grid">
        {items.map((item) => (
          <Link className="related-card" href={item.href} key={item.href}>
            <strong>{item.label}</strong>
            <span>{item.description}</span>
            <small>Open guide →</small>
          </Link>
        ))}
      </div>
    </aside>
  );
}
