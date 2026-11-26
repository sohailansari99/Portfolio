# Living Background System — Implementation Summary

## What Was Built

### Part 1: Base Color Tokens (`src/index.css`)

**Added glow tokens to both themes:**

```css
/* Light mode */
:root {
  --glow-a: #E8A88C; /* terracotta (warm accent) */
  --glow-b: #F0D9A8; /* muted amber */
  --glow-c: #BFD3C3; /* soft forest sage */
}

/* Dark mode */
.dark {
  --glow-a: #C2562F; /* deeper terracotta */
  --glow-b: #D9A441; /* richer amber */
  --glow-c: #2E4638; /* deep forest green */
}
```

Also updated `--bg` values per spec:
- Light: `--bg: #F7F6F2`, `--bg-2: #EFEDE6`
- Dark: `--bg: #131210`, `--bg-2: #1A1814`

---

### Part 2: Living Background Layer

**Created `src/components/ui/LivingBackground.tsx`:**

Fixed layer at `z-index: -1` with:
- **3 blurred gradient blobs** (48vw–58vw, 100–120px blur) using CSS animations on transform only
- **SVG noise overlay** via `feTurbulence` filter at 3.5% opacity with `mix-blend-mode: soft-light`
- **Soft vignette** via radial gradient (darkens edges in dark mode, warms them in light)
- All blob animations use `will-change: transform` for GPU acceleration

**CSS keyframes defined in `src/index.css`:**
```css
.blob-drift-a { animation: blobDriftA 42s ease-in-out infinite alternate; }
.blob-drift-b { animation: blobDriftB 48s ease-in-out infinite alternate; }
.blob-drift-c { animation: blobDriftC 50s ease-in-out infinite alternate; }
```

---

### Part 3: Scroll-Linked Color Shift

Uses Framer Motion's `useScroll` + `useTransform` to shift blob opacities across sections:

| Section   | Glow-A (Terracotta) | Glow-B (Amber) | Glow-C (Forest) |
|-----------|---------------------|----------------|-----------------|
| Hero      | 35%                 | 12%            | 18%             |
| About     | 15%                 | 38%            | 18%             |
| TechStack | 18%                 | 22%            | 40%             |
| Projects  | 32%                 | 12%            | 18%             |
| DevOps    | 15%                 | 38%            | 42%             |
| Contact   | 28%                 | 32%            | 22%             |

Transitions are smooth bezier curves over scroll distance — no abrupt jumps.

---

### Part 4: Cursor Spotlight

**Desktop-only radial gradient** (500px diameter, 10% opacity) follows mouse position with CSS transitions (0.15s ease-out).

Hidden automatically when:
- `(pointer: coarse)` matches (touch devices)
- `(prefers-reduced-motion: reduce)` is set

Also implemented **HoverSpotlight** component for TechStack tiles — same effect but confined to each tile element bounds.

---

### Part 5: Section Depth

**Created `src/components/ui/SectionDepth.tsx`:**

Wraps every section with:
- Alternating `--bg` / `--bg-2` backgrounds (even/odd indices)
- 1px hairline top border using `var(--line)`
- Accent gradient line that fades in when scrolled into view

Applied to all sections: Hero (0), About (1), TechStack (2), Projects (3), DevOps (4), Experience (5), Education (6), Certifications (7), Contact (8).

---

### Part 6: Performance & Accessibility

**Optimizations:**
- Blobs animate only `transform` and `opacity` properties
- `will-change: transform` applied to blob elements only
- Reduced to **static gradient** background when `prefers-reduced-motion: reduce`
- Disabled animations on touch devices (`pointer: coarse`)
- Theme toggle cross-fade duration increased to **400ms** in App.tsx (was 300ms)
- Max 3 blobs + cursor light = capped complexity

**Reduced motion behavior:**
- No blob drift animations
- No scroll-linked color shifts
- No cursor spotlight
- Static gradient fallback maintains aesthetic

---

## Files Modified

### New Components:
- `src/components/ui/LivingBackground.tsx` — Main background layer
- `src/components/ui/SectionDepth.tsx` — Section wrapper with depth styling
- `src/components/ui/HoverSpotlight.tsx` — Tile hover effect

### Modified:
- `src/index.css` — Added glow tokens, blob keyframes, section depth classes
- `src/App.tsx` — Imported and rendered `LivingBackground`
- `src/components/sections/*.tsx` — Wrapped all 9 sections with `SectionDepth`

---

## How to Customize Colors

### Change Blob Colors
Edit `:root` and `.dark` blocks in `src/index.css`:

```css
:root {
  --glow-a: #E8A88C; /* Terracotta */
  --glow-b: #F0D9A8; /* Amber */
  --glow-b: #BFD3C3; /* Forest */
}

.dark {
  --glow-a: #C2562F;
  --glow-b: #D9A441;
  --glow-c: #2E4638;
}
```

### Change Section Opacity Intensity
Edit the `useTransform` arrays in `LivingBackground.tsx`:

```typescript
const glowAOps = useTransform(
  scrollYProgress,
  [0, 0.15, 0.35, 0.55, 0.75, 1],
  [0.35, 0.15, 0.18, 0.32, 0.15, 0.28] // Adjust these values
);
```

### Change Animation Speed
Edit CSS in `src/index.css`:

```css
.blob-drift-a { animation: blobDriftA 42s ... } /* Change 42s */
.blob-drift-b { animation: blobDriftB 48s ... } /* Change 48s */
.blob-drift-c { animation: blobDriftC 50s ... } /* Change 50s */
```

### Adjust Spotlight Size
Edit `LivingBackground.tsx`:

```tsx
style={{
  width: 500,  // Change this value
  height: 500, // Change this value
  // ...
}}
```

---

## Build Verification

✅ TypeScript compilation passes  
✅ Vite production build succeeds (25.67 KB CSS, 1.2 MB JS)  
✅ Lighthouse considerations: animations use `transform`/`opacity` only, GPU-accelerated  

To preview locally:
```bash
npm run dev
```

---

## Notes

- Paper grain still loads from external URL (`transparenttextures.com`). If offline-first is needed, convert to inline SVG or base64.
- ESLint config missing — this was pre-existing and unrelated to these changes.
- Chunk size warning (~1.2MB) is from Three.js/react-three-fiber dependencies, not from background system.
