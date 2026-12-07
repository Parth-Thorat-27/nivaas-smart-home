# Nivaas Smart Home

A scroll-driven tour of a smart home, with a shop, cart and enquiry form. The tour is built from AI-generated photos and video clips of a fictional villa (labelled "Illustrative images" on the page). Plain HTML, CSS and JS: no build step and no npm install.

## Before the site goes live

1. **Enquiries.** Fill in `js/config.js`:
   - `whatsapp`: the number that should receive enquiries, digits only with the country code (91 and the 10-digit mobile).
   - `web3formsKey`: sign up free at [web3forms.com](https://web3forms.com) with the email address that should receive enquiries, and paste the key they send you.

   Until both are filled in, the form tells visitors their request did not go through.
2. **Prices and products.** Check every name, price and spec in the `P` array at the top of `js/app.js`. The shop shows them as real prices ("Prices in INR, including GST").
3. **Product photos.** See below.
4. **Link preview.** Once the domain is known, change `og:image` in `index.html` to the full address, e.g. `https://your-domain/assets/og-image.jpg`. WhatsApp and Facebook often ignore relative paths.
5. **Watermark on the videos.** Every Google Flow clip carries a visible ✦ sparkle in its bottom-right corner (the photos do not). Decide whether to keep it or regenerate the clips on a plan without it. The site does not hide it.
6. **Don't upload the originals.** `assets/tour/photos/` and `assets/tour/video/` hold the full-size originals (about 205 MB). The site only loads `assets/tour/web/`.
7. **Privacy notice.** The form collects names and phone numbers. India's Digital Personal Data Protection Act, 2023 covers that; add a privacy notice (and a link to it under the form) with your adviser's wording.
8. **Who you are.** The page has no address, phone number, service area or About section yet. Visitors and search engines look for them.
9. **Leave unused files out of the upload:** `js/scene.js`, `js/vendor/`, `assets/textures/`, `assets/hdri/`, `assets/CREDITS.md`, the originals in `assets/tour/photos/` and `assets/tour/video/`, `concepts/` unless the photo concept is used, and these web copies the film no longer uses: the curtain photos (`*-closed-*.webp`), the 1080p light-switch and opening clips (`lights-*-1080.mp4`, `hero-1080.mp4`).
10. **After any change to the CSS or JS,** raise the `?v=` number on its `<link>`/`<script>` in `index.html` so returning visitors get the new file.
11. Send a test enquiry from the live site and check it arrives on both WhatsApp and email.

## How enquiries work

The contact form and the cart's "Request quote" button (which copies the cart into the message) do two things at once:

- open WhatsApp with the request already typed out to your number (the visitor still presses send), and
- email a copy to you through [Web3Forms](https://docs.web3forms.com) (`POST https://api.web3forms.com/submit` from the browser).

The Web3Forms access key is public by design: their docs say it can only send email to you. A hidden `botcheck` checkbox catches simple spam bots.

## Product photos

Until real product photos exist, each shop entry shows a crop from the house tour of where that device sits, captioned "In the tour: Front door" and so on (the crops are in `assets/tour/web/shop/`, made from the tour photos). To use a real photo, put it in `assets/products/`, named after the product id (`lock`, `cam`, `switch`, `curtain`, `panel`, `strip`, `facade`, `cob`, `dimmer`, `hub`), and add `img:'assets/products/lock.webp'` to that product in the `P` array in `js/app.js`. Real photos are shown on white at 4:3, so cut-outs and studio shots both work; around 1200×900 px, WebP or JPG, under 150 KB each.

## Folder layout

```
nivaas-smart-home/
  index.html            page markup
  css/style.css         all styles
  js/config.js          business settings (WhatsApp number, Web3Forms key)
  js/app.js             products, rooms' product lists, chapters, shop, cart, enquiries, scroll tracking
  js/tour.js            the house film: photos and clips drawn on one canvas
  assets/tour/PROMPTS.md  how the tour's photos and clips were generated
  assets/tour/web/      what the site loads: photos (WebP), clips (MP4, 1080p and 720p),
                        shop/ (crops from the tour photos for the shop)
  assets/grain.png      film grain laid over the tour
  assets/fonts/         Bodoni Moda and Manrope (WOFF2) with their licences
  assets/tour/photos/, assets/tour/video/   full-size originals, not loaded by the site
  js/scene.js, js/vendor/three/, assets/textures/, assets/hdri/, assets/CREDITS.md
                        the earlier 3D house; no longer loaded
  assets/favicon.svg, apple-touch-icon.png, og-image.jpg
  .vscode/              recommends the Live Server extension
  package.json          optional: run with npm
```

## How to run it

You need a local server. Double-clicking index.html won't work because browsers block loading the tour's files from `file://`.

**Option 1: Live Server (easiest)**
1. Open this folder in VS Code (File > Open Folder).
2. Install **Live Server** when VS Code suggests it (or search "Live Server" by Ritwick Dey in Extensions).
3. Right-click `index.html` and choose **Open with Live Server**, or click **Go Live** in the bottom status bar.
4. It opens at http://127.0.0.1:5500 and reloads whenever you save.

**Option 2: npm**
```
npm start
```
Then open http://localhost:5500

**Option 3: Python**
```
python -m http.server 5500
```
Python's server sometimes refuses a request when many arrive at once. The tour retries each photo and clip once, so this is harmless, and Live Server or real hosting doesn't do it.

Works offline except sending enquiries. The fonts (Bodoni Moda and Manrope, Latin only) are served from `assets/fonts/`, not Google Fonts, so the first words show sooner on a phone.

## How the tour works

The photos were made with Nano Banana Pro and the clips with Google Flow (Veo 3.1 Lite, start and end frame); the prompts are in `assets/tour/PROMPTS.md`. `js/tour.js` draws them on one full-screen `<canvas>`, pinned while each room's titles scroll up over it.

**Design.** The page is built like a film about a house at dusk. The owner found two earlier versions too generic (frosted-glass cards, pill buttons, icon tiles), so:

- each room's words are set over the footage like film titles (Bodoni Moda serif, Manrope for everything else), on a soft dark gradient, never in a card;
- the nav shows the film's chapters (one per room) and a thin amber line for progress, and turns solid once the film has passed;
- light film grain (`assets/grain.png`) sits over the footage so it looks less like a clean render;
- warm white on near-black, with amber accents.

**How it plays.** Nothing on the page switches anything: the lights are part of the film. Each room is three scroll sections (beats), in order from the garden to the washroom, then the aerial view:

1. **Arrive**, lights on: the room's title, description and products.
2. **Lights off**: the room's light-switch clip is scrubbed backwards (it was made from lights off to lights on). No text is shown over this beat or the next.
3. **Lights back on**: the same clip scrubbed forwards.

Then the walk clip for that stretch carries on to the next room. After the washroom the camera rises to the aerial view ("Every room, one app"). Each section's `data-room` and `data-beat` in `index.html` tell `js/tour.js` what to show; at rest the sharp photo is shown, and every clip starts on one beat's photo and ends on the next one's.

- **Photos** are cropped to 16:9 exactly as Flow framed the clips, so photo and clip line up, at 2560×1440 (phones get 1920×1080 copies, `*-1920.webp`).
- **Clips** are re-encoded without sound and with a keyframe every 6 frames, which keeps scrubbing smooth (median frame 8 ms on this laptop). Walk clips are 1080p on large screens and 720p on phones; light-switch clips and the opening shot are 720p everywhere.
- **Loading is kept to what the visitor is about to see:** photos of the current beat and its neighbours; the clip for the stretch being scrolled, and the next one from half way, only once the visitor scrolls; the opening shot only on large screens without data saving. Measured on a local server, the first 6 seconds without scrolling download about 0.55 MB on a phone and 4.5 MB on a desktop (most of it the opening shot).
- **Phones** (760 px wide or less): the film is a frame at the top of the screen that fades into the page, with each room's words resting below it, so 40–50% of each 16:9 frame's width shows instead of the 25–32% a full-height crop would show (measured at 360×640, 390×844 and 412×915). While a room's lights go off and on there are no words, so the frame grows to fill the screen and shrinks back when the next room's words arrive. Words fade as their section moves on, so they never sit over the picture. The frame's height comes from where each section's words rest (`measureBands()` in `js/tour.js`). Checked at 360×640, 375×667, 390×844 and 412×915.
- **Phones held sideways** (under 500 px tall) get the full-screen film, as on a computer, with a slimmer nav, each room's words and products side by side, and the shop, steps and contact form in columns, so nothing needs more than a short scroll.
- **A room's products on a phone** sit in one row under its words, each a small chip with its price and add button, so the words keep their room below the picture.
- **Every link and button** on a phone has an area at least 44 px tall to tap, even where it looks smaller.
- **Computers are unchanged:** the phone and sideways rules above apply only up to 760 px wide or under 500 px tall, and the page was checked element by element against the original at 1024, 1280 and 1440 px wide.
- **A clip that arrives late** (slow network) fades in over 0.3 s on the frame that matches the scroll, instead of cutting in.
- **Reduced motion:** visitors who ask for it get crossfades between the photos instead of footage, and no moving opening shot.
- **Without video support** (some browsers lack H.264) the film falls back to the same crossfades on its own.

`NV.tour` in the browser console shows the film's state (beats, loaded photos and clips).

## Concept: photo walkthrough

`concepts/photo-tour/` is a separate design concept, not part of the live site: the same house told with the photos alone and no light switching. Each room is introduced, then the camera glides and zooms to each device in turn with its product card, ending on the floor plan with the hub and an index of everything on offer. It reuses the site's web photos and shop crops. To view it, serve the project folder (for example `python -m http.server 5600`) and open http://localhost:5600/concepts/photo-tour/. Its links to the main site are relative (`../../index.html`), so they work once both are on the same host. "Ask about it" opens the main site's form with the product named in the message (`?enquire=<product name>`, read in `js/app.js`; only exact product names are accepted). Delete the folder, or leave it out of the upload, if it isn't used.

How the concept moves (all in `concepts/photo-tour/tour.js` and `tour.css`):

- **Between rooms** the camera pushes towards the room's way out (`exit` on each room in `ROOMS`) and blurs, the screen dips to dark while the next room's name is set large in the middle with its letters drawing together, and the next room comes into focus as the camera settles.
- **On each device** the rest of the photo dims around it, a ring draws itself around the device, and an amber line draws from the device to its card's title (wide screens only).
- **Cards** come in line by line: each line rises and sharpens in turn, the spec rules draw across, and a room's title wipes up into view. A card clears away as soon as it slides under the header.
- **Phones and upright tablets** get the same moves without blur, which is costly on phone graphics chips. As on the main site, the photo is a frame at the top of the screen that fades into the page (`--band`, set per step in `tour.js`), the card rests below it, and cards clear away sooner so they never ride up over the picture. **Reduced motion** keeps the dip to dark and the room names, with no camera moves or blur.

Measured in Edge at 1600×900 on this laptop, frames during a room change took about 16 ms (median), in time with the screen's refresh.

## Where to edit

- Products and prices: the `P` array at the top of `js/app.js`
- Which products are listed in each room: `data-prods` on the room's first section in `index.html`
- Room titles and text: each room's first section in `index.html`
- Colours and fonts: the `:root` variables at the top of `css/style.css`
- Rooms, their photos, and what stays in view on phones: `ROOMS` at the top of `js/tour.js`
