# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React + TypeScript business sample site scaffolded with Vite. Part of the `si-delivery-vault` monorepo (pnpm workspaces + Turborepo). Intended as a demo/template for business-oriented sample sites.

## Commands

```bash
# Dev server (from monorepo root)
turbo dev --filter=2604-react-business-sample-site

# Dev server (from this directory)
pnpm dev

# Build
pnpm build          # tsc -b && vite build

# Lint
pnpm lint           # eslint .

# Preview production build
pnpm preview
```

No test framework configured.

## Architecture

- **Stack**: React 19, TypeScript 6, Vite 8 (rolldown-based bundler)
- **React Compiler**: Enabled via `@rolldown/plugin-babel` + `babel-plugin-react-compiler` in `vite.config.ts`. This impacts dev/build performance but auto-memoizes components.
- **Entry**: `index.html` → `src/main.tsx` → `src/App.tsx` (single-page, no routing)
- **Styling**: Pure CSS with CSS custom properties (`src/index.css` defines theming tokens). Dark mode via `prefers-color-scheme`. Responsive breakpoint at 1024px.
- **SVG sprite**: `public/icons.svg` used via `<use href="/icons.svg#icon-name">` pattern.

## Monorepo Context

- Package manager: **pnpm 9** (enforced)
- Build orchestrator: **Turborepo**
- Shared packages available: `@repo/ui-kit`, `@repo/shared-utils`, `@repo/eslint-config-custom`
- Shared static assets: `shared/assets/` (fonts in woff/woff2), `shared/css/`

## TypeScript Config

Split into `tsconfig.app.json` (app source in `src/`) and `tsconfig.node.json` (Vite config). Target: ES2023. Uses `verbatimModuleSyntax`, `erasableSyntaxOnly`, `noEmit`. Strict lint flags enabled (`noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`).

## Development Plan (Sequence)

This project assembles design assets from `packages/skill` based on business logic.

### Phase 1: Context Analysis & Asset Prep

- [ ] Run `/init` to map monorepo context and shared packages.
- [ ] Verify `@font-face` in `src/index.css` using `.woff` fonts from `si-delivery-vault/shared/fonts/Pretendard`.
- [ ] Verify required image assets in `images/서하늘강사` (The file names in that folder contain descriptions of the image characteristics. Please refer to them.).

### Phase 2: Core Business Logic (Engine Input)

- [ ] Analyze `BUSINESS.md` (Concept: `It can be used like a business card and is a promotional landing page for the instructor. (It feels like an online business card.)`)
- [ ] Extract 3 core Value Propositions to generate site copywriting.

### Phase 3: Skill Selection & Layout Assembly

- [ ] Read `skill.md` from `si-delivery-vault/packages/skill/supanova-design-skill/` and assemble in the following sequence:
  1. `si-delivery-valut/packages/skill/supanova-design-skill/taste-skill/SKILL.md`
  2. `si-delivery-valut/packages/skill/supanova-design-skill/output-skill/SKILL.md`
- [ ] Do not use SKILL.md located in a different folder. It refers to the ones in taste-skill and output-skill as per the packet.

### Phase 4: Implementation & Optimization

- [ ] Assemble the complete layout in `src/App.tsx`.
- [ ] Avoid manual memoization to ensure React Compiler auto-optimization works correctly.
- [ ] Validate dark mode (`prefers-color-scheme`) and responsive layout (1024px breakpoint).
