# Aurelia Maldives

An editorial, responsive resort website built with Next.js App Router, TypeScript, Tailwind CSS, React Three Fiber and GSAP.

## Getting started

Use Node.js 20 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Check types with `npm run typecheck`; create a production build with `npm run build` and run it with `npm start`.

## Pages

- `/` — cinematic homepage, resort introduction, interactive island, stays, dining, experiences, gallery and booking CTA
- `/villas`, `/experiences`, `/dining`, `/wellness`, `/discover`, `/contact` — branded editorial pages

## Media replacement

The media registry lives in `src/data/assets.ts`. Replace or extend its paths there instead of scattering asset URLs across components. The expected image/video filenames are listed in that registry and the corresponding directories under `public/assets/`. Missing images automatically show a designed island-toned fallback. The hero video is muted, looping and inline; its poster is the master aerial image. It will fall back to the CSS hero treatment while the video or poster is missing. Video is requested only on the home page. Respect the existing `prefers-reduced-motion` behavior when adding new motion.

Upload your real media into the matching folders. Do not create placeholder image or video files. Current planned media names include:

- `01-master-resort/`: `master-aerial.webp`, `island-top-view.webp`, `island-angle-view.webp`, `island-sunset.webp`
- `02-villas/{water-villa,beach-villa,presidential-suite,pool-villa}/`: add the matching `.webp` files referenced in `src/data/assets.ts`
- `03-dining/{overwater-restaurant,beach-restaurant,restaurant-interior}/`: add corresponding `.webp` imagery
- `04-amenities/{infinity-pool,spa,beach-club,yoga,fitness,reception,lounge}/`: add corresponding `.webp` imagery
- `05-videos/`: `homepage-hero.mp4`, `island-drone.mp4`, `water-villa.mp4`, `beach-villa.mp4`, `infinity-pool.mp4`, `restaurant.mp4`, `spa.mp4`
- `06-3d-models/`: place an optimized `.glb`/`.gltf` island model here when available

## Interactive island

`src/components/three/IslandCanvas.tsx` contains a lightweight, procedural 3D island prototype: layered sand/land geometry, palms, villas, ocean, lighting and three selectable markers. Orbit controls are deliberately constrained. `IslandExperience` loads the canvas client-side and has both a loading state and a WebGL error fallback. Replace the procedural `<Land />` scene with a GLTF model and update the hotspots when the production island model is ready. This prototype uses geometry and is not a photographic or survey-accurate representation of the resort.

## Source layout

- `src/app/` routes, root layout, metadata and global styles
- `src/components/` shared navigation, footer, page templates and UI
- `src/components/three/` isolated React Three Fiber scene
- `src/components/sections/` reusable page sections
- `src/data/` centralized content and media registry
- `src/hooks/`, `src/utils/`, `src/styles/` extension points for future shared logic
