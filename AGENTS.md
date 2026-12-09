<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project notes

- This is Rohan's personal portfolio. All visible content lives in `src/content/profile.ts`. Change content there, not in components.
- Recorded demo media is merged in from `src/content/demo-media.json`, which `npm run record:demos` writes.
- Keep the site light. The hero (`src/components/3d/ClayStage.tsx`) is static clip-art with one CSS float. The WebGL scene, Lenis smooth scroll, the custom cursor, the grain overlay and tilt cards were removed on 9 Dec 2026 because they made desktop scrolling stutter. Don't bring back three.js, scroll hijacking, full-screen blend or blur layers, or autoplaying video grids.
- `BrandIcon` imports all of simple-icons. Use it only in server components so the icon data never reaches the client bundle.
- Before pushing, run `npm run lint` and `npm run build`. CI runs both steps on Node 24.
