/* Nivaas Smart Home: products, the rooms' product lists, chapters, products page, product page,
   the app page's phone demo and scroll tracking. Shared by the home page (index.html, with the
   house film), the products page (products.html), the product page (product.html?id=lock) and the
   app page (app.html): each part runs only on the page that has its elements. The house film
   itself is js/tour.js; it reads the scroll position through window.NV.
   The site is a showcase: no prices, no cart and no enquiry form (the client's choice). Its one
   way to reach the business is a WhatsApp button (data-wa, below). */
{
// Each product's picture is assets/tour/products/<id>.webp (illustrative, AI-generated, 3:2), and
// its crop from the house tour is assets/tour/web/shop/<id>.webp (4:3).
// room: the film's room (chapter number) whose crop shows it, so the product page's "See it in the
// tour" opens that room; where: where it sits in that picture.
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
// card: a large picture, labelled as illustrative. In the small tiles the product's name is printed
// under its picture, so there the picture has no alt text of its own.
const pic=(p,card)=>`<figure class="ph"><img src="assets/tour/products/${p.id}.webp" alt="${card?p.name:''}" loading="lazy" width="750" height="500">${card?'<figcaption>Illustrative image</figcaption>':''}</figure>`;
const tiles=list=>list.map(p=>`<a href="${page(p)}">${pic(p)}<span>${p.name}</span></a>`).join('');
// the film's rooms, in order; a room's arrival section on the home page is #s<number>
const CHAPTERS=['Garden','Front door','Entrance','Living room','Bedroom','Washroom','Whole home'];
const pad=n=>String(n).padStart(2,'0');

// each room's products, listed beside its title in the film, each opening its product page
$$('[data-prods]').forEach(c=>c.innerHTML='<p class="mph">In this room</p>'+c.dataset.prods.split(',').map(id=>{const p=byId(id);return `<a href="${page(p)}"><b>${p.name}</b><span aria-hidden="true">→</span></a>`}).join(''));

/* ---------- the film (home page) ---------- */
const secs=$$('.sec');
// A section counts as the current one when its middle crosses the middle of the window
// (the film fills the window on every screen size).
const refY=()=>innerHeight/2;
function go(i,instant){const s=secs[i];scrollTo({top:s.getBoundingClientRect().top+scrollY+s.offsetHeight/2-refY(),behavior:instant||matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
const arrival=room=>secs.findIndex(s=>+s.dataset.room===room);
// the film's chapters in the nav, one per room, each jumping to that room's arrival;
// js/tour.js marks the current one
const chapters=$('#chapters');
if(chapters){
  chapters.innerHTML=CHAPTERS.map((c,i)=>`<button data-go="${i}">${c}</button>`).join('');
  chapters.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(arrival(+b.dataset.go))});
}
// Arriving from a product page's "See it in the tour" link (index.html#s3): the browser puts the
// section's top under the nav, which is part-way into the walk from the room before. Move it to the
// point where the room is at rest, once now and again when the page has loaded (the browser may
// scroll to the anchor again at that point).
const linked=secs.findIndex(s=>'#'+s.id===location.hash);
if(linked>=0){go(linked,true);addEventListener('load',()=>go(linked,true))}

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
    pd.innerHTML=`<article class="pd">
      <figure class="ph"><img src="assets/tour/products/${p.id}.webp" alt="${p.name}" width="750" height="500"><figcaption>Illustrative image</figcaption></figure>
      <div class="pdt">
        <p class="crumbs"><a href="products.html">Products</a><span aria-hidden="true">/</span>${p.cat}</p>
        <h1>${p.name}</h1>
        <p class="lede">${p.d}</p>
        <h2 class="lbl">At a glance</h2>
        <ul class="specs">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>
      </div>
    </article>
    <section class="band where"><div class="inn">
      <figure class="ph"><img src="assets/tour/web/shop/${p.id}.webp" alt="The ${p.name} in the ${CHAPTERS[p.room].toLowerCase()} of the illustrative house" loading="lazy" width="960" height="720"><figcaption>Illustrative image</figcaption></figure>
      <div><p class="k"><span>${pad(p.room+1)}</span>${CHAPTERS[p.room]}</p>
        <h2>${p.where}</h2>
        <p class="lede">See it in place in our walk through the house, with the rest of the room's devices.</p>
        <a class="btn ghost" href="index.html#s${p.room}">See it in the tour</a></div>
    </div></section>
    <section class="band"><div class="inn">
      <div class="head"><h2 class="t">More <em>devices</em></h2><a class="all" href="products.html">All products <i aria-hidden="true">→</i></a></div>
      <div class="picks four">${tiles(more)}</div>
    </div></section>`;
  }
}

/* ---------- app page (app.html): the drawn phone ---------- */
// Its switches change the pictures: the living room behind the phone (lights, curtains) and the
// porch light in its front-door camera. The lock only changes its own label. Scenes set several at
// once; "Good night" leaves the lock alone, because nothing on the site says a scene can lock it.
const demo=$('#demo');
if(demo){
  const st={porch:false,living:false,curtains:true,lock:true};
  const SCENES={home:{porch:true,living:true,curtains:true},night:{porch:false,living:false,curtains:false}};
  const show=()=>{
    $$('[data-sw]').forEach(b=>{
      const on=st[b.dataset.sw];
      b.setAttribute('aria-checked',on);
      b.querySelector('span').textContent=on?b.dataset.on:b.dataset.off;
    });
    // the room has four pictures: curtains open or closed, lights on or off
    const room=`${st.curtains?'open':'closed'}-${st.living?'on':'off'}`;
    $$('[data-bg]').forEach(i=>i.classList.toggle('show',i.dataset.bg===room));
    $$('[data-cam]').forEach(i=>i.classList.toggle('show',i.dataset.cam===(st.porch?'on':'off')));
  };
  let touched=false;
  demo.addEventListener('click',e=>{
    const b=e.target.closest('[data-sw],[data-scene]');
    if(!b)return;
    touched=true;
    if(b.dataset.sw)st[b.dataset.sw]=!st[b.dataset.sw];
    else Object.assign(st,SCENES[b.dataset.scene]);
    show();
  });
  // The room starts dark. The first time the phone is in view, it runs "Welcome home" by itself
  // after a moment, so the visitor sees the lights come on from the phone before touching anything.
  const welcome=$('[data-scene=home]');
  const io=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;
    io.disconnect();
    setTimeout(()=>{
      if(touched)return;
      welcome.classList.add('tap');
      Object.assign(st,SCENES.home);show();
      setTimeout(()=>welcome.classList.remove('tap'),900);
    },1400);
  },{threshold:.6});
  io.observe(demo);
}

/* WhatsApp buttons: <a data-wa="message"> opens a chat with the business with the message already
   typed (the visitor still presses send). The number is in js/config.js; until it is filled in, the
   button stays but leads nowhere, and the console says why. */
const waNumber=String((window.NIVAAS||{}).whatsapp||'');
$$('[data-wa]').forEach(a=>{
  if(/^\d{10,15}$/.test(waNumber))a.href=`https://wa.me/${waNumber}?text=${encodeURIComponent(a.dataset.wa)}`;
  else console.error('WhatsApp number missing or not digits only: fill in js/config.js');
});

/* phone menu: below 760 px the nav links fold into this button */
const menuBtn=$('#menuBtn'),links=$('#links');
const closeMenu=()=>{links.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')};
menuBtn.addEventListener('click',()=>menuBtn.setAttribute('aria-expanded',links.classList.toggle('open')));
links.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});


/* scroll progress through the film, as a section number: 3.5 = half way from section 3 to section 4 */
if(secs.length){
let cs=[];const measure=()=>{cs=secs.map(s=>s.getBoundingClientRect().top+scrollY+s.offsetHeight/2)};
const ro0=new ResizeObserver(measure);ro0.observe(document.body);measure();
function getF(){const y=scrollY+refY();if(y<=cs[0])return 0;for(let i=0;i<cs.length-1;i++)if(y<cs[i+1])return i+(y-cs[i])/(cs[i+1]-cs[i]);return cs.length-1}

const loadMsg=m=>{const l=$('#load');if(l)l.textContent=m};
window.NV={getF,secs,ready:false};
// Slow is not the same as failed (a slow phone or connection), so after 20 s say only that it is slow.
setTimeout(()=>{if(!window.NV.ready)loadMsg('The house tour is taking a while on this device. The products page already works.')},20000);
}
}

/* fade-in story panels */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});document.querySelectorAll('.panel').forEach(p=>io.observe(p))}
