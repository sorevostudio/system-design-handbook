# System Design Handbook

A comprehensive, structured course on system design — from networking fundamentals to designing real-world systems like WhatsApp, Instagram, YouTube, Netflix, Uber, and more.

Built with [Next.js](https://nextjs.org) and [Fumadocs](https://fumadocs.dev), rendered as an interactive documentation site with diagrams powered by [Mermaid](https://mermaid.js.org).

## Curriculum

The course spans 16 modules, progressing from fundamentals to full system design case studies:

- **Module 0** — What is system design
- **Module 1** — Networking fundamentals (client-server, IP, DNS, HTTP/HTTPS)
- **Modules 2–9** — Core building blocks (databases, caching, scaling, messaging, storage, and more)
- **Module 10** — Security (auth, sessions/JWT, OAuth, encryption, rate limiting)
- **Module 11** — Reliability (availability, SLAs, redundancy, circuit breakers)
- **Module 12** — Observability (logs/metrics/traces, dashboards, error budgets, incident response)
- **Module 13** — Distributed systems patterns (microservices, CQRS, sagas, consistent hashing)
- **Module 14** — Real-world system design case studies (WhatsApp, Instagram, YouTube, Netflix, Uber, Amazon, Twitter, Google Drive, Dropbox, and more)
- **Module 15** — Interview prep and beyond

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Building for Production

```bash
npm run build
npm run start
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Docs engine:** Fumadocs (core + UI + MDX)
- **Content:** MDX files under `content/docs/`
- **Diagrams:** Mermaid
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript

## Project Structure

```
content/docs/     # Course content as MDX, organized by module
src/              # Next.js app, layouts, and Fumadocs integration
source.config.ts  # Fumadocs content source configuration
```

## Deployment

The site is a standard Next.js app and deploys cleanly to [Vercel](https://vercel.com), or any platform that supports Next.js.
