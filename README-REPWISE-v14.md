# REPWISE v14 — GitHub update

This package is an incremental visual and anatomy refinement of the supplied REPWISE v13 project.
It preserves the existing vanilla HTML/CSS/JavaScript PWA architecture and the embedded anatomical mesh.

## Replace these files in your existing repository

- `index.html` — refreshed REPWISE visual styling, typography, purple brand palette, responsive spacing, accessible focus states, reduced-motion handling, and updated app metadata.
- `anatomy.js` — refined WebGL lighting and canvas rendering, responsive resize handling, clearer anatomy controls, accessible muscle-detail announcements, and more complete muscle detail rows.
- `manifest.json` — REPWISE app name and theme colors.
- `sw.js` — service-worker cache revision bumped to `repwise-v14`.

## Preserve these existing files

The package includes the original versions of these files unchanged because the application depends on them:

- `body.js` — contains the embedded anatomical mesh and muscle label data.
- `extra.js` — existing exercise library, routine, statistics and history extensions.
- `icon-180.png`, `icon-192.png`, `icon-512.png` — existing app icons.

## Anatomy notes

The supplied v13 archive contains an embedded mesh in `body.js` (not a standalone `.glb` file). The mesh data contains approximately 45,077 vertices and 90,154 triangles, with 18 labelled muscle regions. The existing renderer supports front/back switching and individual muscle selection, including left/right selection based on mesh vertex position.

This update preserves that mesh and improves its renderer. It does not claim that a separate GLB was integrated. If you want that exact GLB used instead, add the GLB file to the project so its meshes and materials can be inspected and mapped.

Stage 1 remains full-body only: no zoom, camera panning, muscle close-up, or selection-triggered camera movement has been added.

## Current technical boundaries

- Persistence remains browser `localStorage`; this package does not add cloud sync or a database.
- The existing recovery values remain training-planning estimates derived from logged sessions, not medical measurements.
- The Gemini `.tsx` prototype was used as a visual reference, not dropped into the project as a replacement app. The supplied app is a vanilla JavaScript PWA, not a React project.
- Nutrition and Stage 2 anatomy zoom are not included.

## GitHub update steps

1. Download and unzip this package.
2. Make a backup branch or commit of your current repository.
3. Copy the package files over the matching files in your repository.
4. Commit the changes (for example: `Polish REPWISE v14 UI and anatomy renderer`).
5. Test the app locally and on your target phone before deploying.

No GitHub repository was accessed or modified by this work.
