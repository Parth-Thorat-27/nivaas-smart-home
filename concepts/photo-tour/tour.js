/* Nivaas concept: the house tour from the photos alone.

   The room photos stay pinned full-screen. Each scroll step either introduces a room (the whole
   photo) or shows one device in it: the camera glides and zooms to where the device is fitted, a
   ring marks it, and a card beside it gives the product. Between rooms the photos crossfade.
   Uses the same web photos as the main site (assets/tour/web/). */
(() => {
const PHOTOS = '../../assets/tour/web/photos/';
const SHOP = '../../assets/tour/web/shop/';
// the main site's booking form, with the product named in the message (see ?enquire in js/app.js)
const ask = name => `../../index.html?enquire=${encodeURIComponent(name)}#contact`;
// phones and tablets get 1920 px photos: half the memory of the full 2560 px ones
const SMALL = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
const PHOTO = SMALL ? '-1920' : '';
const ASPECT = 16 / 9;

// Products, copied from P in js/app.js (keep them in step if this concept is adopted).
const P = {
  lock:    {name: 'Smart Door Lock', cat: 'Security', price: 14999, d: 'Fingerprint, PIN, RFID card, app and key — with auto-lock and tamper alarm.', s: ['5 unlock modes', 'Visitor OTP codes', '12-month battery']},
  cam:     {name: 'Smart Camera 2K', cat: 'Security', price: 3499, d: 'Indoor and outdoor cameras with colour night vision, person detection and two-way talk.', s: ['2K video, pan-tilt', 'Person detection', 'SD + cloud storage']},
  switch:  {name: 'Smart Switch Module Panel', cat: 'Control', price: 4299, d: 'Glass touch panels and in-wall modules in 2, 4 or 6 gangs. Fits standard Indian modular boxes.', s: ['Works with existing wiring', 'Scene buttons', 'Geyser & AC rated']},
  curtain: {name: 'Smart Curtain', cat: 'Comfort', price: 9999, d: 'Quiet motor and track that opens to sunrise and closes at sunset.', s: ['Up to 6 m track', 'Touch-pull start', 'Schedules & voice']},
  panel:   {name: 'Smart Panel Light', cat: 'Lighting', price: 2199, d: 'Slim ceiling and mirror panels with tunable white from warm 2700K to daylight 6500K.', s: ['18W / 24W', 'Tunable white', 'Flicker-free']},
  strip:   {name: 'Smart Strip Light', cat: 'Lighting', price: 1899, d: '5 m RGBIC strip for coves, TV backs, wardrobes and under-bed glow.', s: ['16 million colours', 'Cuttable every 10 cm', 'Music sync']},
  facade:  {name: 'Smart Facade Light', cat: 'Lighting', price: 5499, d: 'IP65 wall washers for elevations, gates and gardens, with colour and sunset timers.', s: ['IP65 outdoor', '24W RGBW', 'Sunset schedule']},
  cob:     {name: 'Smart COB Light', cat: 'Lighting', price: 1299, d: 'Deep anti-glare COB spots for porches, accents and showers, dimmable in the app.', s: ['12W COB', '24° beam', 'Tunable white']},
  dimmer:  {name: 'Smart Dimmer', cat: 'Control', price: 1999, d: 'Rotary or touch dimmer module for smooth 1–100% control of any dimmable light.', s: ['Leading & trailing edge', 'Remembers last level', 'Fits behind switch']},
  hub:     {name: 'Nivaas Hub', cat: 'Control', price: 3999, d: 'Zigbee and Wi‑Fi hub that keeps scenes running even when the internet is down.', s: ['Up to 128 devices', 'Local scenes', 'Alexa & Google Home']},
};
const inr = n => '₹' + n.toLocaleString('en-IN');

// The walk. Room titles and text are the main site's. `exit` is the point the camera pushes
// towards when leaving the room. Each device: its name in this house, the catalogue product that
// does the job (p), where it sits in the photo (fractions of width and height), how far to zoom
// in, and a line on what it does here.
const ROOMS = [
  {name: 'Garden', photo: '0-garden-on', exit: [.285, .55], title: 'Step inside a home <em>that answers to you</em>',
   text: 'Scroll to walk from the garden through every room, and see what we fit in each.',
   devices: [{name: 'Facade lights', p: 'facade', at: [.586, .632], z: 1.9, where: 'Washing the front wall'},
             {name: 'Outdoor camera', p: 'cam', at: [.842, .405], z: 2.2, where: 'On the corner of the house'}]},
  {name: 'Front door', photo: '1-door-on', exit: [.5, .55], title: 'Your door <em>knows you</em>',
   text: 'Fingerprint, PIN, card or phone.',
   devices: [{name: 'Smart lock', p: 'lock', at: [.574, .52], z: 1.9, where: 'On the front door'},
             {name: 'Porch light', p: 'cob', at: [.5, .17], z: 1.7, where: 'In the porch canopy'}]},
  {name: 'Entrance', photo: '2-entrance-on', exit: [.81, .47], title: 'One tap to <em>welcome you home</em>',
   text: 'The glass switch panel by the door runs a welcome scene: entrance spots and living-room lights come on together.',
   devices: [{name: 'Welcome panel', p: 'switch', at: [.11, .5], z: 2.1, where: 'Beside the front door'}]},
  {name: 'Living room', photo: '3-living-on', exit: [.92, .55], title: 'Light the room <em>for the moment</em>',
   text: 'Curtains that open with the sun, a slim panel light for evenings, COB spots for art and a glowing strip behind the TV.',
   devices: [{name: 'Garden curtains', p: 'curtain', at: [.3, .45], z: 1.45, where: 'Across the garden window'},
             {name: 'Ceiling panel light', p: 'panel', at: [.31, .15], z: 1.8, where: 'Set into the ceiling'},
             {name: 'TV back strip', p: 'strip', at: [.785, .5], z: 1.7, where: 'Glowing behind the TV'}]},
  {name: 'Bedroom', photo: '4-bedroom-on', exit: [.08, .55], title: 'Wind down <em>without getting up</em>',
   text: 'Dim the pendant lights, draw the curtains and leave a soft glow under the bed for night-time steps.',
   devices: [{name: 'Head lamps', p: 'dimmer', at: [.3, .48], z: 1.9, where: 'The bedside pendants, on a dimmer'},
             {name: 'Bed strip lights', p: 'strip', at: [.51, .89], z: 1.6, where: 'A soft glow under the bed for night-time steps'}]},
  {name: 'Washroom', photo: '5-washroom-on', exit: [.5, .02], title: 'Hot water <em>before you walk in</em>',
   text: 'A smart switch module schedules the geyser, the mirror light comes on to your touch and shower spots stay splash-safe.',
   devices: [{name: 'Mirror light', p: 'panel', at: [.385, .3], z: 1.7, where: 'The glowing ring behind the mirror'},
             {name: 'Smart geyser', p: 'switch', at: [.84, .19], z: 1.9, where: 'The water heater on a switch module, so it runs to a schedule'},
             {name: 'Shower head lamp', p: 'cob', at: [.59, .104], z: 2.0, where: 'A splash-safe spot above the shower head'}]},
  {name: 'Whole home', photo: '6-aerial', title: 'Every room, <em>one app</em>',
   text: 'One hub ties the house together, and keeps it running when the internet is down.',
   devices: [{name: 'Nivaas Hub', p: 'hub', at: [.5, .45], z: 1.05, where: 'Running every room', ring: false}]}, // the hub has no one place in the house
];

// One scroll step per room introduction and per device.
const STEPS = [];
ROOMS.forEach((room, r) => {
  STEPS.push({r, at: [.5, .5], z: 1, side: 0});
  // a device in the left fifth of its photo gets its card on the right (wide screens only)
  room.devices.forEach((d, i) => STEPS.push({r, at: d.at, z: d.z, dev: d, n: i + 1, right: d.at[0] < .2, side: d.at[0] < .2 ? 1 : 0}));
});
const LAST = STEPS.length - 1;

/* ---------- page ---------- */

const $ = s => document.querySelector(s);
const pad = n => String(n).padStart(2, '0');
$('#steps').innerHTML = STEPS.map((st, i) => {
  const room = ROOMS[st.r];
  if (!st.dev) return `<section class="st intro" id="step-${i}"><div class="txt">
      <p class="k"><span>${pad(st.r + 1)}</span>${room.name}</p>
      <h2>${room.title}</h2><p>${room.text}</p>
      <p class="count">${room.devices.length === 1 ? 'One device' : room.devices.length + ' devices'} in this room ↓</p></div></section>`;
  const p = P[st.dev.p];
  return `<section class="st prod${st.right ? ' right' : ''}" id="step-${i}"><div class="txt">
      <p class="k"><span>${room.name}</span>${st.n} of ${room.devices.length}</p>
      <p class="cat">${p.cat}</p><h3>${st.dev.name}</h3><p class="where">${st.dev.where}</p>
      ${st.dev.name === p.name ? '' : `<p class="prod-name">${p.name}</p>`}
      <p class="d">${p.d}</p><ul>${p.s.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="buy"><span class="price">${inr(p.price)}</span><a class="btn" href="${ask(p.name)}">Ask about it</a></div></div></section>`;
}).join('');

// the index of everything on offer, each linking back to where it appears in the walk
$('#grid').innerHTML = Object.entries(P).map(([id, p]) => {
  const step = STEPS.findIndex(st => st.dev && st.dev.p === id);
  return `<a class="item" href="#step-${step}"><figure><img src="${SHOP}${id}.webp" alt="" loading="lazy" width="960" height="720"></figure>
    <p class="cat">${p.cat}</p><h3>${p.name}</h3><span class="price">${inr(p.price)}</span></a>`;
}).join('');

// one picture per room, stacked; only the current one (or two, while crossfading) is visible
const frames = ROOMS.map((room, r) => {
  const img = new Image();
  img.alt = ''; img.decoding = 'async'; img.dataset.src = PHOTOS + room.photo + PHOTO + '.webp';
  if (r === 0) img.src = img.dataset.src;
  img.style.display = 'none';
  $('#frames').append(img);
  return img;
});
const need = r => { const img = frames[r]; if (img && !img.src) img.src = img.dataset.src };
addEventListener('load', () => frames.forEach((img, r) => need(r)));
const dip = $('#dip');

// the rooms as chapters in the header: jump to a room's introduction
const intros = ROOMS.map((room, r) => STEPS.findIndex(st => st.r === r && !st.dev));
$('#chapters').innerHTML = ROOMS.map((room, r) => `<a href="#step-${intros[r]}">${room.name}</a>`).join('');
const chapterLinks = [...document.querySelectorAll('#chapters a')];
const pin = document.createElement('div'); pin.className = 'pin';
pin.innerHTML = '<svg viewBox="-20 -20 40 40" aria-hidden="true"><circle class="ring" r="15" pathLength="1"/><circle class="dot" r="3"/></svg>';
$('#pins').append(pin);
const spot = $('#spot'), lead = $('#lead'), leadLine = lead.querySelector('line'), leadEnd = lead.querySelector('circle');
const ctitle = $('#ctitle'), ctNum = ctitle.querySelector('.n'), ctName = ctitle.querySelector('.nm');
const scrimL = $('.scrim.l'), scrimR = $('.scrim.r');

/* ---------- motion ---------- */

const secs = [...document.querySelectorAll('.st')];
const texts = secs.map(s => s.querySelector('.txt'));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// blur is costly on phones' graphics chips, so the soft-focus moments are for larger screens
const BLUR = !still && !SMALL;
const BAR = 64; // height of the header (.bar in tour.css)
const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;

let W = 0, H = 0, phone = false, centres = [];
// Phones and upright tablets: the photo is a frame at the top of the screen that fades into the
// page (tour.css, --band), and each card rests below it. That shows far more of the photo than
// cropping it to the full height of a tall screen. bands = the frame's height at each step;
// band = its height right now, between two steps.
let bands = [], band = 0;
const stage = $('.stage'), bar = $('.bar'), walk = $('.walk');
function measure() {
  W = innerWidth; H = innerHeight; phone = W < 900 || H > W; // matches the CSS media query
  centres = secs.map(s => s.getBoundingClientRect().top + scrollY + s.offsetHeight / 2);
  // the frame ends a little below the top of where the card rests (the step centred on screen);
  // offsetTop ignores the cards' entrance animation, and both offsets are measured from .steps
  bands = secs.map((s, k) => phone ? Math.min(H * .66, Math.max(H * .42, H / 2 - s.offsetHeight / 2 + texts[k].offsetTop - s.offsetTop + 40)) : H);
  draw();
}
// scroll position as a step number: 3.5 = half way from step 3 to step 4
function position() {
  const y = scrollY + H / 2;
  if (y <= centres[0]) return 0;
  for (let i = 0; i < LAST; i++) if (y < centres[i + 1]) return i + (y - centres[i]) / (centres[i + 1] - centres[i]);
  return LAST;
}

// Where a room photo sits for a view {at, z}: it covers the picture area (the whole screen, or the
// frame at the top on phones), and the point `at` is brought to where the eye goes: beside the
// card on wide screens, the middle of the frame on phones. Phones crop the photo already, so they
// zoom in a little less.
function place(view) {
  const base = Math.max(W, band * ASPECT), z = phone ? Math.max(1, 1 + (view.z - 1) * .8) : view.z;
  const w = base * z, h = w / ASPECT;
  const tx = phone ? W * .5 : W * lerp(.64, .36, view.side || 0), ty = band * .5;
  return {
    x: Math.min(0, Math.max(W - w, tx - view.at[0] * w)),
    y: Math.min(0, Math.max(band - h, ty - view.at[1] * h)), w, h,
  };
}
const mixView = (a, b, t) => ({at: [lerp(a.at[0], b.at[0], t), lerp(a.at[1], b.at[1], t)], z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), t)), side: lerp(a.side || 0, b.side || 0, t)});
const blur = (img, px, bright = 1) => { img.style.filter = BLUR && (px > .05 || bright !== 1) ? `blur(${px.toFixed(1)}px) brightness(${bright.toFixed(2)})` : '' };

// The next room's name, set large between rooms: it fades in over the dip with its letters drawing
// together, then fades as the room appears.
function chapterTitle(r, u) {
  if (ctName.textContent !== ROOMS[r].name) { ctName.textContent = ROOMS[r].name; ctNum.textContent = pad(r + 1) }
  ctitle.style.opacity = (smooth(.24, .42, u) * (1 - smooth(.6, .78, u))).toFixed(3);
  ctitle.style.letterSpacing = (still ? 0 : lerp(.42, .015, smooth(.22, .62, u))).toFixed(3) + 'em';
  ctitle.style.transform = `translate(-50%,-50%) scale(${(still ? 1 : lerp(1.05, 1, smooth(.22, .7, u))).toFixed(3)})`;
}
function show(img, v, opacity) {
  img.style.opacity = opacity;
  img.style.display = opacity > 0 ? '' : 'none';
  if (opacity <= 0) return;
  img.style.width = v.w + 'px'; img.style.height = v.h + 'px';
  img.style.transform = `translate3d(${v.x}px,${v.y}px,0)`;
}

let raf = 0;
function draw() { if (!raf) raf = requestAnimationFrame(frame) }
function frame() {
  raf = 0;
  const f = position(), i = Math.min(Math.floor(f), LAST), t = i === LAST ? 0 : f - i;
  // hold still around each step so its card can be read, move in between
  const u = smooth(.18, .82, t);
  band = lerp(bands[i], bands[Math.min(i + 1, LAST)], u);
  stage.style.setProperty('--band', band.toFixed(1) + 'px');
  // the header turns solid once the walk has scrolled away, so the pages below don't run under it
  bar.classList.toggle('solid', walk.getBoundingClientRect().bottom < BAR + 40);
  const A = STEPS[i], B = STEPS[Math.min(i + 1, LAST)];
  need(A.r); need(B.r); need(Math.min(B.r + 1, ROOMS.length - 1));
  frames.forEach((img, r) => { if (r !== A.r && r !== B.r) show(img, null, 0) });
  if (A.r === B.r) {
    // within a room: glide to the next device, with a touch of soft focus while moving
    show(frames[A.r], place(mixView(A, B, u)), 1);
    blur(frames[A.r], 2.4 * Math.sin(Math.PI * u));
    dip.style.opacity = 0; ctitle.style.opacity = 0;
  } else if (still) {
    // reduced motion: no camera move or blur, just a fade through dark with the room's name
    show(frames[A.r], place(A), 1 - smooth(.44, .56, u));
    show(frames[B.r], place(B), smooth(.44, .56, u));
    dip.style.opacity = (.9 * Math.sin(Math.PI * u) ** 2).toFixed(3);
    chapterTitle(B.r, u);
  } else {
    // to the next room, like walking through a doorway: the camera pushes towards this room's
    // exit and blurs, the screen dips to dark while the next room's name passes, and the next
    // room resolves out of the blur as the camera settles into it
    const out = smooth(0, .58, u), into = smooth(.42, 1, u);
    show(frames[A.r], place(mixView(A, {at: ROOMS[A.r].exit, z: 2.1, side: A.side}, out)), 1 - smooth(.44, .56, u));
    show(frames[B.r], place(mixView({at: B.at, z: 1.4, side: B.side}, B, into)), smooth(.44, .6, u));
    blur(frames[A.r], out * 10, 1 + out * .3);
    blur(frames[B.r], (1 - into) * 10);
    dip.style.opacity = (.9 * Math.sin(Math.PI * u) ** 2).toFixed(3);
    chapterTitle(B.r, u);
  }

  // the ring sits on the device while its step is on screen
  const at = t < .14 ? i : t > .86 ? i + 1 : -1, cur = STEPS[at];
  let ringOn = false;
  if (cur && cur.dev && cur.dev.ring !== false) {
    const v = place(cur), x = v.x + cur.at[0] * v.w, y = v.y + cur.at[1] * v.h;
    // no ring where the card would cover it (on phones, a device at the very bottom of the photo)
    const c = texts[at].getBoundingClientRect();
    // nor under the header (on small phones, a device at the very top of the photo)
    ringOn = !(x > c.left - 24 && x < c.right + 24 && y > c.top - 24 && y < c.bottom + 24) && y > BAR + 18;
    pin.style.transform = `translate3d(${x}px,${y}px,0)`;
    // a pool of light on the device: the rest of the picture dims around it
    spot.style.setProperty('--x', x + 'px'); spot.style.setProperty('--y', y + 'px');
    // a leader line drawn from the device to its card's title (wide screens)
    const h = texts[at].querySelector('h3').getBoundingClientRect(), ty = h.top + h.height / 2;
    const tx = cur.right ? c.left - 22 : c.right + 22, d = Math.hypot(tx - x, ty - y);
    if (!phone && ringOn && d > 80) {
      const sx = x + (tx - x) / d * 22, sy = y + (ty - y) / d * 22; // start just outside the ring
      leadLine.setAttribute('x1', sx); leadLine.setAttribute('y1', sy); leadLine.setAttribute('x2', tx); leadLine.setAttribute('y2', ty);
      leadEnd.setAttribute('cx', tx); leadEnd.setAttribute('cy', ty);
    }
    lead.classList.toggle('on', !phone && ringOn && d > 80);
  } else lead.classList.remove('on');
  pin.classList.toggle('on', ringOn);
  spot.classList.toggle('on', ringOn);

  // each card fades in as it reaches the middle of the screen and out as it leaves; while it is
  // mostly in view it is "on", and its lines rise into place one after another (tour.css). Once it
  // slides up under the header it switches off, so its lines clear away instead of running into
  // the logo. (Read every position first, then write, so the browser lays out once per frame.)
  const ds = centres.map(c => Math.abs(c - (scrollY + H / 2)) / H);
  const tops = ds.map((d, k) => d < .42 && d >= .08 ? texts[k].getBoundingClientRect().top : Infinity);
  // (Phones: cards rest below the picture, so they clear away sooner and never ride up over it.)
  const [fadeFrom, fadeTo, onTo] = phone ? [.1, .26, .22] : [.28, .48, .42];
  texts.forEach((el, k) => {
    el.style.opacity = 1 - smooth(fadeFrom, fadeTo, ds[k]);
    secs[k].classList.toggle('on', ds[k] < onTo && tops[k] > BAR - 8);
  });
  const side = phone ? 0 : lerp(A.right ? 1 : 0, B.right ? 1 : 0, u);
  scrimL.style.opacity = 1 - side; scrimR.style.opacity = side;
  $('#prog').style.transform = `scaleX(${f / LAST})`;
  const room = STEPS[Math.round(f)].r;
  chapterLinks.forEach((a, r) => a.toggleAttribute('aria-current', r === room));
}

addEventListener('scroll', draw, {passive: true});
addEventListener('resize', measure);
new ResizeObserver(measure).observe(document.body);
frames.forEach(img => img.addEventListener('load', draw));
if (still) document.documentElement.classList.add('still');
measure();
})();
