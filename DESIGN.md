---
version: alpha
name: Jelly-inspired Workspace — V2 Vivid
description: "A vivid, saturated, soft neo-brutalist, local-first workspace for websites and native apps. Original reconstruction inspired by Jellykit; not extracted CSS."
colors:
  primary: '#171717'
  on-primary: '#FFFFFF'
  canvas: '#FAF9F6'
  surface: '#FFFFFF'
  sidebar: '#F3F1EB'
  ink: '#171717'
  muted: '#57544F'
  border: '#252525'
  subtle-border: '#D8D5CD'
  # Solid, saturated category accents (no pastel ramps).
  red: '#FF3B30'
  yellow: '#FFEA00'
  orange: '#FF7900'
  green: '#00D65A'
  lime: '#B6FF00'
  blue: '#2684FF'
  cyan: '#00D9FF'
  teal: '#00C9A7'
  pink: '#FF3DAA'
  magenta: '#E600E6'
  purple: '#9747FF'
  indigo: '#5146FF'
  accent-ink: '#171717'
  accent-light-ink: '#FFFFFF'
  success: '#17603B'
  danger: '#A52B37'
  focus: '#2456BE'
  dark:
    canvas: '#171717'
    surface: '#222222'
    sidebar: '#1C1C1C'
    ink: '#F7F5EF'
    muted: '#C4C1BA'
    border: '#E8E5DC'
    subtle-border: '#484848'
    primary: '#FFEA00'
    on-primary: '#171717'
    focus: '#00D9FF'
    success: '#00D65A'
    danger: '#FFB7BF'
typography:
  hero:
    fontFamily: 'Space Grotesk, Inter, system-ui, sans-serif'
    fontSize: 64px
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: '-0.045em'
  heading:
    fontFamily: 'Space Grotesk, Inter, system-ui, sans-serif'
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '-0.025em'
  title:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.4
  body:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: 'Inter, system-ui, sans-serif'
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.4
  mono:
    fontFamily: 'JetBrains Mono, ui-monospace, monospace'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.5
  arabic:
    fontFamily: 'Noto Sans Arabic, system-ui, sans-serif'
    fontSize: 15px
    fontWeight: 500
    lineHeight: 1.75
rounded:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  pill: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  3xl: 48px
  4xl: 64px
motion:
  fast:
    duration: 120ms
    timingFunction: ease-out
  normal:
    duration: 180ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '{colors.on-primary}'
    rounded: '{rounded.sm}'
    height: 44px
    padding: 12px
  button-secondary:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.sm}'
    height: 44px
    padding: 12px
  card:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.md}'
    padding: 16px
  featured-card:
    backgroundColor: '{colors.pink}'
    textColor: '{colors.accent-ink}'
    rounded: '{rounded.lg}'
    padding: 24px
  input:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.ink}'
    rounded: '{rounded.sm}'
    height: 44px
    padding: 12px
  sidebar:
    backgroundColor: '{colors.sidebar}'
    textColor: '{colors.ink}'
    width: 248px
  badge:
    backgroundColor: '{colors.yellow}'
    textColor: '{colors.accent-ink}'
    rounded: '{rounded.pill}'
    padding: 8px
---

## Overview

**Implementation contract for coding agents.** Read this entire file before editing or generating UI. Apply the same design language to the entire product, not just the landing page. Adapt the information architecture to the actual product. Preserve working features, business logic, API contracts, authentication, user data, and existing platform architecture. Do not invent usage counts, testimonials, privacy promises, fake buttons, or functionality.

Visual character: playful but serious, clean editorial hierarchy, vivid saturated utility cards, bold ink outlines, restrained offset shadows, functional miniature previews, and a quiet off-white canvas. This is a soft neo-brutalist / bento workspace, not a generic SaaS landing page, not glassmorphism, and not a dashboard full of identical gradient cards.

Evidence and provenance (2026-12-05): the reference https://jellykit.site/ exposes a sidebar, search, dashboard, quick actions, recents, favorites, category groups, featured tool previews, universal file drop, and local-processing claims. https://jellykit.site/settings/ describes light as default and bold borders/colors in dark mode, plus a collapsible sidebar. The exact CSS, fonts, dimensions, and screenshot pixels could not be retrieved in the research environment. The tokens here are **chosen implementation defaults**, not measured original values; the V2 accent palette deliberately prioritizes vivid original hues rather than matching the reference. This system is independently authored. Do not reuse the original logo, brand name, illustrations, text, or proprietary assets. If an actual reference screenshot is supplied later, measure its colors/geometry and revise the tokens consistently rather than claiming exact parity now.

## Colors

**V2 Vivid palette — mandatory:** use bright, saturated, solid hues with a clean neo-brutalist outline. These are deliberate new design choices, not measured Jellykit CSS. They replace the V1 pastel category palette entirely. Do not dilute accents with white, opacity, desaturation, dark overlays, gradients, or automatic pastel Material color schemes. Neon-like here means vibrant digital color, not glowing effects. Preserve neutral canvas and surface for reading-heavy content (roughly 60–80% of visible area); use vivid colors for the remaining purposeful visual hierarchy. The balance may vary by product, not every screen must contain every hue.

| Accent | Hex | Foreground (light AND dark theme) | Example category |
| --- | --- | --- | --- |
| Red | #FF3B30 | #171717 | Recording / video |
| Electric yellow | #FFEA00 | #171717 | Text / notes |
| Vivid orange | #FF7900 | #171717 | Documents / files |
| Green | #00D65A | #171717 | Data / spreadsheets |
| Neon lime | #B6FF00 | #171717 | Utilities |
| Electric blue | #2684FF | #171717 | Development |
| Cyan | #00D9FF | #171717 | Audio / media |
| Turquoise | #00C9A7 | #171717 | Network / connectivity |
| Hot pink | #FF3DAA | #171717 | Images / creativity |
| Magenta | #E600E6 | #171717 | Design / illustration |
| Vivid purple | #9747FF | #FFFFFF | AI / models |
| Indigo | #5146FF | #FFFFFF | Automation |

Choose one stable accent per meaningful category, using only the number the product actually needs. Keep all 12 available as shared tokens. Use full-strength colors on featured cards, icon tiles, selected navigation, or a few important actions. Prefer neutral surfaces for long content, forms, and dense lists. Do not put saturated colors across the entire page or mix several colors in one ordinary card. Use the fixed foreground pairing above for filled cards in BOTH themes, including icons, labels, and descriptions; do not inherit dark-mode body foreground or apply text opacity to those fills. On vivid purple/indigo use white text and verify icon/control contrast. On hover or press, change elevation, outline, and position rather than inventing another shade. If a custom theme is offered, provide the same 12 solid options and validate foreground pairing. Never use category color alone to convey meaning. Separate semantic success/danger/focus from category colors; use text and icons for true statuses. Support light, dark and system theme; default light. Verify WCAG AA contrast for normal text (4.5:1) and relevant non-text controls (3:1) including focus, adjacent surfaces, and interaction states. Keep bold dark outlines on bright cards; use a suitable contrasting outer outline if needed on dark canvas. Avoid glow, gradients, excessive visual noise and washed-out pastel fills.

## Typography

Use the token hierarchy above. Hero size is fluid: clamp(36px, 5vw, 64px). Use 20–28px section titles, 16px card titles, 14px descriptions, 12px metadata. Keep reading lines under ~75 characters. Use weight rather than decorative font effects. Arabic uses Noto Sans Arabic or an equivalent legible local font; do not apply negative tracking to Arabic. Use logical CSS properties and dir=rtl for Arabic. Preserve LTR for code, paths, numbers as appropriate via bidi isolation. On native apps use sp and respect system text scaling. Do not require remote fonts for offline operation: bundle licensed fonts only if needed or fall back to local system fonts.

## Layout

Desktop (>=1200px): sticky 248px sidebar, 60px top bar, main padding 32px, main max-width 1440px. Sidebar has identity, global search trigger, primary routes, category rows with counts when genuine, and bottom settings. Collapse to 64px icon rail with labels via accessible tooltips. Main dashboard starts with a compact status/eyebrow, a large heading and concise supporting text. Use a 7:5 hero split when a useful action belongs beside the introduction; otherwise avoid an oversized hero. Pair this with a genuine upload area, search, new-project action or other primary workflow. Then quick actions, recents/favorites where applicable, and organized sections. Featured grid 2–3 columns with 16px gaps; dense secondary items use 2–4 columns and 12px gaps. Align card edges; vary card spans only for content hierarchy, not decoration. Use CSS Grid minmax(0,1fr) and Flexbox; avoid clipping.

Tablet 768–1199px: collapsed rail or drawer, 24px main padding, 2-column featured grid. Mobile <768px: top bar 56px, 16px padding, single-column hero and featured cards, 2-column quick actions when content fits, one-column dense list at narrow widths. Sidebar becomes accessible drawer; optionally use 3–5 bottom navigation destinations for core app workflows. Respect safe areas and keyboard insets. At 320px no horizontal overflow except explicitly scrollable data/code. Use responsive layouts, not scaled-down desktop screenshots. Keep primary tap targets at least 44 CSS px on web and 48dp on Android; no hover-only functions.

Tool/workflow pages: breadcrumb or back navigation, title and explanation, input and output side by side where space permits, stacked on mobile, clear primary action, inline validation, progress, result, export/copy controls if supported. Settings: grouped sections, descriptive labels and explicit state. Lists: search, sort, filter, empty state. Reuse component families across every route.

## Elevation & Depth

Surface outline 1–1.5px solid ink/subtle border for ordinary cards; featured cards and important controls 2px solid ink. Use a hard 3px 3px 0 ink shadow on selected featured panels and primary actions (maximum 5px offset for hero). Resting dense cards use no shadow. Dark mode uses a softer light-outline offset sparingly. Never stack multiple heavy shadows, blur behind all panels, or use glowing gradients. Hover adds a small lift and slightly longer shadow; pressed returns toward the border/shadow origin. Maintain usable focus outlines independently of elevation.

## Shapes

Cards 12–16px radius, buttons/inputs 8px, small icons on colored 32–40px tiles, category pills fully rounded. Use crisp border lines and deliberate spacing. Icons: consistent outline SVG, 18–24px, 1.75–2px stroke, with accessible labels. Avoid mixed icon families and emoji as a default UI icon set. Previews are small purposeful diagrams or mini interfaces (e.g. actual before/after, code sample, waveform, document); do not add decorative illustration to every dense item.

## Motion & Micro-interaction

Use 120ms feedback, 180ms hover/focus transitions, 220ms drawer transitions. Hover transform translateY(-2px) only on interactive cards; press translate(2px,2px) with reduced offset shadow. No continuous animation for decoration. Use transform/opacity where possible; avoid layout thrashing. Loading indicators, progress bars and skeletons represent real activity. Prefer reduced-motion support: remove translate/scale, smooth scroll and nonessential animation if user requests it. Keyboard focus is never hidden. Accessible dialogs trap and restore focus; Escape closes.

## Voice & Content Strategy

Friendly, concise, practical language. One clear verb in primary controls, short descriptions, meaningful empty states with next action, readable errors with recovery steps. No marketing claims unless verified. Translate interface strings consistently; don't hardcode English. Never imply local-only processing if the workflow actually contacts a server. Do not include ads, sponsors, donations, or irrelevant categories just to imitate the reference.

## Components

- App shell: responsive sidebar, top bar, main landmark, optional bottom navigation. Active item gets solid category accent with the specified foreground and outline; label + icon, not color alone.
- Command palette: Ctrl/Cmd+K (web/desktop), search button on touch devices; keyboard arrows, Enter, Escape, categorized real results, no-results state. Search real routes/tools, not placeholders.
- Hero and action panel: strong editorial heading, brief subtitle, feature-specific primary action. If files are relevant, provide dashed drag/drop region with working file-picker alternative, accepted formats and actual privacy status. Do not add a file drop area to an unrelated app.
- Featured card: 2px outline, 16px radius, solid category accent, upper visual preview, title, concise description and clear action. Ordinary card: neutral surface, icon tile, title, secondary text, optional favorite action separate from main link. Don't nest interactive buttons inside links.
- Category chips and tabs: semantic selection, genuine counts only, scrollable on mobile where necessary, keyboard interaction. Search/filter/sort retain meaningful state.
- Buttons: dark primary, outlined secondary, text/ghost tertiary. Real hover/focus/active/disabled/loading variants. Maintain target size and prevent layout shifts during loading.
- Inputs: label above field, optional help, visible validation, 44px minimum height, accessible keyboard and touch behavior. File upload has type/size checks; never silently upload private files.
- Dialogs, toasts, progress, empty states: accessible dialog focus; meaningful error/retry; persistent important errors; empty recents/favorites with useful CTA. No fake completion.
- Native Android mapping: use existing stack (Compose Material 3, Views, Flutter or React Native). Map dp/sp, shapes, semantic theme tokens and outline strokes; do not migrate frameworks merely for aesthetics. Use native scrolling, system back, edge-to-edge insets, dynamic text, accessibility semantics and platform-safe elevation or custom offset border where appropriate. Preserve navigation and native widgets when they improve usability.
- Web mapping: use existing framework; for new complex apps React + TypeScript with Vite or Next.js is a practical option, not mandatory. Plain HTML/CSS/JS is valid for simpler projects. Centralize CSS variables or Tailwind theme tokens; shadcn/ui can supply accessible primitives but restyle them; Lucide supplies icons; cmdk is optional for command search; CSS transitions are enough for most motion. Use local assets and lazy-load expensive feature modules.

## Do's and Don'ts

**V2 implementation override:** Replace old pastel category tokens at the theme root, update all references, and reuse the exact same accent hex values across web, native Android, desktop, light and dark modes. Do not introduce multiple light/dark shades of each accent as the primary decorative palette. Retain neutral and semantic status tokens for functional accessibility. If the framework automatically changes accent colors, explicitly override component colors with these tokens. Confirm that chosen foreground colors remain opaque and contrast-compliant in each rendered component.

**Required agent workflow:** (1) inspect existing screens, routes, stack, theme and features; (2) map semantic tokens once at root; (3) implement reusable components and adapt layouts to real functionality; (4) update every relevant screen without breaking behavior; (5) verify build, tests, keyboard navigation, light/dark, RTL and responsive layouts at 320, 390, 768, 1024, 1440px; (6) capture before/after screenshots if tools permit and compare consistency; (7) report actual changed files, tests, known limitations and any deviations. Do not claim tests were run if they were not. For a live reference comparison, obtain the user-provided screenshot or inspect public computed styles if allowed and available.

**Acceptance checklist:** unified tokens; neutral canvas + intentional vivid solid accents; bold clean outline hierarchy; consistent typography; clear primary action; visible search only if useful; no broken buttons; no fake data; no overlapping text; usable mobile/RTL; contrast and focus; theme persistence where appropriate; no performance regression; no unrelated feature changes.

**Don't:** generic purple gradients; excessive glass blur; every card with the same layout or color; unnecessary large empty areas; random colors per screen; tiny text; animations that slow work; cloned branding or exact copied prose; needless dependency additions; redesign that removes working features.

**Useful public projects (recommended alternatives, not verified Jellykit dependencies):** https://github.com/google-labs-code/design.md (format and validator), https://github.com/shadcn-ui/ui (components), https://github.com/lucide-icons/lucide (icons), https://github.com/tailwindlabs/tailwindcss (CSS utilities), https://github.com/pacocoursey/cmdk (command menu), https://github.com/magicuidesign/magicui (optional effects). Verify compatibility/licenses before adding any dependency. Optional validation: `npx @google/design.md lint DESIGN.md`.
