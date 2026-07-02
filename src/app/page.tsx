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
      <LogoMark className="size-7" />
      <span className="font-semibold">System Design</span>
    </>
  ),
};

/* Hero: a living architecture diagram — the thing the course teaches. */
function ArchitectureIllustration() {
  return (
    <svg
      viewBox="0 0 380 340"
      className="w-full max-w-md drop-shadow-xl"
      aria-hidden
    >
      <defs>
        <linearGradient id="hero-node" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <marker
          id="hero-arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-indigo-400" />
        </marker>
        <marker
          id="hero-arrow-cyan"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-cyan-400" />
        </marker>
      </defs>

      {/* soft glows */}
      <circle cx="90" cy="60" r="70" className="fill-indigo-500/10" />
      <circle cx="310" cy="280" r="80" className="fill-cyan-400/10" />

      {/* users */}
      <g>
        <rect
          x="130"
          y="14"
          width="120"
          height="44"
          rx="22"
          className="fill-white stroke-indigo-300 dark:fill-zinc-900 dark:stroke-indigo-700"
          strokeWidth="2"
        />
        <circle cx="160" cy="36" r="7" fill="url(#hero-node)" />
        <circle cx="180" cy="36" r="7" fill="url(#hero-node)" opacity="0.75" />
        <circle cx="200" cy="36" r="7" fill="url(#hero-node)" opacity="0.5" />
        <text
          x="232"
          y="41"
          fontSize="13"
          fontWeight="600"
          className="fill-zinc-600 dark:fill-zinc-300"
          fontFamily="var(--font-geist-mono), monospace"
          textAnchor="middle"
        >
          users
        </text>
      </g>

      {/* arrow to LB */}
      <path
        d="M190 58 V92"
        className="stroke-indigo-400"
        strokeWidth="2.5"
        strokeDasharray="6 5"
        markerEnd="url(#hero-arrow)"
      />

      {/* load balancer */}
      <g>
        <rect
          x="120"
          y="96"
          width="140"
          height="46"
          rx="12"
          fill="url(#hero-node)"
        />
        <text
          x="190"
          y="124"
          fontSize="14"
          fontWeight="700"
          fill="white"
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
        >
          load balancer
        </text>
      </g>

      {/* arrows to servers */}
      <path
        d="M150 142 L96 182"
        className="stroke-indigo-400"
        strokeWidth="2.5"
        strokeDasharray="6 5"
        markerEnd="url(#hero-arrow)"
      />
      <path
        d="M230 142 L284 182"
        className="stroke-indigo-400"
        strokeWidth="2.5"
        strokeDasharray="6 5"
        markerEnd="url(#hero-arrow)"
      />

      {/* servers */}
      <g>
        <rect
          x="30"
          y="186"
          width="120"
          height="46"
          rx="12"
          className="fill-white stroke-indigo-300 dark:fill-zinc-900 dark:stroke-indigo-700"
          strokeWidth="2"
        />
        <circle cx="52" cy="209" r="5" className="fill-emerald-400" />
        <text
          x="98"
          y="214"
          fontSize="13"
          fontWeight="600"
          className="fill-zinc-600 dark:fill-zinc-300"
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
        >
          server 1
        </text>
      </g>
      <g>
        <rect
          x="230"
          y="186"
          width="120"
          height="46"
          rx="12"
          className="fill-white stroke-indigo-300 dark:fill-zinc-900 dark:stroke-indigo-700"
          strokeWidth="2"
        />
        <circle cx="252" cy="209" r="5" className="fill-emerald-400" />
        <text
          x="298"
          y="214"
          fontSize="13"
          fontWeight="600"
          className="fill-zinc-600 dark:fill-zinc-300"
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
        >
          server 2
        </text>
      </g>

      {/* arrows to data layer */}
      <path
        d="M90 232 L138 274"
        className="stroke-cyan-400"
        strokeWidth="2.5"
        strokeDasharray="6 5"
        markerEnd="url(#hero-arrow-cyan)"
      />
      <path
        d="M290 232 L242 274"
        className="stroke-cyan-400"
        strokeWidth="2.5"
        strokeDasharray="6 5"
        markerEnd="url(#hero-arrow-cyan)"
      />

      {/* database */}
      <g>
        <path
          d="M140 286 q50 -16 100 0 v34 q-50 16 -100 0 z"
          className="fill-white stroke-cyan-400 dark:fill-zinc-900 dark:stroke-cyan-600"
          strokeWidth="2"
        />
        <ellipse
          cx="190"
          cy="286"
          rx="50"
          ry="9"
          className="fill-cyan-100 stroke-cyan-400 dark:fill-cyan-950 dark:stroke-cyan-600"
          strokeWidth="2"
        />
        <text
          x="190"
          y="315"
          fontSize="13"
          fontWeight="600"
          className="fill-zinc-600 dark:fill-zinc-300"
          textAnchor="middle"
          fontFamily="var(--font-geist-mono), monospace"
        >
          database
        </text>
      </g>
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <HomeLayout nav={nav} links={socialLinks} className="relative">
      {/* blueprint glows + architecture grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_45%_at_8%_0%,rgba(99,102,241,0.16),transparent),radial-gradient(ellipse_55%_45%_at_95%_90%,rgba(34,211,238,0.13),transparent)] dark:bg-[radial-gradient(ellipse_55%_45%_at_8%_0%,rgba(99,102,241,0.14),transparent),radial-gradient(ellipse_55%_45%_at_95%_90%,rgba(34,211,238,0.08),transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(99,102,241,0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgba(99,102,241,0.07)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_30%,black,transparent)]"
      />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6">
        <section className="grid items-center gap-12 py-20 md:grid-cols-2 md:py-28">
          <div>
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-fd-border bg-fd-card px-4 py-1.5 text-sm font-medium text-fd-muted-foreground">
              <span className="size-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" />
              16 modules, 21 case studies, zero jargon walls
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-fd-foreground md:text-6xl">
              Boxes. Arrows.
              <br />
              <span className="bg-gradient-to-r from-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                Tradeoffs.
              </span>
            </h1>
            <p className="mt-6 max-w-md text-pretty text-lg leading-relaxed text-fd-muted-foreground">
              Kid-simple stories, real diagrams, and interview-ready depth.
              From tea shop to tech giant.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <Link
                href="/docs/module-0/lesson-1-what-is-system-design"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition duration-200 hover:from-indigo-500 hover:to-cyan-500 hover:shadow-xl hover:shadow-indigo-500/35 motion-safe:hover:-translate-y-0.5"
              >
                Start Learning
                <ArrowIcon />
              </Link>
              <Link
                href="/docs"
                className="inline-flex items-center gap-2 font-medium text-fd-foreground transition hover:text-fd-primary"
              >
                View Full Roadmap
              </Link>
            </div>
          </div>
          <div className="hidden justify-center md:flex">
            <ArchitectureIllustration />
          </div>
        </section>

        <section className="flex flex-col items-center gap-7 pb-28 pt-8 text-center">
          <p className="text-xl font-medium text-fd-foreground">
            Preparing for an interview?
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/docs/module-14"
              className="rounded-full border border-fd-border bg-fd-card px-6 py-3 font-medium text-fd-foreground transition duration-200 hover:border-indigo-400 hover:text-fd-primary hover:shadow-lg hover:shadow-indigo-500/10 motion-safe:hover:-translate-y-0.5"
            >
              Browse 21 Case Studies
            </Link>
            <Link
              href="/docs/module-15"
              className="rounded-full border border-fd-border bg-fd-card px-6 py-3 font-medium text-fd-foreground transition duration-200 hover:border-cyan-400 hover:text-fd-primary hover:shadow-lg hover:shadow-cyan-500/10 motion-safe:hover:-translate-y-0.5"
            >
              The 9-Step Interview Framework
            </Link>
          </div>
        </section>
      </main>
    </HomeLayout>
  );
}
