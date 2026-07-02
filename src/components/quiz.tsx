"use client";

import { useState, type ReactNode } from "react";

interface QuizProps {
  question: string;
  options: string[];
  answer: number;
  explanation?: ReactNode;
}

export function Quiz({ question, options, answer, explanation }: QuizProps) {
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const correct = picked === answer;

  return (
    <div className="not-prose my-6 rounded-xl border border-fd-border bg-fd-card p-5">
      <p className="font-semibold text-fd-foreground">{question}</p>
      <div className="mt-4 flex flex-col gap-2">
        {options.map((opt, i) => {
          const isPicked = picked === i;
          const isAnswer = i === answer;
          let style =
            "border-fd-border bg-fd-background hover:border-fd-primary/60";
          if (done && isAnswer)
            style = "border-emerald-500 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300";
          else if (done && isPicked && !isAnswer)
            style = "border-red-500 bg-red-500/10 text-red-700 dark:text-red-300";
          else if (done) style = "border-fd-border bg-fd-background opacity-60";

          return (
            <button
              key={i}
              type="button"
              disabled={done}
              onClick={() => setPicked(i)}
              className={`rounded-lg border px-4 py-2.5 text-left text-sm transition ${style}`}
            >
              <span className="mr-2 font-mono text-xs text-fd-muted-foreground">
                {String.fromCharCode(65 + i)}.
              </span>
              {opt}
            </button>
          );
        })}
      </div>
      {done && (
        <div
          className={`mt-4 rounded-lg px-4 py-3 text-sm ${
            correct
              ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
              : "bg-red-500/10 text-red-700 dark:text-red-300"
          }`}
        >
          <p className="font-semibold">
            {correct ? "Correct!" : `Not quite — the answer is ${String.fromCharCode(65 + answer)}.`}
          </p>
          {explanation && (
            <p className="mt-1 text-fd-muted-foreground">{explanation}</p>
          )}
        </div>
      )}
      {done && (
        <button
          type="button"
          onClick={() => setPicked(null)}
          className="mt-3 text-xs font-medium text-fd-muted-foreground underline-offset-2 hover:text-fd-primary hover:underline"
        >
          Try again
        </button>
      )}
    </div>
  );
}
