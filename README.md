# Nivaas Smart Home

A scroll-driven 3D house tour with a shop, cart and contact form. Plain HTML, CSS and JS with Three.js (r165) bundled in `js/vendor`, so there's no build step and no npm install.

## Folder layout

```
nivaas-smart-home/
  index.html        page markup
  css/style.css     all styles
  js/app.js         device state, scenes, shop, cart, scroll tracking
  js/scene.js       Three.js 3D house (ES module)
  js/vendor/three/  Three.js library + the addons it uses
  .vscode/          recommends the Live Server extension
  package.json      optional: run with npm
```

## How to run it

You need a local server. Double-clicking index.html won't work because browsers block ES modules on `file://`.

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

Works offline. Only the Manrope font comes from Google Fonts; without internet it falls back to the system font.

## Where to edit

- Products and prices: the `P` array at the top of `js/app.js`
- Devices in each room: the `DV` object in `js/app.js`
- Scene presets (Good morning, Movie night...): the `SC` object in `js/app.js`
- Colours and fonts: the `:root` variables at the top of `css/style.css`
- The contact form only shows a thank-you message. Hook up the submit handler at the bottom of `js/app.js` to EmailJS, Formspree or your backend to actually receive requests.
