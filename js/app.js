/* Nivaas Smart Home: products, the rooms' product lists, chapters, shop, cart, enquiries and
   scroll tracking. The house film itself is js/tour.js; it reads the scroll position through
   window.NV. */
{
const P=[
 {id:'lock',name:'Smart Door Lock',cat:'Security',price:14999,d:'Fingerprint, PIN, RFID card, app and key — with auto-lock and tamper alarm.',s:['5 unlock modes','Visitor OTP codes','12-month battery']},
 {id:'cam',name:'Smart Camera 2K',cat:'Security',price:3499,d:'Indoor and outdoor cameras with colour night vision, person detection and two-way talk.',s:['2K video, pan-tilt','Person detection','SD + cloud storage']},
 {id:'switch',name:'Smart Switch Module Panel',cat:'Control',price:4299,d:'Glass touch panels and in-wall modules in 2, 4 or 6 gangs. Fits standard Indian modular boxes.',s:['Works with existing wiring','Scene buttons','Geyser & AC rated']},
 {id:'curtain',name:'Smart Curtain',cat:'Comfort',price:9999,d:'Quiet motor and track that opens to sunrise and closes at sunset.',s:['Up to 6 m track','Touch-pull start','Schedules & voice']},
 {id:'panel',name:'Smart Panel Light',cat:'Lighting',price:2199,d:'Slim ceiling and mirror panels with tunable white from warm 2700K to daylight 6500K.',s:['18W / 24W','Tunable white','Flicker-free']},
 {id:'strip',name:'Smart Strip Light',cat:'Lighting',price:1899,d:'5 m RGBIC strip for coves, TV backs, wardrobes and under-bed glow.',s:['16 million colours','Cuttable every 10 cm','Music sync']},
 {id:'facade',name:'Smart Facade Light',cat:'Lighting',price:5499,d:'IP65 wall washers for elevations, gates and gardens, with colour and sunset timers.',s:['IP65 outdoor','24W RGBW','Sunset schedule']},
 {id:'cob',name:'Smart COB Light',cat:'Lighting',price:1299,d:'Deep anti-glare COB spots for porches, accents and showers, dimmable in the app.',s:['12W COB','24° beam','Tunable white']},
 {id:'dimmer',name:'Smart Dimmer',cat:'Control',price:1999,d:'Rotary or touch dimmer module for smooth 1–100% control of any dimmable light.',s:['Leading & trailing edge','Remembers last level','Fits behind switch']},
 {id:'hub',name:'Nivaas Hub',cat:'Control',price:3999,d:'Zigbee and Wi‑Fi hub that keeps scenes running even when the internet is down.',s:['Up to 128 devices','Local scenes','Alexa & Google Home']},
];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

// each room's products, listed beside its title in the film
$$('[data-prods]').forEach(c=>c.innerHTML='<p class="mph">In this room</p>'+c.dataset.prods.split(',').map(id=>{const p=P.find(x=>x.id===id);return `<div><b>${p.name}</b><span>${inr(p.price)}</span><button class="add" data-add="${id}" aria-label="Add ${p.name} to cart">+</button></div>`}).join(''));
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]');if(a)add(a.dataset.add)});

const secs=$$('.sec');
// A section counts as the current one when its middle crosses the middle of the window
// (the film fills the window on every screen size).
const refY=()=>innerHeight/2;
function go(i){const s=secs[i];scrollTo({top:s.getBoundingClientRect().top+scrollY+s.offsetHeight/2-refY(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
// the film's chapters in the nav, one per room, each jumping to that room's arrival;
// js/tour.js marks the current one
const CHAPTERS=['Garden','Front door','Entrance','Living room','Bedroom','Washroom','Whole home'];
const arrival=room=>secs.findIndex(s=>+s.dataset.room===room);
$('#chapters').innerHTML=CHAPTERS.map((c,i)=>`<button data-go="${i}">${c}</button>`).join('');
$('#chapters').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(arrival(+b.dataset.go))});

/* shop + cart */
const cats=['All','Security','Lighting','Control','Comfort'];let cat='All';
// the room in the film where each product is shown, by chapter number
const ROOM_OF={facade:0,cam:0,lock:1,cob:1,switch:2,curtain:3,panel:3,strip:3,dimmer:4,hub:6};
function renderShop(){
  $('#tabs').innerHTML=cats.map(c=>`<button class="tab" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join('');
  $('#grid').innerHTML=P.filter(p=>cat==='All'||p.cat===cat).map(p=>`<article class="card">${pic(p)}<p class="cat">${p.cat}</p><h3>${p.name}</h3><p>${p.d}</p><ul>${p.s.map(x=>`<li>${x}</li>`).join('')}</ul><button class="see" data-see="${p.id}">See it in the house</button><div class="buy"><span class="price">${inr(p.price)}</span><button class="btn sm" data-add="${p.id}">Add to cart</button></div></article>`).join('');
}
// A real product photo when one is set (add img:'assets/products/<id>.webp' to the product in P
// above), shown on white so cut-outs and studio shots both work. Until then, a crop from the house
// tour showing where the device sits, captioned so it is not mistaken for a product photo.
const SCENE={lock:'Front door',cam:'Garden',switch:'Entrance',curtain:'Bedroom',panel:'Living room',strip:'Living room',facade:'Garden',cob:'Front door',dimmer:'Bedroom',hub:'Whole home'};
function pic(p){
  if(p.img)return `<figure class="ph real"><img src="${p.img}" alt="${p.name}" loading="lazy" width="600" height="400"></figure>`;
  if(!SCENE[p.id])return '';
  return `<figure class="ph"><img src="assets/tour/web/shop/${p.id}.webp" alt="Where the ${p.name} sits in the ${SCENE[p.id].toLowerCase()} of the illustrative house" loading="lazy" width="960" height="720"><figcaption>In the tour: ${SCENE[p.id]}</figcaption></figure>`;
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;renderShop()}});
$('#grid').addEventListener('click',e=>{const s=e.target.closest('[data-see]');if(s)go(arrival(ROOM_OF[s.dataset.see]))});
renderShop();
let cart={};try{cart=JSON.parse(localStorage.getItem('nv-cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('nv-cart',JSON.stringify(cart))}catch(e){}};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)}
function add(id){cart[id]=(cart[id]||0)+1;save();renderCart();toast(P.find(p=>p.id===id).name+' added to cart')}
function renderCart(){const ids=Object.keys(cart).filter(k=>cart[k]>0&&P.find(p=>p.id===k));let n=0,t=0;
  $('#items').innerHTML=ids.length?ids.map(id=>{const p=P.find(x=>x.id===id);n+=cart[id];t+=cart[id]*p.price;return `<div class="it"><div><b>${p.name}</b><br><small>${inr(p.price)} each</small></div><button class="q" data-q="${id}" data-d="-1" aria-label="Fewer">−</button><span>${cart[id]}</span><button class="q" data-q="${id}" data-d="1" aria-label="More">+</button></div>`}).join(''):'<p class="empty">Your cart is empty. Add devices as you tour the house.</p>';
  $('#count').textContent=n;$('#total').textContent=inr(t)}
$('#items').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){cart[b.dataset.q]=Math.max(0,cart[b.dataset.q]+ +b.dataset.d);save();renderCart()}});
// The closed cart slides off-screen; `inert` also takes it out of the Tab order and away from
// screen readers. Focus moves into the cart when it opens and back to the cart button when it closes.
const cartEl=$('#cart'),cartBtn=$('#openCart');
// everything behind the open cart is made inert, so Tab stays inside the cart while it is open
const behind=[...document.body.children].filter(e=>!['cart','veil','toast'].includes(e.id)&&e.tagName!=='SCRIPT');
const openC=v=>{cartEl.classList.toggle('open',v);cartEl.inert=!v;behind.forEach(e=>e.inert=v);$('#veil').style.display=v?'block':'none';cartBtn.setAttribute('aria-expanded',v);
  if(v)$('#closeCart').focus();else if(cartEl.contains(document.activeElement))cartBtn.focus()};
openC(false);
cartBtn.addEventListener('click',()=>openC(true));$('#closeCart').addEventListener('click',()=>openC(false));$('#veil').addEventListener('click',()=>openC(false));

/* phone menu: below 760 px the nav links fold into this button */
const menuBtn=$('#menuBtn'),links=$('#links');
const closeMenu=()=>{links.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')};
menuBtn.addEventListener('click',()=>menuBtn.setAttribute('aria-expanded',links.classList.toggle('open')));
links.addEventListener('click',e=>{if(e.target.closest('a'))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(cartEl.classList.contains('open'))openC(false);closeMenu()}
  // Tab wraps around inside the open cart instead of leaving for the browser's own controls
  if(e.key==='Tab'&&cartEl.classList.contains('open')){const f=[...cartEl.querySelectorAll('button,a[href],input')].filter(x=>!x.disabled&&x.offsetParent);
    if(!f.length)return;const first=f[0],last=f[f.length-1];
    if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});
$('#checkout').addEventListener('click',()=>{openC(false);const ids=Object.keys(cart).filter(k=>cart[k]>0);$('#fm').value=ids.length?'Quote for: '+ids.map(id=>cart[id]+' × '+P.find(p=>p.id===id).name).join(', '):'';$('#contact').scrollIntoView();$('#fn').focus({preventScroll:true})});
renderCart();
/* Enquiries (contact form, and the cart's "Request quote" which fills it in).
   Each request goes two ways: WhatsApp opens with the request already typed out to the business
   number, and a copy is emailed through Web3Forms. Settings are in js/config.js. */
const cfg=window.NIVAAS||{},form=$('#form'),fmsg=$('#fmsg'),fbtn=form.querySelector('[type=submit]');
// Arriving from a product's "Ask about it" link (e.g. the photo walkthrough): name the product in
// the message. Only exact product names are accepted, so the link cannot put other text in the form.
const asked=new URLSearchParams(location.search).get('enquire');
if(asked&&P.some(p=>p.name===asked))$('#fm').value=`I'd like to know more about the ${asked}.`;
// status line: plain text plus an optional WhatsApp link, built with DOM methods so typed input is never parsed as HTML
function say(text,waUrl){fmsg.textContent=text;if(waUrl){const a=document.createElement('a');a.href=waUrl;a.target='_blank';a.rel='noopener';a.textContent='Send it on WhatsApp';fmsg.append(' ',a)}}
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(form.botcheck.checked)return; // hidden honeypot box: people never see it, form-filling bots tick it
  const v=id=>$(id).value.trim(),name=v('#fn');
  const lines=['Hello Nivaas, I would like to book a home visit.',`Name: ${name}`,`Phone: ${v('#fp')}`,`City: ${v('#fc')||'not given'}`,`Home type: ${v('#ft')}`];
  if(v('#fm'))lines.push(v('#fm'));
  const waUrl=cfg.whatsapp?`https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`:'';
  // WhatsApp must open right here, inside the submit event: after an await, pop-up blockers stop it.
  let waOpened=false;
  if(waUrl){const w=window.open(waUrl,'_blank');if(w){w.opener=null;waOpened=true}}
  let emailed=false;
  if(cfg.web3formsKey){
    fbtn.disabled=true;say('Sending…');
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:cfg.web3formsKey,subject:`Home visit request from ${name}`,from_name:'Nivaas website',
          name,phone:v('#fp'),city:v('#fc'),home_type:v('#ft'),message:v('#fm')})});
      const j=await r.json().catch(()=>({}));
      if(r.ok&&j.success)emailed=true;else console.error('Web3Forms rejected the request:',r.status,j);
    }catch(err){console.error('Web3Forms request failed:',err)}
    fbtn.disabled=false;
  }
  if(!cfg.whatsapp&&!cfg.web3formsKey)console.error('Enquiries are not set up: fill in js/config.js');
  if(emailed){form.reset();say(`Thanks, ${name}. We have your request.`+(waOpened?' WhatsApp has opened with the same message: press send there for a quicker reply.':''),waOpened?'':waUrl)}
  else if(waOpened)say(`WhatsApp has opened with your request, ${name}. Press send there to reach us.`);
  else if(waUrl)say('Your browser blocked WhatsApp from opening.',waUrl);
  else say('Sorry, your request did not go through. Please try again in a minute.');
});

/* scroll progress, as a section number: 3.5 = half way from section 3 to section 4 */
let cs=[];const measure=()=>{cs=secs.map(s=>s.getBoundingClientRect().top+scrollY+s.offsetHeight/2)};
const ro0=new ResizeObserver(measure);ro0.observe(document.body);measure();
function getF(){const y=scrollY+refY();if(y<=cs[0])return 0;for(let i=0;i<cs.length-1;i++)if(y<cs[i+1])return i+(y-cs[i])/(cs[i+1]-cs[i]);return cs.length-1}

const loadMsg=m=>{const l=$('#load');if(l)l.textContent=m};
window.NV={getF,secs,ready:false};
// Slow is not the same as failed (a slow phone or connection), so after 20 s say only that it is slow.
setTimeout(()=>{if(!window.NV.ready)loadMsg('The house tour is taking a while on this device. The shop below already works.')},20000);
}

/* fade-in story panels */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});document.querySelectorAll('.panel').forEach(p=>io.observe(p))}
