# Project memory

## Product intent & audience

- Personal ePortfolio (course-style) for a Cyber Security student at York University targeting co-op/early-career roles; audience includes potential employers, co-op coordinators, and general viewers tracking the student's development.
- Site showcases: homepage intro, About (Who I Am / What I Do), Education, Work Portfolio (e.g., P-Card Report Automation), Projects (e.g., Student Database System), Artifacts & Reflections (4 artifacts: "Belonging Is Not a Gift", "Why Me?" video, About Me Reflection, SMART Goals), and Goals pages.
- Content includes reflective writing (reflections, critiques, values statements) — user supplies exact wording for additions; assistant must insert verbatim.

## Brand personality & voice

- Professional, grounded, reflective; emphasizes privacy, trust, dignity, freedom, GRC, and responsible system-building.
- First-person reflective tone throughout (e.g., "What I Learned", "Reflection and Critique" subsections).

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS, Lucide React icons; `@/` alias → `src/`.
- Dark tech aesthetic with emerald theme accent — preserve existing design, layout, typography, colours, animations, navigation, responsive behaviour.
- Custom text-selection styling uses the theme colour (emerald) with dark text for contrast/visibility, replacing default blue highlight.
- Architecture: section components in `src/components/` paired with data files in `src/data/` (e.g., `WorkPortfolio.tsx` + `workPortfolio.ts`, `Projects.tsx` + `portfolio.ts`, `Artifacts.tsx` + `journey.ts`). Data-driven cards support optional fields for new subsections.
- Prefer extending existing shared section patterns and card components over new components or duplicate sections.

## Decisions, constraints & rationale

- User policy for edits: additive-only, in-place changes; never redesign, remove/shorten content, invent experiences, change icons/styling, or add unrelated packages.
- Established pattern: new reflective subsections ("What I Would Improve", "Reflection and Critique", "How It Connects to My Goals", "Emotional Intelligence Reflection") appended after existing "What I Learned"/reflection content within the same section, reusing existing heading/spacing/border/animation styles.
- Homepage intro added under hero; About additions appended to existing two-column sections; Emotional Intelligence Reflection added to Goals page (not a separate page).
- About page now has two intro paragraphs above the two-card layout; on the right card, vision statement separated under new "My Vision as an Engineer" heading (styled like "What I Do"), placed below unchanged Career Goals heading/paragraph within the same card; vision appears only once.
- Education facts on record: BSc (Honours) Cyber Security, Lassonde School of Engineering, York University, expected June 2028; Tendenda Via Scholar.
- Typecheck/lint/build verified passing after the About + selection-colour update.

## Open questions & assumptions

- Exact spelling "Tendenda Via Scholar" still needs confirmation (from user's "tentenda via scholar").
- Education details inferred/assembled — user should verify.
- Work experience references (OPS co-op, supervisor "Maggie", coworker departure) come from user-provided reflection text — treat as user-verified facts, do not alter.
- Verify rendering of new subsections across sections on next pass; further content additions may follow in future turns.