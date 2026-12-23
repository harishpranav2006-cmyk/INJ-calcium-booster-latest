# INJ homepage handoff

Work is on `redesign/homepage`. Use `npm ci` for a fresh checkout, then `npm run dev` and open http://127.0.0.1:4173/. A new private browser session plays the opening again. Skip Intro, Escape, Tab or scrolling ends it. Reduced motion and deep links bypass it.

[Watch the desktop walkthrough](campaign-tour.mp4) ? [View the desktop hero](centered-hero.png)

Drag horizontally on the jar to inspect the pack. Pause freezes the rotation and floating movement. Reset brings the front label back and leaves it paused. Desktop users can also step through 45-degree turns with the arrow buttons. The chapter camera animates toward the mixing panel during the second preparation step, with an image fallback. On larger screens, scrolling advances the four gallery views. Touch users can swipe or use the arrow buttons.

## Implementation

- `app/page.tsx`, `app/site.ts`, `app/sitemap.ts` and `app/robots.ts` provide the homepage, metadata, product JSON-LD and crawl settings. The supplied Vercel address is the default base. Set SITE_URL to the approved production origin before deployment.
- `app/campaign/Campaign.tsx`, `content.ts` and `home.css` provide the layout, verified copy and product views. The hero uses midnight emerald (#031E17), deep emerald (#064E3B), forest (#14532D), rich emerald (#2D8063), teal (#0F766E), sage (#A7C4A0), champagne (#D6BC83), cream (#FFF4D8) and milk white (#FAFAF5). The Tailwind lighting layers remain available when the GLSL shader is disabled. The campaign passes an optional studio lighting flag to app/pack.js, keeping the standalone product viewer on its original lighting. The front image supplies both the body and the masked lid. The separation is a 2.5D illustration without a modeled interior or simulated screw threads.
- `opening.ts` defines the four-second GSAP sequence and session behavior. The lid lifts at 1.96 seconds and closes from 2.70 to 3.13 seconds. The powder follows two arcs that converge at the rim. The jar stays centered. The Anton headline briefly breaks into four shards per letter, then reassembles by 4.21 seconds. After the reveal, `turntable.ts` uses the existing Three.js pack from `app/pack.js` for a slow 16-second rotation. Reduced motion and browsers without WebGL2 retain the original front image. `powder.ts` draws cached grain clusters with fewer particles on mobile. [Watch the mobile opening](powder-opening.mp4). `motion.ts` coordinates Lenis, ScrollTrigger, the gallery and pointer motion. `FluidCanvasBackground.tsx` loads `Paint.tsx` for WebGL2 displays at least 900px wide with motion enabled. The Three.js shader uses Fiber and Drei. The CSS fallback remains visible without WebGL. Rendering pauses offscreen.
- `app/layout.jsx` includes `Analytics.tsx`. `app/interactive.jsx` signals successful enquiries without sending form fields. Scripts require configured IDs and explicit opt-in. Consent is stored in local storage. Disable analytics revokes the selection and reloads. No purchase event is configured. Check automatic history tracking in the analytics dashboard to avoid double counting manual page views.

## Inputs still needed

1. The INJ preparation guide and front label identify powder. The animation borrows the tablet storyboard?s timing only. To upgrade to a physically accurate opening, provide an open-jar reference and a verified GLB with separate lid, neck, body, correct pivot, label artwork and measurements. The showroom GLB is unrelated.
2. For an optional approved film, match the same four-second timeline against a warm cream backdrop. Check the pack against the supplied label and opening reference before publishing. Encode the approved master with FFmpeg as H.264 MP4 and VP9 WebM, provide a smaller mobile rendition and extract a still of the settled jar. The included MP4s record browser animations for review only. No external video generation or new Blender model was used.
3. Add permissioned customer quotes and names to the testimonials array in content.ts. The section and navigation link stay hidden until then. Provide a verified WhatsApp number, social URLs, privacy policy and legal links. The existing enquiry form is available.
4. Configure .env.local using .env.example. Leave optional identifiers blank until approved. Restart development or rebuild after changing them. Verify actual tag delivery in the live dashboards after approval.

## Verification

Run `npm run lint` for campaign and related TypeScript files, `npm run typecheck`, `npm run build`, `npm run check:campaign`, `npm run check` and `node tools/analytics-check.mjs`. Chrome is required. The analytics fixture uses test identifiers and intercepts third-party requests. Screenshots are in .tools.

Local Chrome performance samples from the production build follow. Each test opens the homepage and uses Explore Product. Resource transfer includes resources requested during that interaction.

| Viewport | LCP | CLS | Longest sampled interaction | Resources |
| --- | --- | --- | --- | --- |
| 390 × 844 | 1792 ms | 0.019 | 40 ms | 679 KB |
| 1440 × 860 | 216 ms | 0.039 | 48 ms | 738 KB |
| 1024 × 860, WebGL disabled | 276 ms | 0.030 | 40 ms | 490 KB |

Hero contrast was sampled at 320, 390, 768 and 1440 pixels. The lowest observed ratio was 3.6 to 1 for oversized lettering and 6.2 to 1 for smaller hero text, excluding the product image and controls. These samples represent individual frames of the moving background.

These are local, unthrottled samples. Field INP, Lighthouse mobile score, Safari and Instagram/Facebook device testing remain unverified. LCP does not measure completion of the four-second animation.

## Homepage shop
The second section uses ProductFeature.tsx and shop.css. Four editorial Pexels scenes share one pack and price. The photo labels describe themes and do not identify the people as customers. Buy Now starts a separate checkout and leaves saved cart items intact. Add to Cart updates local storage. Neither action takes a payment. The consent-gated analytics events exclude photo selections.
Run node tools/shop-check.mjs after the production build to exercise both paths and the carousel in Chrome.
