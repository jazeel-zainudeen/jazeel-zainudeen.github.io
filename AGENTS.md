<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes - APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Development Guidelines & Conventions

## 1. Imports & Clean Code

- **No unused imports**: Remove all unused imports, variables, and dangling types before finishing any task.
- **Import ordering**:
  1. React and Next.js built-ins (`react`, `next/*`)
  2. Third-party packages (`lucide-react`, `lenis`, `three`, etc.)
  3. Internal aliases (`@/components/...`, `@/lib/...`, `@/data/...`)
  4. Styles / CSS imports
- **Explicit exports & types**: Keep TypeScript types strict and co-located or clearly exported.

## 2. Tailwind CSS & Styling (Tailwind v4)

- **Tailwind v4 Setup**: Uses `@import "tailwindcss";` and `@theme inline` in `src/app/globals.css`. Do not use deprecated Tailwind v3 config patterns.
- **Design tokens**: Always respect existing design tokens defined in `globals.css` (e.g., `--color-brand`, `--color-ink`, `--color-surface`, `--color-background`, etc.).
- **Proper class organization**: Group utility classes logically:
  1. Layout / Positioning (`flex`, `grid`, `relative`, `absolute`, `inset-0`)
  2. Sizing / Spacing (`w-full`, `h-auto`, `p-4`, `m-2`, `gap-3`)
  3. Typography (`text-sm`, `font-display`, `font-medium`, `leading-relaxed`)
  4. Visuals / Colors (`bg-...`, `text-...`, `border`, `rounded-xl`, `shadow-...`)
  5. Interactions / States (`hover:...`, `focus:...`, `active:...`, `transition-...`)
- **Use `cn()` for dynamic class merging**: When combining conditional or prop-driven class names, use `cn(...)` (using `clsx` and `tailwind-merge` under `@/lib/utils`) to avoid duplicate or conflicting Tailwind utilities. Avoid raw string interpolation where class overrides or conditions might conflict.

## 3. Architecture & React 19 / Next.js Standards

- **Server Components by default**: Only add `"use client"` when component requires client hooks (`useState`, `useEffect`, `useRef`), event listeners, or browser APIs.
- **React 19 Hooks**:
  - Do not trigger state updates synchronously in effects if they cause cascading renders.
  - Use `useSyncExternalStore` for client-only mounting state / external subscriptions.
- **Smooth Scrolling (Lenis)**:
  - For interactive modals, popovers, dropdown lists, or nested scrollable containers, always attach `data-lenis-prevent="true"` and `data-lenis-prevent-wheel="true"` (plus stop wheel propagation) to prevent Lenis from intercepting scroll events.
- **Accessibility & UX**:
  - Provide explicit `aria-*` attributes and keyboard navigation for custom popups/dropdowns.
  - Ensure interactive elements have visible focus rings (`focus-visible:ring-2`).

## 4. Operational Safety

- **Always fix lint and warnings**: Never suppress, ignore, or hide lint errors or warnings. Run `npx eslint . --max-warnings 0` and resolve all issues directly before proceeding.
- Run all code and verify production builds (`npm run build`) before finishing.
- Never commit changes directly unless explicitly commanded by the user.
- Do not run test files unless requested.

# Development Guidelines & Conventions

## 1. Imports & Clean Code
- **No unused imports**: Remove all unused imports, variables, and dangling types before finishing any task.
- **Import ordering**:
  1. React and Next.js built-ins (`react`, `next/*`)
  2. Third-party packages (`lucide-react`, `lenis`, `three`, etc.)
  3. Internal aliases (`@/components/...`, `@/lib/...`, `@/data/...`)
  4. Styles / CSS imports
- **Explicit exports & types**: Keep TypeScript types strict and co-located or clearly exported.

## 2. Tailwind CSS & Styling (Tailwind v4)
- **Tailwind v4 Setup**: Uses `@import "tailwindcss";` and `@theme inline` in `src/app/globals.css`. Do not use deprecated Tailwind v3 config patterns.
- **Design tokens**: Always respect existing design tokens defined in `globals.css` (e.g., `--color-brand`, `--color-ink`, `--color-surface`, `--color-background`, etc.).
- **Proper class organization**: Group utility classes logically:
  1. Layout / Positioning (`flex`, `grid`, `relative`, `absolute`, `inset-0`)
  2. Sizing / Spacing (`w-full`, `h-auto`, `p-4`, `m-2`, `gap-3`)
  3. Typography (`text-sm`, `font-display`, `font-medium`, `leading-relaxed`)
  4. Visuals / Colors (`bg-...`, `text-...`, `border`, `rounded-xl`, `shadow-...`)
  5. Interactions / States (`hover:...`, `focus:...`, `active:...`, `transition-...`)
- **Use `cn()` for dynamic class merging**: When combining conditional or prop-driven class names, use `cn(...)` (using `clsx` and `tailwind-merge` under `@/lib/utils`) to avoid duplicate or conflicting Tailwind utilities. Avoid raw string interpolation where class overrides or conditions might conflict.

## 3. Architecture & React 19 / Next.js Standards
- **Server Components by default**: Only add `"use client"` when component requires client hooks (`useState`, `useEffect`, `useRef`), event listeners, or browser APIs.
- **React 19 Hooks**:
  - Do not trigger state updates synchronously in effects if they cause cascading renders.
  - Use `useSyncExternalStore` for client-only mounting state / external subscriptions.
- **Smooth Scrolling (Lenis)**:
  - For interactive modals, popovers, dropdown lists, or nested scrollable containers, always attach `data-lenis-prevent="true"` and `data-lenis-prevent-wheel="true"` (plus stop wheel propagation) to prevent Lenis from intercepting scroll events.
- **Accessibility & UX**:
  - Provide explicit `aria-*` attributes and keyboard navigation for custom popups/dropdowns.
  - Ensure interactive elements have visible focus rings (`focus-visible:ring-2`).

## 4. Operational Safety
- Run all code and verify builds (`npm run build` & `npx eslint src/`) before finishing.
- Never commit changes directly unless explicitly commanded by the user.
- Do not run test files unless requested.
