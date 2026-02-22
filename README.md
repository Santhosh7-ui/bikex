# BikeX Interactive Landing Experience

Production-ready Next.js 14 (App Router) + TypeScript project for a cinematic motorcycle landing flow.

## Features

- Model selection page (`/`) with hover interactions and model state persistence
- Cinematic intro timeline driven by GSAP
- HERO phase and 360-view phase via a global phase state machine
- React Three Fiber + Drei canvas for bike rendering
- Vertical color selector that updates material colors with smooth transitions
- Floating 360 toggle with OrbitControls and optional auto-rotate
- Suspense loading flow + mobile performance tuning
- Local GLB assets in `/public/models`

## Run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.
