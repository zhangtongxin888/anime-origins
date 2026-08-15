import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found shell">
      <span className="eyebrow">404 · Route not found</span>
      <h1>This wave went the wrong way.</h1>
      <p>Return to the beginner route and keep your progression moving.</p>
      <Link className="button primary" href="/">Back to the guide</Link>
    </main>
  );
}
