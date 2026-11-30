# Portfolio — status

## Goal
Preview a stronger project showcase in the existing portfolio. Branch: main. Changes are local, not deployed; user committed the preceding design before this experiment.

## Completed
- Unified compact card typography at every breakpoint: body/tech 1rem with 1.5 line height, role 0.85rem, shared responsive headings and compact paragraph spacing. Removed featured-only typography rules and the 500px minimum card height so lower cards can shrink naturally. Side-by-side layout/padding remain desktop-only. Lint, TypeScript and diff checks passed.
- Featured card compact typography/padding now applies only above 1100px while it has a side-by-side layout. At 1100px and below it inherits the same heading/body/role sizes, line heights and spacing as other cards, without duplicate mobile overrides. TypeScript/diff checks passed.
- Featured preview cropping removed: image now uses its natural aspect ratio and full width, with a black backing if text needs extra height. Slightly narrower image column (1.3:1), compact text/spacing, 1100px stacking breakpoint. Desktop visually verified: full screenshot visible and card edges retained. TypeScript passed. Supersedes the previous cover-cropping treatment.
- User approved the featured-project layout. Golden Mustang preview now fills the left column to its top/left/bottom edges; only the right text column has padding. Desktop image uses proportional cover cropping to fill the row; below 900px it returns to natural 16:9 above the text, edge-to-edge. Build passed and desktop appearance visually checked. No deployment/commit.
- Project layout experiment: Golden Mustang spans both grid columns with a large uncropped preview on the left and summary/actions on the right; Woodland and Film & Theatre sit below in two columns. Featured card stacks below 900px, remaining cards below 680px. Existing text, URLs and details dialogs retained. Lint/build passed; desktop and 390px show no horizontal overflow; featured dialog opens and Escape closes it. Preview screenshot saved in visualization workspace. Next: user compares against committed three-card layout.
- Scrollbar follow-up: user confirmed gradient/rounding work in Chrome and Firefox shows the solid-colour fallback. Increased Chromium/WebKit track from 12px to 14px and reduced thumb borders from 3px to 2px, giving a 10px visible thumb instead of 6px. Firefox fallback unchanged.
- Portfolio visual update finished locally. Shared scrollbar styling (including Privacy Policy and scrollable content): dark track, rounded orange/yellow gradient thumb in Chromium/WebKit, solid orange fallback elsewhere; native colours preserved in forced-colour mode. Final lint, TypeScript/build passed. Next: user visual review, then commit/deploy only when requested.
- About me heading enlarged independently to clamp(2.25rem, 4.8vw, 4rem), retaining its text-width gradient. Contact form privacy link now reads only Privacy Policy; new-tab behaviour retained. TypeScript and diff checks passed.
- About me final readability tweak: uniform overlay now 46% (was 42%). Heading gradient now spans the text width via fit-content and centred margins, making the original orange-to-yellow transition visible across the letters instead of the entire 800px container. No animation added.
- Restored WEB DEVELOPER's original serif stack and sizing from HEAD: Tinos/Times New Roman/serif, weight 400, clamp(1.3rem, 2vw, 3.5rem), no added tracking. Tinos is not bundled, so Times New Roman is the normal Windows fallback. Other typography unchanged. About me uniform black overlay increased from 30% to 42%; subtle text stroke retained.
- Removed the experimental hero glass panel, including padding, border and blur; restored the prior soft dark gradient (left on desktop, lower centre on mobile). About me retains a subtle 0.6px dark text stroke; restored its original uniform 30% black overlay per user feedback, without central extra darkening. Build passed before the overlay-only restoration; visual approval pending.
- Project card live/code links now show an explicit orange 2px underline on hover and keyboard focus. Previously the underline inherited transparent text colour from the gradient styling and was invisible. Gradient text and inline link layout are retained.
- Button readability comparison: hero CTAs and Send message use Arial/Helvetica bold 700 via --font-family-action, matching the earlier classic fallback appearance. Filled buttons use darker #07070f text; secondary CTA remains white/orange. Other typography is unchanged.
- Font comparison: Manrope now serves headings/navigation/UI and all descriptions, including hero/About me, services, contact notices and privacy paragraphs. Sizes/weights retained (hero/About me 600); buttons remain Arial Bold. Source Sans 3, Inter and Montserrat files are temporarily kept for comparison. Visual approval of this variant is pending.
- Typography/motion refinement: local variable Montserrat (Google Fonts, OFL licence in public/fonts) replaces fallback-only Montserrat/Tinos/Oswald. public/typography.css defines shared sizes, used by the app and Privacy Policy; section titles share a scale. Updated hero copy targets creative professionals and small business owners, including booking websites.
- Hover motion softened: buttons/Back to top lift 2px, cards lift 4px, contact icons scale 1.08; card links and desktop navigation no longer scale. Active navigation uses weight/colour rather than larger text. Backgrounds, project layout and testimonials were not changed.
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
- Typography browser check: local Montserrat loaded, h2 sizes consistent; no horizontal overflow at 320px/768px; no console errors observed.
- Readability follow-up: hero and About me paragraphs use weight 600 (previously 400), solid white, existing 1.65 line height; About me tracking reduced to 0.01em. No shadows or background changes. Visually checked desktop and 390px mobile; no horizontal overflow. This was a visual check, not a measured contrast audit over every background-image pixel.

## Remaining checks / limits
- EmailJS allowed origins, spam protection, fixed recipient/template and history retention require account access. Real email delivery has not been tested.
- Reduced-motion runtime toggle is implemented but has not been exercised via system/browser emulation.
- Large decorative SVG backgrounds (roughly 0.5–1 MB) remain potential performance optimization; not changed in this review.
- Review local changes, then commit/publish when requested. No deployment or commit was performed by the agent.
