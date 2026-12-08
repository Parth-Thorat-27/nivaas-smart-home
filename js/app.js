/* Nivaas Smart Home: products, the rooms' product lists, chapters, products page, product page,
   the app page and scroll tracking. Shared by the home page (index.html, with the house film), the
   products page (products.html), the product page (product.html?id=lock) and the app page
   (app.html): each part runs only on the page that has its elements. The house film itself is
   js/tour.js; it reads the scroll position through window.NV.
   Every page has two interfaces, one for laptops (.lap) and one for phones (.mob), and
   css/style.css shows one of them. This file fills in and runs both.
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
// true when the laptop interface is the one on screen (the same sizes as css/style.css)
const LAPTOP=matchMedia('(min-width: 900px) and (min-height: 520px)');

// each room's products, listed beside its title in the film, each opening its product page
$$('[data-prods]').forEach(c=>c.innerHTML='<p class="mph">In this room</p>'+c.dataset.prods.split(',').map(id=>{const p=byId(id);return `<a href="${page(p)}"><b>${p.name}</b><span aria-hidden="true">→</span></a>`}).join(''));
// the same on phones, as small plates with the product's picture
$$('[data-chips]').forEach(c=>c.innerHTML=c.dataset.chips.split(',').map(id=>{const p=byId(id);return `<a href="${page(p)}"><img src="assets/tour/products/${p.id}.webp" alt="" loading="lazy" width="750" height="500">${p.name}</a>`}).join(''));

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
// Arriving from a product page's "See it in the tour" link (index.html#s3). On laptops the browser
// puts the section's top under the nav, which is part-way into the walk from the room before, so
// move it to the point where the room is at rest. On phones the film is hidden, so open the same
// room in the phone interface (#r3). Once now and again when the page has loaded (the browser may
// scroll to the anchor again at that point).
const hashRoom=(location.hash.match(/^#s(\d)$/)||[])[1];
if(secs.length&&hashRoom!==undefined){
  const open=()=>LAPTOP.matches?go(arrival(+hashRoom),true):$('#r'+hashRoom).scrollIntoView();
  open();addEventListener('load',open);
}

/* ---------- home page, phones: each room's light switch ---------- */
// A room starts dark, and its lights come on by themselves the first time most of it is on screen,
// as they do in the film; after that the switch is the visitor's. Its photo pans across the room
// only while the room is on screen.
$$('.room .rv').forEach(rv=>{
  const sw=rv.querySelector('.lsw');
  if(!sw)return;   // the whole-home floor plan has no switch
  let touched=false;
  const set=on=>{rv.classList.toggle('lit',on);sw.setAttribute('aria-checked',on)};
  sw.addEventListener('click',()=>{touched=true;set(sw.getAttribute('aria-checked')!=='true')});
  const io=new IntersectionObserver(([e])=>{
    if(!e.isIntersecting)return;
    io.disconnect();
    setTimeout(()=>{if(!touched)set(true)},500);
  },{threshold:.6});
  io.observe(rv);
});
{const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('near',e.isIntersecting)));$$('.rv').forEach(v=>io.observe(v))}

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
    // Laptops: the picture beside the details, then where it sits in the house, then more devices.
    pd.innerHTML=`<div class="lap"><article class="pd">
      <figure class="ph"><img src="assets/tour/products/${p.id}.webp" alt="${p.name}" width="750" height="500" loading="lazy"><figcaption>Illustrative image</figcaption></figure>
      <div class="pdt">
        <p class="crumbs"><a href="products.html">Products</a><span aria-hidden="true">/</span>${p.cat}</p>
        <h1>${p.name}</h1>
        <p class="lede">${p.d}</p>
        <h2 class="lbl">At a glance</h2>
        <ul class="specs">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>
      </div>
    </article>
    <section class="band where"><div class="inn">
      <figure class="ph"><img src="assets/tour/web/shop/${p.id}.webp" alt="The ${p.name} in the ${room.toLowerCase()} of the illustrative house" loading="lazy" width="960" height="720"><figcaption>Illustrative image</figcaption></figure>
      <div><p class="k"><span>${pad(p.room+1)}</span>${room}</p>
        <h2>${p.where}</h2>
        <p class="lede">See it in place in our walk through the house, with the rest of the room's devices.</p>
        <a class="btn ghost" href="index.html#s${p.room}">See it in the tour</a></div>
    </div></section>
    <section class="band"><div class="inn">
      <div class="head"><h2 class="t">More <em>devices</em></h2><a class="all" href="products.html">All products <i aria-hidden="true">→</i></a></div>
      <div class="picks four">${tiles(more)}</div>
    </div></section></div>
    <div class="mob mpd">
      <div class="gal" role="region" aria-label="Pictures of the ${p.name}" tabindex="0">
        <figure><img src="assets/tour/products/${p.id}.webp" alt="${p.name}" loading="lazy" width="750" height="500"><figcaption><span>The device</span><span>Illustrative image</span></figcaption></figure>
        <figure><img src="assets/tour/web/shop/${p.id}.webp" alt="The ${p.name} in the ${room.toLowerCase()} of the illustrative house" loading="lazy" width="960" height="720"><figcaption><span>In the house</span><span>Illustrative image</span></figcaption></figure>
      </div>
      <p class="dots" aria-hidden="true"><i class="on"></i><i></i></p>
      <div class="mpt">
        <p class="crumbs"><a href="products.html">Products</a><span aria-hidden="true">/</span>${p.cat}</p>
        <h1>${p.name}</h1>
        <p class="lede">${p.d}</p>
        <h2 class="lbl">At a glance</h2>
        <ul class="specs">${p.s.map(x=>`<li>${x}</li>`).join('')}</ul>
        <a class="inh" href="index.html#s${p.room}"><p class="k"><span>${pad(p.room+1)}</span>${room}</p><b>${p.where}</b><span>See it in the tour <i aria-hidden="true">→</i></span></a>
      </div>
      <section class="mmore" aria-labelledby="mm-h"><div class="mh"><h2 id="mm-h">More <em>devices</em></h2><a class="all" href="products.html">All products <i aria-hidden="true">→</i></a></div>
        <div class="picks">${tiles(more)}</div></section>
    </div>`;
    // phones: the dashes under the pictures follow the swipe
    const gal=$('.gal'),dots=$$('.dots i');
    gal.addEventListener('scroll',()=>{const i=Math.round(gal.scrollLeft/gal.clientWidth);dots.forEach((d,j)=>d.classList.toggle('on',i===j))},{passive:true});
  }
}

/* ---------- app page (app.html): two interfaces for one illustrative house ---------- */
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
