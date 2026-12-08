# Nivaas Smart Home

A scroll-driven tour of a smart home (`index.html`), a products page (`products.html`), a page for each product (`product.html?id=lock`), and a page about controlling the house from the phone app from anywhere (`app.html`). The tour is built from AI-generated photos and video clips of a fictional villa. Until 8 Dec 2026 the pictures were labelled "Illustrative image(s)" on the pages; Parth then asked for every such label to be removed (see [Product photos](#product-photos)). Every page has two interfaces, one for laptops and one for phones (see [Two interfaces](#two-interfaces-laptops-and-phones)). Plain HTML, CSS and JS: no build step and no npm install.

## Before the site goes live

1. **WhatsApp number.** At the client's request (7 Dec 2026) the site is a showcase: no prices, no cart and no enquiry form. Its one way to reach the business is the "Not sure where to start? / Book a free home visit" panel at the end of the home page, the products page, the app page and the photo walkthrough, and on phones the "Book a visit" button in the tab bar of every page. The button opens a WhatsApp chat with "Hello Nivaas, I would like to book a free home visit." already typed (the visitor still presses send). The number is `whatsapp` in `js/config.js` (digits only with the country code; set to +91 98194 14040 on 7 Dec 2026). If it is ever emptied, the button leads nowhere and the browser console says so. After changing it, raise `config.js?v=` in `index.html`, `products.html`, `product.html`, `app.html` and `concepts/photo-tour/index.html`. Any link with `data-wa="<message>"` becomes such a button (see `js/app.js`).
2. **Products.** Check every name and spec in the `P` array at the top of `js/app.js`. Each product's `room` and `where` say where its tour picture shows it. The photo walkthrough keeps its own copy of the list (see below).
3. **Product photos.** See below.
4. **Link preview.** Once the domain is known, change `og:image` in `index.html` to the full address, e.g. `https://your-domain/assets/og-image.jpg`. WhatsApp and Facebook often ignore relative paths.
5. **Watermark on the videos.** Every Google Flow clip carries a visible ✦ sparkle in its bottom-right corner (the photos do not). Decide whether to keep it or regenerate the clips on a plan without it. The site does not hide it.
6. **Don't upload the originals.** `assets/tour/photos/` and `assets/tour/video/` hold the full-size originals (about 205 MB). The site only loads `assets/tour/web/`.
7. **Who you are.** The page has no address, phone number, service area or About section yet. Visitors and search engines look for them.
8. **The app's name.** The app page doesn't name the app or link to the App Store or Google Play, because we don't know which app the client's devices use. Its app screens are drawn in the site's own style, not taken from a real app, and since 8 Dec 2026 they carry no label saying so. Once the client names the app, add its name and store links to `app.html`, and consider a real screenshot.
9. **Leave unused files out of the upload:** `js/scene.js`, `js/vendor/`, `assets/textures/`, `assets/hdri/`, `assets/CREDITS.md`, the originals in `assets/tour/photos/` and `assets/tour/video/`, `concepts/` unless the photo concept is used, `assets/tour/web/photos/7-aerial-portrait.webp` (no longer used since the phone home became the photo walkthrough), and these web copies of the curtain photos, which the film doesn't use: `3-living-closed-off.webp`, `3-living-closed-on.webp`, `4-bedroom-closed-off.webp`, `4-bedroom-closed-on.webp` (the app page uses only their `-1920` copies), the 1080p light-switch and opening clips (`lights-*-1080.mp4`, `hero-1080.mp4`).
10. **After any change to the CSS or JS,** raise the `?v=` number on its `<link>`/`<script>` in `index.html`, `products.html`, `product.html` and `app.html` so returning visitors get the new file.

## Two interfaces: laptops and phones

At the client's request (8 Dec 2026) every page has a laptop interface and a different phone interface, not one layout that shrinks. Each page holds both: `.lap` for laptops and `.mob` for phones, and `css/style.css` shows one of them. Phones get the phone interface below 900 px wide. So do upright tablets, and landscape screens under 520 px tall, which are too short for the laptop layouts. `js/app.js`, `js/tour.js` and `js/walk.js` use the same sizes (`LAPTOP`). The pictures in the hidden interface are lazy-loaded, so they are never downloaded.

- **On phones, every page:** the top bar shows only the name, and a tab bar along the bottom has Tour, Products, App and a "Book a visit" button that opens WhatsApp. It replaces the old Menu button and the app page's WhatsApp bar. Since 8 Dec 2026 it is drawn to match the site rather than as a block of amber: the pages in small spaced capitals with the current one lit by a small glowing amber dot, like the light on a switch, and the button as a hairline amber frame with its words in the titles' italic serif. It is 61 px tall; the page's bottom padding and the phone walkthrough's height allow for that, so a change in its height goes in `css/style.css` in those places too.
- **Home page.** Laptop: the house film (see [How the tour works](#how-the-tour-works)). Phone: the photo walkthrough (see [The phone tour](#the-phone-tour-the-photo-walkthrough)), with no film and no video. The products, the app band, how it works and the WhatsApp panel after the tour are shared by both interfaces.
- **Products page.** Laptop: category tabs over a grid of cards. Phone: every product in one list of rows (picture, name, a line about it and two specs), grouped by category. A bar of the categories stays under the top bar, each jumping to its group, and the group on screen is outlined in it.
- **Product page.** Laptop: the picture beside the details, then where it sits in the house, then more devices. Phone: the device's picture and its crop from the tour as two pictures you swipe, with dashes that follow, then the details, a card that opens the tour at its room, and more devices in a row that scrolls sideways.
- **App page.** See [App page](#app-page).

The phone tour's room words are written in `index.html` beside the film's, so a change to a room's words goes in both places.

## The phone tour: the photo walkthrough

At the client's request (8 Dec 2026) phones get the photo walkthrough as the home page's tour, the design first built as `concepts/photo-tour/` and approved on a phone on 7 Dec. Laptops keep the film. The separate photo walkthrough link (`concepts/photo-tour/`) is unchanged.

- **What it shows.** The room photos stay pinned between the top bar and the tab bar while the steps scroll over them: 21 steps, one per room and one per device in it. A room's step shows the whole room with its title. Each device step glides and zooms the camera to where the device is fitted, dims the rest of the photo around it, draws an amber ring on it, and shows its card. The card gives the device's name in this house, where it sits, its category, the product's name (which opens its product page) and what it does. Between rooms the camera pushes towards the room's way out, the screen dips to dark, and the next room's name passes large in the middle. The amber hairline under the top bar shows progress through the walk.
- **Upright,** the photo is a frame at the top of the stage that fades into the page, and the card rests below it. The frame's height is set per step (`--band`) so the card always fits. **Held sideways,** the photo fills the stage and the card sits on its dark side, with a line from the device to the card's title.
- **Where it is.** The steps are written in `index.html` (`.mwalk`): each room's step gives its photo (`data-photo`) and the point the camera leaves towards (`data-exit`). Each device step gives where the device sits in the photo (`data-at`, fractions of its width and height) and how far to zoom (`data-z`). `js/app.js` adds the product's details to each card from the `P` array (`data-p`), and `js/walk.js` moves the camera. The device positions are the concept's.
- **Loading.** Only the lit photo of each room is used, in its 1920 px copy, fetched as the walk nears that room. Measured on a local server on 8 Dec 2026, a phone (390 px wide) downloads about 0.6 MB in the first 6 seconds without scrolling: the garden's and the door's photos.
- **Rings left off.** There is no ring for the hub, which has no one place in the house, or where the card would cover the device. On short phones that happens to the bed's strip light, which sits at the foot of its photo.
- **Reduced motion** keeps the dip to dark and the room names, with no camera moves or drift.
- **Links into it.** A product page's "See it in the tour" (`index.html#s1`) opens that room's step (`#w1`), and the logo goes back to the start.

`NV.walk` in the browser console shows its steps, rooms and position.

## Products page and product pages

`products.html` lists every device with its picture, description and specs: on laptops in tabs by category, on phones in one grouped list. Clicking anywhere on a card or row opens that device's page.

`product.html?id=lock` (one file for every device, filled in by `js/app.js` for both interfaces) shows:
- the product picture, category, name, description and specs;
- where it sits in the house: its crop from the tour (`assets/tour/web/shop/<id>.webp`) and "See it in the tour", which opens the home page at that room (`index.html#s4` and so on). On laptops `js/app.js` then moves the film to the room's resting point; on phones it opens the same room in the photo walkthrough (`#w4`);
- four more devices, from the same category first.

An unknown or missing `id` shows a short "couldn't find that device" page. The home page's preview row (`#shop`), the film's "In this room" lists and the photo walkthrough's index of devices all open product pages too. All three pages use the same `css/style.css` and `js/app.js`; each part of `js/app.js` runs only on the page that has its elements.

## App page

`app.html` was added at the client's request (7 Dec 2026): you can control the whole system from a phone app, from anywhere in the world. It says only what the products' own descriptions already say: the lock opens from the app and gives visitors one-time codes, the camera has two-way talk and colour night vision, lights dim and change from warm to daylight, curtains follow sunrise and sunset, the switch modules run the geyser and AC, and the hub keeps scenes running without the internet and works with Alexa and Google Home. It makes no claims about the app's name, stores or security.

At the client's request (8 Dec 2026) the page has **two different interfaces**, one for laptops and one for phones, at the same sizes as every other page (see [Two interfaces](#two-interfaces-laptops-and-phones)).

- **Laptop (`.lap`): a phone pinned beside the story.** A drawn phone stays on the right while seven short chapters scroll past on the left: the app's home screen, the front door, the outside camera, the living room, the bedroom, getting the house ready before you arrive, and one-tap scenes. Each chapter turns the phone to its screen and changes the full-screen room behind it. The rooms use the tour's 1920 px photos. On screens too short for the phone, `js/app.js` scales it down to fit.
- **Phone (`.mob`): the page is the app.** There is no drawn phone. The page opens on the app's home screen: the four rooms in one view, six switches and the two scenes. Below that are room cards you swipe sideways (living room, front door, outside camera, bedroom, washroom with geyser and AC) and the devices behind it, each row opening its product page. The tab bar's "Book a visit" button stays at the bottom of the screen, as on every page. The phone's pictures are the 960 px copies in `assets/app/`.
- **One set of switches.** Both interfaces read and write the same state in `js/app.js` (the `#lap` part). Every switch, slider and label says in its `data-` attributes which setting it shows or changes. Each room's picture is a stack of its photos (`VIEWS`), and each photo's opacity follows the switches. For example, the living room's lit photo shows at the dimmer's level. The house starts dark. The first time either interface's home screen is in view, the page presses "Welcome home" by itself after 1.4 s so the lights are seen coming on, unless the visitor has already touched a control. "Good night" turns off every light and closes the curtains. It leaves the lock alone. "Share a one-time code" only shows a message and never shows a code.
- **Both, after that:** how a tap reaches the house (phone, internet, home, with a point of light running along the line); what still works without the internet, and voice; then the WhatsApp panel.
- **Links to it:** "Mobile app" in the nav of every page, and a band over the garden photo on the home page (before "How it works") and in the photo walkthrough (after its index of devices).

The home page's nav shows the film's room names only from 1241 px wide; below that there isn't room beside the four links, so it shows a "Home tour" link instead.

## Product photos

Each product's picture is `assets/tour/products/<id>.webp`, named after the product id (`lock`, `cam`, `switch`, `curtain`, `panel`, `strip`, `facade`, `cob`, `dimmer`, `hub`). They are AI-generated studio shots (750×500), not photos of the devices the client sells. Until 8 Dec 2026 the site captioned them "Illustrative image" and said "Pictures are illustrative." under the product rows; at Parth's request those labels were removed from every page, the photo walkthrough included, so nothing on the site now says the pictures are AI-made. Replacing them with real photos of the actual devices before launch matters more now. To use a real photo, replace the file with one of the same name: shown at 3:2 (4:3 at the top of a product page on phones) and cropped to fill, so around 1500×1000 px with the product in the middle, WebP, under 200 KB.

## Folder layout

```
nivaas-smart-home/
  index.html            home page: the house film (laptops) or the photo walkthrough (phones), a preview of the products, how it works
  products.html         products page (laptops: tabs and a grid; phones: one grouped list)
  product.html          one page for every product (product.html?id=lock), both interfaces
  app.html              the app page: control the house from anywhere (one interface for laptops, one for phones)
  css/style.css         all styles
  js/config.js          business settings: the WhatsApp number
  js/app.js             products, rooms' product lists, chapters, both interfaces of every page (the home page's film is js/tour.js), WhatsApp button, scroll tracking
  js/tour.js            the house film: photos and clips drawn on one canvas (laptops only)
  js/walk.js            the photo walkthrough: the home page's tour on phones
  assets/tour/PROMPTS.md  how the tour's photos and clips were generated
  assets/tour/web/      what the site loads: photos (WebP), clips (MP4, 1080p and 720p),
                        shop/ (crops from the tour photos: where each product sits, on its page)
  assets/tour/products/ product pictures (AI-generated), one per product id
  assets/app/           960 px copies of the tour's room photos, for the app page's screens and phone interface
  assets/grain.png      film grain laid over the tour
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

Works offline except the fonts (Bodoni Moda and Manrope from Google Fonts; they fall back to system fonts).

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
- **Loading is kept to what the visitor is about to see:** photos of the current beat and its neighbours; the clip for the stretch being scrolled, and the next one from half way, only once the visitor scrolls; the opening shot only on large screens without data saving. Measured on a local server on 8 Dec 2026, the first 6 seconds without scrolling download about 4.5 MB on a desktop (most of it the opening shot). Phones get the photo walkthrough instead (about 0.6 MB, see [The phone tour](#the-phone-tour-the-photo-walkthrough)).
- **Phones** don't get the film since 8 Dec 2026: they have their own interface (see [Two interfaces](#two-interfaces-laptops-and-phones)), and `js/tour.js` starts only once the window is laptop-sized. Before that, phones (760 px wide or less) saw the film as a frame at the top of the screen with each room's words below it, growing to fill the screen while a room's lights went off and on. That code is still in `js/tour.js` (`narrow`, `measureBands()`) and in the 760 px rules of `css/style.css`, but nothing reaches it now. Remove it if the client keeps the photo walkthrough on phones, or use it again if the client wants the film back on phones.
- **Reduced motion:** visitors who ask for it get crossfades between the photos instead of footage, and no moving opening shot.
- **Without video support** (some browsers lack H.264) the film falls back to the same crossfades on its own.

`NV.tour` in the browser console shows the film's state (beats, loaded photos and clips).

## Concept: photo walkthrough

`concepts/photo-tour/` is a separate design concept, the second client link. Since 8 Dec 2026 its design is also the home page's tour on phones (see [The phone tour](#the-phone-tour-the-photo-walkthrough)); this folder is the full-screen version on its own page. It is the same house told with the photos alone and no light switching. Each room is introduced, then the camera glides and zooms to each device in turn with its product card, ending on the floor plan with the hub and an index of everything on offer. It reuses the site's web photos and shop crops. To view it, serve the project folder (for example `python -m http.server 5600`) and open http://localhost:5600/concepts/photo-tour/. Its links to the main site are relative (`../../index.html`), so they work once both are on the same host. Like the main site it shows no prices and has no enquiry form. Each device in its index opens the main site's product page, and "See all products" under it opens the products page. A band after it leads to the main site's app page. Delete the folder, or leave it out of the upload, if it isn't used.

How the concept moves (all in `concepts/photo-tour/tour.js` and `tour.css`):

- **Between rooms** the camera pushes towards the room's way out (`exit` on each room in `ROOMS`) and blurs, the screen dips to dark while the next room's name is set large in the middle with its letters drawing together, and the next room comes into focus as the camera settles.
- **On each device** the rest of the photo dims around it, a ring draws itself around the device, and an amber line draws from the device to its card's title (wide screens only).
- **Cards** come in line by line: each line rises and sharpens in turn, the spec rules draw across, and a room's title wipes up into view. A card clears away as soon as it slides under the header.
- **Phones and upright tablets** get the same moves without blur, which is costly on phone graphics chips. As on the main site, the photo is a frame at the top of the screen that fades into the page (`--band`, set per step in `tour.js`), the card rests below it, and cards clear away sooner so they never ride up over the picture. **Reduced motion** keeps the dip to dark and the room names, with no camera moves or blur.

Measured in Edge at 1600×900 on this laptop, frames during a room change took about 16 ms (median), in time with the screen's refresh.

## Where to edit

- Products: the `P` array at the top of `js/app.js` (and its copy, `P` in `concepts/photo-tour/tour.js`)
- Which products are listed in each room: `data-prods` on the room's first section in `index.html`
- Room titles and text: each room's first section in `index.html` (the film), and its `.wi` step in `.mwalk` (the phone walkthrough)
- The phone walkthrough's devices and where each sits in its photo: the `.wd` steps in `.mwalk` in `index.html`
- Colours and fonts: the `:root` variables at the top of `css/style.css`
- The film's rooms and photos: `ROOMS` at the top of `js/tour.js`
