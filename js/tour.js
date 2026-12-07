/* Nivaas Smart Home: the house film.

   Built from AI-generated photos (Nano Banana Pro) and video clips (Google Flow). How they were
   made is in assets/tour/PROMPTS.md; the copies this file loads are in assets/tour/web/.

   The film is drawn on one full-screen <canvas>, pinned while the sections of index.html scroll
   over it. Each room plays in three beats, one scroll section each:
     arrive (lights on)  ->  lights off  ->  lights on
   and then the walk clip leads to the next room, from the garden to the washroom, ending as the
   camera rises out of the house to the aerial view.
   - Between the beats of a room, the room's light-switch clip is scrubbed by the scroll. It was
     made running from lights off to lights on, so the "off" beat plays it backwards.
   - Between rooms, the walk clip for that stretch is scrubbed the same way.
   - At rest on a beat, the sharp photo is shown (lit or dark).
   Where video can't be used (reduced motion asked for, no H.264 decoder, a clip still loading)
   the same moments are shown as crossfades between the photos.
   Scroll progress and the sections come from window.NV (js/app.js). */
(() => {
const NV = window.NV, {getF, secs} = NV;
const BASE = 'assets/tour/web/';
const ASPECT = 16 / 9; // every photo and clip; the photos were cropped to match Flow's framing

// The rooms, in order. `focus` is the part of the picture (0 = left edge, 1 = right edge) kept in
// view on screens narrower than 16:9, mostly phones held upright.
const ROOMS = [
  {photo: '0-garden', focus: .58}, {photo: '1-door', focus: .55}, {photo: '2-entrance', focus: .3},
  {photo: '3-living', focus: .68}, {photo: '4-bedroom', focus: .5}, {photo: '5-washroom', focus: .45},
  {photo: '6-aerial', focus: .5, aerial: true},
];
// One beat per scroll section, read from its data attributes: the room, and lights on or off.
const BEATS = secs.map(s => ({room: +s.dataset.room, on: s.dataset.beat !== 'off'}));
const LAST = BEATS.length - 1;
const photoOf = b => ROOMS[b.room].aerial ? ROOMS[b.room].photo : ROOMS[b.room].photo + (b.on ? '-on' : '-off');
// The clip between beat j and the next, and which way it runs (0 = its first frame, 1 = its last).
function clipBetween(j) {
  const a = BEATS[j], b = BEATS[j + 1];
  if (a.room === b.room) return {name: 'lights-' + a.room, from: a.on ? 1 : 0, to: b.on ? 1 : 0};
  return {name: `walk-${a.room}-${b.room}`, from: 0, to: 1};
}

// Visitors who ask for reduced motion get crossfades instead of moving footage.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const VIDEO = !still;
// Phones and slow or data-saving connections get 720p clips and 1920 px photos (half the memory
// of the 2560 px ones, which matters on phones); large screens get 1080p walk clips and full photos.
const conn = navigator.connection || {};
const SMALL = matchMedia('(pointer: coarse)').matches || innerWidth < 900;
const SAVE = !!conn.saveData;
const SIZE = !SAVE && !SMALL && innerWidth * (devicePixelRatio || 1) >= 1500 ? 1080 : 720;
const PHOTO = SMALL ? '-1920' : '';

const stage = document.getElementById('stage'); // the film's picture area; the canvas fills it
const cv = document.getElementById('gl'), cx = cv.getContext('2d');
const vids = document.getElementById('vids');
let W = 0, H = 0, DPR = 1;

// Phones held upright: the picture is a frame at the top of the screen with the words below it,
// which shows nearly twice as much of each 16:9 frame as cropping it to the full height of a tall
// screen. While a room's lights go off and on there are no words, so the frame grows to fill the
// screen, then shrinks back as the next room's words arrive. Same breakpoints as css/style.css:
// phones held sideways (under 500 px tall) keep the full-screen film, as on a computer.
const slim = matchMedia('(max-width: 760px)'), sideways = matchMedia('(max-height: 500px) and (orientation: landscape)');
const narrow = {get matches() { return slim.matches && !sideways.matches }};
let bands = []; // per beat: the picture's height in CSS pixels
function measureBands() {
  bands = secs.map(s => {
    const p = s.querySelector('.panel');
    if (!narrow.matches || !p) return H;
    // where the words sit while their section is at rest (centred on screen); offsetTop ignores
    // the panel's fade-in offset, and both offsets are measured from .story
    const top = innerHeight / 2 - s.offsetHeight / 2 + p.offsetTop - s.offsetTop;
    return Math.min(H * .86, Math.max(H * .4, top + 48));
  });
}

/* ---------- loading ---------- */

// Photos: decoded before first use, so drawing them never stalls a frame.
const photos = {}; // name -> HTMLImageElement once decoded, null while loading
// retry is only ever passed by the retry below; callers pass the name alone
function loadPhoto(name, retry) {
  if (name in photos && !retry) return;
  photos[name] = null;
  const img = new Image();
  img.src = `${BASE}photos/${name}${PHOTO}.webp` + (retry ? '?retry' : '');
  img.decode().then(() => { photos[name] = img; draw() })
    .catch(() => {
      // one retry: patchy mobile networks and small servers sometimes drop a request
      if (!retry) setTimeout(() => loadPhoto(name, true), 1000);
      else console.warn('Tour photo failed to load:', img.src);
    });
}

// Clips are fetched whole and played from memory, so scrubbing never waits on the network and
// works even where the web server does not support range requests (Python's test server).
// Their web copies have a keyframe every 6 frames, which keeps seeking cheap.
const clips = {}; // name -> {el, ready, seeking, want, since}
function loadClip(name) {
  if (clips[name]) return clips[name];
  const c = clips[name] = {el: null, ready: false, seeking: false, want: null, since: null};
  // walk clips fill the screen while moving: 1080p on large screens; the rest are 720p everywhere
  const url = `${BASE}video/${name}-${name.startsWith('walk') ? SIZE : 720}.mp4`;
  const get = () => fetch(url).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.blob() });
  get().catch(() => new Promise(r => setTimeout(r, 1000)).then(get)) // one retry, as for photos
    .then(blob => {
      const v = document.createElement('video');
      v.muted = true; v.playsInline = true; v.preload = 'auto';
      v.src = URL.createObjectURL(blob);
      vids.append(v);
      v.addEventListener('loadeddata', () => { c.el = v; c.ready = true; draw() }, {once: true});
      v.addEventListener('seeked', () => {
        c.seeking = false;
        if (c.since == null) c.since = performance.now(); // the first moment asked for is on screen
        if (c.want != null) { const t = c.want; c.want = null; seek(c, t) }
        draw();
      });
      // iOS Safari only decodes frames of a video that has played once; muted playback is allowed.
      v.play().then(() => { if (name !== 'hero') v.pause() }).catch(() => {});
    })
    .catch(err => console.warn('Tour clip failed to load:', name, err));
  return c;
}

// Ask a clip for a moment in time. Seeks are queued, never stacked: while one is in flight only
// the latest request is kept, so fast scrolling does not build a backlog.
function seek(c, t) {
  const v = c.el;
  t = Math.min(Math.max(t, 0), v.duration - .04);
  if (Math.abs(v.currentTime - t) < .02) return;
  if (c.seeking) { c.want = t; return }
  if (!v.paused) v.pause();
  c.seeking = true;
  v.currentTime = t;
}

// Downloads are kept to what the visitor is about to see:
// - photos of this beat and its neighbours (desktops fetch them all once scrolling starts);
// - the clip for the stretch being scrolled through, and the next one from half way, but nothing
//   until the visitor first scrolls (until then the opening shot or photo is all that shows);
// - the opening shot only on large screens without data saving, a moment after the first photo.
let scrolled = false, heroAfter = Infinity;
function preload(i, t, now) {
  for (const k of [i, i + 1, i - 1, i + 2]) if (BEATS[k]) loadPhoto(photoOf(BEATS[k]));
  if (!VIDEO) return;
  if (scrolled) {
    if (i < LAST) loadClip(clipBetween(i).name);
    if (t > .5 && i + 1 < LAST) loadClip(clipBetween(i + 1).name);
  }
  if (i === 0 && !SMALL && !SAVE && now > heroAfter) loadClip('hero');
}

/* ---------- drawing ---------- */

const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t) };
const lerp = (a, b, t) => a + (b - a) * t;

// Where a 16:9 picture sits when it covers the top `band` pixels of the screen (the whole screen
// except on phones), like CSS object-fit: cover, keeping the focus point as central as the
// picture's edges allow.
function cover(focus, band) {
  const w = Math.max(W, band * ASPECT), h = w / ASPECT;
  return {x: Math.min(0, Math.max(W - w, W / 2 - focus * w)), y: (band - h) / 2, w, h};
}
function paint(src, r, alpha) {
  if (!src || alpha <= .003) return;
  cx.globalAlpha = Math.min(alpha, 1);
  cx.drawImage(src, r.x * DPR, r.y * DPR, r.w * DPR, r.h * DPR);
}
const paintBeat = (j, r, alpha) => paint(photos[photoOf(BEATS[j])], r, alpha);

const nav = document.getElementById('nav'), prog = document.getElementById('prog');
const chapters = [...document.querySelectorAll('#chapters button')];
const fading = [...document.querySelectorAll('.story .txt, .story .side')];
const fadeSecs = fading.map(el => el.closest('.sec'));
let raf = 0, lastRoom = -1;
function draw() { if (!raf) raf = requestAnimationFrame(frame) }

function frame(now) {
  raf = 0;

  // Once the film has scrolled away (the shop and contact sections are showing) the nav gets a
  // solid background, and drawing stops until the film is back.
  const filmBottom = stage.getBoundingClientRect().bottom;
  nav.classList.toggle('solid', filmBottom < nav.offsetHeight + 140);
  if (filmBottom <= 0) return;

  // Larger screens: a section's text fades out only as it slides under the nav, never while resting
  // below it. Phones: text shows while its section is at rest and fades as it moves on, so it never
  // drifts up over the picture. (All positions are read before any is written.)
  const navH = nav.offsetHeight;
  if (narrow.matches) {
    const d = fadeSecs.map(s => { const b = s.getBoundingClientRect(); return Math.abs(b.top + b.height / 2 - innerHeight / 2) / innerHeight });
    fading.forEach((el, k) => { el.style.opacity = 1 - smooth(.12, .32, d[k]) });
  } else {
    const tops = fading.map(el => el.getBoundingClientRect().top);
    fading.forEach((el, k) => { el.style.opacity = Math.min(1, Math.max(0, (tops[k] - navH + 70) / 70)) });
  }

  const f = getF(), i = Math.min(Math.floor(f), LAST), t = i === LAST ? 0 : f - i;
  prog.style.transform = `scaleX(${f / LAST})`;
  const room = BEATS[Math.round(f)].room;
  if (room !== lastRoom) { lastRoom = room; chapters.forEach((b, j) => b.setAttribute('aria-current', j === room)) }
  if (NV.ready) preload(i, t, now); // nothing competes with the first photo for bandwidth
  let busy = false;

  const fa = ROOMS[BEATS[i].room].focus, fb = ROOMS[BEATS[Math.min(i + 1, LAST)].room].focus;
  const band = lerp(bands[i] || H, bands[Math.min(i + 1, LAST)] || H, smooth(.15, .85, t));
  const r = cover(lerp(fa, fb, smooth(0, 1, t)), band);
  cx.globalAlpha = 1; cx.fillStyle = '#0b0a09'; cx.fillRect(0, 0, cv.width, cv.height);

  // Each stretch between two beats: the first and last 10% hold the beat's photo, so the picture
  // stays still while the visitor reads that section, and the clip plays in between.
  const u = Math.min(Math.max((t - .1) / .8, 0), 1); // progress through the moving part, 0 to 1
  const run = i < LAST ? clipBetween(i) : null;
  const clip = VIDEO && run && clips[run.name];
  if (t === 0 || u === 0) paintBeat(i, r, 1);
  else if (u === 1) paintBeat(i + 1, r, 1);
  else if (clip && clip.ready) {
    // Every clip starts on one beat's photo and ends on the next one's, so it can take over from
    // the photo and hand back to it; the short fades hide small colour differences.
    const want = lerp(run.from, run.to, u) * clip.el.duration;
    seek(clip, want);
    // A clip that arrives part way through its stretch fades in over the photo crossfade, once it
    // shows the right moment, instead of cutting in on whatever frame it was parked on.
    if (clip.since == null && !clip.seeking && Math.abs(clip.el.currentTime - want) < .05) clip.since = now;
    const arrive = clip.since == null ? 0 : smooth(0, 300, now - clip.since);
    if (arrive < 1) {
      paintBeat(i, r, 1);
      paintBeat(i + 1, r, smooth(.3, .7, u));
      busy = true;
    } else paintBeat(u < .5 ? i : i + 1, r, 1);
    paint(clip.el, r, arrive * smooth(0, .06, u) * (1 - smooth(.94, 1, u)));
    if (clip.seeking) busy = true;
  } else {
    paintBeat(i, r, 1);
    paintBeat(i + 1, r, smooth(.3, .7, u));
  }

  // Opening shot: at the top of the page the garden comes alive. The clip starts on the garden
  // photo, so fading it out over its last second and looping back to the photo never jumps.
  const hero = clips.hero;
  if (VIDEO && hero && hero.ready && f < .1) {
    const v = hero.el;
    if (v.paused) v.play().catch(() => {});
    paint(v, r, (1 - smooth(0, .1, f)) * (1 - smooth(v.duration - 1, v.duration, v.currentTime)));
    busy = true;
  } else if (hero && hero.el && !hero.el.paused) hero.el.pause();

  // phones: the bottom of the picture frame fades into the page, where the words sit
  if (band < H - 1) {
    const fade = Math.min(170, band * .38), g = cx.createLinearGradient(0, (band - fade) * DPR, 0, band * DPR);
    g.addColorStop(0, 'rgba(11,10,9,0)'); g.addColorStop(.55, 'rgba(11,10,9,.72)'); g.addColorStop(1, '#0b0a09');
    cx.globalAlpha = 1; cx.fillStyle = g; cx.fillRect(0, (band - fade) * DPR, cv.width, fade * DPR + 1);
  }

  if (!NV.ready && photos[photoOf(BEATS[0])]) {
    NV.ready = true;
    const l = document.getElementById('load');
    if (l) { l.classList.add('gone'); setTimeout(() => l.remove(), 900) }
    busy = true; // next frame starts loading what is nearby
    // desktops fetch every photo once the visitor starts scrolling, so jumping to a far room works
    if (!SMALL) addEventListener('scroll', () => setTimeout(() => BEATS.forEach(b => loadPhoto(photoOf(b))), 1500), {once: true});
    heroAfter = now + 1200; setTimeout(draw, 1300);
  }
  if (busy) draw();
}

function resize() {
  DPR = Math.min(devicePixelRatio || 1, 2); W = stage.clientWidth; H = stage.clientHeight;
  cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR);
  measureBands();
  draw();
}

// read-only view of the film's state, for checking it from the browser console or a test
NV.tour = {photos, clips, beats: BEATS, video: VIDEO};

/* ---------- start ---------- */

// Garden photo first: it is the first thing on screen. The rest follow once it has arrived.
loadPhoto(photoOf(BEATS[0]));
resize();
new ResizeObserver(resize).observe(stage); // the picture area changes size with the window and layout
// the words can rewrap (fonts arriving, rotating the phone), which moves where they rest
new ResizeObserver(() => { measureBands(); draw() }).observe(document.querySelector('.story'));
addEventListener('scroll', () => { scrolled = true; draw() }, {passive: true});
document.querySelectorAll('.panel').forEach(p => p.addEventListener('transitionend', draw));
})();
