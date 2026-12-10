/* Nivaas Smart Home: the products, the house tour's device cards, the products page, the product
   page and the app page. Shared by the home page (index.html), the products page (products.html),
   the product page (product.html?id=lock) and the app page (app.html): each part runs only on the
   page that has its elements. The house tour itself is js/walk.js.
   The products, product and app pages have two interfaces, one for laptops (.lap) and one for
   phones (.mob), and css/style.css shows one of them. This file fills in and runs both.
   The site is a showcase: no prices, no cart and no enquiry form (the client's choice). Its one
   way to reach the business is a WhatsApp button (data-wa, below). Last, it looks after the phone
   menu and runs the light and dark button in every page's top bar. */
{
// Each product's picture is assets/tour/products/<id>.webp (AI-generated, 3:2), and
// its crop from the house tour is assets/tour/web/shop/<id>.webp (4:3).
// room: the tour's room (its number, from 0) whose crop shows it, so the product page's "See it in
// the tour" opens that room; where: where it sits in that picture.
const P=[
 {id:'lock',name:'Smart Door Lock',cat:'Security',room:1,where:'On the front door',d:'Fingerprint, PIN, RFID card, app and key — with auto-lock and tamper alarm.',s:['5 unlock modes','Visitor OTP codes','12-month battery']},
 {id:'cam',name:'Smart Camera 2K',cat:'Security',room:0,where:'On the corner of the house',d:'Indoor and outdoor cameras with colour night vision, person detection and two-way talk.',s:['2K video, pan-tilt','Person detection','SD + cloud storage']},
 {id:'switch',name:'Smart Switch Module Panel',cat:'Control',room:2,where:'Beside the front door',d:'Glass touch panels and in-wall modules in 2, 4 or 6 gangs. Fits standard Indian modular boxes.',s:['Works with existing wiring','Scene buttons','Geyser & AC rated']},
 {id:'curtain',name:'Smart Curtain',cat:'Comfort',room:4,where:'Along the wall behind the bed',d:'Quiet motor and track that opens to sunrise and closes at sunset.',s:['Up to 6 m track','Touch-pull start','Schedules & voice']},
 {id:'panel',name:'Smart Panel Light',cat:'Lighting',room:3,where:'Set into the living-room ceiling',d:'Slim ceiling and mirror panels with tunable white from warm 2700K to daylight 6500K.',s:['18W / 24W','Tunable white','Flicker-free']},
 {id:'strip',name:'Smart Strip Light',cat:'Lighting',room:3,where:'Glowing behind the TV',d:'5 m RGBIC strip for coves, TV backs, wardrobes and under-bed glow.',s:['16 million colours','Cuttable every 10 cm','Music sync']},
 {id:'facade',name:'Smart Facade Light',cat:'Lighting',room:0,where:'Washing the front wall',d:'IP65 wall washers for elevations, gates and gardens, with colour and sunset timers.',s:['IP65 outdoor','24W RGBW','Sunset schedule']},
 {id:'cob',name:'Smart COB Light',cat:'Lighting',room:1,where:'In the porch canopy',d:'Deep anti-glare COB spots for porches, accents and showers, dimmable in the app.',s:['12W COB','24° beam','Tunable white']},
 {id:'dimmer',name:'Smart Dimmer',cat:'Control',room:4,where:'On the bedside pendants',d:'Rotary or touch dimmer module for smooth 1–100% control of any dimmable light.',s:['Leading & trailing edge','Remembers last level','Fits behind switch']},
 {id:'hub',name:'Nivaas Hub',cat:'Control',room:6,where:'Running every room',d:'Zigbee and Wi‑Fi hub that keeps scenes running even when the internet is down.',s:['Up to 128 devices','Local scenes','Alexa & Google Home']},
];
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const byId=id=>P.find(p=>p.id===id);
const page=p=>`product.html?id=${p.id}`;
// card: a large picture, which the product's name describes. In the small tiles the name is printed
// under its picture, so there the picture has no alt text of its own.
const pic=(p,card)=>`<figure class="ph"><img src="assets/tour/products/${p.id}.webp" alt="${card?p.name:''}" loading="lazy" width="750" height="500"></figure>`;
// the product in its place in the house, described for screen readers ("The Smart Door Lock, on the front door")
const inPlace=p=>`The ${p.name}, ${p.where[0].toLowerCase()+p.where.slice(1)}`;
const tiles=list=>list.map(p=>`<a href="${page(p)}">${pic(p)}<span>${p.name}</span></a>`).join('');
// the tour's rooms, in order; a room's introduction on the home page is #w<number>
const CHAPTERS=['Garden','Front door','Entrance','Living room','Bedroom','Washroom','Whole home'];
const pad=n=>String(n).padStart(2,'0');

// The house tour (js/walk.js): each device card (data-p) gets its product's category above its name,
// then a button with the product's name and "View product" that opens its page (the client's
// customer didn't see that the name alone was a link), what it does and its three specs (laptops
// only). The card already says what the device is called in this house and where it sits.
$$('[data-p]').forEach(c=>{
  const p=byId(c.dataset.p);
  c.querySelector('.k').insertAdjacentHTML('afterend',`<p class="cat">${p.cat}</p>`);
  c.insertAdjacentHTML('beforeend',`<a class="pl" href="${page(p)}"><b>${p.name}</b><span>View product <i aria-hidden="true">→</i></span></a><p class="d">${p.d}</p><ul class="sp">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>`);
});

// home page: every product in a row, each opening its product page
const picks=$('#picks');
if(picks)picks.innerHTML=tiles(P);

/* ---------- products page: category tabs and the product grid ---------- */
const grid=$('#grid'),tabs=$('#tabs');
const cats=['All','Security','Lighting','Control','Comfort'];let cat='All';
// The title's link stretches over the whole card (css/style.css: .card h3 a::after), so anywhere on the
// card opens the product page, while screen readers hear the link as just the product's name.
function renderShop(){
  tabs.innerHTML=cats.map(c=>`<button class="tab" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join('');
  grid.innerHTML=P.filter(p=>cat==='All'||p.cat===cat).map(p=>`<article class="card">${pic(p,true)}<p class="cat">${p.cat}</p><h3><a href="${page(p)}">${p.name}</a></h3><p>${p.d}</p><ul>${p.s.map(x=>`<li>${x}</li>`).join('')}</ul><span class="go" aria-hidden="true">View details <i>→</i></span></article>`).join('');
}
if(grid){tabs.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;renderShop()}});renderShop()}

// Phones: every product in one list, grouped by category, as rows of picture, name, a line about it
// and two of its specs. The bar of categories stays at the top; each jumps to its group, and the
// group on screen is outlined in the bar.
const mlist=$('#mlist');
if(mlist){
  const groups=cats.slice(1).map(c=>({c,id:'m-'+c.toLowerCase(),list:P.filter(p=>p.cat===c)}));
  $('#chipbar').innerHTML=groups.map(g=>`<a href="#${g.id}">${g.c}<span>${g.list.length}</span></a>`).join('');
  mlist.innerHTML=groups.map(g=>`<section class="cgroup" id="${g.id}" aria-labelledby="${g.id}-h"><h3 id="${g.id}-h">${g.c}</h3>`+
    g.list.map(p=>`<a class="prow" href="${page(p)}"><img src="assets/tour/products/${p.id}.webp" alt="" loading="lazy" width="750" height="500"><div><b>${p.name}</b><span>${p.d}</span><em>${p.s.slice(0,2).map(x=>`<i>${x}</i>`).join(' · ')}</em></div></a>`).join('')+
    '</section>').join('');
  const marks=$$('#chipbar a'),bar=$('#chipbar');
  // "on screen": crossing a line a little below the bars
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    marks.forEach(a=>a.classList.toggle('cur',a.hash==='#'+e.target.id));
    const a=marks.find(a=>a.hash==='#'+e.target.id);
    bar.scrollTo({left:a.offsetLeft-20,behavior:'smooth'});
  }),{rootMargin:'-140px 0px -60% 0px'});
  $$('.cgroup').forEach(g=>io.observe(g));
}

/* ---------- product page (product.html?id=lock) ---------- */
const pd=$('#pd');
if(pd){
  const p=byId(new URLSearchParams(location.search).get('id'));
  if(!p)pd.innerHTML=`<div class="none"><h1>We couldn't find <em>that device</em></h1><p class="lede">It may have been renamed or removed.</p><a class="btn" href="products.html">See all products</a></div>`;
  else{
    document.title=`${p.name} | Nivaas Smart Home`;
    $('meta[name=description]').content=p.d;
    // more devices: others in the same category first, then the rest, four in all
    const more=[...P.filter(x=>x.cat===p.cat&&x!==p),...P.filter(x=>x.cat!==p.cat)].slice(0,4);
    const room=CHAPTERS[p.room];
    // the contact button under the details, in both interfaces: a WhatsApp chat with the device's name
    // already in the message (the data-wa loop below gives it its link)
    const ask=`<div class="ask"><a class="btn" data-wa="Hello Nivaas, I would like to know more about the ${p.name}." target="_blank" rel="noopener">Ask about this device <i aria-hidden="true">→</i></a><p>Opens a chat with us on WhatsApp.</p></div>`;
    // Laptops: the picture beside the details, then where it sits in the house, then more devices.
    pd.innerHTML=`<div class="lap"><article class="pd">
      <figure class="ph"><img src="assets/tour/products/${p.id}.webp" alt="${p.name}" width="750" height="500" loading="lazy"></figure>
      <div class="pdt">
        <p class="crumbs"><a href="products.html">Products</a><span aria-hidden="true">/</span>${p.cat}</p>
        <h1>${p.name}</h1>
        <p class="lede">${p.d}</p>
        <h2 class="lbl">At a glance</h2>
        <ul class="specs">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>
        ${ask}
      </div>
    </article>
    <section class="band where"><div class="inn">
      <figure class="ph"><img src="assets/tour/web/shop/${p.id}.webp" alt="${inPlace(p)}" loading="lazy" width="960" height="720"></figure>
      <div><p class="k"><span>${pad(p.room+1)}</span>${room}</p>
        <h2>${p.where}</h2>
        <p class="lede">See it in place in our walk through the house, with the rest of the room's devices.</p>
        <a class="btn ghost" href="index.html#w${p.room}">See it in the tour</a></div>
    </div></section>
    <section class="band"><div class="inn">
      <div class="head"><h2 class="t">More <em>devices</em></h2><a class="all" href="products.html">All products <i aria-hidden="true">→</i></a></div>
      <div class="picks four">${tiles(more)}</div>
    </div></section></div>
    <div class="mob mpd">
      <div class="gal" role="region" aria-label="Pictures of the ${p.name}" tabindex="0">
        <figure><img src="assets/tour/products/${p.id}.webp" alt="${p.name}" loading="lazy" width="750" height="500"><figcaption>The device</figcaption></figure>
        <figure><img src="assets/tour/web/shop/${p.id}.webp" alt="${inPlace(p)}" loading="lazy" width="960" height="720"><figcaption>In the house</figcaption></figure>
      </div>
      <p class="dots" aria-hidden="true"><i class="on"></i><i></i></p>
      <div class="mpt">
        <p class="crumbs"><a href="products.html">Products</a><span aria-hidden="true">/</span>${p.cat}</p>
        <h1>${p.name}</h1>
        <p class="lede">${p.d}</p>
        <h2 class="lbl">At a glance</h2>
        <ul class="specs">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>
        ${ask}
        <a class="inh" href="index.html#w${p.room}"><p class="k"><span>${pad(p.room+1)}</span>${room}</p><b>${p.where}</b><span>See it in the tour <i aria-hidden="true">→</i></span></a>
      </div>
      <section class="mmore" aria-labelledby="mm-h"><div class="mh"><h2 id="mm-h">More <em>devices</em></h2><a class="all" href="products.html">All products <i aria-hidden="true">→</i></a></div>
        <div class="picks">${tiles(more)}</div></section>
    </div>`;
    // phones: the dashes under the pictures follow the swipe
    const gal=$('.gal'),dots=$$('.dots i');
    gal.addEventListener('scroll',()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);dots.forEach((d,j)=>d.classList.toggle('on',i===j))},{passive:true});
  }
}

/* ---------- app page (app.html): two interfaces for one house ---------- */
// Laptops get .lap: a drawn phone pinned beside the rooms, turning to a new screen at each scroll
// step. Phones get .mob: the page works like the app. css/style.css shows one or the other; both run
// on the one set of switches below, so the house is the same whichever is on screen.
const lap=$('#lap');
if(lap){
  // every switch in the house as it starts: lights off, curtains open, door locked
  const st={porch:false,living:0,bed:false,wash:false,lcurt:true,bcurt:true,lock:true,
            geyser:false,ac:false,talk:false,sunrise:true,sunset:true};
  let lastLevel=100;   // switched back on, the living-room lights return to their last brightness
  // "Good night" leaves the lock alone: nothing on the site says a scene can lock the door
  const SCENES={home:{porch:true,living:100,bed:true,lcurt:true,bcurt:true},
                night:{porch:false,living:0,bed:false,wash:false,lcurt:false,bcurt:false}};

  // Each room's pictures, bottom layer first. A layer names the switches that show it ("!" = when
  // off). Its opacity is the product of them, and the dimmer counts as its brightness, so the lit
  // photo fades in as the slider rises.
  const VIEWS={
    living:[['3-living-off'],['3-living-closed-off','!lcurt'],['3-living-on','lcurt living'],['3-living-closed-on','!lcurt living']],
    door:[['1-door-off'],['1-door-on','porch']],
    bedroom:[['4-bedroom-off'],['4-bedroom-closed-off','!bcurt'],['4-bedroom-on','bcurt bed'],['4-bedroom-closed-on','!bcurt bed']],
    washroom:[['5-washroom-off'],['5-washroom-on','wash']],
    garden:[['0-garden-on']],
  };
  // Full-screen backgrounds (data-big) use the tour's 1920 px photos, the rest 960 px copies. All are
  // lazy, so the interface that is hidden never downloads its pictures.
  $$('[data-view]').forEach(v=>v.insertAdjacentHTML('afterbegin',VIEWS[v.dataset.view].map(([f,when])=>
    `<img src="${'big' in v.dataset?`assets/tour/web/photos/${f}-1920.webp`:`assets/app/${f}.webp`}" alt="" loading="lazy"${when?` data-if="${when}"`:''}>`).join('')));

  const amount=k=>typeof st[k]==='number'?st[k]/100:st[k]?1:0;
  const shown=when=>when.split(' ').reduce((a,c)=>a*(c[0]==='!'?1-amount(c.slice(1)):amount(c)),1);
  // draw the state everywhere: pictures, switches, buttons, labels, sliders, the padlock and curtains
  function show(){
    $$('[data-if]').forEach(e=>e.style.opacity=shown(e.dataset.if));
    $$('[data-sw]').forEach(b=>b.setAttribute('aria-checked',!!st[b.dataset.sw]));
    $$('[data-flip][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',!!st[b.dataset.flip]));
    $$('[data-set]').forEach(b=>{const [k,v]=b.dataset.set.split(':');b.setAttribute('aria-pressed',String(st[k])===v)});
    $$('[data-say]').forEach(e=>{const v=st[e.dataset.say];e.textContent=v?e.dataset.yes.replace('{n}',v):e.dataset.no});
    $$('[data-dim]').forEach(r=>{r.value=st[r.dataset.dim];r.style.setProperty('--v',st[r.dataset.dim]+'%')});
    $$('[data-class]').forEach(e=>{const [c,k]=e.dataset.class.split(':');e.classList.toggle(c,!!st[k])});
  }
  function scene(name){
    Object.assign(st,SCENES[name]);
    $$(`[data-scene=${name}]`).forEach(b=>{b.classList.add('done');setTimeout(()=>b.classList.remove('done'),1600)});
  }

  // data-sw / data-flip toggle a switch (the dimmer goes between off and its last level), data-set
  // sets one, data-scene runs a scene, data-act="code" says a visitor's code is ready
  let touched=false,codeTimer;
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-sw],[data-flip],[data-set],[data-scene],[data-act]');
    if(!b)return;
    touched=true;
    const k=b.dataset.sw||b.dataset.flip;
    if(k)st[k]=typeof st[k]==='number'?(st[k]?0:lastLevel):!st[k];
    if(b.dataset.set){const [k2,v]=b.dataset.set.split(':');st[k2]=v==='true'}
    if(b.dataset.scene)scene(b.dataset.scene);
    if(b.dataset.act==='code'){
      $$('[data-msg=code]').forEach(m=>m.textContent='A one-time code is ready to share with your visitor.');
      clearTimeout(codeTimer);
      codeTimer=setTimeout(()=>$$('[data-msg=code]').forEach(m=>m.textContent=''),6000);
    }
    show();
  });
  document.addEventListener('input',e=>{
    const r=e.target.closest('[data-dim]');
    if(!r)return;
    touched=true;
    st[r.dataset.dim]=+r.value;
    if(+r.value)lastLevel=+r.value;
    show();
  });
  show();

  // The house starts dark. The first time either interface's home screen is in view, it presses
  // "Welcome home" by itself after a moment, so the lights are seen coming on before anyone taps.
  const io=new IntersectionObserver(es=>{
    const e=es.find(x=>x.isIntersecting);
    if(!e)return;
    io.disconnect();
    setTimeout(()=>{
      if(touched)return;
      const b=e.target.querySelector('.scn [data-scene=home]');
      b.classList.add('tap');
      setTimeout(()=>b.classList.remove('tap'),900);
      scene('home');show();
    },1400);
  },{threshold:.5});
  [$('#ldemo'),$('#mdemo')].forEach(d=>io.observe(d));

  // laptop: the step crossing the middle of the window turns the phone to its screen (data-pane) and
  // the background to its room (data-bg)
  const steps=$$('.ch'),panes=$$('.pane'),rooms=$$('.lbg>[data-bg]');
  const turn=s=>{
    steps.forEach(x=>x.classList.toggle('cur',x===s));
    panes.forEach(p=>p.classList.toggle('on',p.dataset.pane===s.dataset.pane));
    rooms.forEach(r=>r.classList.toggle('on',r.dataset.bg===s.dataset.bg));
  };
  const sio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&turn(e.target)),{rootMargin:'-50% 0px -50% 0px'});
  steps.forEach(s=>sio.observe(s));
  // the drawn phone shrinks to fit shorter laptop screens (the bar takes 66 px)
  const pw=$('.pw');
  const fit=()=>pw.style.setProperty('--k',Math.min(1,(innerHeight-96)/pw.offsetHeight||1));
  addEventListener('resize',fit);fit();
}

/* WhatsApp buttons: <a data-wa="message"> opens a chat with the business with the message already
   typed (the visitor still presses send). The number is in js/config.js; until it is filled in, the
   button stays but leads nowhere, and the console says why. */
const waNumber=String((window.NIVAAS||{}).whatsapp||'');
$$('[data-wa]').forEach(a=>{
  if(/^\d{10,15}$/.test(waNumber))a.href=`https://wa.me/${waNumber}?text=${encodeURIComponent(a.dataset.wa)}`;
  else console.error('WhatsApp number missing or not digits only: fill in js/config.js');
});

/* The phone menu (#menu) is a popover: the browser opens and closes it from the button at the top
   right, a tap outside it and Esc, scripts or not. Two things it cannot know are done here: it closes
   when one of its links is followed, as a link to a part of the same page (How it works, say) would
   otherwise leave it covering that part, and when the window widens into the laptop layout, which
   has no menu. */
const menu=$('#menu'),burger=$('#burger');
if(menu&&menu.hidePopover){
  const shut=()=>{try{menu.hidePopover()}catch(e){}};   // throws if it is already closed
  // the button says whether the menu is open, for screen readers that do not work it out themselves
  menu.addEventListener('toggle',e=>{if(burger)burger.setAttribute('aria-expanded',e.newState==='open')});
  menu.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
  matchMedia('(min-width: 900px) and (min-height: 520px)').addEventListener('change',e=>{if(e.matches)shut()});
}

/* Light and dark. Every page follows the device's setting: the script in its <head> sets data-theme
   on <html> before anything is drawn, and css/style.css holds both themes. The button in the top bar
   switches to the other theme and remembers it on this device (localStorage "nv-theme"). Switching
   back to the device's own setting forgets the choice, so the site follows the device again,
   including when the device itself changes (at sunset, say). */
const html=document.documentElement,deviceLight=matchMedia('(prefers-color-scheme: light)'),themeBtn=$('#theme');
const deviceTheme=()=>deviceLight.matches?'light':'dark';
let chosen=null;
try{chosen=localStorage.getItem('nv-theme')}catch(e){}   // storage can be blocked; the device decides then
function setTheme(t){
  html.dataset.theme=t;
  // the browser's own bar on phones takes the page's colour
  const meta=$('meta[name=theme-color]');
  if(meta)meta.content=getComputedStyle(html).getPropertyValue('--bg').trim();
  if(themeBtn){themeBtn.setAttribute('aria-pressed',t==='light');themeBtn.title=t==='light'?'Switch to dark mode':'Switch to light mode'}
}
if(themeBtn)themeBtn.addEventListener('click',()=>{
  const t=html.dataset.theme==='light'?'dark':'light';
  chosen=t===deviceTheme()?null:t;
  try{chosen?localStorage.setItem('nv-theme',chosen):localStorage.removeItem('nv-theme')}catch(e){}
  // a soft crossfade between the two where the browser can, and none for reduced motion
  if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.startViewTransition(()=>setTheme(t));
  else setTheme(t);
});
deviceLight.addEventListener('change',()=>{if(!chosen)setTheme(deviceTheme())});
setTheme(html.dataset.theme||'dark');
}
