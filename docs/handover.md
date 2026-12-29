# Hult Prize CU: developer and AI-agent handover

Last updated: **2026-12-18**. Initial source baseline: `e4dd22c` (`Improve SEO, add favicon and structured data`). See the latest dated update below for current changes and verification limits. This describes inspected source and local checks, not independently verified production behavior.

## Current release snapshot (2026-12-18)

- Team Registration includes the Google Form, rules reminder, brochure download, compact two-line deadline notice (5 January 2027), reveal animation and MAR modal containing the supplied point 6 awards/caps. A prominent ₹300 per team fee is the main focus of the left branding panel; payment details are provided inside the Google Form. Homepage and registration hero calls to action guide users to this flow.
- Phase 2 is active; Phase 3 is upcoming on 30 January 2027 and Phase 4 on 31 January 2027. `src/data/competition-schedule.ts` keeps dates consistent across timeline, announcements, opening notice and registration. Status changes remain manual.
- The first-session notice announces registration opening and links to `/team-registration`. Latest Updates replaces committee selection with registration and both January events.
- The co-organizer section sits before Technical Sponsors. Final approved direction: light blush/white/blue gradient, asymmetric heading and joined white logo panel for IIC-CU and IEEE IMS Society, using `/images/organizers/` assets. This supersedes earlier dark-background/card-layout notes.
- Navbar LinkedIn is commented out for desktop and mobile, preserving its code. Footer LinkedIn remains available.
- Pre-commit review covered all staged/unstaged/untracked project changes and the earlier local registration commit `7251876`. TypeScript, Prettier checks for all changed source/docs and `git diff --check` passed. Browser verification from this chat is recorded below, including final light-palette review. Lint remains blocked by installed TypeScript 7 incompatibility; the production build remains blocked fetching Google Fonts. No new automated test code or dependencies were introduced.

## Start here

This is the University of Calcutta Hult Prize OnCampus **2026–27** public website. It is a content-focused Next.js frontend: routes compose sections; content comes from local arrays and JSX. Use this document to find the relevant files without rereading the entire repository. Read affected source before editing, and treat newer source and current user instructions as authoritative.

Read [README.md](../README.md) for setup and [DEV_WORKFLOW.md](DEV_WORKFLOW.md) for the team's Git workflow. Begin with `git status --short` and preserve existing changes. No local AGENTS.md file was found during this review; the user supplied project rules in the session, summarized below.

### Project rules for future work

- Inspect affected architecture, preserve business logic, reuse components/utilities, avoid unrelated edits and unnecessary dependencies.
- Use **UI UX Pro Max** for frontend/UI work when available. Preserve the brand, use Tailwind first, support desktop/tablet/mobile and accessibility, and review the actual running UI before completion. Provide loading, empty, error, and success states where needed.
- Ask before creating or modifying automated test code, and write it only after an explicit yes, per `C:/Users/Dell/.codex/test.md`. Existing tests and other checks may run without adding test code. Never delete, skip, or weaken tests to make checks pass.
- Run relevant tests, lint, type checks, and formatting. Report actual results; never weaken tests to make checks pass.
- Explain major modifications first; ask before destructive actions. Do not discard user changes, reset hard, or force-push without permission. Use conventional commits.
- Existing `docs/DEV_WORKFLOW.md` describes personal branches, updating from `main`, and merging completed work. Current user/session branch instructions take precedence. Workflow examples do not independently authorize rebasing shared history, pushing, or merging.

## Repository boundary

The frontend is its own Git repository, `hult-cu-frontend`, with origin `https://github.com/jineasaha/hult-cu-frontend.git`.

The inspected parent workspace also contains a **separate** `hult-cu-backend` repository and `Hult_Prize_UC_Design_System_and_Ground_Rules.md`, plus a palette image and favicon ZIP. These are not included in a fresh frontend clone. Do not assume a monorepo, npm workspace, shared deployment, or working API integration.

The parent design specification calls for a professional international innovation/social-impact identity, with white/charcoal foundations, restrained Hult pink, navy accents, and consistent typography. Its primary pink (`#E6007E`) differs from the implemented global token (`#D6318C`); some components use the former directly. Preserve the implemented theme unless asked to reconcile it.

### Sibling backend scaffold

Read-only inspection of `../hult-cu-backend` found:

- Express **5.2.1**, TypeScript, ESM, `tsx`, dotenv, Helmet, default unrestricted CORS, and JSON body parsing.
- `src/server.ts` defines only `GET /api/health`, returning `{ status: "ok", message: "Hult Prize CU backend is running" }`.
- Server port: `PORT` or `5000`.
- Scripts: `npm run dev` runs `tsx watch src/server.ts`; `npm start` runs `tsx src/server.ts`.
- No database, authentication, application endpoints, test runner, or build script in inspected files.
- No frontend caller currently uses it. The website runs without this server.

The backend was not started or tested during this task. Reinspect its current source before extending it. Restrict CORS as appropriate if adding sensitive endpoints; implement tests for backend behavior changes. Do not modify the sibling repository as an incidental frontend change.

## Stack, configuration, and commands

| Concern         | Current implementation                                                                                            |
| --------------- | ----------------------------------------------------------------------------------------------------------------- |
| Framework       | Next.js 16.3.4 App Router; React/React DOM 19.2.8                                                                 |
| Language        | Strict TypeScript; manifest `^5`, lockfile 5.9.3                                                                  |
| Styling         | Tailwind 4, PostCSS `@tailwindcss/postcss`, CSS-first theme                                                       |
| Motion/icons    | Framer Motion; Lucide React                                                                                       |
| Class utilities | CVA variants, `clsx`, `tailwind-merge`                                                                            |
| Fonts           | Manrope and DM Sans via `next/font/google`                                                                        |
| Imports         | `@/*` resolves to `src/*`                                                                                         |
| Next config     | `next.config.ts` exports an otherwise empty config                                                                |
| Lint            | Flat `eslint.config.mjs`; Next Core Web Vitals and TypeScript rules                                               |
| Install         | npm, lockfile v3; no pinned Node or package-manager version                                                       |
| Node minimum    | Installed Next package declares >=20.9.0                                                                          |
| Tests/CI        | Node built-in announcement regression tests; no general test script, frontend framework, or committed CI workflow |
| Formatting      | No committed Prettier dependency/config; use available tooling                                                    |

From the frontend root:

```bash
npm ci
npm run dev
```

Development URL: [localhost:3000](http://localhost:3000). No backend or environment file is needed. For production, run `npm run build`, then `npm start` after a successful build. No static-export mode is configured. Google Fonts access is needed during font generation.

Standard checks:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

### Environment and API helper

`src/lib/api.ts` reads `NEXT_PUBLIC_API_URL`, defaulting to `http://localhost:5000`. No current source imports/calls its exported `apiFetch`. Set it in ignored `.env.local` only if introducing integration. Public variables are browser-visible and must not contain secrets. There is no environment template.

`apiFetch<T>(endpoint, options)` concatenates base URL and endpoint, adds a JSON content-type header, throws a status-based error for non-OK responses, and parses successful responses as JSON. It has no authentication, retry policy, runtime response validation, or empty-body handling. The generic type is not runtime validation. Establish real API contracts before wiring forms.

`.gitignore` excludes `.env*`, `.next`, `out`, `build`, `node_modules`, `.vercel`, TypeScript build info, generated `next-env.d.ts`, and `.vscode`.

## Architecture and data flow

```text
src/app/layout.tsx
  -> fonts, global CSS, site metadata, Organization/WebSite JSON-LD
  -> Navbar
  -> main containing route children
  -> Footer

src/app/<route>/page.tsx
  -> page metadata and ordered section components
  -> section-local arrays/JSX or src/data datasets
  -> shared presentation components and public assets
```

Pages are server components unless marked otherwise. Interactive sections use client components and local React state/effects. There is no global store, provider layer, authentication context, or persistent application state. Several visual sections are already client components for animation; keep new client boundaries focused.

Assets in `public` use URLs rooted at `/`, without a `public` prefix. Images generally use `next/image`. No remote image host patterns are configured. Existing filenames include spaces and mixed case; preserve exact paths for case-sensitive deployments.

## Route and section map

### Homepage: `src/app/page.tsx`

Sections render in this order, from `src/components/home/`:

| Component                  | Responsibility / anchor                                                            |
| -------------------------- | ---------------------------------------------------------------------------------- |
| `Hero.tsx`                 | Cohort identity, brochure, green pulsing team-registration link, introduction link |
| `UpcomingEventsTicker.tsx` | Announcements, controls, expandable all-announcements view; `#announcements`       |
| `CoOrganizers.tsx`         | IIC-CU and IEEE IMS Society logo panels; `#co-organizers`                          |
| `TechnicalSponsors.tsx`    | Five IEEE sponsor logos; `#technical-sponsors`                                     |
| `AboutHultPrize.tsx`       | Competition introduction; `#about`                                                 |
| `EventTimeline.tsx`        | Five event phases and progress state; `#timeline`                                  |
| `FacultySection.tsx`       | Faculty cards and copy-email feedback; `#faculty`                                  |
| `StudentCommittee.tsx`     | Directorate and student teams; `#student-committee`                                |
| `PreviousCohorts.tsx`      | Nine-image gallery with timer/manual controls; `#cohorts`                          |
| `PartnerWithUs.tsx`        | Sponsorship CTA and contact link; `#partner`                                       |
| `ContactSection.tsx`       | Grouped contacts and copy feedback; `#contact`                                     |

Current announcements: **Team Registration Is Now Open** (featured, links to `/team-registration`, deadline 5 January 2027), **Upcoming: Capacity Building Masterclasses** (30 January 2027), and **Upcoming: On-Campus Pitch Competition** (31 January 2027). Event announcements link to `/#timeline`. The committee-selection announcement has been removed; its PDF remains available for existing uses.

`EventTimeline` accepts `active`, `closed`, `upcoming`, and `tba` statuses. Progress chooses the first active phase, otherwise the last closed phase. It switches layout using a 1024px window-width check. Current phases:

1. Core Committee Recruitment — closed.
2. Team Formation & Registration — active; last date of form submission: 5 January 2027.
3. Capacity Building Masterclasses — upcoming, 30 January 2027.
4. Final Event / On-Campus Pitch Competition — upcoming, 31 January 2027.
5. Regional & Global Steering — TBA.

Published dates are shared in `src/data/competition-schedule.ts` and rendered with semantic `<time>` elements in the timeline, registration section and opening notice. Status transitions remain manual; no API or clock automatically changes phases or closes the external form.

### About: `src/app/about/page.tsx`

`AboutMotion` injects route-specific animation CSS. Visible order from `src/components/about/`: `AboutHero`, `WhatIsHultPrize`, `SdgImpact`, `PrizeSection`, `OnCampusSection`, `BeyondCompetition`, `EvaluationCriteria`, `JourneySection`, `AboutClosing`.

The filename is **`WhatisHultPrize.tsx`**, while its export is **`WhatIsHultPrize`**. Preserve import casing. `SdgImpact` owns SDG copy and uses local SDG images. `JourneySection` highlights the card nearest the viewport center during its nine-step journey. Prize, evaluation, and progression copy is local editorial content; confirm substantive changes with organizers.

### Team registration: `src/app/team-registration/page.tsx`

Visible order from `src/components/team-registration/`: `Hero`, `BeforeYouRegister`, `BuildYourTeam`, `EvaluationAndConduct`, `ParticipationCompliance`, `WhatYouNeedToDo`, `RegisterYourTeams`, `CompetitionUpdatesAgreement`. The earlier ShapeAndProtect and PrepareAndPitch components remain in source but are no longer mounted after upstream commit `037c1aa`.

This page provides guidance and an external Google Form registration link at `https://forms.gle/ucebvgJPFTgdE3JGA`. It does not store applications or agreements, call an API, or validate submissions itself. `BeforeYouRegister` contains cohort-specific eligibility content, including the February 28, 2027 age cutoff. These are published text, not verified backend rules.

Anchors: `#before-you-register`, `#build-your-team`, `#evaluation-conduct`, `#participation-compliance`, `#confidentiality`, `#register-your-teams`, `#competition-updates-agreement`. The hero's “Register your teams now” link targets `#register-your-teams`; existing global smooth scrolling respects reduced-motion preferences.

### Judges and investors: `src/app/judges-investors/page.tsx`

`JudgesInvestorsHero`, `MysteryJudges`, and `PeopleSection` render `currentJudges` and `people` from `src/data/judges-investors.ts`.

Types in `src/types/judges-investors.ts`:

- `Person`: `id`, `name`, `role`, `organization`, `education: string[]`, `image`, `linkedin`.
- `CurrentJudge`: `id`, `revealed`, `name`, `role`, `organization`, `image`.

Three current judges have `revealed: false` and empty identity fields. `MysteryJudges` branches on the flag; an empty judges array renders no section. To reveal someone, supply approved identity/image fields and set `revealed: true`. Do not invent or prematurely publish identities.

`PeopleSection` conditionally displays biography details and LinkedIn links. Keep IDs unique and asset paths valid.

### University network: `src/app/university-network/page.tsx`

Imports `campuses` and `districts` from `src/data/university-network.ts`. It renders `#campuses` and `#colleges`. Helpers `DirectoryHeading`, `CampusRow`, `DistrictDirectory`, and `CollegeRow` live in the page file. College counts derive from array lengths. There is no search/filter, external fetch, or database.

Types in `src/types/university-network.ts`: `Campus { name; commonlyKnownAs? }` and `District { name; colleges: string[] }`. Update the dataset instead of duplicating content in markup.

### Committee recruitment: intentionally disabled

`src/app/committee-recruitment/page.tsx` sets `RECRUITMENT_PAGE_ENABLED = false` and calls `notFound()`.

Retained sections: `HeroSection`, `WhyJoinSection`, `WhoAreWeLookingForSection`, `CommitteeRolesSection`, `WhatWillYouDoSection`, `ImportantDetailsSection`, `BeforeYouApplySection`, `ContactSection`.

Navbar recruitment navigation is commented out and the route is omitted from the sitemap. The active announcement says team registration is now open, with the 5 January 2027 deadline. **The footer now links to available public pages and does not link to the disabled route.** Reopening recruitment needs organizer authorization and review of the flag, navigation/footer, metadata, timeline, announcements, brochures, and real application destination. `BeforeYouApplySection` renders a disabled Applications closed button; the retained hero links to the final committee PDF.

### Other routes

- `src/app/not-found.tsx`: custom 404 with home/about links; used for disabled recruitment too.
- `src/app/sitemap.ts`: `/sitemap.xml`, listing the five public content routes.
- `src/app/robots.ts`: `/robots.txt`, allows all agents and links to the sitemap.
- No `route.ts` API handlers, middleware, authentication routes, or dashboard found.

## Shared UI, theme, and interactions

Paths in this table are relative to `src/`.

| File                                  | Contract / behavior                                                                                      |
| ------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `components/ui/Container.tsx`         | Centered responsive wrapper, default max width 1400px; accepts className                                 |
| `components/ui/Section.tsx`           | Semantic section, responsive spacing, optional ID/class                                                  |
| `components/ui/SectionHeading.tsx`    | Eyebrow, string title/description, left/center alignment                                                 |
| `components/ui/Badge.tsx`             | Small branded label                                                                                      |
| `components/ui/Button.tsx`            | href selects Next Link; otherwise native button; variants primary/secondary/outline/dark; sizes sm/md/lg |
| `components/ui/Reveal.tsx`            | Once-in-view motion; configurable delay/duration/y; honors reduced motion                                |
| `lib/utils.ts`                        | cn combines clsx and twMerge                                                                             |
| `components/ui/AnnouncementModal.tsx` | Active session announcement mounted by root layout                                                       |

`src/app/globals.css` owns CSS variables and Tailwind v4 `@theme inline`. Reuse utilities such as `bg-hult-pink`, `text-charcoal`, `bg-navy`, `font-display`, and `font-body`. Core implemented tokens include pink `#D6318C`, charcoal `#0F0F0F`, navy `#0B1F3A`, and white. Sections also contain literal colors, gradients, SVG artwork, and inline styles. Avoid changing those during unrelated work. There is no Tailwind config file; do not assume Tailwind v3 configuration.

`Navbar.tsx` is a fixed frosted header with pathname-based active states and animated full-screen mobile navigation. On the homepage, section links use custom centered smooth scrolling; other pages navigate to `/#...`. Preserve IDs and account for the fixed header. Social URLs are duplicated in navbar and footer.

Contacts use local state for copy feedback. Faculty email copying includes a textarea/execCommand fallback; other contact handlers log clipboard errors. Galleries/tickers manage local timers. Reduced-motion support exists in global CSS, Reveal, and selected components; verify JavaScript motion and scrolling separately.

`AnnouncementModal` is mounted in the root layout and uses a native HTML dialog for modal focus handling, background isolation, and Escape dismissal. It opens after hydration once per tab session, using `sessionStorage` key `hult-cu-team-registration-announcement`; reloads and internal navigation do not reopen it. When storage is blocked it still opens and closes, but cannot remember a visit across reloads. Opening locks body scrolling; close/unmount restores the prior overflow value. Opening is deferred and canceled on cleanup for React Strict Mode.

The current notice says registration is tentatively scheduled for the first week of December, encourages team/idea preparation, and states that all registrations must go through the official Hult Prize website. The main action is **Team registration guide** (`/team-registration`); the secondary is **About Hult Prize** (`/about`). These are informational destinations, not an open application portal. Update the copy and obtain the approved official registration URL when the portal opens. Change the storage key intentionally if a future notice must be shown again within existing sessions.

Regression checks: `node --test tests/project-review.test.mjs`. Six dependency-free Node tests use Next's bundled SWC and a lifecycle harness to cover first/repeat sessions, unavailable storage, cleanup, action destinations/closure, scroll restoration, and copy. Browser checks complement this harness for real dialog and responsive behavior.

## Content ownership and common updates

Paths below are relative to `src/`.

| Change                | Start here                                                      | Related checks                                               |
| --------------------- | --------------------------------------------------------------- | ------------------------------------------------------------ |
| Announcements         | `components/home/UpcomingEventsTicker.tsx`, announcements array | Valid href/PDF, expansion, nonempty array                    |
| Timeline              | `components/home/EventTimeline.tsx`, phases array               | Progress, mobile/desktop, announcement consistency           |
| Directorate/committee | `components/home/StudentCommittee.tsx`, directorate/teams       | Images, role/department, contact copies, final PDF           |
| Faculty               | `components/home/FacultySection.tsx`, faculties                 | Photos, approved emails, clipboard feedback                  |
| Organizer contacts    | `components/home/ContactSection.tsx`, contactGroups             | Separate recruitment contacts need review too                |
| Technical sponsors    | `components/home/TechnicalSponsors.tsx`, technicalSponsors      | Logo paths and optional href                                 |
| Sponsorship enquiries | `components/home/PartnerWithUs.tsx`                             | Uses the existing contact section; no form portal configured |
| Gallery               | `components/home/PreviousCohorts.tsx`, cohortImages             | Alt text, timer, controls, initial index                     |
| Judges/contributors   | `data/judges-investors.ts`, matching types                      | Approval, reveal flag, unique IDs, photos/links              |
| Campuses/colleges     | `data/university-network.ts`                                    | Names, district grouping, duplicates                         |
| Eligibility/rules     | Relevant `components/team-registration/` section                | Organizer approval, brochure and cohort dates                |
| Recruitment           | `app/committee-recruitment/page.tsx` and components             | Flag, closed action, links, sitemap, copy                    |
| Competition copy      | Relevant `components/about/` section                            | Homepage overview and brochure consistency                   |
| Navigation/socials    | `components/layout/Navbar.tsx`, `Footer.tsx`                    | Mobile/desktop, cross-route anchors, disabled route          |
| Theme/fonts           | `app/globals.css`, `app/layout.tsx`                             | Existing literal colors, visual review, font download        |
| Domain/SEO            | Layout, sitemap, robots, route metadata                         | Canonicals, Open Graph, JSON-LD IDs, verification            |

### Public assets

- `public/brochure/official-brochure.pdf`: homepage and team-registration download.
- `public/brochure/Committee Recruitment Brochure.pdf`: retained recruitment download.
- `public/brochure/Student_coordinator_Recrutiment_Brochure.pdf`: additional asset; preserve filename spelling.
- `public/docs/Final_Committee_List.pdf`: selection list linked in announcements and recruitment hero.
- `public/images/`: logos, faculty, directorate, committee, cohorts, sponsors, judges-investors, sdgs, default, and cuHero.webp.
- `public/favicon/`: favicon variants, touch/Android icons, site.webmanifest; `src/app/icon.png` also exists.
- Starter SVGs remain in public; check usage before deleting assets.

PDF contents were not reviewed or independently verified during this task.

## SEO and deployment

`app/layout.tsx` sets metadataBase to `https://hult-cu.vercel.app`, default/title-template metadata, description, Google verification, icons, manifest, and Open Graph defaults. Organization/WebSite JSON-LD escapes less-than characters. Public subpages define metadata/canonicals; home uses root defaults. Sitemap and robots have separate hardcoded base URL copies.

No deployment workflow, vercel.json, Docker configuration, or hosting credentials are committed. The hostname suggests Vercel usage but does not establish project access, production branch, or environment settings. Confirm these when deploying. A domain change requires reviewing all three base URL locations and route metadata.

## Known gaps and maintenance risks

These are source observations, not fixes authorized by this documentation task.

1. **Registration uses an external Google Form.** The website does not process submissions. Sponsorship uses the contact section; committee applications are closed and disabled. The opening notice now states that registration is open, shows the submission deadline and links to the Team Registration page.
2. **Recruitment stays disabled.** Public footer navigation excludes this route; do not remove its feature gate incidentally.
3. **Announcement fallback fixed.** The fallback now targets the existing student committee section; the PDF action is unchanged.
4. **Gallery timer differs from its comment.** PreviousCohorts schedules one timeout from an effect with an empty dependency array. Automatic advancement does not schedule the next timeout; manual controls reset it. Review this if asked to fix continuous autoplay. Initial index is 4, so shrinking below five images also needs an index change.
5. **Ticker assumes a nonempty list.** It indexes the current announcement and uses modulo by length. Add an empty state before supporting zero announcements.
6. **Repeated content is not centralized.** Cohort labels, contacts, social links, brand literals, and domains appear in multiple places.
7. **Nested main landmarks exist.** About, judges/investors, university network, and 404 include main inside the root layout's main. Review during accessibility work.
8. **Interactions need accessibility review.** Test focus management, Escape behavior, keyboard access, clipboard failures, and reduced-motion behavior; no automated accessibility suite exists.
9. **Local dependencies drifted.** Installed TypeScript differs from the locked frontend version; see checks below.
10. **Competition facts need organizer confirmation.** Names, affiliations, eligibility, prizes, and progression are editorial copy, not externally verified facts from this review.

## Verification during the initial documentation review

The initial documentation task changed only README.md and handover.md. That initial review changed no runtime code, backend code, or dependencies; the later announcement update is described above. No automated test code was added for this documentation-only task.

| Check              | Observed result on 2026-11-23                                                       |
| ------------------ | ----------------------------------------------------------------------------------- |
| `npx tsc --noEmit` | Passed, exit 0, using existing local dependencies                                   |
| `npm run lint`     | Failed before source linting: typescript-eslint does not support TS 7.0             |
| `npm run build`    | Failed fetching DM Sans and Manrope from Google Fonts in the restricted environment |
| Application tests  | Not run; no configured runner or test script                                        |
| Browser/UI review  | Not performed; no UI changes                                                        |

Local runtime: Node 26.5.0/npm 11.6.2. The lockfile resolves TypeScript 5.9.3, while installed node_modules reported 7.0.2. A dependency-repair task should restore the locked install with npm ci and rerun checks before proposing version changes. Dependencies were not reinstalled here. Working font access is needed for the build; self-hosting fonts would be a separate implementation decision.

## Future task checklist

1. Read current instructions, this handover, and affected source; inspect Git status.
2. Identify the route, data owner, business constraints, and intentional disabled states.
3. Implement only the requested scope, preserving user changes and shared contracts.
4. Ask before adding or modifying automated test code; proceed only after an explicit yes. Run relevant existing checks without weakening coverage.
5. Format touched files and run relevant tests, lint, type checking, and build. UI changes require actual responsive and interaction review.
6. Update this handover/README when architecture, commands, configuration, content ownership, flags, or known issues change. Date check results and remove resolved issues.
7. Report changed files, actual results, blockers, and risks. Commit, push, merge, or deploy only within authorized scope.

## Registration announcement update (2026-11-23)

The root layout now mounts the registration announcement. The modal uses a native dialog, session storage, scroll restoration, the tentative December message, and guide/About links. Committee recruitment remains disabled. No dependencies or backend functionality changed.

Validation: six Node regression tests passed, TypeScript passed, and browser review covered desktop, tablet (768px), mobile (390px), and a scrollable small-screen layout (320px). Both buttons reached the intended pages, reloads did not repeat the notice, and Escape closed it and restored scrolling. Lint still fails before inspecting source because installed TypeScript 7 is unsupported by typescript-eslint. The production build was also rerun and failed fetching DM Sans and Manrope from Google Fonts in the restricted environment. Formatting and diff whitespace checks passed. The regression harness tests lifecycle handlers, not browser-native focus semantics; browser checks complement it.

## Horizontal actions and link audit (2026-11-23)

Popup buttons now use two equal-width columns at every breakpoint, allowing labels to wrap on narrow screens. Footer navigation includes all public content pages, excludes disabled recruitment, and uses the corrected Sponsors label. The announcement fallback points to /#student-committee. Retained recruitment content uses a disabled button and closed copy. Unused commented sponsorship form markup was removed; enquiries still use the existing contact section.

See [project review](REVIEW_ACTIONS.md). Repeat the audit using `node scripts/audit-links.mjs`; run all eight regression checks with `node --test tests/project-review.test.mjs`. The scanner follows static imports, validates literal destinations/anchors/assets, and ignores comments; dynamically constructed URLs need browser checks. No missing static local destinations/assets remained across 64 source files. Social links could not be independently verified and were retained. Public-page browser checks found no duplicate DOM IDs.

The same audit corrected two broken Android icon URLs in public/favicon/site.webmanifest; both now point into /favicon/. Metadata and manifest icon destinations are included in the asset check.

## Project sweep (2026-11-23)

Current decisions, security/dependency findings, fixes and verification limits are in [REVIEW_ACTIONS.md](REVIEW_ACTIONS.md). That file supersedes historical verification/tooling notes above. This handover now lives in docs/. Earlier scripts/audit-links.mjs, LINK_AUDIT.md and announcement/project-links test files are absent in the current workspace; do not assume they exist from historical notes. Current regression command: `node --test tests/project-review.test.mjs` (eight tests).

The gallery's old single-timeout bug is fixed; it now reschedules continuously every three seconds. At the user's request, gallery autoplay is always enabled and there is no pause/resume control; global reduced-motion transition styles remain. Empty/singleton ticker behavior and collapsed panel focusability are fixed. The mobile menu handles focus, Escape, scroll restoration and desktop resizing. Child pages no longer add nested main landmarks. Global Tailwind utility overrides were removed. The sibling backend was inspected without implementation changes; no clean dependency audit or production build can be claimed in this environment.

## Team registration calls to action (2026-12-10)

- Added `RegisterYourTeams.tsx` after Participation & Competition Integrity and before Competition Updates. It contains a bold requirement to read all rules and meet eligibility/participation criteria, a prominent Google Form button opening in a new tab, and VIEW MAR POINTS.
- The MAR points button opens a native `<dialog>` with an accessible title, visible keyboard focus, native focus containment/Escape dismissal, a close button, constrained viewport height, and body scroll locking/restoration on close or unmount. The modal now shows Table II, point 6 from the organiser-supplied MAR PDF: representing CU in competitive events (debate, quiz, hackathons, games and sports), role Participant. District awards 7 points per event/entity with a course cap of 14; state 10/20; national 15/30; international 20/40. Caps apply during the entire course. Other table rows are intentionally excluded.
- Home `Hero.tsx` now links to `/team-registration` between Event Brochure and Explore Hult Prize. Its light-green gradient button has a border pulse, soft glow and repeating shine sweep, disabled for reduced motion.
- Team-registration `Hero.tsx` adds “Register your teams now” linking to `#register-your-teams`. The hero uses a viewport minimum height rather than a fixed height, with wrapping actions and bottom padding to accommodate the additional action on small screens.
- No dependencies, backend logic, test code, commits, or deployments were added. Starting the installed Next.js dev server generated root `AGENTS.md` and `CLAUDE.md`; these are framework-generated agent guidance, not handwritten task changes. Relevant bundled Next.js linking and client-component documentation was read.

Validation on 2026-12-10: `npx tsc --noEmit` passed after runtime edits. `npm run lint` failed before source analysis because typescript-eslint rejects installed TypeScript 7. `npm run build` failed fetching DM Sans and Manrope from Google Fonts. Prettier formatted the changed source files. Actual browser review remains outstanding: the in-app browser could not reach the preview (connection refused/timeout), and native browser selection failed with an expired continuation. Responsive layout, modal interaction/focus restoration, and smooth-scroll behavior require a running-browser check before release. Historical test commands above reference files absent from this checkout; no existing tests were found or executed for this task.

## Registration layout and MAR details follow-up (2026-12-10)

- Read and visually verified the single-page `Introduction_of_Mandatory_Additional_Requirement_Table.pdf` supplied by the user. Point 6 is transcribed into the `marPoints` array and a semantic table in `RegisterYourTeams.tsx`, including the activity description, Participant role, all four awards and course-wide caps. The PDF is source material; it is not copied into public assets.
- Replaced the original plain registration card with a responsive split layout: a maroon gradient panel using the existing `/images/logos/hult-logo.png`, a white rules/actions panel, and a separate MAR information row. The bold eligibility reminder and external Google Form destination are preserved.
- Moved the downloadable Event Brochure link from the registration hero into the registration actions. The hero registration link inherits the former brochure button's pink gradient, hover shine, shadow and rounded design, with a downward arrow and the same `#register-your-teams` destination.
- The homepage registration button now uses a light-green gradient with dark text, an inset highlight, soft glow, pulsing outline and periodic shine. Motion honours reduced-motion preferences; no custom CSS or dependencies were added.
- Browser review succeeded in the in-app browser at desktop 1440px, tablet 768px and mobile 390px widths. Inspected the split/stacked section, homepage button, registration hero and mobile MAR table. Verified the homepage destination, hero anchor (landing below the fixed header with smooth scroll enabled), single relocated brochure link, modal open/close, Escape focus restoration to VIEW MAR POINTS and body-scroll restoration. No horizontal overflow appeared in the measured mobile/tablet layouts. This supersedes the earlier browser-review blocker. The older registration-opens-soon wording was subsequently replaced in the schedule update below.
- TypeScript passed after these edits; Prettier formatting and `git diff --check` passed. Re-ran lint: blocked before source analysis by installed TypeScript 7 incompatibility. Re-ran production build: blocked fetching DM Sans and Manrope from Google Fonts. No test code was added or modified.

## Registration opening and published schedule (2026-12-10)

- Phase 2 is active; the timeline's existing progress calculation advances to its node. Phases 3 and 4 use the new Upcoming display label and show 30 January 2027 and 31 January 2027 respectively. Phase 1 remains closed and Phase 5 remains TBA. The phase layout and progress algorithm are unchanged.
- Added `src/data/competition-schedule.ts` as the shared date source for the timeline, latest announcements, first-visit notice and registration section. The last date of form submission is 28 December 2026, visibly highlighted in both the Phase 2 timeline entry and the registration actions panel. No cutoff time was supplied or invented.
- `AnnouncementModal.tsx` now announces registration opening and includes the deadline. Its primary button says Register your teams now and links to `/team-registration`. Existing once-per-session storage, dismissal, scroll restoration and secondary About action are preserved; users who have already seen the notice in their current tab session will not see it again until a fresh session.
- `UpcomingEventsTicker.tsx` now contains three updates: registration opening, the masterclasses and the pitch competition. The committee-selection update is removed. Optional `actionLabel` lets registration say Register your team and event updates say View timeline in both compact and expanded views. Existing rotation and controls are preserved; rotation naturally runs now that the list has multiple entries.
- Browser review at desktop and mobile widths confirmed the updated notice and registration destination, highlighted deadline in the registration section, active Phase 2, upcoming Phases 3/4 and dates, all three expanded announcements, event links to the timeline, and no repeat notice after reload in the same session. TypeScript, Prettier formatting and diff whitespace checks passed. No automated test code was added or modified, and no existing test files were found in this checkout.

Final check results for this update: `npm run lint` failed before source analysis because typescript-eslint rejects installed TypeScript 7. `npm run build` failed fetching DM Sans and Manrope from Google Fonts. These reproduce the existing environment limitations; no dependencies or font configuration were changed.

## Deadline layout, reveal and co-organizers (2026-12-10)

- Timeline and registration deadline notices now fit their text with `w-fit max-w-full`. The timeline notice retains right alignment on alternating desktop entries; dates use inline-block `<time>` elements to stay together when mobile labels wrap.
- The registration panel now uses the existing `Reveal` component, including its once-in-view fade/slide and reduced-motion handling. The MAR dialog stays outside the animated wrapper; existing modal and form behavior are preserved.
- Commented out only the LinkedIn entry in Navbar's shared `SOCIAL_LINKS` array. Its URL, entry and icon code remain available for restoration. This hides the navbar link on desktop and mobile; the footer link remains unchanged.
- Added `src/components/home/CoOrganizers.tsx` between UpcomingEventsTicker and TechnicalSponsors on the homepage. `#co-organizers` shows IIC-CU and IEEE IMS Society in two white logo panels with maroon/navy accents, organisation names, descriptions and staggered reveals. Panels stack on mobile and share two columns from the md breakpoint. The actual asset directory is plural: `/images/organizers/iic-logo.png` and `/images/organizers/IEEE-IMS.png`. The user-supplied files were reused without editing. Technical sponsors are unchanged.
- Browser review confirmed desktop and mobile co-organizer layouts, both loaded logos, section order, navbar LinkedIn absence including the open mobile menu, registration reveal reaching its visible state, and MAR modal open/close. Desktop measurements confirmed the deadline boxes are narrower than their containers and the timeline notice remains right aligned. The mobile registration layout had no horizontal overflow. A tablet screenshot attempt failed, so no completed tablet visual review is claimed for this update.
- `npx tsc --noEmit`, Prettier formatting and `git diff --check` passed. No test code or dependencies were added. Lint and production build were not repeated for this styling update; their preceding TypeScript 7 and Google Fonts failures are documented above.

## Co-organizer redesign and compact deadline follow-up (2026-12-10)

- Replaced the separate white co-organizer cards with a deep-maroon section, pink heading, subtle background rings and a single framed white logo panel joining IIC-CU and IEEE IMS Society. The section remains before TechnicalSponsors; logos and organisation names are unchanged. Desktop uses an asymmetric heading/panel layout; tablet and mobile stack the composition, with logo columns from sm and stacked logos below sm. Existing Reveal components and reduced-motion handling are retained.
- The previous `w-fit` deadline approach was reported as still full-width in the user's browser. Replaced it in both registration and timeline with a flex wrapper and a compact two-line notice: label above, date below. This no longer depends on `w-fit`. Timeline uses justify-end for right-aligned entries. Published deadline text/date and registration behavior are unchanged.
- Browser review visually confirmed the new co-organizer layout at desktop and mobile widths and both loaded logos. Rendered DOM measurements confirmed registration notice width approximately 204px inside a 565px desktop container and a 292px mobile container, with no mobile horizontal overflow. Timeline notice measured approximately 186px inside 410px at desktop. Later screenshot capture failed, so final deadline verification uses rendered element dimensions rather than a new deadline screenshot. Temporary viewport overrides were reset.
- TypeScript passed; changed source and handover were formatted with Prettier. No test code, dependencies or global CSS were added. Existing lint/build environment blockers documented above were not rerun for this styling-only follow-up.

## Co-organizer light palette adjustment (2026-12-10)

At the user's request, the co-organizer section now uses a light blush-to-white-to-blue gradient with subtle pink lighting and pale decorative rings. Text is navy/maroon with readable gray supporting copy; the joined logo panel uses a light translucent frame and softer shadow. The asymmetric layout, logos, spacing, responsive behavior and reveals are unchanged. This supersedes the dark palette described above.

Final light-palette follow-up validation: the running co-organizer section was visually reviewed in the browser with the approved light gradient and unchanged layout. Formatting and whitespace checks passed. The latest pre-commit TypeScript and formatting checks also passed.

## Registration fee notice (2026-12-10)

`src/components/team-registration/RegisterYourTeams.tsx` now makes **₹300 per team** the main focus of the left maroon branding panel beneath the logos. The registration heading is smaller and the introductory slogan is removed to prioritise the amount. Supporting copy states: Payment is required for team registration. Payment details are provided inside the Google Form.

The right panel retains its original rules heading, bold eligibility reminder, compact deadline, Google Form registration button, brochure download and MAR points action. No payment method, checkout integration or other registration behavior was added. The fee and payment-details location are organiser-supplied information.

Validation: desktop browser visual review confirmed the final left-side placement with 96px amount typography; a 390px rendered-layout check confirmed 72px typography and no horizontal overflow. After the payment note was added, TypeScript (`npx tsc --noEmit`), Prettier checks for both modified files and `git diff --check` all passed. No test code or dependencies were added. Existing lint/build blockers described above were not rerun for this copy/layout change.

## Registration deadline extension (2026-12-18)

Changed the shared registration deadline from 22 December to 28 December 2026 (`2026-12-28`). The timeline, latest registration announcement, opening notice and registration section all consume `competitionSchedule.registrationDeadline`; no component-specific date overrides were required.

Pre-commit validation on 2026-12-18: TypeScript, Prettier checks for the changed schedule/handover and diff whitespace checks passed. Remote main also contains commit `037c1aa`, adding WhatYouNeedToDo and related registration copy; this work is preserved when combining the deadline extension with main. No new test code, dependencies or automatic registration cutoff behavior were introduced.

## Single source for published dates

All rendered competition calendar dates now come from `src/data/competition-schedule.ts`: registration deadline (5 January 2027), masterclasses (30 January 2027), pitch competition (31 January 2027), and age-eligibility cutoff (28 February 2027). The last hardcoded eligibility date in `BeforeYouRegister.tsx` now reads this shared configuration.

Edit only the ISO date passed to `createCompetitionDate`, such as `registrationDeadline: createCompetitionDate("2027-01-05")`. The helper derives both `dateTime` and the display label using en-GB formatting with UTC, preventing label/metadata disagreement or timezone shifts. Existing component imports remain compatible. Cohort labels and copyright years are not event calendar dates. This controls website source, not content inside external Google Forms or downloadable PDFs.

Validation: TypeScript and formatting passed. Direct runtime inspection confirmed every generated label matches its ISO date, and a source scan found no month-name or ISO calendar-date literals outside this file. Local browser verification was attempted but localhost:3000 refused the connection; no rendered-browser check is claimed for this update. No test code or dependencies were added.
