/* Nivaas Smart Home: the house tour (index.html, .mwalk), the same on laptops and phones.

   A walk through the house from its photos. The room photos stay pinned on screen while the steps
   scroll over them. Each step either introduces a room (the whole photo) or shows one device in
   it: the camera glides and zooms to where the device is fitted, a ring marks it, and the step's
   card gives the product. Between rooms the screen dips to dark while the next room's name passes.
   One scroll moves one step (see "one scroll, one step" below).
   Laptops, and phones held sideways, see the photo fill the screen with the card on its dark side
   and a line from the device to the card. Upright phones see the photo as a frame at the top that
   fades into the page, with the card below it.
   The steps, with each photo and device position, are in index.html; the product on each card
   comes from js/app.js. Each room's photo is fetched only as the walk nears it. */
{
const root = document.querySelector('.mwalk');
if (root) {
const $ = s => root.querySelector(s);
const PHOTOS = 'assets/tour/web/photos/';
const ASPECT = 16 / 9;
// Upright phones (the same sizes as css/style.css): the photo is a frame at the top of the stage and
// the card rests below it, which shows far more of the photo than cropping it to a tall screen.
const UPRIGHT = matchMedia('(max-width: 899px) and (min-height: 520px)');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// Laptops get the full 2560 px photos, because the camera zooms in up to 2.2 times; phones get the
// 1920 px copies, half the memory.
const SIZE = matchMedia('(min-width: 900px) and (min-height: 520px)').matches ? '' : '-1920';

// Links from before the walk was the tour on every screen named a room #s<number> (the film's
// sections). Open the same room's introduction, #w<number>.
const old = location.hash.match(/^#s(\d)$/), oldRoom = old && document.getElementById('w' + old[1]);
if (oldRoom) { history.replaceState(null, '', '#' + oldRoom.id); oldRoom.scrollIntoView() }

// Read the walk from the page: a room's introduction (.wi) starts a room, and each device step
// (.wd) after it belongs to that room.
const secs = [...root.querySelectorAll('.ws')];
const texts = secs.map(s => s.querySelector('.wt'));
const pair = s => s.split(',').map(Number);
const ROOMS = [], STEPS = [];
secs.forEach(s => {
  if (s.classList.contains('wi')) {
    // the room's name is the text after its number in the card's first line
    ROOMS.push({photo: s.dataset.photo, exit: pair(s.dataset.exit || '.5,.5'), name: s.querySelector('.k').lastChild.textContent, id: s.id});
    STEPS.push({r: ROOMS.length - 1, at: [.5, .5], z: 1, side: 0});
  } else {
    const at = pair(s.dataset.at);
    // a device in the left fifth of its photo gets its card on the right (wide layout only)
    const right = at[0] < .2;
    s.classList.toggle('right', right);
    STEPS.push({r: ROOMS.length - 1, at, z: +s.dataset.z, dev: true, ring: s.dataset.ring !== 'no', right, side: right ? 1 : 0});
  }
});
const LAST = STEPS.length - 1;

const stage = $('.wstage'), spot = $('.wspot'), dip = $('.wdip'), pin = $('.wpin');
const ct = $('.wct'), ctNum = ct.querySelector('.n'), ctName = ct.querySelector('.nm');
const lead = $('.wlead'), leadLine = lead.querySelector('line'), leadEnd = lead.querySelector('circle');
const scrimL = $('.wscrim.l'), scrimR = $('.wscrim.r');
const nav = document.getElementById('nav'), prog = document.getElementById('prog');
const pad = n => String(n).padStart(2, '0');
// the phone menu covers the walk while it is open (css/style.css), and the walk then stays still
const menu = document.getElementById('menu');
const menuOpen = () => { try { return !!menu && menu.matches(':popover-open') } catch (e) { return false } };

// the rooms as chapters in the top bar (wide laptop windows), each opening its room
const chapters = document.getElementById('chapters');
if (chapters) chapters.innerHTML = ROOMS.map(room => `<a href="#${room.id}">${room.name}</a>`).join('');
const chapterLinks = chapters ? [...chapters.querySelectorAll('a')] : [];

// One picture per room, stacked; only the current one (or two, while crossfading) is visible. If a
// photo fails to arrive it is asked for once more.
const frames = ROOMS.map(room => {
  const img = new Image();
  img.alt = ''; img.decoding = 'async'; img.dataset.src = PHOTOS + room.photo + SIZE + '.webp';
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

// W, S: the stage's width and height; T: how far below the top of the window it is pinned (under the
// phone's top bar; laptops show it full-screen, behind the top bar). BAR: the top bar's height.
// centres: each step's middle, measured down the page. bands: the photo frame's height at each step
// (upright: it ends a little below the top of the step's card; wide: the whole stage); band: its
// height right now, between two steps.
let W = 0, S = 0, T = 0, BAR = 0, wide = true, centres = [], bands = [], band = 0;
function measure() {
  W = stage.clientWidth; S = stage.offsetHeight; T = parseFloat(getComputedStyle(stage).top) || 0;
  BAR = nav ? nav.offsetHeight : 0;
  wide = !UPRIGHT.matches;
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
// the scroll position at which step k is at the stage
const restY = k => centres[k] - T - S / 2;
// Where a room photo sits for a view {at, z}: it covers the frame, and the point `at` is brought to
// where the eye goes: beside the card in the wide layout, the middle of the frame upright. Upright the
// frame crops the photo already, so it zooms in a little less.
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

let raf = 0, lastRoom = -1;
function draw() { if (!raf) raf = requestAnimationFrame(frame) }
function frame() {
  raf = 0;
  if (!S) return;
  const f = position(), i = Math.min(Math.floor(f), LAST), t = i === LAST ? 0 : f - i;
  // progress through the walk: the amber hairline along the foot of the top bar
  if (prog) prog.style.transform = `scaleX(${f / LAST})`;
  const room = STEPS[Math.round(f)].r;
  if (room !== lastRoom) {
    lastRoom = room;
    chapterLinks.forEach((a, r) => r === room ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current'));
  }
  // The laptop's top bar is clear over the photos and turns solid once the walk has scrolled away,
  // so the sections below don't run under it. Then there is nothing more to draw.
  const bottom = root.getBoundingClientRect().bottom;
  if (nav) nav.classList.toggle('solid', bottom < BAR + 140);
  if (bottom <= 0) return;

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
    // no ring where the card would cover it, nor under the top bar or against the top of the stage
    ringOn = !(x > cl - 24 && x < cr + 24 && y > ctp - 24 && y < cb + 24) && y > Math.max(0, BAR - T) + 18;
    pin.style.transform = `translate3d(${x}px,${y}px,0)`;
    // a pool of light on the device: the rest of the picture dims around it
    spot.style.setProperty('--x', x + 'px'); spot.style.setProperty('--y', y + 'px');
    // wide layout: a line drawn from the device to its card's title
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
    secs[k].classList.toggle('on', ds[k] < onTo && tops[k] > BAR - 8);
  });
  const side = wide ? lerp(A.right ? 1 : 0, B.right ? 1 : 0, u) : 0;
  scrimL.style.opacity = 1 - side; scrimR.style.opacity = side;
}

/* ---------- one scroll, one step ---------- */
// Inside the walk the page does not scroll freely. Each gesture (a notch or a burst of notches of a
// mouse wheel, a swipe on a trackpad or a touch screen, an arrow key or the space bar) glides the page
// to the next or previous step, and the camera move plays out on its own. Below the last step the
// page scrolls as usual again. A position reached any other way (the scrollbar, the browser restoring
// the page part-way, scrolling back up into the walk) is settled onto the nearest step.

let glide = null;   // the glide under way: to step k, from scroll position `from` to `to`
const easeInOut = p => (1 - Math.cos(Math.PI * p)) / 2;   // starts and ends at rest
const easeOut = p => 1 - (1 - p) ** 3;                   // for a glide steered while already moving
function glideTo(k, y = restY(k)) {
  const to = Math.round(y), from = scrollY;
  // reduced motion: straight to the step, with no movement in between
  if (still) { glide = null; scrollTo(0, to); return }
  if (Math.abs(to - from) < 1) { glide = null; return }
  // A step within a room takes under a second. Into the next room takes longer, so the dip and the
  // room's name can be seen. Shorter or longer moves (settling, steering) are scaled to their length.
  // Leaving the walk for the page below (k past the last step) is a plain scroll.
  let ms = 800;
  if (k <= LAST) {
    const f = position(), across = STEPS[k].r !== STEPS[Math.round(f)].r || STEPS[k].r !== STEPS[f < k ? Math.floor(f) : Math.ceil(f)].r;
    ms = (across ? 1400 : 900) * Math.min(1.5, Math.max(.4, Math.abs(k - f)));
  }
  const moving = !!glide;
  glide = {k, from, to, start: performance.now(), ms, ease: moving ? easeOut : easeInOut, set: from};
  if (!moving) requestAnimationFrame(tick);
}
function tick(now) {
  const g = glide;
  if (!g) return;
  // something else moved the page meanwhile (the scrollbar, a link to a room): let it, and settle
  // onto a step once it is still
  if (Math.abs(scrollY - g.set) > 2) { glide = null; settleSoon(); return }
  const p = Math.min(1, Math.max(0, (now - g.start) / g.ms));
  scrollTo(0, g.from + (g.to - g.from) * g.ease(p));
  g.set = scrollY;
  if (p < 1) requestAnimationFrame(tick); else glide = null;
}
// Where a gesture in direction dir (1 down, -1 up) leads: the step to glide to, or -1 when the page
// should scroll as usual (below the walk, down from its last step, up from its first).
function aim(dir) {
  if (!S) return -1;
  // a glide under way is steered to the step after the one it is heading for
  if (glide) return Math.min(LAST, Math.max(0, glide.k + dir));
  // below the walk the page scrolls as usual, except that going up while the walk's last screen is
  // still in sight goes straight back to the last step
  const end = restY(LAST);
  if (scrollY > end + 2) return dir < 0 && scrollY < end + S ? LAST : -1;
  const f = position(), k = Math.round(f);
  // at a step: the next one; part-way between two: the one ahead
  const to = Math.abs(f - k) < .03 ? k + dir : dir > 0 ? Math.ceil(f) : Math.floor(f);
  return to < 0 || to > LAST ? -1 : to;
}
const steer = k => { if (k >= 0 && (!glide || glide.k !== k)) glideTo(k) };

// Wheels and trackpads. A trackpad swipe arrives as a stream of small wheel events that carries on
// while the page coasts afterwards, and a mouse wheel spun quickly sends a burst of notches: either
// is one gesture and moves one step. A new gesture starts after a pause in the stream, when it turns
// round, or when it speeds up again after slowing (a fresh swipe while the last one is still
// coasting). Whether the walk takes a gesture is decided at its start, so one that began as ordinary
// scrolling below the walk stays ordinary, and is settled onto a step if it ends inside the walk.
const wh = {last: -1e9, dir: 0, sum: 0, done: false, mine: false, mags: [], rising: false};
addEventListener('wheel', e => {
  if (e.ctrlKey || !S || menuOpen()) return;   // ctrl + wheel, or a pinch on a trackpad, is zooming
  const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
  if (!dy || Math.abs(e.deltaX) > Math.abs(dy)) return;   // sideways (back and forward swipes)
  const dir = Math.sign(dy), m = wh.mags;
  // a flicker against the stream at the end of a coast is not a gesture back
  if (dir !== wh.dir && Math.abs(dy) < 4 && e.timeStamp - wh.last < 200) { if (wh.mine && e.cancelable) e.preventDefault(); return }
  m.push(Math.abs(dy)); if (m.length > 6) m.shift();
  const avg = (a, b) => (m[a] + m[a + 1] + m[a + 2]) / 3;
  const faster = m.length === 6 && avg(3) > avg(0) * 1.5 + 4, slower = m.length === 6 && avg(3) < avg(0);
  if (e.timeStamp - wh.last > 200 || dir !== wh.dir || (faster && !wh.rising)) {
    Object.assign(wh, {dir, sum: 0, done: false, mine: aim(dir) >= 0, rising: true});
    m.splice(0, m.length - 1);
  } else if (slower) wh.rising = false;
  wh.last = e.timeStamp;
  if (!wh.mine || !e.cancelable) return;
  e.preventDefault();
  wh.sum += dy;
  // a light touch on a trackpad is not yet a swipe
  if (!wh.done && Math.abs(wh.sum) >= 25) { wh.done = true; steer(aim(dir)) }
}, {passive: false});

// Keys: the arrows, Page Up and Down, and the space bar (Shift + space goes back). Not while typing,
// and the space bar still presses a focused button.
addEventListener('keydown', e => {
  if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || menuOpen()) return;
  const el = e.target;
  if (el.closest && el.closest('input,textarea,select,[contenteditable]')) return;
  if (e.key === ' ' && el.closest && el.closest('button,summary,[role=button]')) return;
  const dir = {ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1, ' ': e.shiftKey ? -1 : 1}[e.key];
  if (!dir) return;
  const k = aim(dir);
  if (k < 0) return;
  e.preventDefault();
  steer(k);
});

// Touch screens. The walk does not pan under a finger (css/style.css: touch-action), so a swipe
// that starts on it is handled here: as soon as the finger has moved far enough up or down, the
// page glides one step, however far or fast the swipe goes on. Down from the last step it glides on
// to the page below the walk, and from there back up to the last step. A pinch still zooms.
let touch = null;
addEventListener('touchstart', e => {
  touch = e.touches.length === 1 && e.target.closest && e.target.closest('.mwalk') ? {x: e.touches[0].clientX, y: e.touches[0].clientY} : null;
}, {passive: true});
addEventListener('touchmove', e => {
  if (!touch || e.touches.length !== 1 || !S) { touch = null; return }
  const dx = touch.x - e.touches[0].clientX, dy = touch.y - e.touches[0].clientY;
  if (Math.abs(dy) < 24 || Math.abs(dy) < Math.abs(dx)) return;
  touch = null;   // one step per swipe: the rest of it is ignored
  const dir = Math.sign(dy), end = restY(LAST), below = end + T + S - BAR;   // below: the walk scrolled away
  if (glide && glide.k > LAST) { if (dir < 0) glideTo(LAST); return }
  const k = aim(dir);
  if (k >= 0) steer(k);
  else if (dir > 0 && scrollY < below - 1) glideTo(LAST + 1, below);
  else if (dir < 0 && scrollY > end + 1) glideTo(LAST);
}, {passive: true});
addEventListener('touchend', () => { touch = null });
addEventListener('touchcancel', () => { touch = null });

// settling: once the page has been still for a moment part-way between two steps inside the walk
let settleTimer = 0;
function settle() {
  if (glide || touch || !S || scrollY >= restY(LAST) - 1) return;
  const f = position(), k = Math.round(f);
  if (Math.abs(f - k) > .004) glideTo(k);
}
function settleSoon() { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 180) }
addEventListener('scroll', () => { draw(); if (!glide) settleSoon() }, {passive: true});

// A new window size moves the steps; keep the step that was showing.
addEventListener('resize', () => {
  const k = S && !glide && scrollY < restY(LAST) + 2 ? Math.round(position()) : -1;
  measure();
  if (k >= 0) scrollTo(0, Math.round(restY(k)));
});
new ResizeObserver(measure).observe(document.body);
if (still) root.classList.add('still');
// the walk takes touch swipes from here on (css/style.css); without this script the page pans as usual
root.classList.add('stepped');
measure();
settleSoon();
// the state of the walk, for checking in the browser console
window.NV = Object.assign(window.NV || {}, {walk: {steps: STEPS.length, rooms: ROOMS.length, position: () => S ? position() : null,
  gliding: () => !!glide, go: k => glideTo(k)}});
}
}
