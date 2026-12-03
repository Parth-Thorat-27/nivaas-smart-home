/* Nivaas Smart Home: UI, device state, scenes, shop, cart and scroll tracking.
   Shares state with js/scene.js through window.NV */
{
const S='stroke="#FFB547" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const W='stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"';
const P=[
 {id:'lock',name:'Smart Door Lock',cat:'Security',price:14999,d:'Fingerprint, PIN, RFID card, app and key — with auto-lock and tamper alarm.',s:['5 unlock modes','Visitor OTP codes','12-month battery'],ic:`<rect x="20" y="8" width="24" height="48" rx="6" ${W}/><circle cx="32" cy="24" r="6" ${S}/><path d="M26 40h12M32 36v8" ${S}/>`},
 {id:'cam',name:'Smart Camera 2K',cat:'Security',price:3499,d:'Indoor and outdoor cameras with colour night vision, person detection and two-way talk.',s:['2K video, pan-tilt','Person detection','SD + cloud storage'],ic:`<circle cx="32" cy="28" r="16" ${W}/><circle cx="32" cy="28" r="7" ${S}/><path d="M22 52h20M32 44v8" ${W}/>`},
 {id:'switch',name:'Smart Switch Module Panel',cat:'Control',price:4299,d:'Glass touch panels and in-wall modules in 2, 4 or 6 gangs. Fits standard Indian modular boxes.',s:['Works with existing wiring','Scene buttons','Geyser & AC rated'],ic:`<rect x="8" y="14" width="48" height="36" rx="6" ${W}/><circle cx="22" cy="26" r="3" ${S}/><circle cx="42" cy="26" r="3" ${S}/><circle cx="22" cy="40" r="3" ${S}/><circle cx="42" cy="40" r="3" ${S}/>`},
 {id:'curtain',name:'Smart Curtain',cat:'Comfort',price:9999,d:'Quiet motor and track that opens to sunrise and closes at sunset.',s:['Up to 6 m track','Touch-pull start','Schedules & voice'],ic:`<path d="M8 10h48" ${W}/><path d="M12 10c4 14-4 30 2 44h10c-4-14 4-30 0-44M52 10c-4 14 4 30-2 44H40c4-14-4-30 0-44" ${S}/>`},
 {id:'panel',name:'Smart Panel Light',cat:'Lighting',price:2199,d:'Slim ceiling and mirror panels with tunable white from warm 2700K to daylight 6500K.',s:['18W / 24W','Tunable white','Flicker-free'],ic:`<rect x="10" y="22" width="44" height="10" rx="3" ${W}/><path d="M18 40l-4 10M32 40v12M46 40l4 10" ${S}/>`},
 {id:'strip',name:'Smart Strip Light',cat:'Lighting',price:1899,d:'5 m RGBIC strip for coves, TV backs, wardrobes and under-bed glow.',s:['16 million colours','Cuttable every 10 cm','Music sync'],ic:`<path d="M8 40c10-16 18 8 28-8s16 4 20-6" ${W}/><circle cx="16" cy="32" r="2.5" ${S}/><circle cx="32" cy="34" r="2.5" ${S}/><circle cx="48" cy="28" r="2.5" ${S}/>`},
 {id:'facade',name:'Smart Facade Light',cat:'Lighting',price:5499,d:'IP65 wall washers for elevations, gates and gardens, with colour and sunset timers.',s:['IP65 outdoor','24W RGBW','Sunset schedule'],ic:`<rect x="14" y="44" width="36" height="10" rx="3" ${W}/><path d="M20 40L12 10M32 40V8M44 40l8-30" ${S}/>`},
 {id:'cob',name:'Smart COB Light',cat:'Lighting',price:1299,d:'Deep anti-glare COB spots for porches, accents and showers, dimmable in the app.',s:['12W COB','24° beam','Tunable white'],ic:`<path d="M22 12h20v10H22z" ${W}/><path d="M24 22l-10 30h36L40 22" ${S}/>`},
 {id:'dimmer',name:'Smart Dimmer',cat:'Control',price:1999,d:'Rotary or touch dimmer module for smooth 1–100% control of any dimmable light.',s:['Leading & trailing edge','Remembers last level','Fits behind switch'],ic:`<circle cx="32" cy="32" r="20" ${W}/><circle cx="32" cy="32" r="10" ${S}/><path d="M32 12v8" ${S}/>`},
 {id:'hub',name:'Nivaas Hub',cat:'Control',price:3999,d:'Zigbee and Wi‑Fi hub that keeps scenes running even when the internet is down.',s:['Up to 128 devices','Local scenes','Alexa & Google Home'],ic:`<rect x="12" y="24" width="40" height="22" rx="8" ${W}/><path d="M22 16a14 14 0 0 1 20 0M26 20a8 8 0 0 1 12 0" ${S}/><circle cx="32" cy="35" r="3" ${S}/>`},
];
const inr=n=>'₹'+n.toLocaleString('en-IN');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ROOMS=['Outside','Front door','Entrance','Living room','Bedroom','Washroom','Whole home'];
// id: [label, product, room, hotspot xyz]
const DV={facade:['Facade lights','facade',0,[2,1.1,6.6]],ocam:['Outdoor camera','cam',0,[9.8,2.9,6.6]],
 lock:['Smart lock','lock',1,[-3.75,1.25,6.25]],porch:['Porch COB','cob',1,[-4.3,3.0,7.1]],
 welcome:['Welcome panel','switch',2,[-.9,1.3,1.2]],fcob:['Entrance spots','cob',2,[-2,3.05,3.5]],
 lcur:['Curtains','curtain',3,[-6,2.3,-5.6]],lpanel:['Panel light','panel',3,[-5.2,3.05,-2.5]],lcob:['COB spots','cob',3,[-9.2,3.05,-1.2]],lstrip:['TV strip','strip',3,[-9.7,2.45,-1.25]],
 bcur:['Curtains','curtain',4,[9.6,2.3,-2.7]],bpanel:['Panel light','panel',4,[5,3.05,-2]],bstrip:['Under-bed strip','strip',4,[6.2,.12,-3.3]],bdim:['Pendant dimmer','dimmer',4,[6.6,1.3,-5.3]],
 wmirror:['Mirror light','panel',5,[2.2,2.4,3.6]],wcob:['Shower spots','cob',5,[8.7,3.05,2.2]],wgeyser:['Geyser switch','switch',5,[6.4,2.65,1.45]]};
const st={facade:1,ocam:1,lock:1,porch:1,welcome:1,fcob:1,lcur:1,lpanel:1,lcob:1,lstrip:1,bcur:1,bpanel:0,bstrip:1,bdim:1,bdimv:60,wmirror:1,wcob:0,wgeyser:0,day:0};
const word=id=>id==='lock'?(st.lock?'Locked':'Unlocked'):/cur$/.test(id)?(st[id]?'Open':'Closed'):id==='ocam'?(st.ocam?'Recording':'Off'):id==='bdim'?(st.bdim?st.bdimv+'%':'Off'):(st[id]?'On':'Off');
function toggle(id){st[id]=st[id]?0:1;if(id==='welcome'){st.fcob=st.lpanel=st.lcob=st.welcome}else if(['fcob','lpanel','lcob'].includes(id))st.welcome=(st.fcob||st.lpanel||st.lcob)?1:0;refresh()}
function chip(id){return `<button class="chip" data-dev="${id}"><i></i><span>${DV[id][0]}<small></small></span></button>`}
$$('.chips').forEach(c=>c.innerHTML=Object.keys(DV).filter(k=>DV[k][2]==+c.dataset.room).map(chip).join(''));
$$('[data-prods]').forEach(c=>c.innerHTML=c.dataset.prods.split(',').map(id=>{const p=P.find(x=>x.id===id);return `<div><b>${p.name}</b><span>${inr(p.price)}</span><button class="add" data-add="${id}">Add</button></div>`}).join(''));
const hsWrap=$('#hs');hsWrap.innerHTML=Object.keys(DV).map(id=>`<button class="hot" data-dev="${id}" aria-label="${DV[id][0]}"><i></i><span>${DV[id][0]}</span></button>`).join('');
const hots=$$('.hot');
function refresh(){
  $$('.chip').forEach(c=>{const id=c.dataset.dev;c.classList.toggle('on',!!st[id]);c.querySelector('small').textContent=word(id)});
  hots.forEach(h=>h.classList.toggle('on',!!st[h.dataset.dev]));
  const ids=Object.keys(DV);$('#cnt').textContent=ids.filter(k=>st[k]&&k!=='lock').length+' of '+ids.length+' devices are on right now, and the front door is '+(st.lock?'locked':'unlocked')+'. Pick a scene to set the whole house at once.';
  $('#day').setAttribute('aria-pressed',st.day?'true':'false');
}
document.addEventListener('click',e=>{const d=e.target.closest('[data-dev]');if(d)toggle(d.dataset.dev);const a=e.target.closest('[data-add]');if(a)add(a.dataset.add)});
const bd=$('#bdimv');bd.addEventListener('input',()=>{st.bdimv=+bd.value;st.bdim=1;$('#bdo').textContent=st.bdimv+'%';refresh()});
$('#day').addEventListener('click',()=>{st.day=st.day?0:1;refresh()});
const OFF={facade:0,porch:0,welcome:0,fcob:0,lpanel:0,lcob:0,lstrip:0,bpanel:0,bstrip:0,bdim:0,wmirror:0,wcob:0};
const SC={morning:['Good morning',{...OFF,lcur:1,bcur:1,wgeyser:1,wmirror:1,ocam:1,lock:1,day:1}],
 movie:['Movie night',{...OFF,lcur:0,lcob:1,lstrip:1,porch:1,facade:1,ocam:1,lock:1,day:0}],
 away:['Away',{...OFF,lcur:0,bcur:0,facade:1,porch:1,ocam:1,lock:1,wgeyser:0,day:0}],
 night:['Good night',{...OFF,lcur:0,bcur:0,bdim:1,bdimv:20,bstrip:1,facade:1,ocam:1,lock:1,wgeyser:0,day:0}]};
$('#scenes').innerHTML=Object.entries(SC).map(([k,v])=>`<button class="pill" data-sc="${k}">${v[0]}</button>`).join('');
$('#scenes').addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(!b)return;Object.assign(st,SC[b.dataset.sc][1]);bd.value=st.bdimv;$('#bdo').textContent=st.bdimv+'%';$$('[data-sc]').forEach(x=>x.setAttribute('aria-pressed',x===b));refresh()});
const secs=$$('.sec');
$('#rail').innerHTML=ROOMS.map((r,i)=>`<button data-go="${i}" aria-label="${r}"><span>${r}</span><i></i></button>`).join('');
$('#rail').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(+b.dataset.go)});
function go(i){const s=secs[i];scrollTo({top:s.getBoundingClientRect().top+scrollY+s.offsetHeight/2-innerHeight/2,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
refresh();

/* shop + cart */
const cats=['All','Security','Lighting','Control','Comfort'];let cat='All';
function renderShop(){
  $('#tabs').innerHTML=cats.map(c=>`<button class="tab" aria-pressed="${c===cat}" data-c="${c}">${c}</button>`).join('');
  $('#grid').innerHTML=P.filter(p=>cat==='All'||p.cat===cat).map(p=>`<article class="card"><div class="ic"><svg viewBox="0 0 64 64">${p.ic}</svg></div><h3>${p.name}</h3><p>${p.d}</p><ul>${p.s.map(x=>`<li>${x}</li>`).join('')}</ul><div class="buy"><span class="price">${inr(p.price)}</span>${p.id!=='hub'?`<button class="btn ghost sm" data-see="${p.id}">See it in the house</button>`:''}<button class="btn sm" data-add="${p.id}">Add</button></div></article>`).join('');
}
$('#tabs').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b){cat=b.dataset.c;renderShop()}});
$('#grid').addEventListener('click',e=>{const s=e.target.closest('[data-see]');if(!s)return;const id=Object.keys(DV).find(k=>DV[k][1]===s.dataset.see);if(id!=='lock'&&!st[id])toggle(id);go(DV[id][2])});
renderShop();
let cart={};try{cart=JSON.parse(localStorage.getItem('nv-cart')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('nv-cart',JSON.stringify(cart))}catch(e){}};
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),1800)}
function add(id){cart[id]=(cart[id]||0)+1;save();renderCart();toast(P.find(p=>p.id===id).name+' added to cart')}
function renderCart(){const ids=Object.keys(cart).filter(k=>cart[k]>0&&P.find(p=>p.id===k));let n=0,t=0;
  $('#items').innerHTML=ids.length?ids.map(id=>{const p=P.find(x=>x.id===id);n+=cart[id];t+=cart[id]*p.price;return `<div class="it"><div><b>${p.name}</b><br><small>${inr(p.price)} each</small></div><button class="q" data-q="${id}" data-d="-1" aria-label="Fewer">−</button><span>${cart[id]}</span><button class="q" data-q="${id}" data-d="1" aria-label="More">+</button></div>`}).join(''):'<p style="color:var(--mut)">Your cart is empty. Add devices as you tour the house.</p>';
  $('#count').textContent=n;$('#total').textContent=inr(t)}
$('#items').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b){cart[b.dataset.q]=Math.max(0,cart[b.dataset.q]+ +b.dataset.d);save();renderCart()}});
const openC=v=>{$('#cart').classList.toggle('open',v);$('#veil').style.display=v?'block':'none'};
$('#openCart').addEventListener('click',()=>openC(true));$('#closeCart').addEventListener('click',()=>openC(false));$('#veil').addEventListener('click',()=>openC(false));
$('#checkout').addEventListener('click',()=>{openC(false);const ids=Object.keys(cart).filter(k=>cart[k]>0);$('#fm').value=ids.length?'Quote for: '+ids.map(id=>cart[id]+' × '+P.find(p=>p.id===id).name).join(', '):'';$('#contact').scrollIntoView();$('#fn').focus({preventScroll:true})});
renderCart();
$('#form').addEventListener('submit',e=>{e.preventDefault();$('#fmsg').textContent='Thanks, '+$('#fn').value.trim()+'. This demo form does not send yet — connect it to your email or CRM to receive requests.'});

/* scroll progress */
let cs=[];const measure=()=>{cs=secs.map(s=>s.getBoundingClientRect().top+scrollY+s.offsetHeight/2)};
const ro0=new ResizeObserver(measure);ro0.observe(document.body);measure();
function getF(){const y=scrollY+innerHeight/2;if(y<=cs[0])return 0;for(let i=0;i<cs.length-1;i++)if(y<cs[i+1])return i+(y-cs[i])/(cs[i+1]-cs[i]);return cs.length-1}

window.NV={st,DV,toggle,refresh,getF,secs,hots,ready:false};
setTimeout(()=>{if(!window.NV.ready){const l=$('#load');if(l)l.textContent='The 3D tour could not load on this device. Every control and the shop still work.'}},20000);
}

/* fade-in story panels */
{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});document.querySelectorAll('.panel').forEach(p=>io.observe(p))}
