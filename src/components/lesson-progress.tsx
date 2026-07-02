"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "sdc-completed-lessons";

function readCompleted(): string[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function LessonProgress({
  slug,
  totalLessons,
}: {
  slug: string;
  totalLessons: number;
}) {
  const [mounted, setMounted] = useState(false);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    setCompleted(readCompleted());
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDone = completed.includes(slug);
  const count = completed.length;
  const pct = Math.min(100, Math.round((count / totalLessons) * 100));

  function toggle() {
    const next = isDone
      ? completed.filter((s) => s !== slug)
      : [...completed, slug];
    setCompleted(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  }

  return (
    <div className="not-prose mt-10 rounded-xl border border-fd-border bg-fd-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold text-fd-foreground">
            Course progress: {count} / {totalLessons} lessons
          </p>
          <div className="mt-2 h-2 w-56 overflow-hidden rounded-full bg-fd-muted">
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400 transition-all"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          onClick={toggle}
          className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
            isDone
              ? "border border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "bg-fd-primary text-fd-primary-foreground hover:opacity-90"
          }`}
        >
          {isDone ? "✓ Completed — undo" : "Mark lesson complete"}
        </button>
      </div>
    </div>
  );
}
