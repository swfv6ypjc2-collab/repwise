# REPWISE v15.0 — Gemini prototype integration update

This is a substantial visual and functional integration pass over the supplied REPWISE v13 PWA. It uses the Gemini TSX file as the interface reference while retaining the existing vanilla HTML/CSS/JavaScript architecture and local workout data.

## Files in this package

- `index.html` — app shell, styling, Home/Training/History screens, Settings entry point and responsive layout.
- `upgrade.js` — additional prototype-aligned screens and interactions: body-weight detail, strength progression, workout details and completion summary, exercise insights, library detail, settings, statistics, session context, rest controls, custom exercise metadata and routine persistence.
- `extra.js` — existing routine, exercise-library, statistics and history extensions, retained and integrated.
- `anatomy.js` — interactive WebGL anatomical mesh renderer, front/back view, muscle picking, left/right selection, recovery shading and selected-muscle information panel.
- `body.js` — embedded anatomical mesh data and muscle labels.
- `sw.js` — service-worker cache revision `repwise-v16`, including the new `upgrade.js` file.
- `manifest.json` and the existing app icons.

## Implemented in this pass

### App navigation and design
- The production navigation remains Home, Training and History; no Nutrition tab was added.
- Consistent dark/light surfaces, purple selection states, cards, typography, borders, segmented controls and settings rows are applied across the screens.
- Re-tapping the active bottom tab returns to that tab's root.
- The existing workout and anatomy behavior is retained rather than replacing the PWA with a React demo.

### Home
- Real-data recovery and activity summaries remain based on recorded workouts; empty states are shown when data is insufficient.
- Added Body Weight and Strength Progression entry points, Exercise Library and Statistics shortcuts, and the six most recently performed exercise insights.
- The latest completed session can open its full detail view.
- Training notes and the existing muscle recovery panel remain available.

### Training and workout logging
- Routine switching now saves the active routine's days and weekly plan before loading another routine.
- Added an unplanned-workout path, session-feel and notes fields, starting body-weight context, add-exercise control, manual rest start, and a completion summary.
- Workout records and sets receive stable IDs; completed sessions retain duration, volume, total repetitions, notes, feel, routine association and starting body-weight context.
- The latest workout is shown on Training and can be opened from Home, Training or History.
- Automatic Rest Time is configurable and persistent. The rest display supports pause/resume, +30 seconds, −30 seconds and skip; a manual rest timer is also available.

### Exercise Library
- Search spans the full available exercise catalogue and muscle groups.
- Equipment, Favorites and Custom filters are retained.
- The built-in movement list is expanded across major groups and additional categories.
- Custom exercise creation now captures primary muscles, secondary muscles and an optional description in addition to name, main group and equipment.
- Exercise details show equipment, muscle attribution, favorite state and any custom description; logged exercises can open performance analytics.

### Statistics and history
- Statistics use logged sets, with 1-week, 1-month, 3-month, 6-month, 1-year and all-time filters.
- Added previous-equivalent-period comparisons, total workouts, volume, total exercises, average reps, most-trained muscle, most-performed exercise, separately identified favorites, priority-muscle selection, muscle balance and drill-downs for muscle groups and exercises.
- History continues to derive its calendar and 365-day square activity grid from actual workout records. Recent sessions open the same workout detail view; existing edit/delete paths are retained.

### Body weight and strength
- Body-weight entries can be added, edited and deleted; measurements persist locally and display in kg or lb.
- A goal can be saved and displayed alongside the weight trend; no sample weigh-ins are generated.
- Strength progression is derived from logged exercise sets using the Epley estimated-1RM formula and is clearly presented as an estimate.

### Settings and persistence
- Appearance: dark/light.
- Units: kg/lb.
- Data mode: personal recorded data only.
- Automatic Rest Time and default rest duration.
- Export local data as JSON and a two-step reset action.
- Settings, workouts, routines, favorites, priorities and weigh-ins persist in browser localStorage.

## Anatomy status and important file limitation

The supplied `repwise-v13.zip` contains the anatomical mesh embedded in `body.js`; it does **not** contain a standalone uploaded `.glb` file. The existing embedded mesh is retained and used by `anatomy.js`. It contains approximately 45,077 vertices, 90,154 triangles and 18 labelled muscle regions. The renderer supports front/back switching, individual muscle picking, left/right selection, recovery shading from workout records and the existing information panel. No zoom, pan, close-up or selection-triggered camera movement has been added.

A separate GLB was not integrated because no GLB asset was present in the supplied files. On devices where WebGL or the required index extension is unavailable, the app displays a fallback message instead of the 3D body.

## Verification

- JavaScript syntax checks passed for `index.html`'s inline script, `upgrade.js`, `extra.js`, `anatomy.js`, `body.js` and `sw.js`.
- A headless browser smoke test (GPU disabled) exercised Home, Settings, body-weight entry/goal, Statistics, priority-muscle selection, Exercise Library/custom exercise creation, unplanned workout creation, set logging and the completion summary without JavaScript page errors.
- The 3D WebGL renderer was not visually validated in that smoke test because GPU rendering was disabled. Test it on a WebGL-capable browser/device before deployment.

## Remaining limitations — not claiming pixel-perfect completion

This is a substantial integration pass, not a guarantee of pixel-identical parity with every TSX frame. The supplied TSX is a React showcase; the production project remains a vanilla PWA. Some detailed requirements still need dedicated implementation and review, including full independent routine workout CRUD/reordering and per-routine weekly assignment UI, richer exercise illustrations and descriptions for the built-in catalogue, complete per-exercise progression histories, detailed total-volume/rep drill-down screens, comprehensive workout editing of all metadata, manual rest transitions between exercises, and full recovery attribution for every secondary muscle. The anatomy currently uses the embedded mesh rather than a separate GLB asset.

## GitHub update

1. Back up or branch your repository.
2. Copy all files in this ZIP into the repository, including the new `upgrade.js`.
3. Commit the changes.
4. Test on a WebGL-capable desktop and your target phone before deploying.

No GitHub repository was accessed or modified by this work.
