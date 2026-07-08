# System Design Handbook

> From _"what is a server?"_ to **interview-ready** system design — taught with kid-simple analogies, real diagrams, and how real companies actually do it.

A free, structured course that teaches system design from **absolute zero**. No backend experience required. Every topic starts with a story a child could follow (a tea shop, a water tank, a school lunch line), then goes all the way to what a senior engineer would say in a real interview.

<p>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" />
  <img alt="Fumadocs" src="https://img.shields.io/badge/Docs-Fumadocs-blue" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" />
  <img alt="Lessons" src="https://img.shields.io/badge/Lessons-104-brightgreen" />
  <img alt="Case Studies" src="https://img.shields.io/badge/Case%20Studies-21-orange" />
</p>

## Why this course is different

Most system design resources assume you already know the jargon. This one doesn't. Every single lesson follows the same **5-layer method**:

1. **A child-level analogy** — the idea explained with something from everyday life.
2. **The real software meaning** — what it actually is in engineering terms.
3. **A diagram** — rendered live with Mermaid.
4. **A real company example** — how WhatsApp, Netflix, Uber, etc. actually do it.
5. **The interview-level tradeoffs** — what a senior engineer would say when asked.

Jargon is always explained the moment it shows up. Nothing is ever "just advanced."

## Curriculum

**104 lessons across 16 modules**, grouped into six tracks:

### Foundations
| Module | Topic | Lessons |
| --- | --- | --- |
| 0 | What is System Design? | 2 |
| 1 | Internet Basics — client/server, IP, DNS, HTTP/HTTPS | 6 |
| 2 | APIs & Backend | 7 |

### Data Layer
| Module | Topic | Lessons |
| --- | --- | --- |
| 3 | Databases — SQL vs NoSQL, indexing, sharding, replication | 7 |
| 4 | Caching | 6 |

### Scaling Systems
| Module | Topic | Lessons |
| --- | --- | --- |
| 5 | Load Balancing & Scaling | 5 |
| 6 | Queues & Async | 6 |
| 7 | File & Media Storage | 5 |

### Finding & Real-Time
| Module | Topic | Lessons |
| --- | --- | --- |
| 8 | Search | 5 |
| 9 | Real-Time Systems | 5 |

### Trust & Operations
| Module | Topic | Lessons |
| --- | --- | --- |
| 10 | Security & Trust — auth, sessions/JWT, OAuth, encryption, rate limiting | 7 |
| 11 | Reliability — availability, SLAs, redundancy, circuit breakers | 5 |
| 12 | Observability — logs, metrics, traces, error budgets, incidents | 5 |

### Architecture, Practice & Interviews
| Module | Topic | Lessons |
| --- | --- | --- |
| 13 | Design Patterns — microservices, CQRS, sagas, consistent hashing | 7 |
| 14 | **Case Studies** — 21 real systems (see below) | 22 |
| 15 | Interview Framework | 4 |

### Module 14 — Real-World Case Studies

WhatsApp · Instagram · YouTube · Netflix · Uber · Amazon · Twitter · Google Drive · Dropbox · Zomato/Swiggy · BookMyShow · Payments (Stripe/Razorpay) · Notification System · URL Shortener · Rate Limiter · Logging System · Chat App · Live Location · Ticket Booking · Wallet System · Event Platform

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and start at **Module 0 → Lesson 1**.

## Building for Production

```bash
npm run build
npm run start
```

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Docs engine:** [Fumadocs](https://fumadocs.dev) (core + UI + MDX)
- **Content:** MDX files under `content/docs/`, organized by module
- **Diagrams:** [Mermaid](https://mermaid.js.org)
- **Styling:** Tailwind CSS 4
- **Language:** TypeScript

## Project Structure

```
content/docs/     # Course content as MDX, organized by module (meta.json controls order)
src/              # Next.js app, layouts, and Fumadocs integration
source.config.ts  # Fumadocs content source configuration
```

## Contributing

Found a typo, a confusing analogy, or a diagram that could be clearer? Open an issue or a PR. Each lesson is a self-contained MDX file under `content/docs/module-*/`.

## Deployment

A standard Next.js app — deploys cleanly to [Vercel](https://vercel.com) or any platform that supports Next.js.

## License

[MIT](./LICENSE) — free to learn from, share, and build on.
