# INJ CALCIUM BOOSTER — PREMIUM CINEMATIC WEBSITE REDESIGN

## 1. Project objective

Act as a senior creative frontend developer, award-winning UI/UX designer, creative director, GSAP animation specialist and Three.js developer.

Redesign the existing INJ Calcium Booster website into a world-class, premium, colourful, immersive single-product presentation website.

Existing website:
https://inj-calcium-booster-hwy0dowri-growth-elite.vercel.app/

Primary creative reference:
https://elvou.com/

Secondary references:
- https://magicspoon.com/
- https://goli.com/
- https://shubhpanda.com/work/origanimo

Take inspiration from ELVOU's premium product presentation, artistic visual direction, product-focused compositions and immersive experience. Do not directly clone its branding, source code, content or proprietary assets.

The website must feel like it was designed by a professional international creative agency rather than generated using a generic AI website builder.

This is primarily a product presentation and customer awareness website intended for visitors arriving through Meta advertisements.

Do not display product pricing, discount percentages, shopping cart icons or aggressive sales banners unless explicitly requested.

## 2. Existing project and assets

Before making changes:

- Inspect the complete existing repository.
- Understand the current architecture, components and dependencies.
- Identify all existing product photographs, logos, videos, testimonials and brand assets.
- Preserve genuine product information and existing functional integrations.
- Reuse the original INJ product photographs.
- Do not replace the actual product packaging with AI-generated alternatives.
- Do not modify the logo, packaging design or product label.
- Do not invent ingredients, certifications, customer reviews or health claims.
- Identify missing assets and document them separately.
- Preserve the original project using a separate redesign branch.

## 3. Required technology stack

Use the following technologies where appropriate:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- @gsap/react
- Lenis
- Three.js
- React Three Fiber
- React Three Drei
- Swiper.js, if required
- Next.js Image optimisation
- Meta Pixel
- Google Analytics 4

External creative asset production workflow:

- Blender for accurate product modelling.
- Google Flow / Veo for cinematic product advertising videos.
- ChatGPT Images for supporting creative backgrounds and visual concepts.
- FFmpeg for video compression and image sequence extraction.
- Figma for visual planning and client approval.

Do not install unnecessary libraries simply because they are listed.

Pannellum is not required. Razorpay should only be integrated if payment functionality is requested.

Use the existing compatible framework version unless an upgrade is necessary.

## 4. Creative visual direction

Create a bold, colourful, sophisticated and modern nutrition brand identity.

The design must feature:

- Oversized editorial typography.
- Large product photographs.
- Artistic asymmetrical compositions.
- Full-width visual sections.
- Premium colour blocking.
- Purposeful negative space.
- Smooth visual transitions.
- Organic background shapes.
- Realistic product shadows.
- Subtle visual textures.
- High-quality product-focused storytelling.

Extract the primary colour palette from the actual product packaging.

Use complementary accent colours to create visual richness while maintaining brand consistency.

Avoid generic gradients, excessive glassmorphism, excessive rounded cards, glowing borders, repeated icon grids, unnecessary floating elements and generic AI-generated layouts.

Use a maximum of two complementary font families.

The website should look visually distinctive even when all animations are disabled.

## 5. Navigation bar

Create a minimal premium navigation bar containing:

- Original INJ logo.
- Home.
- About Product.
- Why INJ.
- Testimonials.
- Contact Us.

Use smooth anchor navigation.

The navigation should initially integrate with the hero background and transition into a readable sticky navigation bar after scrolling.

Add subtle GSAP entrance animations, animated hover underlines and a polished mobile navigation menu.

Do not include pricing or cart functionality in the navigation.

## 6. Hero section — signature experience

Create a visually striking, full-screen hero section inspired by premium international supplement websites.

Include:

- INJ EXPORTS brand identification.
- INJ Calcium Booster product name.
- A short approved brand tagline.
- Original product photograph.
- Explore Product CTA.
- Minimal scroll indicator.

Use oversized typography that interacts visually with the product composition.

The product must remain the central visual element.

Create a GSAP entrance timeline:

1. Reveal the background.
2. Reveal the main headline using a masked text animation.
3. Introduce the product using scale, opacity and subtle rotation.
4. Reveal the supporting content.
5. Introduce the CTA and scroll indicator.

Use subtle product floating movement and controlled desktop parallax.

Do not create a long blocking preloader.

The hero must remain readable and visually complete before the animation libraries finish loading.

No price, discount or purchase urgency messaging should appear.

## 7. Product introduction section

Create an editorial-style section introducing INJ Calcium Booster.

Use existing product photographs from different angles.

Present the product name, approved description, nutritional purpose and relevant product details.

Use large images rather than small feature cards.

Implement:

- Scroll-triggered image reveal.
- Clip-path or mask transitions.
- Staggered typography animations.
- Subtle image parallax.
- Smooth background colour transitions.

Maintain excellent readability and visual hierarchy.

## 8. Why use INJ Calcium Booster?

Create a signature scroll-based storytelling section.

On desktop, use a two-column composition:

- One side contains the product visual.
- The other side contains changing product information.

Use GSAP ScrollTrigger to pin the section and reveal each approved product benefit sequentially.

For each stage:

- Transition the background colour.
- Animate the headline.
- Reveal the supporting text.
- Change the product position or orientation.
- Update a subtle progress indicator.

Use verified nutritional information from the existing website or client-approved documents.

Do not invent claims about treating diseases, preventing medical conditions, guaranteed results or suitability for particular age groups.

On mobile, replace complex pinning with a natural vertical storytelling layout.

## 9. Product photography showcase

Create an immersive product gallery using the existing photographs.

Avoid conventional small thumbnail grids.

Use a combination of:

- Full-width photographs.
- Editorial image compositions.
- Macro product details.
- Horizontal image transitions.
- Product label close-ups.
- Smooth hover effects.

Use GSAP ScrollTrigger for desktop horizontal storytelling where appropriate.

On mobile, use touch-friendly natural scrolling or swipe interactions.

Do not stretch, distort or alter the product packaging.

## 10. Interactive 3D product experience

If an accurate product model is available, create a premium 3D showcase using:

- Three.js.
- React Three Fiber.
- React Three Drei.
- GLB or GLTF model format.

Use realistic studio lighting, physically based materials, contact shadows and subtle camera movement.

Allow the user to inspect the product from different angles.

Synchronise product rotation, scale and camera position with GSAP ScrollTrigger.

The product should move naturally between storytelling stages.

Optimise the model using appropriate texture compression and geometry compression.

Lazy-load the 3D canvas.

Provide a static product photograph fallback for low-performance devices, unsupported WebGL and reduced-motion preferences.

If no accurate 3D model exists, do not create an inaccurate generic bottle. Instead, use the original product photographs with GSAP-based 2.5D movement and document the required 3D assets.

## 11. Cinematic product advertisement

Create an optional full-width cinematic product video section.

Use a genuine client-provided video or an approved video produced using Google Flow / Veo.

The video should feature accurate product packaging and premium studio lighting.

Use FFmpeg to optimise the video for web delivery.

Support:

- Poster image.
- Muted inline playback.
- Lazy loading.
- Play and pause controls.
- Mobile-friendly delivery.
- Reduced-motion fallback.

If an optimised image sequence is available, optionally implement scroll-controlled playback using a canvas and GSAP ScrollTrigger.

Do not generate fake product demonstration footage or unsupported medical visualisations.

If the video is unavailable, create an elegant photographic showcase instead.

## 12. Testimonials section

Design a premium testimonial experience.

Use only genuine client-provided customer testimonials.

Create large editorial quotations, customer portraits where available and subtle transition effects.

Implement:

- GSAP staggered reveal.
- Horizontal testimonial transitions.
- Animated quotation typography.
- Previous and next controls.
- Swipe support on mobile.
- Optional Swiper.js integration.

Avoid generic testimonial cards with heavy shadows.

Do not fabricate customer names, ratings, photographs, review counts or customer outcomes.

If genuine testimonials are unavailable, omit the section until the client supplies them.

## 13. Final CTA and footer

Create a powerful closing section using the original product photograph.

Include:

- Product name.
- Short approved brand message.
- Contact Us button.
- WhatsApp enquiry button, if a verified number is available.
- Original company logo.
- Verified contact information.
- Relevant privacy and legal policies.

Use a cinematic final reveal with GSAP.

Do not display product pricing.

Do not create fake checkout functionality.

## 14. GSAP animation architecture

Build a maintainable animation system rather than scattering animation logic across the project.

Use:

- GSAP timelines.
- ScrollTrigger.
- gsap.context or useGSAP.
- gsap.matchMedia for responsive animations.
- Staggered reveals.
- Masked text animations.
- Image parallax.
- Scroll scrubbing.
- Section pinning.
- Product transforms.
- Background colour transitions.
- Animated typography.
- Controlled hover micro-interactions.

Use transforms and opacity wherever possible to improve performance.

Integrate Lenis correctly with GSAP ScrollTrigger and the animation ticker.

Ensure that animations and event listeners are cleaned up when components unmount.

Refresh ScrollTrigger after relevant fonts, images and dynamic content have loaded.

Avoid animation conflicts, layout shifts, scroll hijacking, excessive pinning and unnecessary motion.

Respect prefers-reduced-motion.

## 15. Mobile-first experience

The majority of visitors may arrive from Instagram and Facebook advertisements.

Therefore, mobile performance and presentation are essential.

Test the website at:

- 360px.
- 390px.
- 430px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

On mobile:

- Reduce heavy animations.
- Avoid complicated scroll pinning.
- Optimise product image dimensions.
- Use readable typography.
- Keep CTAs easily accessible.
- Prevent horizontal overflow.
- Ensure smooth touch scrolling.
- Provide lightweight alternatives to 3D and video.
- Support Instagram and Facebook in-app browsers.

The mobile experience must feel intentionally designed, not like a compressed desktop layout.

## 16. Performance requirements

Target excellent Core Web Vitals and a Lighthouse mobile performance score of 90 or above where feasible.

Aim for:

- LCP of 2.5 seconds or less.
- INP of 200 milliseconds or less.
- CLS of 0.1 or less.

Implement:

- Next.js Image optimisation.
- Responsive image sizes.
- WebP or AVIF assets.
- Font optimisation.
- Dynamic imports.
- Lazy loading.
- Code splitting.
- Lightweight animation logic.
- Deferred nonessential scripts.
- Compressed video and 3D assets.

Prioritise the hero product photograph.

Do not lazy-load the primary above-the-fold image.

Do not allow cinematic effects to delay essential content.

Measure actual performance rather than claiming targets have been achieved without testing.

## 17. SEO and advertisement tracking

Implement:

- Appropriate page title.
- Meta description.
- Open Graph metadata.
- Social sharing image.
- Semantic HTML.
- Accessible headings.
- Sitemap.
- Robots configuration.
- Product structured data where supported by verified information.

Integrate Meta Pixel and Google Analytics 4 using environment variables and appropriate consent handling.

Track relevant events:

- Page view.
- Product view.
- Explore Product click.
- Testimonial interaction.
- WhatsApp click.
- Contact click.
- Lead submission.

Do not fire Purchase events unless a real successful purchase occurs.

Avoid duplicate tracking events.

Do not expose private credentials.

## 18. Accessibility and quality assurance

Ensure:

- Accessible colour contrast.
- Keyboard navigation.
- Meaningful image alt text.
- Visible focus states.
- Accessible mobile menus.
- Reduced-motion support.
- Accessible video controls.
- Functional buttons and links.
- No broken images.
- No hydration errors.
- No console errors.
- No horizontal overflow.

Test on Chrome, Safari and common mobile browsers.

## 19. Suggested component architecture

Organise the application into reusable components:

- Navbar
- HeroSection
- ProductIntroduction
- ProductBenefits
- ProductGallery
- ProductScene
- CinematicShowcase
- Testimonials
- ContactCTA
- Footer
- SmoothScrollProvider
- AnalyticsProvider
- AnimationUtilities

Separate content, assets, animation configuration and business logic.

Avoid unnecessary client components.

## 20. Implementation workflow

Phase 1: Audit the existing project and assets.

Phase 2: Establish the visual direction and design system.

Phase 3: Implement the complete responsive static layout.

Phase 4: Integrate GSAP, ScrollTrigger and Lenis.

Phase 5: Add the optimised product gallery and optional 3D experience.

Phase 6: Integrate approved cinematic assets and testimonials.

Phase 7: Implement SEO, analytics and accessibility.

Phase 8: Perform mobile testing, production build and performance optimisation.

## 21. Final deliverables

Provide:

- Complete working source code.
- Responsive production-ready website.
- Reusable components.
- Maintainable animation architecture.
- Asset requirements documentation.
- Environment variable example file.
- README with installation and deployment instructions.
- Testing results.
- Summary of modifications.
- List of missing client assets or integrations.

Run the appropriate linting, TypeScript checking and production build commands.

Resolve errors before presenting the final implementation.

Do not merely provide a design explanation. Implement the website in the existing project.

The final experience should feel like a premium international nutrition product campaign with sophisticated creative direction, purposeful animations, original product photography and excellent mobile usability.

Prioritise visual quality, product authenticity, performance and customer trust over the number of animations.
