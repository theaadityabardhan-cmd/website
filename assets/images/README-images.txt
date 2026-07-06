================================================================================
MECHANICAL ENGINEERING CINEMATIC PORTFOLIO - IMAGE & VISUAL ASSETS
================================================================================

This directory is structured to house the cinematic background assets for Aaditya Bardhan's Mechanical Engineering Portfolio:
1. mechanical-cad-machine-bg.webp
2. steel-blueprint-texture.webp
3. rolling-mill-gear-overlay.webp
4. project-card-mechanical-pattern.webp

================================================================================
ACTIVE HIGH-FIDELITY CSS / SVG FALLBACK SYSTEM
================================================================================
To guarantee zero latency, razor-sharp vector rendering across all retina displays, and zero broken links when image files are not loaded locally, the website implements a state-of-the-art inline SVG + CSS layered visual fallback system:

- `.mechanical-motion-bg`: Fixed, pointer-events-free global container.
- `.bg-texture-layer`: Deep navy/graphite radial gradient and graphite steel texture.
- `.bg-blueprint-grid`: Responsive technical CAD grid line pattern moving dynamically with `--scroll-grid-shift`.
- `.bg-gear-orbit`: Precision SVG gear assembly featuring main gear (`--scroll-gear-rotation`) and pinion gear (`--scroll-small-gear-rotation`).
- `.bg-roller-system`: Rolling mill cylinder SVG assembly rotating with `--scroll-roller-rotation`.
- `.bg-conveyor-lines`: Diagonal industrial conveyor lines shifting horizontally with `--scroll-conveyor-shift`.
- `.bg-technical-label`: Real-time telemetry HUD labels (RPM, TORQUE, LOAD, STRESS, MATERIAL) with mouse parallax tracking.

All animations are driven via `requestAnimationFrame` and CSS transforms for smooth 60fps performance and full compliance with `prefers-reduced-motion`.
