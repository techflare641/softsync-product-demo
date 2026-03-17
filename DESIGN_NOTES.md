# notes

Went with React/Vite + Tailwind v4 + Framer Motion. Vite because it's fast and zero-config, Tailwind v4 for the new CSS-first setup (no tailwind.config needed), and Framer Motion for the animation orchestration — tried doing the chat sequence with pure CSS keyframes first but coordinating the typewriter + table reveal + suggestion chips was a nightmare without `AnimatePresence`.

The browser mockup is the centerpiece. Recreated the SoftSync sidebar pixel-for-pixel from the app screenshot, then built four tab views that each run their own entrance animation when you switch in. The chat tab has a step-based sequencer that plays through a realistic AI conversation with typewriter effect — spent a while tuning the delays between steps to make it feel natural rather than mechanical (ended up with slightly irregular gaps which reads better than evenly spaced).

Visual direction pulls from attio.com — specifically their tab-based product showcase and the general level of polish in their card UI. Went with a dark theme (deep navy base) because it immediately looks premium and makes the white app mockup pop with contrast — way more interesting than white-on-white. Added subtle ambient gradient orbs and a glow ring behind the browser mockup for depth. Kept the color palette tight (blues + indigo accents on dark neutrals) with Inter throughout. The macOS-style browser chrome frame helps ground the mockup and make it feel like a real product.

Desktop-first as the brief specified. Main container is max 1100px with a fixed 200px sidebar, so everything holds together at standard laptop/desktop widths.
