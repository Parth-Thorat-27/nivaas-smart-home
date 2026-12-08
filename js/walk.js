/* Nivaas Smart Home: the house tour on phones (index.html, .mwalk).

   Laptops get the film (js/tour.js). Phones get this walkthrough of the same house from its photos
   alone, the design first shown as concepts/photo-tour/. The room photos stay pinned between the
   top bar and the tab bar. Each scroll step either introduces a room (the whole photo) or shows one
   device in it: the camera glides and zooms to where the device is fitted, a ring marks it, and the
   step's card gives the product. Between rooms the screen dips to dark while the next room's name
   passes. The steps, with each photo and device position, are in index.html; the product on each
   card comes from js/app.js. It starts only while the phone interface is the one on screen (the
   same sizes as css/style.css), and fetches each room's photo only as the walk nears it. */
{
const LAPTOP = matchMedia('(min-width: 900px) and (min-height: 520px)');

const walk = () => {
const root = document.querySelector('.mwalk');
if (!root) return;
const $ = s => root.querySelector(s);
const PHOTOS = 'assets/tour/web/photos/';
const ASPECT = 16 / 9;
// Held sideways, the photo fills the stage and the card sits on its dark side, as on a laptop.
// Upright, the photo is a frame at the top of the stage that fades into the page, and the card
// rests below it, which shows far more of the photo than cropping it to a tall screen.
const SIDEWAYS = matchMedia('(max-height: 519px)');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Read the walk from the page: a room's introduction (.wi) starts a room, and each device step
// (.wd) after it belongs to that room.
const secs = [...root.querySelectorAll('.ws')];
const texts = secs.map(s => s.querySelector('.wt'));
const pair = s => s.split(',').map(Number);
const ROOMS = [], STEPS = [];
secs.forEach(s => {
  if (s.classList.contains('wi')) {
    // the room's name is the text after its number in the card's first line
    ROOMS.push({photo: s.dataset.photo, exit: pair(s.dataset.exit || '.5,.5'), name: s.querySelector('.k').lastChild.textContent});
    STEPS.push({r: ROOMS.length - 1, at: [.5, .5], z: 1, side: 0});
  } else {
    const at = pair(s.dataset.at);
    // a device in the left fifth of its photo gets its card on the right (sideways only)
    const right = at[0] < .2;
    s.classList.toggle('right', right);
    STEPS.push({r: ROOMS.length - 1, at, z: +s.dataset.z, dev: true, ring: s.dataset.ring !== 'no', right, side: right ? 1 : 0});
  }
});
const LAST = STEPS.length - 1;

const stage = $('.wstage'), spot = $('.wspot'), dip = $('.wdip'), pin = $('.wpin');
const ct = $('.wct'), ctNum = ct.querySelector('.n'), ctName = ct.querySelector('.nm');
const lead = $('.wlead'), leadLine = lead.querySelector('line'), leadEnd = lead.querySelector('circle');
const scrimL = $('.wscrim.l'), scrimR = $('.wscrim.r'), prog = document.getElementById('prog');
const pad = n => String(n).padStart(2, '0');

// One picture per room, stacked; only the current one (or two, while crossfading) is visible.
// Phones get the 1920 px copies. If a photo fails to arrive it is asked for once more.
const frames = ROOMS.map(room => {
  const img = new Image();
  img.alt = ''; img.decoding = 'async'; img.dataset.src = PHOTOS + room.photo + '-1920.webp';
  img.style.display = 'none';
  img.addEventListener('error', () => { if (!img.dataset.retried) { img.dataset.retried = 1; setTimeout(() => { img.src = img.dataset.src + '?retry' }, 600) } }, {once: true});
  img.addEventListener('load', () => draw());
  $('.wframes').append(img);
  return img;
});
const need = r => { const img = frames[r]; if (img && !img.src) img.src = img.dataset.src };

/* ---------- geometry ---------- */

const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;

// W, S: the stage's width and height; T: how far below the top of the window it is pinned (the top
// bar). centres: each step's middle, measured down the page. bands: the photo frame's height at each
// step (upright: it ends a little below the top of the step's card; sideways: the whole stage);
// band: its height right now, between two steps.
let W = 0, S = 0, T = 0, wide = false, centres = [], bands = [], band = 0;
function measure() {
  if (LAPTOP.matches) return;   // the laptop interface is on screen: nothing here to measure
  W = stage.clientWidth; S = stage.offsetHeight; T = parseFloat(getComputedStyle(stage).top) || 0;
  wide = SIDEWAYS.matches;
  centres = secs.map(s => s.getBoundingClientRect().top + scrollY + s.offsetHeight / 2);
  // offsetTop ignores the cards' entrance animation; both offsets are measured from .wsteps
  bands = secs.map((s, k) => wide ? S : Math.min(S * .86, Math.max(S * .42, S / 2 - s.offsetHeight / 2 + texts[k].offsetTop - s.offsetTop + 40)));
  draw();
}
// the scroll position as a step number: 3.5 = half way from step 3 to step 4. A step is "at" the
// stage when its middle is at the stage's middle.
function position() {
  const y = scrollY + T + S / 2;
  if (y <= centres[0]) return 0;
  for (let i = 0; i < LAST; i++) if (y < centres[i + 1]) return i + (y - centres[i]) / (centres[i + 1] - centres[i]);
  return LAST;
}
// Where a room photo sits for a view {at, z}: it covers the frame, and the point `at` is brought to
// where the eye goes: the middle of the frame upright, beside the card sideways. Upright the frame
// crops the photo already, so it zooms in a little less.
function place(view) {
  const base = Math.max(W, band * ASPECT), z = wide ? view.z : Math.max(1, 1 + (view.z - 1) * .8);
  const w = base * z, h = w / ASPECT;
  const tx = wide ? W * lerp(.64, .36, view.side || 0) : W * .5, ty = band * .5;
  return {x: Math.min(0, Math.max(W - w, tx - view.at[0] * w)), y: Math.min(0, Math.max(band - h, ty - view.at[1] * h)), w, h};
}
const mixView = (a, b, t) => ({at: [lerp(a.at[0], b.at[0], t), lerp(a.at[1], b.at[1], t)], z: Math.exp(lerp(Math.log(a.z), Math.log(b.z), t)), side: lerp(a.side || 0, b.side || 0, t)});
function show(img, v, opacity) {
  img.style.opacity = opacity;
  img.style.display = opacity > 0 ? '' : 'none';
  if (opacity <= 0) return;
  img.style.width = v.w + 'px'; img.style.height = v.h + 'px';
  img.style.transform = `translate3d(${v.x}px,${v.y}px,0)`;
}
// The next room's name, set large between rooms: it fades in over the dip with its letters drawing
// together, then fades as the room appears.
function roomName(r, u) {
  if (ctName.textContent !== ROOMS[r].name) { ctName.textContent = ROOMS[r].name; ctNum.textContent = pad(r + 1) }
  ct.style.opacity = (smooth(.24, .42, u) * (1 - smooth(.6, .78, u))).toFixed(3);
  ct.style.letterSpacing = (still ? 0 : lerp(.42, .015, smooth(.22, .62, u))).toFixed(3) + 'em';
  ct.style.transform = `translate(-50%,-50%) scale(${(still ? 1 : lerp(1.05, 1, smooth(.22, .7, u))).toFixed(3)})`;
}

/* ---------- drawing, once per frame while scrolling ---------- */

let raf = 0;
function draw() { if (!raf) raf = requestAnimationFrame(frame) }
function frame() {
  raf = 0;
  if (LAPTOP.matches || !S) return;
  const f = position(), i = Math.min(Math.floor(f), LAST), t = i === LAST ? 0 : f - i;
  // hold still around each step so its card can be read, move in between
  const u = smooth(.18, .82, t);
  band = lerp(bands[i], bands[Math.min(i + 1, LAST)], u);
  stage.style.setProperty('--band', band.toFixed(1) + 'px');
  const A = STEPS[i], B = STEPS[Math.min(i + 1, LAST)];
  // this room's photo, the next step's, and the room after that, so it is there in time
  need(A.r); need(B.r); need(Math.min(B.r + 1, ROOMS.length - 1));
  frames.forEach((img, r) => { if (r !== A.r && r !== B.r) show(img, null, 0) });
  if (A.r === B.r) {
    // within a room: glide to the next device
    show(frames[A.r], place(mixView(A, B, u)), 1);
    dip.style.opacity = 0; ct.style.opacity = 0;
  } else if (still) {
    // reduced motion: no camera move, just a fade through dark with the room's name
    show(frames[A.r], place(A), 1 - smooth(.44, .56, u));
    show(frames[B.r], place(B), smooth(.44, .56, u));
    dip.style.opacity = (.9 * Math.sin(Math.PI * u) ** 2).toFixed(3);
    roomName(B.r, u);
  } else {
    // to the next room, like walking through a doorway: the camera pushes towards this room's exit,
    // the screen dips to dark while the next room's name passes, and the camera settles into the next
    const out = smooth(0, .58, u), into = smooth(.42, 1, u);
    show(frames[A.r], place(mixView(A, {at: ROOMS[A.r].exit, z: 2.1, side: A.side}, out)), 1 - smooth(.44, .56, u));
    show(frames[B.r], place(mixView({at: B.at, z: 1.4, side: B.side}, B, into)), smooth(.44, .6, u));
    dip.style.opacity = (.9 * Math.sin(Math.PI * u) ** 2).toFixed(3);
    roomName(B.r, u);
  }

  // the ring sits on the device while its step is at the stage
  const at = t < .14 ? i : t > .86 ? i + 1 : -1, cur = STEPS[at];
  let ringOn = false, leadOn = false;
  if (cur && cur.dev && cur.ring) {
    const v = place(cur), x = v.x + cur.at[0] * v.w, y = v.y + cur.at[1] * v.h;
    const sr = stage.getBoundingClientRect(), c = texts[at].getBoundingClientRect();
    // the card in the stage's own coordinates
    const cl = c.left - sr.left, cr = c.right - sr.left, ctp = c.top - sr.top, cb = c.bottom - sr.top;
    // no ring where the card would cover it, nor against the very top of the stage
    ringOn = !(x > cl - 24 && x < cr + 24 && y > ctp - 24 && y < cb + 24) && y > 18;
    pin.style.transform = `translate3d(${x}px,${y}px,0)`;
    // a pool of light on the device: the rest of the picture dims around it
    spot.style.setProperty('--x', x + 'px'); spot.style.setProperty('--y', y + 'px');
    // sideways: a line drawn from the device to its card's title
    if (wide && ringOn) {
      const h = texts[at].querySelector('h2').getBoundingClientRect(), ty = h.top + h.height / 2 - sr.top;
      const tx = cur.right ? cl - 18 : cr + 18, d = Math.hypot(tx - x, ty - y);
      if (d > 80) {
        const sx = x + (tx - x) / d * 22, sy = y + (ty - y) / d * 22;   // start just outside the ring
        leadLine.setAttribute('x1', sx); leadLine.setAttribute('y1', sy); leadLine.setAttribute('x2', tx); leadLine.setAttribute('y2', ty);
        leadEnd.setAttribute('cx', tx); leadEnd.setAttribute('cy', ty);
        leadOn = true;
      }
    }
  }
  lead.classList.toggle('on', leadOn);
  pin.classList.toggle('on', ringOn);
  spot.classList.toggle('on', ringOn);

  // Each card fades in as it reaches the stage and out as it leaves; while it is mostly there it is
  // "on", and its lines rise into place one after another (css/style.css). Once it slides up under
  // the top bar it switches off, so its lines clear away instead of running into it. Upright the
  // cards rest below the picture, so they clear away sooner and never ride up over it. (Every
  // position is read before anything is written, so the browser lays out once per frame.)
  const mid = scrollY + T + S / 2;
  const ds = centres.map(c => Math.abs(c - mid) / S);
  const tops = ds.map((d, k) => d < .42 && d >= .08 ? texts[k].getBoundingClientRect().top : Infinity);
  const [fadeFrom, fadeTo, onTo] = wide ? [.28, .48, .42] : [.1, .26, .22];
  texts.forEach((el, k) => {
    el.style.opacity = 1 - smooth(fadeFrom, fadeTo, ds[k]);
    secs[k].classList.toggle('on', ds[k] < onTo && tops[k] > T - 8);
  });
  const side = wide ? lerp(A.right ? 1 : 0, B.right ? 1 : 0, u) : 0;
  scrimL.style.opacity = 1 - side; scrimR.style.opacity = side;
  // progress through the walk: the amber hairline along the foot of the top bar
  if (prog) prog.style.transform = `scaleX(${f / LAST})`;
}

addEventListener('scroll', draw, {passive: true});
addEventListener('resize', measure);
new ResizeObserver(measure).observe(document.body);
if (still) root.classList.add('still');
measure();
// the state of the walk, for checking in the browser console
window.NV = Object.assign(window.NV || {}, {walk: {steps: STEPS.length, rooms: ROOMS.length, position: () => S ? position() : null}});
};

// Phones start the walk now. A window that starts laptop-sized starts it if it is later narrowed
// to the phone interface.
if (!LAPTOP.matches) walk();
else LAPTOP.addEventListener('change', function start(e) {
  if (!e.matches) { LAPTOP.removeEventListener('change', start); walk(); }
});
}
