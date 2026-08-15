import { VERIFIED_ON } from "../../lib/site-content";

export function FactCheckStamp({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "fact-stamp compact" : "fact-stamp"}>
      <span aria-hidden="true">✓</span>
      <p>
        <strong>Fact-checked</strong>
        <small>{VERIFIED_ON} · Live Roblox listing + public Roblox APIs</small>
      </p>
    </div>
  );
}
