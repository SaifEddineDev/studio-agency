# STUDIO. — Creative Digital Agency

A polished, responsive portfolio website for a creative digital agency. It presents the studio’s services, selected work, team, process, client testimonials, and contact details through a motion-led single-page experience.

## Features

- Responsive layouts for mobile, tablet, and desktop
- Animated hero, navigation, section reveals, and page transitions
- Services, project portfolio, and individual project detail pages
- About, team, process, and rotating testimonial sections
- Contact form with client-side validation and submission feedback
- Accessible navigation, semantic markup, and visible keyboard focus states
- Custom cursor, scroll progress indicator, and subtle grain texture

## Built with

- React 18 and TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- React Router
- Lucide icons

## Getting started

### Requirements

- Node.js 18 or later
- npm

### Install and run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (usually `http://localhost:5173`).

### Production build

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## Project structure

```text
src/
├── components/   # Shared UI components
├── data/         # Content for projects, services, team, and testimonials
├── hooks/        # Reusable React hooks
├── pages/        # Home and project detail pages
├── sections/     # Homepage sections
└── utils/        # Small shared utilities
```

## Updating the content

- Edit the TypeScript files in `src/data/` to update projects, services, team members, testimonials, and process steps.
- Update `src/data/site.ts` for the studio name, contact email, location, and social links.
- Project artwork is rendered by `src/components/ProjectVisual.tsx` and can be replaced with real project imagery when available.
- Theme colors and fonts are configured in `tailwind.config.js` and `src/index.css`.

## Deployment

The repository is configured to deploy to GitHub Pages from the `main` branch through the workflow in `.github/workflows/deploy.yml`. In the GitHub repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**. Each push to `main` publishes a fresh production build.

## License

No license has been specified. Contact the project owner for permission before reusing this code or its content.
