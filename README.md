# Tejaswi — Designer & Developer portfolio

React + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

## Run it
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```
Deploy to Vercel: `npx vercel --prod` (framework: Vite, output: dist).

## Edit content
Everything lives in **`src/data/content.ts`**.

- **Photos:** put files in `public/images/` and set `src: "images/name.jpg"` on a chapter's or project's `visual`
  (optionally `focus: "70% 60%"` to choose the crop). Real photos show in black & white until hovered.
  With no `src`, generated artwork is shown. The coneflower sticker in Contact is `contactPhoto`.
- **Hero placement:** `heroLayout` — `[left %, top %, width vw, layer]` for desktop and mobile.
- **Projects:** add or remove objects in `projects`. Set `url` for a "View case study" button and `year` for the Year field.
- **Socials:** entries with an empty `url` are hidden (add GitHub / Behance).

## Curved text & folds
`src/components/Doodles.tsx` — `CurvedText` (text on an arc), `CircleText` (slowly turning ring of text) and `FoldCorner`.
Folded corners use the `.fold` class in `src/index.css`.
