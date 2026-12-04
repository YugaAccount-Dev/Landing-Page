# FlowTask

FlowTask is a portfolio concept for a premium productivity SaaS landing page. It presents an all-in-one workspace for personal tasks, projects, schedules, team collaboration, and progress.

## Design direction

Modern minimalism with a premium, approachable feel: a soft off-white and violet identity, clean Manrope typography, product-focused dashboard mockups, and intentional dark sections for workflow storytelling and the final call to action.

## Technologies

- HTML5
- Vite
- Tailwind CSS
- Vanilla JavaScript modules
- Lucide icons
- Google Fonts (Manrope)

## Features

- Responsive landing page and separate signup page
- CSS-built dashboard interface (not a screenshot)
- Sticky navigation, mobile menu, active section state, and smooth anchors
- Monthly/yearly illustrative pricing toggle
- Accessible FAQ accordion and testimonial carousel
- Scroll reveals with reduced-motion support
- Signup form validation, password visibility toggle, loading and demo success states
- Demo sign-in dialog; no backend, authentication, payment, or data storage
- SEO and Open Graph metadata

Fictional statistics, testimonials, and prices are clearly illustrative and are not real customer claims or commercial offers.

## Project structure

```text
flowtask/
├── index.html
├── signup.html
├── package-lock.json
├── package.json
├── vite.config.js
├── .gitignore
├── public/
│   └── favicon.svg
└── src/
    ├── css/
    │   └── input.css
    └── js/
        ├── main.js
        ├── icons.js
        ├── navigation.js
        ├── pricing.js
        ├── accordion.js
        ├── carousel.js
        ├── registration.js
        └── animations.js
```

## Getting started

Install Node.js, then install the project dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Open it in a browser to view the landing page. Use the site navigation to open the signup page.

Vite does not reliably resolve development modules when the project directory contains `#`. If that applies to your checkout, rename or move the project to a path without `#` before running the dev server. Production builds can still be created from the current path.

## Production build

```bash
npm run build
```

The optimized site is written to `dist/`. To preview that build locally:

```bash
npm run preview
```

## Screenshots

Add desktop and mobile screenshots here when available.

## Limitations

This is a frontend-only portfolio demo. Signup submissions are validated locally and are not transmitted or saved. Sign-in, billing, project actions, and external company/social destinations are demo states or identified placeholders.
