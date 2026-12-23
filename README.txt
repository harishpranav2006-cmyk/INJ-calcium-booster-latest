INJ CALCIUM BOOSTER — Next.js and React

Windows local development
Use Node.js 24 with npm. Double-click START-WEBSITE.bat or run these
commands in PowerShell from this folder.

npm.cmd ci
npm.cmd run dev

Open http://127.0.0.1:4173 and keep the terminal open. Ctrl+C stops it.
The launcher installs packages only when Next.js is missing.
For a production build run npm.cmd run build followed by npm.cmd start.
Run npm.cmd run check after building for a headless Chrome smoke test.
It uses port 4273 and a separate database under .next/check-data.

Project
- app/page.jsx holds the homepage. app/frame.jsx contains the navigation and footer.
- app/store.jsx manages the browser cart, GSAP, ScrollTrigger and Lenis.
- app/theme.css preserves the INJ styles. app/utilities.css enables Tailwind.
- app/api/[...path]/route.js provides health, config, enquiry, checkout and demo auth routes.
- public/data/site-config.json supplies checkout prices. Keep product copy in sync.
- Local SQLite writes use data/inj_exports.db or INJ_DATA_DIR. Use persistent
  storage and the Node runtime. Static hosting alone cannot run the API.
- legacy contains the old Python and frontend sources for reference only.
  The launcher now uses Next.js. Shared assets remain in public.

Gallery and video
- The pavilion is an illustrative concept. It does not represent actual facilities
  or approved product packaging. The concept artwork and model differ in detail.
- tools/pavilion.png is the ChatGPT Images source for public/assets/pavilion.webp.
- tools/showroom.blend is editable in Blender. tools/showroom.py rebuilds
  the model, GLB and equirectangular JPG using Blender 4.3 from this folder.
  Running it replaces those assets and the .blend file.
- app/tour.jsx loads Pannellum for the panorama and app/model.js uses
  Three.js with orbit controls for the GLB. Both work with local files.
- npm.cmd run media uses Chrome, Three.js and FFmpeg to render the concept pack from app/pack.js via tools/film.mjs. Replace the concept with verified packaging before publication.
  No external generation API or API keys are required.

Before public launch
Customer and admin authentication are disabled. Checkout stores pending orders in the local SQLite orders table. No payments or enquiry emails are sent. Confirm customer support details
and verify product claims, serving directions, ingredients and legal copy.

Homepage film https://www.pexels.com/video/woman-stirring-with-spoon-13662132/
Division photos
https://www.pexels.com/photo/5946720/
https://www.pexels.com/photo/7679720/
https://www.pexels.com/photo/5212345/
https://www.pexels.com/photo/3184291/
Current Pexels photography
https://www.pexels.com/photo/3757376/
https://www.pexels.com/photo/2294361/
https://www.pexels.com/photo/3764011/
The coverage graphic is a schematic of Tiruvannamalai district, not a surveyed boundary. The office is in Vellore.

Run npm.cmd run recipe to rebuild the 16-second preparation film and poster using Chrome, FFmpeg and public/assets/product.png.
https://www.pexels.com/photo/stylish-mature-woman-with-gray-hair-outdoors-29646627/
https://www.pexels.com/photo/elderly-couple-jogging-together-8795582/
