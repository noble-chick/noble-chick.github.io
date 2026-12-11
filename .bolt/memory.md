# Project memory

## Product intent & audience

- Personal ePortfolio (course-style) for a Cyber Security student at York University targeting co-op/early-career roles; audience includes potential employers, co-op coordinators, and general viewers tracking the student's development.
- Site showcases: homepage intro, About (Who I Am / What I Do), Education, Work Portfolio (e.g., P-Card Report Automation), Projects (e.g., Student Database System), Artifacts & Reflections (4 artifacts: "Belonging Is Not a Gift", "Why Me?" video, About Me Reflection, SMART Goals), and Goals pages.
- Content includes reflective writing (reflections, critiques, values statements) — user supplies exact wording; assistant must insert verbatim.

## Brand personality & voice

- Professional, grounded, reflective; emphasizes privacy, trust, dignity, freedom, GRC, and responsible system-building.
- First-person reflective tone throughout (e.g., "What I Learned", "Reflection and Critique" subsections).

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` alias → `src/`.
- Dark tech aesthetic with emerald theme accent — preserve existing design, layout, typography, colours, animations, navigation, responsive behaviour.
- Custom text-selection styling uses the theme colour (emerald) with dark text for contrast.
- Architecture: section components in `src/components/` paired with data files in `src/data/` (e.g., `WorkPortfolio.tsx` + `workPortfolio.ts`, `Projects.tsx` + `portfolio.ts`, `Artifacts.tsx` + `journey.ts`). Data-driven cards support optional fields.
- Prefer extending existing shared section patterns and card components over new components or duplicate sections.
- Reflection boxes should not carry excessive inner/outer horizontal margins; text uses full available width where appropriate.
- Expandable card pattern (established): cards collapsed by default showing image, title, and competency tags/identifying info only; click toggles expansion to reveal full content, links, and media. Multiple cards can be expanded independently; expanded card click collapses again. Accessible expand/collapse controls in card headers. Applied consistently to Work Portfolio (What I did / Result / What I learned) and Artifacts & Reflections (What I made / What I learned / How It Connects to My Goals + links/media). Projects and other sections remain non-collapsible.

## Decisions, constraints & rationale

- User policy for edits: additive-only, in-place changes; never redesign, remove/shorten content, invent experiences, change icons/styling, or add unrelated packages.
- Reflective subsections are appended after existing "What I Learned"/reflection content, reusing existing heading/spacing/border/animation styles.
- Emotional Intelligence Reflection was moved from the Goals page to directly below the three Work Portfolio cards (tightened spacing, full-width text); Goals page no longer hosts it.
- About page has two intro paragraphs above the two-card layout; vision statement sits under "My Vision as an Engineer" heading in the right card below Career Goals, appearing only once.
- Education facts on record: BSc (Honours) Cyber Security, Lassonde School of Engineering, York University, expected June 2028; Tendenda Via Scholar.
- Fixed missing `aboutParagraphs` export that broke the Photography page (component imported it but the data export was absent).
- Subpage/collapsible restructuring idea was raised earlier but only the expandable-card interaction (Work Portfolio + Artifacts & Reflections) has been implemented; broader page restructuring still awaits user direction.
- Terminology: coworker reflection references to "Maggie" replaced with "my manager" for better flow — treat supervisor references as role-based wording going forward.
- Typecheck/lint/build verified passing after expandable-card update.

## Open questions & assumptions

- Exact spelling "Tendenda Via Scholar" still needs confirmation.
- Education details inferred/assembled — user should verify.
- Work experience references (OPS co-op, manager role, coworker departure) come from user-provided reflection text — treat as user-verified facts, do not alter.
- Pending decision: broader restructure into subpages and/or page-level collapsible sections — do not implement until user confirms scope.