# INJ homepage planning notes

[Full creative brief](homepage-brief.md)

Keep the existing multi-page routes. Plan the homepage as a single-product campaign for visitors from Meta ads. Use the homepage navigation to reach Home, About Product, Why INJ, Testimonials and Contact Us. Preserve access to the other pages.

| Priority | Technology and purpose | Current project |
| --- | --- | --- |
| Essential | Next.js App Router for routing, Tailwind CSS for responsive UI | Installed |
| Essential | TypeScript for maintainable components | Existing pages use JSX |
| Essential | GSAP timelines and ScrollTrigger for scroll storytelling | Both used in app/store.jsx |
| Essential | Figma for client design approval | Approved design pending |
| Essential | Meta Pixel for conversion tracking | Confirm configuration before activation |
| High | Lenis for smooth scrolling | Used in app/store.jsx |
| High | Three.js for product interaction | Installed |
| High | React Three Fiber for React integration and Drei for lighting, cameras and controls | Neither listed in package.json |
| High | Blender for accurate product modeling | Existing showroom model is a separate asset |
| High | Google Flow or Veo for ads and ChatGPT Images for creative assets | Preserve authentic product photography and packaging |
| High | FFmpeg for compression and frame extraction | Installer dependency present |
| High | Google Analytics 4 for visitor behavior | Confirm configuration before activation |
| Optional | Swiper.js for product and review carousels | Evaluate against approved design |
| Conditional | Razorpay for online payments | Only if payment requirements arise |
| Unnecessary for homepage | Pannellum for panoramas | Existing gallery uses it |

## Creative priorities

Use ELVOU as the primary reference. Derive colors from the actual pack. Center the original product in a full-screen hero with oversized type and an Explore Product action. Sequence the background, headline, pack, supporting copy and controls. Respect reduced motion and keep mobile interactions lightweight.

Follow with product introduction, verified benefits, photography, interactive product views, approved film, genuine testimonials and contact. Keep prices, discount banners and cart icons off the campaign homepage. Preserve existing shopping functionality on the product route.

## Inputs to verify before publication

Confirm the approved tagline, product claims, testimonial permissions, final ad footage, product model accuracy, tracking IDs and consent configuration. Never invent reviews, ingredients, certifications or health claims.
