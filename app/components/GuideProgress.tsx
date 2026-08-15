"use client";

import { useEffect, useState } from "react";
import { quickStartSteps } from "../../lib/site-content";

const STORAGE_KEY = "anime-origins-beginner-progress";

export function GuideProgress() {
  const [done, setDone] = useState<number[]>([]);

  useEffect(() => {
    let frame = 0;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          frame = window.requestAnimationFrame(() => setDone(parsed));
        }
      }
    } catch {
      // Progress is an optional convenience; the guide works without storage.
    }
    return () => window.cancelAnimationFrame(frame);
  }, []);

  function toggle(index: number) {
    const next = done.includes(index)
      ? done.filter((item) => item !== index)
      : [...done, index];
    setDone(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage restrictions without blocking the checklist.
    }
  }

  return (
    <div className="progress-card" aria-label="Beginner route progress">
      <div className="progress-heading">
        <div>
          <span className="eyebrow">Your first-session route</span>
          <h2>Five steps. One clear path.</h2>
        </div>
        <span className="progress-count">{done.length}/5</span>
      </div>
      <div className="progress-track" aria-hidden="true">
        <span style={{ width: `${(done.length / quickStartSteps.length) * 100}%` }} />
      </div>
      <ol className="checklist">
        {quickStartSteps.map((step, index) => {
          const checked = done.includes(index);
          return (
            <li key={step.number} className={checked ? "checked" : undefined}>
              <button
                type="button"
                aria-pressed={checked}
                onClick={() => toggle(index)}
              >
                <span className="check-control" aria-hidden="true">
                  {checked ? "✓" : step.number}
                </span>
                <span>
                  <strong>{step.title}</strong>
                  <small>{step.body}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
