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
- Reflection boxes should use full available text width where appropriate (no excess inner/outer horizontal margins).
- Single-line treatment (no wrapping even with space available) applied via narrow no-wrap rules only to user-named lines: About ("Curious about systems. Careful with information."), Education (academic path line), Skills description ("Technologies I have studied…"), Artifacts & Reflections description ("Creative and professional work…"), Photography (interests line, incl. "Outside school and work, I enjoy reading…"), Contact (open-to-conversations line). Do not generalize this no-wrap pattern to other text.

## Decisions, constraints & rationale

- User policy for edits: additive-only, in-place changes; never redesign, remove/shorten content, invent experiences, change icons/styling, or add unrelated packages. Latest edit explicitly: "same one line fix nothing ELSE".
- Reflective subsections are appended after existing reflection content within a section, reusing existing heading/spacing/border/animation styles.
- Emotional Intelligence Reflection sits directly below the three Work Portfolio cards; Goals page no longer hosts it.
- Work Portfolio spacing: Business Finance co-op section margins and closing reflection right-side margins matched to the Emotional Intelligence box for even structure.
- About page: two intro paragraphs above the two-card layout; vision statement under "My Vision as an Engineer" in the right card below Career Goals, appearing only once.
- Education facts on record: BSc (Honours) Cyber Security, Lassonde School of Engineering, York University, expected June 2028; Tendenda Via Scholar.
- Fixed missing `aboutParagraphs` export that broke the Photography page.
- Work experience org structure: "Infrastructure Technology and Operations Division (ITOD)" precedes "Justice and Public Safety Solutions Division (JPSSD)". Supervisor referenced only as "my manager" — never by name.
- A pre-existing goal category type mismatch was corrected solely so verification passes; unrelated to layout work.
- Subpage/collapsible restructuring discussed (both feasible) but NOT implemented — awaiting user direction.
- Typecheck/lint/build verified passing after the latest changes.

## Open questions & assumptions

- Exact spelling "Tendenda Via Scholar" still needs confirmation.
- Education details inferred/assembled — user should verify.
- Work experience references (OPS co-op, ITOD/JPSSD divisions, coworker departure) are user-provided facts — treat as verified, do not alter; supervisor referenced only as "my manager".
- Pending decision: whether to restructure site into subpages and/or add collapsible sections — do not implement until user confirms scope.