import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { HomeLayout } from "fumadocs-ui/layouts/home";
import { LogoMark } from "@/components/logo";

export const metadata: Metadata = {
  title: "System Design Course",
  description:
    "Kid-simple stories, real diagrams, and interview-ready depth. From tea shop to tech giant.",
};

function iconLink(label: string, href: string, icon: ReactNode) {
  return { type: "icon" as const, label, text: label, url: href, icon };
}

const socialLinks = [
  iconLink(
    "YouTube",
    "#",
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
    </svg>,
  ),
  iconLink(
    "GitHub",
    "#",
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.75 2.69 1.25 3.34.95.11-.74.4-1.25.72-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.04.77 2.1v3.11c0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>,
  ),
  iconLink(
    "X",
    "#",
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z" />
    </svg>,
  ),
];

const nav = {
  title: (
    <>
      <LogoMark className="size-6" />
      <span className="font-semibold">System Design</span>
    </>
  ),
};

/* Minimal monochrome architecture sketch with a single accent node. */
function ArchitectureSketch() {
  return (
    <svg
      viewBox="0 0 360 320"
      className="w-full max-w-sm"
      aria-hidden
    >
      <defs>
        <marker
          id="m-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path
            d="M0 0 L10 5 L0 10 z"
            className="fill-zinc-400 dark:fill-zinc-500"
          />
        </marker>
      </defs>

      {/* users */}
      <rect
        x="120"
        y="12"
        width="120"
        height="42"
        rx="21"
        className="fill-transparent stroke-zinc-300 dark:stroke-zinc-700"
        strokeWidth="1.5"
      />
      <circle cx="146" cy="33" r="5" className="fill-zinc-400 dark:fill-zinc-500" />
      <circle cx="162" cy="33" r="5" className="fill-zinc-500 dark:fill-zinc-400" />
      <circle cx="178" cy="33" r="5" className="fill-zinc-600 dark:fill-zinc-300" />
      <text
        x="212"
        y="38"
        fontSize="13"
        className="fill-zinc-500 dark:fill-zinc-400"
        fontFamily="var(--font-geist-mono), monospace"
        textAnchor="middle"
      >
        users
      </text>

      <path
        d="M180 54 V86"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        markerEnd="url(#m-arrow)"
      />

      {/* load balancer: the single accent */}
      <rect
        x="112"
        y="90"
        width="136"
        height="42"
        rx="10"
        style={{ fill: "var(--brand-accent)" }}
      />
      <text
        x="180"
        y="116"
        fontSize="13"
        fontWeight="600"
        fill="white"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono), monospace"
      >
        load balancer
      </text>

      <path
        d="M144 132 L96 172"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        markerEnd="url(#m-arrow)"
      />
      <path
        d="M216 132 L264 172"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        markerEnd="url(#m-arrow)"
      />

      {/* servers */}
      <rect
        x="28"
        y="176"
        width="116"
        height="42"
        rx="10"
        className="fill-transparent stroke-zinc-300 dark:stroke-zinc-700"
        strokeWidth="1.5"
      />
      <circle cx="50" cy="197" r="4" className="fill-emerald-500" />
      <text
        x="94"
        y="202"
        fontSize="13"
        className="fill-zinc-600 dark:fill-zinc-300"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono), monospace"
      >
        server 1
      </text>
      <rect
        x="216"
        y="176"
        width="116"
        height="42"
        rx="10"
        className="fill-transparent stroke-zinc-300 dark:stroke-zinc-700"
        strokeWidth="1.5"
      />
      <circle cx="238" cy="197" r="4" className="fill-emerald-500" />
      <text
        x="282"
        y="202"
        fontSize="13"
        className="fill-zinc-600 dark:fill-zinc-300"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono), monospace"
      >
        server 2
      </text>

      <path
        d="M86 218 L138 258"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        markerEnd="url(#m-arrow)"
      />
      <path
        d="M274 218 L222 258"
        className="stroke-zinc-400 dark:stroke-zinc-500"
        strokeWidth="1.5"
        strokeDasharray="5 5"
        markerEnd="url(#m-arrow)"
      />

      {/* database */}
      <path
        d="M136 272 q44 -14 88 0 v28 q-44 14 -88 0 z"
        className="fill-transparent stroke-zinc-300 dark:stroke-zinc-700"
        strokeWidth="1.5"
      />
      <ellipse
        cx="180"
        cy="272"
        rx="44"
        ry="8"
        className="fill-transparent stroke-zinc-300 dark:stroke-zinc-700"
        strokeWidth="1.5"
      />
      <text
        x="180"
        y="296"
        fontSize="13"
        className="fill-zinc-600 dark:fill-zinc-300"
        textAnchor="middle"
        fontFamily="var(--font-geist-mono), monospace"
      >
        database
      </text>
    </svg>
  );
}

export default function HomePage() {
  return (
    <HomeLayout nav={nav} links={socialLinks}>
      <main className="mx-auto w-full max-w-5xl flex-1 px-6">
        <section className="grid items-center gap-16 py-24 md:grid-cols-[1.1fr_0.9fr] md:py-32">
          <div>
            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-fd-foreground md:text-6xl">
              System Design
              <br />
              that makes sense.
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-fd-muted-foreground">
              Kid-simple stories, real diagrams, and interview-ready depth.
              From tea shop to tech giant.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-6">
              <Link
                href="/docs/module-0/lesson-1-what-is-system-design"
                className="rounded-full bg-fd-primary px-6 py-3 font-medium text-fd-primary-foreground transition hover:opacity-85"
              >
                Start Learning
              </Link>
              <Link
                href="/docs"
                className="font-medium text-fd-muted-foreground transition hover:text-fd-foreground"
              >
                View Full Roadmap <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="mt-14 flex items-center gap-3 border-t border-fd-border pt-6 text-sm text-fd-muted-foreground">
              <span>16 modules</span>
              <span aria-hidden>·</span>
              <span>21 case studies</span>
              <span aria-hidden>·</span>
              <span>48 quizzes</span>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <ArchitectureSketch />
          </div>
        </section>

        <section className="flex flex-col items-center gap-6 border-t border-fd-border py-20 text-center">
          <p className="text-lg font-medium text-fd-foreground">
            Preparing for an interview?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/docs/module-14"
              className="rounded-full border border-fd-border px-6 py-3 font-medium text-fd-foreground transition hover:border-fd-foreground"
            >
              Browse 21 Case Studies
            </Link>
            <Link
              href="/docs/module-15"
              className="rounded-full border border-fd-border px-6 py-3 font-medium text-fd-foreground transition hover:border-fd-foreground"
            >
              The 9-Step Interview Framework
            </Link>
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
