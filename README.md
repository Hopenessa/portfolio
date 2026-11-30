# Hopenessa Portfolio

Personal portfolio built with React, TypeScript, styled-components and Vite.

## Local development

- Use Node.js 20.19+ or a current LTS release and pnpm.
- Install dependencies: `pnpm install --frozen-lockfile`.
- Start development: `pnpm dev`. Open the address printed in the terminal; another project may occupy port 5173.
- Validate: `pnpm lint` and `pnpm build`.
- Preview the production build: `pnpm preview`.

An npm lockfile is also maintained. When changing dependencies, keep both lockfiles consistent. Avoid mixing package managers for installs in the same node_modules folder.

## Publish to GitHub Pages

`pnpm deploy` first builds the website and then publishes dist to the gh-pages branch. The repository Pages settings must use gh-pages / (root) for this workflow. Pushing main alone does not publish the compiled site. Confirm the target with `git remote -v` before publishing.

The build uses a relative base so assets work under a repository subpath. Privacy Policy is a standalone public/privacy.html page and is copied to dist.

## Project structure

- src/Сomponents: section components, styles and shared UI. The first character in Сomponents is Cyrillic; preserve exact spelling in imports.
- src/assets/images: local project images and SVG icons.
- public: favicons, manifest and Privacy Policy.
- docs/STATUS.md: current project status, completed checks and remaining work.

## Contact form

EmailJS delivers enquiries to the owner's connected Gmail inbox. Its public key, service ID and template ID are client-side identifiers, not private secrets. Never add account passwords or private API keys to this frontend.

Allowed origins, abuse protection, recipient/template settings and EmailJS history retention are managed in the EmailJS account and must be checked there. Review public/privacy.html whenever data handling changes.

## Accessibility and motion

The site includes a skip link, main landmark, keyboard navigation, accessible dialog and form labels. Reduced-motion settings bypass reveals and heading typing, stop animated placeholders and remove movement/animated scrolling. Browser verification details and outstanding checks are recorded in docs/STATUS.md.

## Icon sources

Additional technology icons are adapted from Simple Icons (https://github.com/simple-icons/simple-icons). The PDF.js logo comes from https://mozilla.github.io/pdf.js/images/logo.svg. Brand marks belong to their respective owners.
