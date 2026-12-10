# Nivaas Smart Home

A photo walkthrough of a smart home that moves one step per scroll (`index.html`), a products page (`products.html`), a page for each product (`product.html?id=lock`), and a page about controlling the house from the phone app from anywhere (`app.html`). The tour is built from AI-generated photos of a fictional villa. Until 9 Dec 2026 laptops saw it as a video film instead; Parth then dropped the film and kept only the photo walkthrough (see [The house tour](#the-house-tour-a-photo-walkthrough)). Until 8 Dec 2026 the pictures were labelled "Illustrative image(s)" on the pages; Parth then asked for every such label to be removed (see [Product photos](#product-photos)). Every page has a laptop layout and a phone layout (see [Two interfaces](#two-interfaces-laptops-and-phones)), and a light and a dark theme that follow the visitor's device, with a button to switch (see [Light and dark](#light-and-dark)). Plain HTML, CSS and JS: no build step and no npm install.

## Before the site goes live

1. **WhatsApp number.** At the client's request (7 Dec 2026) the site is a showcase: no prices, no cart and no enquiry form. Its one way to reach the business is WhatsApp, from four places:
   - the "Not sure where to start? / Book a free home visit" panel at the end of the home page, the products page and the app page;
   - on phones, the same button in the menu at the top right of every page;
   - on laptops, a "Let's talk →" button at the top right of every page's top bar, which Parth asked for on 10 Dec 2026. It is a smaller copy of the site's solid buttons, and it is hidden on phones, which have the menu's button instead;
   - on every product page, an "Ask about this device →" button under the device's details ("At a glance"), with "Opens a chat with us on WhatsApp." beside it, which Parth asked for on 10 Dec 2026. On phones it runs the width of the screen.

   "Book a free home visit" opens a WhatsApp chat with "Hello Nivaas, I would like to book a free home visit." already typed, "Let's talk" with "Hello Nivaas, I would like to know more about making my home smart.", and "Ask about this device" with the device's name, for example "Hello Nivaas, I would like to know more about the Smart Door Lock." The visitor still presses send. The number is `whatsapp` in `js/config.js` (digits only with the country code; set to +91 98194 14040 on 7 Dec 2026). If it is ever emptied, the button leads nowhere and the browser console says so. After changing it, raise `config.js?v=` in `index.html`, `products.html`, `product.html` and `app.html`. Any link with `data-wa="<message>"` becomes such a button (see `js/app.js`).
2. **Products.** Check every name and spec in the `P` array at the top of `js/app.js`. Each product's `room` and `where` say where its tour picture shows it.
3. **Product photos.** See below.
4. **Link preview.** Once the domain is known, change `og:image` in `index.html` to the full address, e.g. `https://your-domain/assets/og-image.jpg`. WhatsApp and Facebook often ignore relative paths.
5. **Don't upload the originals.** `assets/tour/photos/` and `assets/tour/video/` hold the full-size originals (about 205 MB). The site only loads `assets/tour/web/`.
6. **Who you are.** The page has no address, phone number, service area or About section yet. Visitors and search engines look for them.
7. **The app's name.** The app page doesn't name the app or link to the App Store or Google Play, because we don't know which app the client's devices use. Its app screens are drawn in the site's own style, not taken from a real app, and since 8 Dec 2026 they carry no label saying so. Once the client names the app, add its name and store links to `app.html`, and consider a real screenshot.
8. **Leave unused files out of the upload:**
   - the dropped film: `js/tour.js` and the clips in `assets/tour/web/video/` (92 MB);
   - the earlier 3D house: `js/scene.js`, `js/vendor/`, `assets/textures/`, `assets/hdri/`, `assets/CREDITS.md`;
   - the originals in `assets/tour/photos/` and `assets/tour/video/`;
   - the old concept's code, `concepts/photo-tour/tour.js` and `tour.css` (keep its `index.html`, which sends the old link to the home page);
   - the web photos that only the film used: in `assets/tour/web/photos/`, `0-garden-off*`, `2-entrance-off*`, `7-aerial-portrait.webp`, and the 2560 px copies (no `-1920`) of `1-door-off`, `3-living-off`, `3-living-closed-off`, `3-living-closed-on`, `4-bedroom-off`, `4-bedroom-closed-off`, `4-bedroom-closed-on` and `5-washroom-off`. The app page uses the `-1920` copies of those, and the tour uses both copies of every lit photo (`*-on`, `6-aerial`).
9. **After any change to the CSS or JS,** raise the `?v=` number on its `<link>`/`<script>` in `index.html`, `products.html`, `product.html` and `app.html` so returning visitors get the new file.

## Two interfaces: laptops and phones

At the client's request (8 Dec 2026) every page has a laptop interface and a different phone interface, not one layout that shrinks. The products, product and app pages each hold both: `.lap` for laptops and `.mob` for phones, and `css/style.css` shows one of them. The home page's tour is one photo walkthrough that lays itself out differently for each. Phones get the phone interface below 900 px wide. So do upright tablets, and landscape screens under 520 px tall, which are too short for the laptop layouts. `js/app.js` and `js/walk.js` use the same sizes. The pictures in the hidden interface are lazy-loaded, so they are never downloaded.

- **On phones, every page:** the top bar shows the name, the light and dark button and, at the top right, a menu button: two hairlines, the lower one shorter, that cross into an X while the menu is open. Parth asked for it on 9 Dec 2026 in place of the tab bar that ran along the bottom of the screen from 8 Dec (which had itself replaced an older Menu button and the app page's WhatsApp bar).
  - **The menu** covers the page below the top bar. Home tour, Products, Mobile app and How it works are set as large light titles, each numbered in amber, with the current page lit by a small glowing dot like the light on a switch. At its foot are "Tell us about your home and we will suggest a setup and quote." and the "Book a free home visit" button that opens WhatsApp. Its lines rise into place one after another as it opens.
  - **How it works.** It is a popover (`#menu`, the HTML `popover` attribute), so the browser opens and closes it by itself, from the button, a tap outside it or Esc, even without scripts. `js/app.js` closes it when one of its links is followed (otherwise How it works, on the same page, would open behind it) and when the window widens into the laptop layout, and tells screen readers whether it is open. While it is open the page behind it stays still: it does not scroll, and the house tour ignores the wheel and the keys.
  - **What changed with it.** Booking is one tap further away than with the tab bar's button; the WhatsApp panel at the end of the home, products and app pages is unchanged. Without the bar, the tour's photos on phones reach the foot of the screen.
- **Home page.** The photo walkthrough (see [The house tour](#the-house-tour-a-photo-walkthrough)). Laptops see the photo fill the window behind the top bar, with each card on the side of the photo that fades to dark (to ivory in light mode). Phones see it below the top bar. The products, the app band, how it works and the WhatsApp panel after the tour are the same on both.
- **Products page.** Laptop: category tabs over a grid of cards. Phone: every product in one list of rows (picture, name, a line about it and two specs), grouped by category. A bar of the categories stays under the top bar, each jumping to its group, and the group on screen is outlined in it.
- **Product page.** Laptop: the picture beside the details and an "Ask about this device" WhatsApp button under them, then where it sits in the house, then more devices. Phone: the device's picture and its crop from the tour as two pictures you swipe, with dashes that follow, then the details and the same button, a card that opens the tour at its room, and more devices in a row that scrolls sideways.
- **App page.** See [App page](#app-page).

## The house tour: a photo walkthrough

The design was first built as a separate concept (`concepts/photo-tour/`) and approved on a phone on 7 Dec 2026. On 8 Dec it became the home page's tour on phones, while laptops kept the video film. On 9 Dec 2026 Parth dropped the film and kept only the photo walkthrough, on laptops too. He also found it took too much scrolling and asked that one scroll should change the product and its description. Since then each scroll moves exactly one step (see [One scroll, one step](#one-scroll-one-step)).

- **What it shows.** The room photos stay pinned while the steps scroll over them: 21 steps, one per room and one per device in it. A room's step shows the whole room with its title. Each device step glides and zooms the camera to where the device is fitted, dims the rest of the photo around it, draws an amber ring on it, and shows its card. The card gives the device's name in this house, where it sits, its category, a button with the product's name and "View product" that opens its product page, and what it does. Until 9 Dec 2026 the product's name was a plain link between two hairlines; the client's customer didn't see it, so it became a solid button in the site's own style (ink with ivory words in light mode, warm white with dark words in dark mode). On laptops it also lists the product's three specs. Between rooms the camera pushes towards the room's way out, the screen dips to dark (to ivory in light mode), and the next room's name passes large in the middle. The amber hairline under the top bar shows progress through the walk.
- **Laptops,** and phones held sideways: the photo fills the stage and the card sits on its dark side (on the right for a device at the far left of its photo), with a line from the device to the card's title. On laptops the stage is the whole window, behind the top bar. In dark mode the bar is clear over the photo and turns solid once the walk has passed; in light mode it is solid ivory throughout. **Upright phones:** the photo is a frame at the top of the stage, below the top bar, that fades into the page, and the card rests below it. The frame's height is set per step (`--band`) so the card always fits.
- **Where it is.** The steps are written in `index.html` (`.mwalk`): each room's step gives its photo (`data-photo`) and the point the camera leaves towards (`data-exit`). Each device step gives where the device sits in the photo (`data-at`, fractions of its width and height) and how far to zoom (`data-z`). `js/app.js` adds the product's details to each card from the `P` array (`data-p`), and `js/walk.js` moves the camera and the page.
- **Loading.** Only the lit photo of each room is used, fetched as the walk nears that room: the 2560 px copy on laptops, because the camera zooms in up to 2.2 times, and the 1920 px copy on phones. Measured on a local server on 9 Dec 2026, after the tour's small words moved to Clash Grotesk Medium in light mode, the first 6 seconds without scrolling download about 1.10 MB on a laptop (1440×900) and 0.74 MB on a phone (390 px wide) in dark mode, and 1.12 MB and 0.76 MB in light mode. Most of it is the garden's and the door's photos. 0.12 MB of it is the four font files of dark mode: Bodoni Moda upright and italic and Manrope from Google Fonts, and Clash Grotesk Light (20 KB) from Fontshare. Light mode adds Clash Grotesk Medium (20 KB), five files and 0.14 MB. With the film, a laptop downloaded about 4.5 MB in the same time.
- **Rings left off.** There is no ring for the hub, which has no one place in the house, or where the card would cover the device. On short phones that happens to the bed's strip light, which sits at the foot of its photo.
- **Reduced motion** keeps the dip to dark and the room names, with no camera moves or drift, and each scroll shows the next step at once instead of gliding to it.
- **Links into it.** A product page's "See it in the tour" (`index.html#w1`) opens that room's step. Links from the film's time (`index.html#s1`) still open the same room. On laptops 1440 px wide or more, the top bar lists the seven rooms, each opening its room, with the current one lit. Below that width there isn't room beside the four links and the "Let's talk" button, so it shows a "Home tour" link instead. (Until the button was added on 10 Dec 2026 the rooms showed from 1241 px.) The logo goes back to the start.

### One scroll, one step

Inside the walk the page does not scroll freely. Each gesture glides the page to the next or previous step, and the camera move plays out on its own: about 0.9 s within a room and 1.4 s into the next room, so the dip and the room's name can be seen. The code is the "one scroll, one step" part of `js/walk.js`.

- **Mouse wheel:** one notch is one step. A quick burst of notches is one gesture, so it is still one step. A notch while a glide is under way steers it on to the step after.
- **Trackpad:** a swipe arrives as a stream of small wheel events that keeps coming while the page coasts afterwards. The whole stream is one step. A fresh swipe while the last one is still coasting is recognised by the stream speeding up again, and moves one more step. A light touch (under 25 px) moves nothing.
- **Keys:** the arrows, Page Up and Page Down, and the space bar (Shift + space goes back). Not while typing, and the space bar still presses a focused button.
- **Touch screens:** a swipe moves one step as soon as the finger has gone 24 px up or down, however far or fast it carries on. The walk does not pan under a finger (`touch-action: pinch-zoom`, set only once `js/walk.js` is running), so a pinch still zooms. Taps on a card's link work as before.
- **The end of the walk.** Down from the last step, the page scrolls on as usual to the products and the rest. On a touch screen, a swipe up from the last step glides on to the products. Going back up while the walk's last screen is still in sight returns to the last step.
- **Settling.** A position reached any other way (the scrollbar, the browser restoring the page part-way, scrolling into the walk from below) is settled onto the nearest step once the page has been still for 0.18 s. A window resize keeps the step that was showing.

`NV.walk` in the browser console shows its steps, rooms and position, and `NV.walk.go(5)` glides to step 5.

## Design

The page is built like a film about a house at dusk. The owner found two earlier versions too generic (frosted-glass cards, pill buttons, icon tiles), so:

- each room's words are set over the photos like film titles, on a soft dark gradient, never in a card;
- the top bar shows the tour's rooms and a thin amber line for progress, and turns solid once the walk has passed;
- light film grain (`assets/grain.png`) sits over the photos so they look less like a clean render;
- warm white on near-black, with amber for the device being shown and for anything that is "on".

### Type

- **Titles: Clash Grotesk Light.** At Parth's request (9 Dec 2026) every title on the site is set in Clash Grotesk Light (weight 300): the tour's room titles and device names, the room names between rooms, page and section titles, product names, and the app page's room names, lock state, scenes and "How it reaches home" stops. Until then they were in Bodoni Moda, a high-contrast serif.
- **Bodoni Moda** stays for the name NIVAAS (top bar and footer) and for small italic touches: where a device sits ("Washing the front wall"), the numbers of a product's specs, and the I, II, III of How it works.
- **The tour's small words in light mode: Clash Grotesk Medium.** At Parth's request (9 Dec 2026), in light mode only, a room's introduction and a device's description and specs are set in Clash Grotesk Medium (weight 500), a step heavier than the body text, so they stand clear of the photo showing through the ivory. In dark mode they stay in Manrope, and dark mode does not download the Medium file. Their widths are 24.4 em, the 40 `ch` of Manrope they were before, so the wider font does not widen the cards.
- **Manrope** is everything else.
- **No italics in titles.** Clash Grotesk has no italic, so the words that were italic in a title (in `<em>`) are now upright like the rest.
- **Where it comes from.** Clash Grotesk is a free font from Fontshare, Indian Type Foundry's free-font service. Its licence (ITF Free Font License 2.0, which comes with the font) allows it on commercial websites, loaded from Fontshare or hosted on your own server. It does not allow making the font files available through a public repository. This repository is public, so the pages load the font from Fontshare's servers (`api.fontshare.com`), and the font files are not in it. The licence also says Fontshare may stop that service without notice; the titles would then fall back to Manrope. To host it yourself, download it from fontshare.com and serve it from the site's own server, not from this repository.
- **Title widths are in em, not ch** (see the `h1,h2,h3` rule in `css/style.css`). `ch` is measured from whichever font has arrived when the title is laid out, so a title could wrap one way on one visit and another way on the next. That is why the phone home page's first headline sometimes broke over 4 lines instead of 3. 0.614 em is one `ch` of Clash Grotesk, so a width that was 11 `ch` is now 6.75 em. On laptops a room's introduction is as wide as its title (6.75 em) rather than the 440 px of a device's card, so "answers to you" stays on one line.

## Light and dark

At Parth's request (9 Dec 2026) every page has a light theme as well as the dark one, and follows the light or dark setting of the visitor's phone or laptop. A button in the top bar (just before "Let's talk" on laptops, and before the menu button on phones) switches between them: a moon in dark mode that turns into a sun in light mode.

- **How it picks.** A short script in each page's `<head>` sets `data-theme` on `<html>` before anything is drawn, so the page never flashes the wrong theme. It uses the visitor's own choice from the button if they made one, otherwise the device's setting. The choice is kept on that device (`localStorage`, key `nv-theme`) and applies to every page. Switching back to the device's own setting forgets the choice, so the site follows the device again, including when the device changes by itself (at sunset, say). Without scripts the page stays dark and the button is hidden. The button's code is the "Light and dark" part at the end of `js/app.js`.
- **The light look.** The same house by day: ink-black type on a dimmed ivory (`#e8e0cd`), not white, which Parth asked for on 9 Dec 2026 because the first, brighter paper (`#f4efe8`) read as white. The switches and the drawn phone's screen are a paler ivory (`#f3ecdd`) so they stand out from the page. The amber is deepened to bronze (`#874a0b`) wherever it colours words, so they stay readable. Things that glow (the switches' LEDs, the ring on a device, the phone menu's dot for the current page) stay amber. The tour's photos are dusk shots, so where words sit on a photo it fades into ivory instead of dark, and between rooms the screen fades to ivory. The top bar is solid ivory over the tour, because ink words over a dusk photo would not read. Words printed on a photo (room names on the app page, camera captions) stay light in both themes. The one exception is the laptop app page's last step, where the left-hand rooms fade into ivory behind the words, so their names turn ink. The app page's drawn phone stays a black handset; its screen turns light.
- **Contrast,** computed from the colours against the ivory: body text 8.2:1, grey text 5.4:1, bronze 5.3:1, the faint words (the tour's rooms in the top bar, a room's device count) 5.6:1. On the slightly darker cards (`#ded4bf`) grey text and bronze are 4.8:1 and 4.7:1. All are above the 4.5:1 that small text needs, and the axe-core scans of every page pass in light mode.
- **Where the colours are.** Every colour is a variable at the top of `css/style.css` (`:root`, the dark theme), and the light theme gives each its light value (`[data-theme=light]`, in the "light mode" part further down), with the few overlays that differ beyond colour. A new colour needs a value in both.
- **Switching** crossfades the whole page for under half a second in browsers that support it (tested in Edge), and changes at once in others or with reduced motion.

## Products page and product pages

`products.html` lists every device with its picture, description and specs: on laptops in tabs by category, on phones in one grouped list. Clicking anywhere on a card or row opens that device's page.

`product.html?id=lock` (one file for every device, filled in by `js/app.js` for both interfaces) shows:
- the product picture, category, name, description and specs;
- where it sits in the house: its crop from the tour (`assets/tour/web/shop/<id>.webp`) and "See it in the tour", which opens the home page's walk at that room (`index.html#w4` and so on);
- four more devices, from the same category first.

An unknown or missing `id` shows a short "couldn't find that device" page. The home page's preview row (`#shop`) and every device card in the tour open product pages too. The pages share `css/style.css` and `js/app.js`; each part of `js/app.js` runs only on the page that has its elements.

## App page

`app.html` was added at the client's request (7 Dec 2026): you can control the whole system from a phone app, from anywhere in the world. It says only what the products' own descriptions already say: the lock opens from the app and gives visitors one-time codes, the camera has two-way talk and colour night vision, lights dim and change from warm to daylight, curtains follow sunrise and sunset, the switch modules run the geyser and AC, and the hub keeps scenes running without the internet and works with Alexa and Google Home. It makes no claims about the app's name, stores or security.

At the client's request (8 Dec 2026) the page has **two different interfaces**, one for laptops and one for phones, at the same sizes as every other page (see [Two interfaces](#two-interfaces-laptops-and-phones)).

- **Laptop (`.lap`): a phone pinned beside the story.** A drawn phone stays on the right while seven short chapters scroll past on the left: the app's home screen, the front door, the outside camera, the living room, the bedroom, getting the house ready before you arrive, and one-tap scenes. Each chapter turns the phone to its screen and changes the full-screen room behind it. The rooms use the tour's 1920 px photos. On screens too short for the phone, `js/app.js` scales it down to fit.
- **Phone (`.mob`): the page is the app.** There is no drawn phone. The page opens on the app's home screen: the four rooms in one view, six switches and the two scenes. Below that are room cards you swipe sideways (living room, front door, outside camera, bedroom, washroom with geyser and AC) and the devices behind it, each row opening its product page. The "Book a free home visit" button is in the menu at the top right, as on every page, and in the WhatsApp panel at the end. The phone's pictures are the 960 px copies in `assets/app/`.
- **One set of switches.** Both interfaces read and write the same state in `js/app.js` (the `#lap` part). Every switch, slider and label says in its `data-` attributes which setting it shows or changes. Each room's picture is a stack of its photos (`VIEWS`), and each photo's opacity follows the switches. For example, the living room's lit photo shows at the dimmer's level. The house starts dark. The first time either interface's home screen is in view, the page presses "Welcome home" by itself after 1.4 s so the lights are seen coming on, unless the visitor has already touched a control. "Good night" turns off every light and closes the curtains. It leaves the lock alone. "Share a one-time code" only shows a message and never shows a code.
- **Both, after that:** how a tap reaches the house (phone, internet, home, with a point of light running along the line); what still works without the internet, and voice; then the WhatsApp panel.
- **Links to it:** "Mobile app" in the top bar of every page on laptops and in the menu on phones, and a band over the garden photo on the home page (before "How it works").

## Product photos

Each product's picture is `assets/tour/products/<id>.webp`, named after the product id (`lock`, `cam`, `switch`, `curtain`, `panel`, `strip`, `facade`, `cob`, `dimmer`, `hub`). They are AI-generated studio shots (750×500), not photos of the devices the client sells. Until 8 Dec 2026 the site captioned them "Illustrative image" and said "Pictures are illustrative." under the product rows; at Parth's request those labels were removed from every page, the photo walkthrough included, so nothing on the site now says the pictures are AI-made. Replacing them with real photos of the actual devices before launch matters more now. To use a real photo, replace the file with one of the same name: shown at 3:2 (4:3 at the top of a product page on phones) and cropped to fill, so around 1500×1000 px with the product in the middle, WebP, under 200 KB.

## Folder layout

```
nivaas-smart-home/
  index.html            home page: the house tour (the photo walkthrough), a preview of the products, how it works
  products.html         products page (laptops: tabs and a grid; phones: one grouped list)
  product.html          one page for every product (product.html?id=lock), both interfaces
  app.html              the app page: control the house from anywhere (one interface for laptops, one for phones)
  css/style.css         all styles
  js/config.js          business settings: the WhatsApp number
  js/app.js             products, the tour's device cards, both interfaces of the other pages, WhatsApp button,
                        the phone menu, the light and dark button
  js/walk.js            the house tour: the photo walkthrough, one step per scroll
  js/tour.js            the dropped video film; no longer loaded
  assets/tour/PROMPTS.md  how the tour's photos (and the film's clips) were generated
  assets/tour/web/      what the site loads: photos/ (WebP), shop/ (crops from the tour photos: where each
                        product sits, on its page); video/ holds the film's clips, no longer loaded
  assets/tour/products/ product pictures (AI-generated), one per product id
  assets/app/           960 px copies of the tour's room photos, for the app page's screens and phone interface
  assets/grain.png      film grain laid over the tour's photos
  assets/tour/photos/, assets/tour/video/   full-size originals, not loaded by the site
  concepts/photo-tour/  the old photo walkthrough link: its index.html now opens the home page
                        (its tour.js and tour.css are no longer used)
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
Python's server sometimes refuses a request when many arrive at once. The tour retries each photo once, so this is harmless, and Live Server or real hosting doesn't do it.

Works offline except the fonts (Clash Grotesk from Fontshare, Bodoni Moda and Manrope from Google Fonts; they fall back to system fonts).

## The film (dropped 9 Dec 2026)

From 4 to 9 Dec 2026 laptops saw the tour as a video film: `js/tour.js` drew photos (Nano Banana Pro) and clips (Google Flow, Veo 3.1 Lite) on one full-screen canvas. Each room switched its lights off and on as you scrolled, and walk clips carried you from room to room. The clips carried Google's visible ✦ watermark. On 9 Dec 2026 Parth dropped it and kept only the photo walkthrough. `index.html` no longer loads it. Its script, its clips (`assets/tour/web/video/`) and the photos only it used are still in the repo but unused (see item 8 of [Before the site goes live](#before-the-site-goes-live)). The prompts for the photos and clips are in `assets/tour/PROMPTS.md`. To see or restore the film, check out commit `9d21854`, the last one with it.

## The old photo walkthrough link

`concepts/photo-tour/` was the second client link from 4 Dec 2026: the photo walkthrough as a separate concept page. Since 9 Dec 2026 that walkthrough is the home page's tour on every screen, so the link's `index.html` just opens the home page (it keeps the old link working). The concept's own `tour.js` and `tour.css` are no longer used.

## Where to edit

- Products: the `P` array at the top of `js/app.js`
- Room titles and text: each room's `.wi` step in `.mwalk` in `index.html`
- The tour's devices and where each sits in its photo: the `.wd` steps in `.mwalk` in `index.html`
- How long a glide takes, and what counts as one gesture: the "one scroll, one step" part of `js/walk.js`
- Colours and fonts: the `:root` variables at the top of `css/style.css` (dark), and `[data-theme=light]` further down (light). `--title` is the titles' font, `--display` the serif, `--sans` the rest.
- The phone menu: its links are in `#menu` near the end of each page (the same four as the top bar's links on laptops), and its look is the "phones: the menu" part of `css/style.css`.
