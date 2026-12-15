# Design system: irfansifat.xyz

Source of truth for the portfolio's look. Built with the UI/UX Pro Max skill (product: Portfolio/Personal + Developer Tool; style: Bento Grid + Modern Dark; palette: "code dark + run green").

## Audience
**Recruiters and hiring managers** (decided 2026-12-16). Every section should help them decide to download the CV or get in touch about a Tech Lead role. No freelance/"hire me for a project" framing.

## Direction
- **Bento grid** layout: tiles of varied size (`.tile`), rounded 24px, subtle border, soft hover lift. Tiles are translucent with **no backdrop blur**, so the dot grid shows faintly through them.
- **Developer feel:** JetBrains Mono for labels, meta and the terminal; Inter for everything else.
- **Rhythm:** tiles for hero, strengths, skills, case studies and contact; plain divided rows for Experience and "More projects" so the page isn't all cards.
- **Signature element:** the agent terminal (plays once, then a Replay button; never loops) in the hero (`AgentTerminal.vue`, lines in `agentSession` in `src/data/portfolio.js`).
- Dark slate is the default (no pure black); full light theme via `html.light`.

## Tokens (`src/assets/main.css`)
| Token | Dark | Light | Use |
|---|---|---|---|
| `bg` | #0b1120 | #f1f5f9 | page |
| `surface` | #111a2e | #ffffff | tiles |
| `fg` | #f8fafc | #0f172a | headings; `fg/5–15` for borders and tints |
| `body` | #cbd5e1 | #334155 | body text |
| `muted` | #94a3b8 | #475569 | secondary text |
| `subtle` | #64748b | #64748b | captions, meta |
| `accent` | #22c55e | #15803d | CTAs, highlights |
| `accent-2` | #38bdf8 | #0369a1 | gradient partner, secondary highlights |
| `on-accent` | #052e16 | #ffffff | text on accent |

## Components
- `.tile` (+ `.tile-hover` for interactive tiles), `.label` (mono eyebrow), `.btn-primary`, `.btn-ghost`, `.text-gradient`, `.bg-grid` (unused; the page background is `DotGrid.vue`).
- Section headings: `<SectionHeading index="0N" eyebrow=… title=… />`, numbered in page order.

## Motion
- **Hero:** tiles rise in on load (`.rise` + `--i` delay); stats count up (`CountUp.vue`).
- **Scroll:** `v-reveal` fades sections in; `v-reveal.stagger` cascades a list's children (45ms apart).
- **Hover:** `v-spotlight` cursor glow on interactive tiles (mouse only); icons tilt; arrows nudge (`.nudge`, `.nudge-up`, `.nudge-down`).
- **Cursor:** `DotGrid.vue`, a fixed canvas behind the whole page (mounted in `App.vue`). **No grid at rest**: accent dots appear only around the pointer, push gently away and fade out. Mouse only; nothing drawn on touch or reduced motion. Runs only while dots move. (Rejected: a custom cursor follower, too common; a permanent page-wide grid, too busy.)
- **Progress:** thin gradient bar at the top shows reading progress.
- All of it is off under `prefers-reduced-motion`. Keep new motion purposeful and under ~700ms.

## Rules
- Only token colors in components (no raw `zinc-*`, `white`, hex), except the terminal's window dots.
- SVG icons only (no emoji as icons); 24px viewBox, stroke 1.6–2.
- Touch targets ≥ 44px (`min-h-11`, `h-11 w-11`); visible `:focus-visible` ring (global).
- Motion: 150–300ms UI transitions, `--ease-out-expo` for reveals; everything disabled under `prefers-reduced-motion`.
- No self-rated skill percentages and no "current vs. old" highlighting; skills are equal tags, strongest first per group.
- Never hide above-the-fold content behind scroll animations (hero has no `v-reveal`).
- Light mode text contrast ≥ 4.5:1 (accent is green-700 in light mode for this reason).
