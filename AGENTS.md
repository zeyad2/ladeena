# Ladeena contributor rules

## Log every session

Record all Ladeena work in `E:\projects\malaz-frontend\docs\session-log.md` (the sibling Malaz frontend checkout). Append a dated Ladeena entry with tasks, changes, QA results, outstanding integrations and a senior developer estimate per task and total. Update the entry before handoff. This log is local to Malaz and ignored by its Git settings. Keep it out of this repository. If the checkout moves, locate the existing Malaz log before appending.

## Build from the design

- Review the [Figma file](https://www.figma.com/design/QuoIXKDl0dYw4m8vPCAWTa/Ladeena-Website?node-id=900-55648). Check the design system, both UI languages and the desktop and mobile prototypes. Check the final animation state. The linked hero starts blank.
- Use the existing CSS variables in `app/globals.css` and the component modules. Match actual Figma fills when labels disagree. Keep original artwork in `public/`. Do not ship screenshots or temporary Figma URLs.
- Follow the MKYCOMM App Router structure. Keep page sections under their route's `_components`. Share navigation, reusable sections and primitives in `components/navigation`, `components/sections` and `components/ui`. Prefer server components. Use client boundaries for interactions.
- Keep shared labels and destinations in `components/site.ts`. Support English and Arabic together. Use logical spacing, check RTL icon order, and keep art direction independent from text direction. Replace preview routes as actual pages ship.

## Viewport and interaction checks

- When a section fits one Figma viewport, keep the entire section and its actions visible in one browser viewport. Budget with `svh`, subtract visible chrome once, and shrink spacing and decorative artwork before text. Use flow layout. Never clip content, scale the whole page, or disable zoom to make a test pass.
- Let multi-screen designs such as the mobile footer flow naturally. Overlays may scroll internally on short screens. Check keyboard dismissal, focus return, reduced motion and language changes.
- Update `tests/shell.spec.ts` for changes to the shell. Include both languages, short laptops, phone landscape, tablet, the 1440 and 390 design widths, and ultrawide. Compare actual renders against Figma.
- Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` before handoff. Keep local test output and unconfirmed external addresses out of Git.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
