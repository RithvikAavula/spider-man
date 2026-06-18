# 🕷️ Spider-Man Fan Website

A cinematic, fully animated Spider-Man fan tribute built with React, GSAP, Three.js, and Lenis. Every section is hand-crafted with scroll-driven animations, 3D effects, and a comic-book aesthetic — from a loading screen that draws a spider-web to a footer with a live particle-web canvas.

> **Not affiliated with Marvel Entertainment or Sony Pictures. Fan project only.**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Sections & Components](#4-sections--components)
5. [⭐ The Hanging Spider-Man — Deep Dive](#5--the-hanging-spider-man--deep-dive)
6. [Animation System — A to Z](#6-animation-system--a-to-z)
7. [Custom Hooks](#7-custom-hooks)
8. [Global Design System](#8-global-design-system)
9. [Problems Faced & Solutions](#9-problems-faced--solutions)
10. [Getting Started](#10-getting-started)

---

## 1. Project Overview

This is a single-page fan website dedicated to Spider-Man. The concept is a cinematic scrolling experience where an inverted Spider-Man figure descends from the top of the page on a web thread as the user scrolls — physically splitting page content left and right as he passes through. Each section tells a part of the Spider-Man story through rich animations, typography, and visuals.

**Key experience goals:**
- Feel like a Marvel-grade production, not a static webpage
- Every scroll interaction is purposeful and physical
- Typography is cinematic — character-level reveals, not just fade-ins
- Performance-first: no jank, no layout thrash, smooth 60fps

---

## 2. Tech Stack

| Category | Technology | Version | Purpose |
|---|---|---|---|
| UI Framework | React | 19.2 | Component architecture, state, hooks |
| Build Tool | Vite | 8.x | Dev server, HMR, path aliases, bundling |
| Animation | GSAP + ScrollTrigger + SplitText | 3.15 | All scroll and timeline animations |
| Smooth Scroll | Lenis | 1.3 | Buttery smooth native scroll feel |
| 3D Engine | Three.js | 0.184 | 3D Spider-Man model in navbar |
| 3D Model Format | GLTF/GLB | — | Spider-Man running animation model |
| Motion Library | Framer Motion | 12.x | Supplementary UI transitions |
| Icons | React Icons | 5.x | Footer social icons |
| Styling | CSS Modules | — | Scoped per-component styles |
| Fonts | Google Fonts | — | Cinzel, Bebas Neue, Playfair Display, Rajdhani, Space Grotesk, Orbitron |
| Type Aliases | Vite alias `@root` | — | Resolves to workspace root for shared assets |

---

## 3. Project Structure

```
spiderweb/
├── public/
│   ├── r1.jpg – r5.jpg        # Background spider-verse images
│   ├── s1.jpg                 # Spider logo used in navbar + global bg
│   ├── spider-icon.svg
│   └── spider-run.glb         # 3D Spider-Man running model
│
├── src/
│   ├── components/
│   │   ├── Loader/            # Animated entry loader with web SVG + progress bar
│   │   ├── Navbar/            # Fixed navbar with 3D model + scroll progress bar
│   │   ├── BackgroundImages/  # Fixed r1–r5 panel backgrounds (mix-blend-mode)
│   │   ├── SpiderReveal/      # Inverted Spider-Man descending on a web thread
│   │   ├── Hero/              # Landing section with rain, city, parallax
│   │   ├── About/             # Origin story with stats, quotes, image parallax
│   │   ├── SpiderVerse/       # 6-card multiverse grid with 3D tilt hover
│   │   ├── Timeline/          # 4-era cinematic film history timeline
│   │   ├── SpiderMan3D/       # Three.js 3D model renderer (navbar layer)
│   │   └── Footer/            # Canvas web network + quote scroller + links
│   │
│   ├── hooks/
│   │   ├── useLenis.js        # Lenis smooth scroll tied to GSAP ticker
│   │   ├── useCustomCursor.js # Spider-Man red dot cursor with web trail + burst
│   │   └── useSpiderSplit.js  # Utility for the split-left/split-right effect
│   │
│   ├── animations/
│   │   └── gsapUtils.js       # Shared GSAP helper utilities
│   │
│   ├── styles/
│   │   └── global.css         # CSS variables, body bg, spider-split grid, scrollbar
│   │
│   ├── App.jsx                # Root: Loader gate, Main mount, global effect hooks
│   ├── main.jsx               # React DOM render entry
│   └── index.css              # Font imports, base resets
│
└── vite.config.js             # Vite config: React plugin, CSS modules, @root alias
```

---

## 4. Sections & Components

### Loader
An animated entry gate that blocks the app until "loaded". Features:
- Spider-web SVG with `strokeDasharray` draw animation (8 concentric circles + 8 radial lines)
- Fake progress bar that increments with randomized steps every 40ms
- Spider logo bounces in via `elastic.out` easing
- On completion, the whole loader fades and scales out, then `onComplete` unmounts it and mounts the main app

### Navbar
Fixed top bar with:
- GSAP fade-in on mount (`opacity: 0, y: -20` → visible)
- Red scroll-progress bar that tracks `window.scrollY / maxScroll` in real time
- Hamburger menu for mobile with CSS transform open/close states
- Spider-Man logo image linking back to `#hero`

### BackgroundImages
5 fixed-position images (`r1.jpg` – `r5.jpg`) acting as full-page background decoration:
- Two images on left edge, two on right edge, one centered at bottom
- `mix-blend-mode: screen` removes dark backgrounds from images so only subjects show
- `opacity: 0.22` keeps them subtle without overpowering content
- No animation — intentionally static and non-overlapping

### SpiderReveal *(the centrepiece)*
An inverted Spider-Man PNG that hangs from the top of the page on a web thread and descends as the user scrolls:
- `requestAnimationFrame` loop reads `window.scrollY` every frame
- Maps scroll progress to a vertical Y position (`startY` → `startY + vh * 1.5`)
- Thread `<div>` height grows dynamically to match the figure's Y position
- Dispatches a custom `spiderScroll` event carrying `{ y, vh, scrollY, maxScroll }` — consumed by `useSplitEffect` in App.jsx to push content left/right

> See **Section 5** for the complete technical deep-dive, all problems faced, and exact solutions.

### Hero
Full-viewport landing section:
- Animated SVG city skyline (20+ building rectangles with randomly placed glowing windows)
- 3-layer animated cloud system (CSS transforms driven by GSAP)
- 80 CSS-animated rain drops with randomised duration and delay
- Mouse-driven parallax: city background moves opposite to cursor, logo follows cursor, clouds drift further
- Title text explodes in character by character via GSAP SplitText
- Dispatches `spiderProgress` event so the spider-split effect reaches into the hero

### About
The origin story section:
- Left column: hero image with scroll-driven parallax (`y: -70px` over section scroll range) and comic hatch overlay
- Stats row: 900+ Comics, 1962 Debut, 50+ Suits, 3 Actors — each number pops in via `back.out(2)` scale
- Right column: tag, heading with char reveal, intro paragraph with word-level stagger reveal
- 3 fact items slide in from right on scroll
- 3 famous quotes fade up in sequence
- SVG web corner decorations (top-left and bottom-right)

### SpiderVerse
4-card multiverse grid (Tobey Maguire, Andrew Garfield, Tom Holland, Miles Morales) in a 2×2 layout:
- 2-column CSS grid (`1fr 1fr`), collapses to 1 column on mobile
- Each card has `--c` (hero color) and `--a` (accent color) CSS variables driving neon borders, glows, color washes, and accent lines
- 4 character themes: `classic` (warm red filmic), `electric` (blue tint), `stark` (gold-red techy), `miles` (purple neon) — each overrides image filter and color wash
- 3D tilt effect on hover: reads mouse position relative to card bounds, applies `rotateX`/`rotateY` via GSAP with `transformPerspective: 1200`
- Card images use `object-fit: cover` with `object-position: center top` — fills without letterboxing
- Hover reveals tagline text via `max-height: 0 → 60px` + `opacity` CSS transition
- Hover expands `.line` accent bar from `36px → 70px` via CSS transition
- Universe badge (top-right), role tag, year, actor name, and character name layered with z-index control
- 28 floating ambient particles in section background — CSS `@keyframes particleDrift` with `--dur` and `--del` CSS variables for per-particle stagger, no JavaScript
- 3 energy rings (`energyRing1/2/3`) pulse-breathe via `@keyframes ringPulse` at staggered delays
- Dimensional fog blob drifts and rotates via `@keyframes fogDrift`
- Miles Morales card has 10 electric micro-particles (`milesParticle`) using `@keyframes milesFloat` — speed doubles on card hover
- Name glow-sweep on arrival: `nameReveal` class adds a `::after` pseudo-element that sweeps a white shimmer across the name via `@keyframes glowSweep`
- Energy pulse: GSAP `fromTo` scales a ring from `0 → 5×` and fades out when cards fully arrive, paired with a logo brightness flash
- **Spider-Man push effect (new):** cards slide in from off-screen left/right via `ScrollTrigger.create` on first scroll entry. After landing at `x: 0`, the `spiderScroll` event listener takes over — when the hanging Spider-Man figure's `y` position is within `rect.top → rect.bottom` of the section, a `Math.sin` bell curve pushes left-side cards left and right-side cards right by up to 220px. Cards snap back to `x: 0` with `gsap.to` as soon as Spider-Man exits the section bounds

### Timeline
The cinematic film history section covering 4 Spider-Man eras:
- Vertical glowing track line that draws itself on scroll (`scaleY: 0 → 1`)
- 4 era rows alternate `split-left` / `split-right` classes so they respond to the SpiderReveal split effect
- Clicking an era row sets it as active (highlighted with neon color)
- Each panel contains: label, years, actor name, tagline, description, film pills, and a highlight fact
- Node dots on the track pulse with each era's color
- Header chars animate in with `rotateY: 90 → 0` per character

### Footer
- Full-width `<canvas>` web network: 40 nodes float and connect with red lines when within 120px of each other — rendered via `requestAnimationFrame`
- Brand, 3 link columns (Universe, Movies, Community), newsletter email input
- Horizontally scrolling quote strip (CSS `@keyframes` marquee) with 3 famous Spider-Man quotes
- Social icons (Twitter, Instagram, YouTube, Reddit, Discord) via `react-icons`

---

## 5. ⭐ The Hanging Spider-Man — Deep Dive

This is the single most defining feature of the entire website. A Spider-Man figure hangs upside-down from a web thread anchored at the very top of the viewport and physically descends as the user scrolls — while simultaneously pushing all page content left and right like he's swinging through it.

---

### The Concept

The idea was to make Spider-Man an active participant in the scrolling experience rather than a static decoration. As you scroll down the page, Spider-Man lowers himself on his web thread through each section. The content in every section physically parts to make way for him — left-aligned content slides further left, right-aligned content slides further right — and then closes back together once he's passed. It's a physical storytelling device built entirely in the browser.

---

### DOM Structure

```
<div class="overlay">              ← fixed, full-viewport, z-index 9999, pointer-events none
  <div class="thread" />           ← white vertical line, top: 0, left: 50%, height set by JS
  <div class="figure">             ← GSAP owns transform: translateY
    <div class="knot" />           ← small white rectangle connecting thread to figure
    <div class="flipWrap">
      <img src="spidy.png" />      ← the Spider-Man PNG, upside down via CSS
    </div>
  </div>
</div>
```

The overlay is `position: fixed` and covers the entire page at `z-index: 9999`. `pointer-events: none` ensures it never blocks clicks on anything beneath it. The thread and figure are both children of this overlay, absolutely positioned at `left: 50%` so they always stay centered regardless of scroll.

---

### How the Scroll Mechanic Works

```js
// On every animation frame:
const y = startY + (scrollY / maxScroll) * (vh * 1.5)

gsap.set(figure, { y })
thread.style.height = `${Math.max(navH, y)}px`
```

**Step by step:**

1. On mount, `startY` is calculated as `navH - imgH + 60`. This positions the figure so only the head (~60px) peeks below the navbar — the rest of the body is hidden above the viewport behind the navbar.
2. Every frame, `window.scrollY` is read. It is divided by `maxScroll` (total scrollable distance) to get a `0→1` progress ratio.
3. That ratio is multiplied by `vh * 1.5` (150% of viewport height) and added to `startY`. This means by full scroll, the figure has descended 1.5× the viewport height — enough to fully pass through every section.
4. `gsap.set` (not `gsap.to`) is used for the figure Y — this is a direct pixel-perfect set, not a tween. There is no lag or overshoot. The figure is exactly where scroll says it should be.
5. The thread height is set to `Math.max(navH, y)` — it grows from the navbar height to whatever Y the figure has reached, so it always appears to connect the top of the page to the knot on the figure's head.

---

### The Content Split Effect

The figure dispatches a custom DOM event every frame:

```js
window.dispatchEvent(new CustomEvent('spiderScroll', {
  detail: { y, vh, scrollY, maxScroll }
}))
```

`useSplitEffect` in `App.jsx` listens to this event and computes how far to push content:

```js
const inView = y > -vh * 0.3 && y < vh * 1.1
const progress = inView ? Math.max(0, Math.min(1, (y + vh * 0.3) / (vh * 1.4))) : 0
const bell = Math.sin(progress * Math.PI)   // peaks at 1 when figure is mid-viewport
const shift = bell * 120                     // max 120px push at peak

document.querySelectorAll('.split-left').forEach(el  => gsap.to(el, { x: -shift }))
document.querySelectorAll('.split-right').forEach(el => gsap.to(el, { x: +shift }))
```

The bell curve (`Math.sin`) is the key insight — content doesn't snap open and snap shut. It eases open as Spider-Man approaches, reaches maximum separation when he's at dead center, and eases back closed as he descends past. This mirrors how a real physical object would part a crowd.

Every section that participates in this effect simply adds `split-left` or `split-right` to its container class. There is no per-section animation code needed.

---

### CSS Architecture — Why No `transform` on `.figure`

One of the most important implementation decisions: the `.figure` CSS class has **no `transform` property**. Instead, centering is done with `margin-left: -170px` (half the figure width).

```css
.figure {
  position: absolute;
  top: 0;
  left: 50%;
  margin-left: -170px;   /* centering via margin, NOT transform */
  width: 340px;
  will-change: transform;
}
```

If `transform: translateX(-50%)` were used alongside GSAP's `translateY`, GSAP would overwrite the entire `transform` string on every frame — wiping the X centering and causing the figure to jump to the left edge. Using `margin-left` for centering leaves the `transform` property exclusively for GSAP to control Y position.

---

### Problems Faced Building the Hanging Spider-Man

#### 🔴 Problem HSM-1 — Figure Jumping to Wrong Position on Load
**What happened:** On first paint the Spider-Man figure appeared at `top: 0` (fully visible, centered in viewport) for a brief flash before snapping to the correct starting position behind the navbar.

**Cause:** The figure's initial `y` position was being set inside a `useEffect` — but React renders the DOM first, so there was one frame where the element existed at its default CSS position before GSAP set it.

**Solution:** Used `gsap.set(figure, { y: startY, autoAlpha: 1 })` immediately on effect mount — `autoAlpha` sets `opacity: 0` initially and then to `1` atomically with the position, eliminating the flash. The figure is invisible until GSAP has placed it correctly.

---

#### 🔴 Problem HSM-2 — Thread Not Connecting to the Figure's Head
**What happened:** The white thread line ended at a different Y than where the figure's knot element was. There was a visible gap or overlap between the thread bottom and the figure top.

**Cause:** The thread height was being set to raw `y` (the figure's GSAP translateY value), but the figure's visual top is offset by the knot element height and any rounding differences between GSAP's subpixel transform and the CSS height integer.

**Solution:** Added the `.knot` element as a physical DOM connector — a small white rectangle at the very top of `.figure`. The thread is set to `height: Math.max(navH, y)` so it always extends at least to the navbar height. The knot sits flush at the top of the figure and visually bridges any subpixel gap between thread bottom and figure top.

---

#### 🔴 Problem HSM-3 — GSAP `transform` Overwriting CSS Centering
**What happened:** The figure drifted to the far left on the first GSAP update. Every time GSAP wrote `translateY(Xpx)`, it replaced the existing `transform: translateX(-50%)` that was centering the element horizontally.

**Cause:** GSAP writes the entire CSS `transform` string. If another `translate` is already in it, GSAP replaces the whole string — not just the Y component. So the X centering was lost on the first frame.

**Solution:** Removed `transform: translateX(-50%)` from CSS entirely. Switched to `left: 50%` + `margin-left: -170px` for centering. `margin-left` is outside the `transform` property so GSAP never touches it. GSAP owns `transform` exclusively for Y.

---

#### 🔴 Problem HSM-4 — Figure Visible Above Navbar on Load
**What happened:** Before scrolling, the Spider-Man figure's full body was visible above the hero section, poking through the navbar area.

**Cause:** `startY` was initially calculated incorrectly as just `navH` — placing the top of the figure at the navbar bottom, which showed the entire body below.

**Solution:** Recalculated `startY` as `navH - imgH + 60`. This pushes the figure up so that `imgH - 60` pixels of the body are hidden above the viewport top. Only the head (60px) peeks below the navbar, creating the illusion that Spider-Man is hanging just out of view, ready to descend.

---

#### 🔴 Problem HSM-5 — Scroll Event Listener Causing Jank
**What happened:** Early implementation used `window.addEventListener('scroll', ...)` to update the figure position. On fast scrolls (especially on trackpad with momentum), the figure lagged noticeably behind the scroll position, breaking the physical illusion.

**Cause:** Scroll event listeners fire asynchronously after the browser has already composited the frame. By the time the handler ran and GSAP updated the figure, the browser had already painted — causing a one-frame lag that was visible as jitter.

**Solution:** Replaced the scroll listener with a `requestAnimationFrame` loop that reads `window.scrollY` directly on every frame — synchronously before the paint. Since `rAF` fires at the same time as the browser's render cycle, the figure position is always up to date when the frame is painted. No lag, no jitter.

---

#### 🔴 Problem HSM-6 — Content Split Effect Too Aggressive / Too Subtle
**What happened:** Initial implementation used a linear mapping: `shift = (y / maxY) * 120`. Content flew off screen as Spider-Man approached and didn't return properly when he passed.

**Cause:** Linear mapping means maximum shift happens at the bottom of the page (where Spider-Man ends), not when he's actually in the viewport passing through content.

**Solution:** Introduced the bell curve: `Math.sin(progress * Math.PI)`. Progress is `0` when Spider-Man enters the top of the viewport and `1` when he exits the bottom. The sine of that range peaks at `0.5` (mid-viewport) — giving maximum push exactly when he's centered, and zero push when he's above or below. Content naturally parts and closes.

---

#### 🔴 Problem HSM-7 — Hidden on Mobile Causing Layout Shift
**What happened:** On screens below 600px, the overlay was hidden (`display: none`) but the `.spider-split` CSS grid columns still reserved the center lane. This left a permanent empty gap down the middle of every section on mobile.

**Cause:** The global `.spider-split` grid and `--spider-lane` CSS variable were still active even when the figure was hidden.

**Solution:** Added a `@media (max-width: 900px)` rule that collapses `.spider-split` to `grid-template-columns: 1fr` and hides `.spider-split-gap`. The spider lane only exists in the layout when the screen is wide enough to show the figure.

---

### Final Architecture Summary

```
SpiderReveal (component)
  └── rAF loop: reads scrollY → computes y → gsap.set(figure, {y}) + sets thread height
        └── dispatches CustomEvent('spiderScroll', { y, vh, scrollY, maxScroll })

App.jsx — useSplitEffect (hook)
  └── listens to 'spiderScroll'
        └── computes bell-curve shift
              └── gsap.to('.split-left', { x: -shift }) + gsap.to('.split-right', { x: +shift })

Every section component
  └── adds class 'split-left' or 'split-right' to containers
        └── automatically participates in the split with zero extra code
```

---

## 6. Animation System — A to Z

### A — App-Level Hooks
All global animation hooks live in `App.jsx` and run once after the Loader unmounts:

**`useSplitEffect`** — Listens to the custom `spiderScroll` event. As the Spider-Man figure passes through the viewport, computes a bell-curve intensity (`Math.sin(progress * Math.PI)`) so the push peaks when Spider-Man is at center. All `.split-left` elements shift left by up to 120px; `.split-right` elements shift right. Uses `overwrite: 'auto'` to prevent GSAP conflicts.

**`useTextReveal`** — Scans the DOM for `data-reveal` attributes and applies different animations:
- `data-reveal="chars"` → SplitText char-by-char flip-in (`rotateX: -90 → 0`)
- `data-reveal="words"` → SplitText word-by-word skew-in
- `data-reveal="fade"` → Letter-spacing collapse from 12px to target
- `data-reveal="slide-left"` / `"slide-right"` → Directional x-axis slide
- `data-reveal="scale"` → Scale up from 0.8 with stagger delay

### B — Bell Curve Easing (SpiderReveal)
The split effect does not push linearly. It uses `Math.sin(progress * Math.PI)` to create a bell curve — zero at entry and exit, peak at center. This makes content feel naturally pushed aside and restored, not mechanically yanked.

### C — Custom Cursor Image + Ring Animation
`useCustomCursor` replaces the native OS cursor with a full Spider-Man themed cursor system. Three layers work together:

**1. Cursor image (`s2-cursor.png`)**
The native cursor is replaced globally via CSS `cursor: url('/s2-cursor.png') 32 32, auto` injected onto `body, body *` and `button`. The hotspot offset `32 32` centers the spider image on the click point. This is a PNG of a spider icon — not a dot, a real image cursor.

**2. Trailing ring (`cursor-ring`)**
A `42px` circular `div` with a `1.5px` semi-transparent red border (`rgba(226,54,54,0.55)`) is injected into `document.body`. It follows the cursor with GSAP `duration: 0.18` lag — so it trails slightly behind the image cursor, giving a depth/parallax feel. `transform: translate(-50%, -50%)` keeps it centered on the cursor position. `pointer-events: none` and `z-index: 99998` keep it floating above everything.

**3. Web trail particles**
Every `mousemove` spawns a `4px` red dot (`web-trail`) at the exact cursor position. GSAP immediately tweens it to `opacity: 0, scale: 0.2` over `0.6s`, then removes the element — creating a dissolving breadcrumb trail of red dots as you move.

**4. Click burst**
On every `click`:
- The ring scales to `2.5×` and fades to `opacity: 0` over `0.3s` (`power2.out`), then resets instantly via `gsap.set`
- 6 thin `2px`-wide red lines are spawned at the click point, each rotated at `(i/6) * 2π` radians to spread radially. GSAP tweens their `height: 0 → 60px` and `opacity: 0` over `0.5s` (`power2.out`), then removes them — mimicking web strands shooting outward

All injected DOM elements and the `<style>` tag are removed on hook unmount via the cleanup function.

### D — Data Attributes for Reveal
Using `data-reveal` HTML attributes decouples animation logic from component code. Components mark elements declaratively; `useTextReveal` in App.jsx handles all of them from one place. This prevents scroll trigger duplication across components.

### E — Elastic & Back Easings
Logo and node entrance animations use `elastic.out(1, 0.5)` and `back.out(2)` to give a physical, springy feel — avoiding the sterile look of linear or power easings for hero elements.

### F — Floating Particles
The SpiderVerse section renders 50 particles as absolutely-positioned dots. Each gets a GSAP infinite `yoyo` tween with `random()` values for `y`, `x`, `opacity`, `duration`, and `delay`. This creates an organic drifting starfield effect without any manual keyframe management.

### G — GSAP Context
Every component that uses GSAP wraps its animations in `gsap.context(() => { ... }, sectionRef)` and calls `ctx.revert()` on cleanup. This scopes all ScrollTriggers and tweens to the component's DOM subtree, preventing memory leaks and stale triggers after unmount.

### H — Hero Parallax
The Hero section tracks mouse position via `mousemove` and drives three layers at different speeds via a `requestAnimationFrame` loop:
- City background: moves opposite to cursor at 20px/10px
- Spider logo: follows cursor at 15px/10px  
- Clouds layer: drifts opposite at 40px horizontal only
This creates natural depth without any parallax library.

### I — Image Blend Mode (BackgroundImages)
`mix-blend-mode: screen` is applied to all background images. Screen blend mode mathematically removes dark pixels — anything close to black becomes transparent. This eliminates the plain dark backgrounds of the r1–r5 images without needing manual image editing or transparent PNGs.

### K — Card Push Effect (SpiderVerse)
When the hanging Spider-Man figure descends into the SpiderVerse section, left-side cards push left and right-side cards push right — mimicking a physical crowd parting. The logic:
1. `ScrollTrigger.create` fires once on section entry, landing cards at `x: 0` via staggered `gsap.to`
2. `spiderScroll` listener waits for `arrivedRef.current` to be `true` before doing anything
3. When Spider-Man's `y` is within `rect.top → rect.bottom`, `Math.sin(spiderRelative * Math.PI)` computes a bell curve peaking at mid-section
4. `gsap.to(cards[i], { x: dir * 220 })` applies the spread; when spider exits, `gsap.to(x: 0)` closes the cards back
This is separate from the global `useSplitEffect` — the cards respond to the spider's exact section-local position, not the global viewport position.


`useLenis` initialises Lenis with `smoothWheel: false` and `duration: 0` — meaning scroll position is native 1:1, not artificially smoothed. Lenis is still used because it fires `ScrollTrigger.update` on its scroll event and runs inside `gsap.ticker`, keeping all scroll-driven GSAP animations perfectly in sync with the browser paint cycle.

### P — Panel Float Animation
Each SpiderVerse card has a `panelFloat` CSS keyframe animation with a `calc(var(--idx) * 1.1s)` delay driven by a CSS variable. This staggers each card's gentle vertical float without any JavaScript, keeping the animation cost minimal.

### R — RequestAnimationFrame Loop (SpiderReveal)
The Spider-Man figure position is updated inside a raw `rAF` loop rather than a ScrollTrigger. This is intentional — the figure must update on every frame (not only scroll events) to stay smooth during inertial scroll. The loop also dispatches `spiderScroll` so all other effects stay in sync.

### S — SplitText Char Animations
GSAP's `SplitText` plugin splits heading text into individual `<span>` elements per character, then GSAP staggers their reveal. After completion, `split.revert()` restores the original DOM to keep the document accessible and prevent layout issues. Used in Hero, About, SpiderVerse, and Timeline.

### T — Three.js 3D Model (SpiderMan3D)
`SpiderMan3D` renders a GLB Spider-Man running model into a fixed 90px-tall canvas across the full navbar width using Three.js:
- Ambient, directional (red key), directional (white fill), and point (rim) lights for cinematic shading
- GSAP animation mixer plays the embedded run cycle
- Scroll position maps to the model's X position (`-8 → +10`) so Spider-Man runs across the screen as you scroll
- Rim light intensity pulsates via `Math.sin(elapsedTime)` for a living glow effect

### W — Web Canvas (Footer)
The footer uses a raw Canvas 2D API animation:
- 40 nodes with random velocities bounce inside the canvas bounds
- Every frame, all node pairs within 120px draw a line with opacity `0.12 * (1 - dist/120)` — closer nodes draw brighter lines
- Nodes render as 1.5px red dots
- `requestAnimationFrame` drives the loop; `resize` event resets canvas dimensions

---

## 7. Custom Hooks

### `useLenis`
Initialises a Lenis smooth-scroll instance, ties it to `gsap.ticker`, and calls `ScrollTrigger.update` on every scroll event. Destroys Lenis on unmount.

### `useCustomCursor`
Injects and manages the full Spider-Man cursor system into `document.body`:
- Global CSS sets `cursor: url('/s2-cursor.png') 32 32, auto` on all elements — a real PNG spider image replaces the OS arrow
- A `cursor-ring` div (42px red circle) follows the cursor with GSAP `duration: 0.18` lag
- Every `mousemove` spawns a `web-trail` dot that dissolves via GSAP `opacity/scale` tween
- Every `click` bursts 6 radial web-strand lines from the click point and pulses the ring to `2.5×` scale
- All injected elements (`ring`, `style` tag, trail/burst divs) are cleaned up on unmount

### `useSpiderSplit` (utility)
Helper used in some components to apply the `.split-left` / `.split-right` classes programmatically based on element index.

---

## 8. Global Design System

### CSS Variables (`global.css`)
```css
--spiderman-red: #E23636
--spiderman-blue: #1B3C88
--dark-bg: #050505
--accent-red: #ff2b2b
--accent-gold: #ffd700
--font-display: 'Bebas Neue'
--font-cinzel: 'Cinzel'
--font-playfair: 'Playfair Display'
--font-body: 'Space Grotesk'
```

### Spider Lane Grid
A CSS grid utility class `.spider-split` defines a 3-column layout (`1fr 280px 1fr`) that creates a permanent invisible corridor down the page center — matching the SpiderReveal figure width — so section content naturally avoids the Spider-Man figure without JavaScript measurement. The lane width reduces to `220px` at `max-width: 1024px` via a CSS variable override, and the grid collapses to `1fr` with the gap hidden at `max-width: 900px`.

### Body Background
The body uses a fixed vintage red texture image (`Vintage red background.jpg`) with a centered, semi-transparent spider logo watermark via `body::before` — providing a consistent atmospheric base layer across all sections.

### Scrollbar & Selection
Custom `4px` red scrollbar via `::-webkit-scrollbar` / `::-webkit-scrollbar-thumb` styling. `::selection` uses `background: var(--spiderman-red)` with white text. Mobile (`max-width: 600px`) resets `cursor: auto` to avoid broken custom cursor on touch devices.

### Cursor System (global.css)
The body-level cursor is set to `url('/s2-cursor.png') 32 32, auto` globally so the Spider-Man image cursor applies before React mounts. `useCustomCursor` then adds the ring, trail, and burst layers on top. On mobile the cursor reverts to `auto` via media query.

---

## 9. Problems Faced & Solutions

### Problem 1 — SpiderVerse Card Image Crosscuts (Black Bars)
**Cause:** `object-fit: contain` was set on hero card images. `contain` preserves aspect ratio by adding letterbox bars (black background fill) when the image aspect ratio doesn't match the container.  
**Solution:** Changed to `object-fit: cover` with `object-position: center top`. Cover fills the container entirely by cropping instead of padding, eliminating all black bars.

---

### Problem 2 — Background Images Not Visible
**Cause:** Opacity was set too low (`0.07–0.16`) and the CSS filter included `brightness(0.85)` which darkened already-dim images further. On dark page backgrounds they were nearly invisible.  
**Solution:** Raised opacity to `0.18–0.30` and changed filter to `brightness(1.1)` with reduced grayscale and sepia. Images now read clearly as atmospheric background decoration.

---

### Problem 3 — Background Image Dark/Colored Backgrounds Showing
**Cause:** The r1–r5 images have their own background colors (dark rooms, plain backgrounds) which clashed with the page's dark aesthetic and looked pasted-on.  
**Solution:** Applied `mix-blend-mode: screen` in CSS. The screen blend mode mathematically removes dark pixels — only the lighter subject matter remains visible. No manual image editing required.

---

### Problem 4 — Background Images Floating and Overlapping Randomly
**Cause:** The original implementation used `Math.random()` for positions, `useMemo` for stability, and GSAP to animate them — but 18 randomly placed images inevitably overlapped and clustered.  
**Solution:** Replaced the random system with 5 fixed, hand-placed positions (2 left, 2 right, 1 center-bottom) with explicit coordinates. Removed all GSAP float animations. Images are now stable, evenly distributed, and never overlap.

---

### Problem 10 — SpiderVerse Cards Converging During Entry Instead of Staying Fixed
**Cause:** The original `spiderScroll` handler drove both the card slide-in and the spider push from the same event. `progress` was derived from `rect.bottom` which starts changing the moment the section enters the viewport — so the spread math was running before cards had even arrived, making them animate inward as they entered.

**Solution:** Completely decoupled the two phases. Slide-in now uses `ScrollTrigger.create` with `onEnter` — fires once, lands all cards at `x: 0` via staggered `gsap.to`. The `spiderScroll` listener is guarded by `arrivedRef.current` and only applies a pure `x: dir * push` offset. Push detection uses exact `rect.top / rect.bottom` bounds — spider must be literally inside the section. When spider exits, an explicit `gsap.to(x: 0)` snaps cards back.

---

### Problem 5 — SpiderReveal Split Effect Conflicting with ScrollTrigger
**Cause:** The SpiderReveal runs in a raw `rAF` loop and dispatches custom DOM events. GSAP ScrollTrigger-based animations in sections were sometimes overriding or conflicting with the split-effect x-position tweens.  
**Solution:** Added `overwrite: 'auto'` to all split-effect GSAP tweens. This tells GSAP to automatically cancel any in-progress tweens on the same property of the same target when a new one starts, preventing conflicts without needing manual `gsap.killTweensOf()` calls.

---

### Problem 6 — SplitText Breaking Layout After Animation
**Cause:** GSAP SplitText wraps each character in a `<span>`, which permanently alters the DOM structure. This broke text selection, copy-paste, and sometimes CSS layout (especially with `display: flex` parents).  
**Solution:** Called `split.revert()` in the `onComplete` callback of every SplitText animation. This restores the original text node structure after the animation finishes, so the visual effect plays but the DOM is left clean.

---

### Problem 7 — Lenis + ScrollTrigger Desync
**Cause:** Lenis intercepts scroll events. When GSAP ScrollTrigger also listens to scroll, they can desync — ScrollTrigger reads stale scroll positions and `scrub` animations lag or jump.  
**Solution:** Wired `lenis.on('scroll', ScrollTrigger.update)` so Lenis explicitly triggers ScrollTrigger on every scroll tick. Also set `gsap.ticker.lagSmoothing(0)` to prevent GSAP from self-correcting perceived lag, which caused jumpy scrub animations.

---

### Problem 8 — Three.js Model Not Centered / Off Screen
**Cause:** The GLB model's origin point and default rotation were not aligned to the viewport. The model appeared in an unexpected position or faced away from the camera.  
**Solution:** Manually set `model.rotation.y = Math.PI * 0.1` to angle toward the viewer, and positioned the start point at `x: -8` (off-screen left). Scroll maps `0→1` to `x: -8 → +10` so the model runs across the navbar band from left to right with a lerp smoothing factor of `0.1` per frame.

---

### Problem 9 — Vite Cannot Import Assets from Workspace Root
**Cause:** Images like `peter parker.jpg`, `Miles Morales.jpg` etc. live in the workspace root (`e:/spiderman/`), outside the Vite project directory (`spiderweb/`). Vite's dev server restricts file access to the project root by default.  
**Solution:** Added `server.fs.allow: ['..']` in `vite.config.js` to allow Vite to serve files from the parent directory. Created a Vite path alias `@root` pointing to `path.resolve(__dirname, '../')` so components can import root-level assets as `import img from '@root/peter parker.jpg'`.

---

## 10. Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Install & Run
```bash
cd spiderweb
npm install
npm run dev
```

App runs at `http://localhost:5173` and opens automatically.

### Build for Production
```bash
npm run build
npm run preview
```

### Folder Notes
- All character images (`peter parker.jpg`, `Miles Morales.jpg`, etc.) must remain in the workspace root (`e:/spiderman/`) — they are imported via the `@root` alias
- Public assets (`r1–r5.jpg`, `s1.jpg`, `spider-run.glb`) must be in `spiderweb/public/`

---

*Built with passion for the greatest superhero of all time. 🕷️*
