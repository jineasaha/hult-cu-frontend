# Hult Prize CU

University of Calcutta's Hult Prize OnCampus website for the **2026–27 cohort**. It explains the competition and participation requirements, publishes announcements, and showcases faculty, organizers, sponsors, judges, and the University's campus and college network.

**New developers and AI agents:** read [handover.md](docs/handover.md) for architecture, content ownership, feature states, known issues, and verification notes. See [docs/DEV_WORKFLOW.md](docs/DEV_WORKFLOW.md) for the team's Git workflow.

Configured public URL: [hult-cu.vercel.app](https://hult-cu.vercel.app). This hostname is embedded in source metadata; live availability and hosting access were not independently verified.

## Pages and current state

| Route                    | Purpose                                                                                                            | State                                               |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------- |
| `/`                      | Announcements, sponsors, competition overview, timeline, faculty, committee, cohort gallery, sponsorship, contacts | Available                                           |
| `/about`                 | Competition, SDGs, prize, OnCampus programme, evaluation, journey                                                  | Available                                           |
| `/team-registration`     | Eligibility, team formation, venture preparation, pitching and participation rules                                 | Guidance and brochure downloads; no submission form |
| `/judges-investors`      | Current judges and previous-cohort contributors                                                                    | Three current judge placeholders remain unrevealed  |
| `/university-network`    | University campuses and district-wise affiliated colleges                                                          | Local dataset                                       |
| `/committee-recruitment` | Committee roles and recruitment information                                                                        | Intentionally returns 404 through a source flag     |

A once-per-tab-session popup announces tentative team registration in the first week of December, links to the registration guide and About page, and explains that applications must go through the official Hult Prize website. The homepage announces the final committee selection and links to its PDF. Recruitment is marked closed in the timeline; other phases are to be announced. Sponsorship enquiries use the contact section; committee applications remain closed.

## Stack

- Next.js **16.3.4** App Router, React **19.2.8**, strict TypeScript.
- Tailwind CSS **4**, with theme tokens in `src/app/globals.css`.
- Framer Motion, Lucide React, CVA, `clsx`, and `tailwind-merge`.
- Manrope headings and DM Sans body text through `next/font/google`.

Content lives in local TypeScript arrays and section components. This frontend has no database, authentication, CMS, or API route handlers. An unused API helper exists for future integration; the site runs without a backend. The sibling backend scaffold is described in the handover.

## Getting started

Use Node.js **20.9 or newer** (the installed Next.js package's minimum) and npm. The repository does not pin Node or a package manager.

```bash
git clone https://github.com/jineasaha/hult-cu-frontend.git
cd hult-cu-frontend
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use the committed lockfile for reproducible installs. Next.js needs access to Google Fonts when generating the configured fonts.

| Command            | Purpose                                                  |
| ------------------ | -------------------------------------------------------- |
| `npm run dev`      | Development server                                       |
| `npm run build`    | Production build                                         |
| `npm start`        | Serve an already successful production build             |
| `npm run lint`     | ESLint with Next.js TypeScript and Core Web Vitals rules |
| `npx tsc --noEmit` | TypeScript check                                         |

Run `node --test tests/project-review.test.mjs` for the current regression suite. See [docs/REVIEW_ACTIONS.md](docs/REVIEW_ACTIONS.md) for the project review, completed corrections and decisions still needed. No general application test script or frontend test framework is configured. UI changes require review at desktop, tablet, and mobile widths, including keyboard interaction and reduced motion.

### Environment

No environment variables are required for current pages.

| Variable              | Default                 | Usage                                                   |
| --------------------- | ----------------------- | ------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | `http://localhost:5000` | Optional base URL in `src/lib/api.ts`; currently unused |

For a future API integration, set this in ignored `.env.local`. Public variables are browser-visible and must never contain secrets. No environment template is committed.

## Structure

```text
src/
  app/                    Routes, layout, global theme, metadata, sitemap, robots
  components/
    layout/               Navbar and footer
    ui/                   Shared presentation, motion, and session announcement
    home/                 Homepage sections and most homepage content arrays
    about/                Competition explanation and journey
    team-registration/    Participation guidance and rules
    committee-recruitment/ Disabled recruitment sections
    judges-investors/     Current judge and contributor cards
  data/                   Judges/contributors and university directory
  types/                  Dataset interfaces
  lib/                    Class-name utility and unused API helper
public/
  images/                 Logos, people, cohorts, sponsors, SDGs, hero
  brochure/               Competition and recruitment PDFs
  docs/                   Final committee selection PDF
  favicon/                Icons and manifest
docs/DEV_WORKFLOW.md       Existing team Git conventions
docs/handover.md          Detailed developer and AI-agent handover
```

## Contributing

Use the content map in [handover.md](docs/handover.md) to locate the change. Reuse shared components, preserve business rules and intentional disabled states, and prefer Tailwind utilities. Frontend work must use the UI UX Pro Max skill when available and include actual UI review. Follow applicable AGENTS.md/session instructions.

Run relevant tests, lint, type checking, and build; report actual results. Format touched files using available Prettier tooling; no Prettier dependency or configuration is committed. Preserve user changes and avoid unrelated edits. Follow the team's workflow for branches and conventional commits; do not push or merge without authorization.

## Deployment and verification

For a Node deployment, run `npm run build`, then `npm start`. No deployment pipeline or hosting configuration is committed. Changing the public domain requires updating root metadata/JSON-LD in `src/app/layout.tsx` and base URLs in `src/app/sitemap.ts` and `src/app/robots.ts`.

During the documentation review on **2026-11-23**, type checking passed. ESLint failed because installed TypeScript was **7.0.2**, while the manifest requests `^5` and the lockfile resolves **5.9.3**. The production build failed fetching Google Fonts in the restricted environment. These observations do not establish that a clean install or deployed site fails. See the handover for details and follow-up guidance.
