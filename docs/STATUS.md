# Portfolio — status

## Goal
Prepare the existing portfolio for publication; preserve its design while fixing confirmed code, accessibility and deployment issues. Branch: main. Changes are local, not deployed.

## Completed
- Removed unused particle/parallax libraries and component, empty App.css, obsolete CSS rules, instructional/dead comments and the unused CardImage.webp placeholder. Both package lockfiles are updated.
- Added main and keyboard skip link. Desktop/mobile navigation now share IDs/labels and use real links; about-me replaces the invalid spaced ID. Mobile menu unmounts when closed, supports Tab/Enter/Escape and restores focus.
- Added accessible names for navigation, project dialogs and Back to top. Decorative SVGs are hidden from screen readers; the typewriter heading has a stable accessible label.
- Reduced motion bypasses reveals and heading typing, stops placeholder typing, disables hover motion/transitions and smooth scrolling. Runtime preference changes are handled in code.
- Improved contact form failure cleanup and stale-status reset on editing; minimum input font is 16px and textarea can resize vertically.
- Fixed GitHub Pages subpath favicon/manifest paths, removed manifest placeholders, added descriptive page title/description. Project screenshots lazy-load with reserved dimensions.
- Added Privacy Policy and form/footer links. Owner confirmed Gmail/contact: hopenessa.io@gmail.com; enquiries retained until manual deletion with no fixed period. Public EmailJS identifiers remain public by design.
- Replaced starter README with local setup, validation, deployment and maintenance instructions.

## Verified on 2026-11-30
- npm run lint, npx tsc -b, npm run build, git diff --check passed.
- pnpm frozen-lockfile validation passed. npm audit --omit=dev reported 0 known vulnerabilities for production dependencies in package-lock.json.
- Browser: skip link receives first Tab and focuses main; all anchors have href; mobile 320px has no horizontal overflow or broken loaded images; menu focuses Close, Tab reaches links, Enter activates, Escape restores opener, closed panel absent from DOM.
- Project dialog remains open and closes on Escape with focus return. Privacy Policy and back link work. Invalid email and whitespace-only messages are rejected without sending. No browser console errors observed.
- Built HTML/manifest use relative asset URLs and dist/privacy.html exists.

## Remaining checks / limits
- EmailJS allowed origins, spam protection, fixed recipient/template and history retention require account access. Real email delivery has not been tested.
- Reduced-motion runtime toggle is implemented but has not been exercised via system/browser emulation.
- Font family names are configured, but no local font assets are supplied; rendering uses installed fonts/fallbacks. Do not change typography without visual review.
- Large decorative SVG backgrounds (roughly 0.5–1 MB) remain potential performance optimization; not changed in this review.
- Review local changes, then commit/publish when requested. No deployment or commit was performed by the agent.
