/* Brixsite – rripi i reklamave + faqja e çdo biznesi (SHEMBUJ).
   Biznes i vërtetë shtohet vetëm pasi pronari thotë "po". */
(function(){
const WA = "38975588660";
const IC = {
 hanger:'<path d="M12 7a2 2 0 1 1 2-2"/><path d="M12 7v1.5L3 15.5a1 1 0 0 0 .6 1.8h16.8a1 1 0 0 0 .6-1.8L12 8.5"/>',
 cart:'<path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.5 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 bread:'<path d="M5 11a4 4 0 0 1 3-7h8a4 4 0 0 1 3 7v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z"/><path d="M9 9v3M12 9v3M15 9v3"/>',
 glasses:'<circle cx="6.5" cy="14" r="3.5"/><circle cx="17.5" cy="14" r="3.5"/><path d="M10 14h4M3 14 4.5 7M21 14l-1.5-7"/>',
 cup:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
 flower:'<circle cx="12" cy="9" r="2.2"/><path d="M12 6.8a3 3 0 1 1 2.2 1M14.2 9a3 3 0 1 1-1.2 2.1M11 11.1A3 3 0 1 1 9.8 9M9.8 9A3 3 0 1 1 12 6.8M12 11.2V21M12 17c-2-2.5-4.5-2.5-5.5-2 .5 2 3 3 5.5 2zM12 16c2-2 4-2 5-1.5-.5 1.8-2.6 2.5-5 1.5z"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>',
 cake:'<path d="M4 20h16v-6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1 4 0M12 12V8"/><path d="M12 8c-1.2 0-1.6-1.6 0-3.5 1.6 1.9 1.2 3.5 0 3.5z"/>',
 scissors:'<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.6 20 17M8.2 16.4 20 7"/>',
 pizza:'<path d="M12 21 3.5 5.5a14 14 0 0 1 17 0z"/><path d="M5.3 8.6a11 11 0 0 1 13.4 0"/><circle cx="11" cy="11" r="1.1"/><circle cx="13.5" cy="15" r="1.1"/><circle cx="9.5" cy="14.5" r=".9"/>',
 phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18.5h2"/>'
};
const B = window.RK_DATA || [
 {k:"pica",n:"Pica Drini",c:"Piceri",ic:"pizza",g:["#3a1f14","#c0392b"],img:"img/demo/platinum.webp",h:"10:00–24:00",
  t:"Pica në furrë me dru, edhe me dërgesë në shtëpi.",
  p:[["Pica Margarita","280 den","img/demo/margarita.webp"],["Pica Kapriçoza","350 den","img/demo/kapricoza.webp"],["Pica Tuna","360 den","img/demo/tuna.webp"],["Pica me suxhuk","340 den","img/demo/suxhuk.webp"],["Makarona me salcë të bardhë","300 den","img/demo/makarona.webp"],["Cola 0,33 l","70 den","img/demo/cola.webp"]]},
 {k:"market",n:"Market Fresk",c:"Market",ic:"cart",g:["#1f5e3a","#5fa86a"],img:"img/demo/market/hd.webp",h:"07:00–22:00",
  t:"Fruta, perime dhe ushqime të freskëta çdo mëngjes.",
  p:[["Bukë e bardhë","35 den","img/demo/market/p1.webp"],["Qumësht 1 l","65 den","img/demo/market/p2.webp"],["Vezë 10 copë","120 den","img/demo/market/p3.webp"],["Djathë i bardhë 1 kg","390 den","img/demo/market/p4.webp"],["Mollë 1 kg","50 den","img/demo/market/p5.webp"],["Ujë 1,5 l","25 den","img/demo/market/p6.webp"]]},
 {k:"butik",n:"Butik Elegance",c:"Butik veshjesh",ic:"hanger",g:["#2b2622","#8a6a55"],img:"img/demo/butik/hd.webp",h:"09:00–21:00",
  t:"Koleksioni i ri i dimrit ka ardhur.",
  p:[["Bluzë","690 den","img/demo/butik/p1.webp"],["Pulovër leshi","1.290 den","img/demo/butik/p2.webp"],["Këmishë burrash","990 den","img/demo/butik/p3.webp"],["Xhinse","1.490 den","img/demo/butik/p4.webp"],["Shall leshi","590 den","img/demo/butik/p5.webp"],["Çantë lëkure","1.790 den","img/demo/butik/p6.webp"]]},
 {k:"furra",n:"Furra e Lagjes",c:"Furrë buke",ic:"bread",g:["#8a4a1c","#e0a15a"],img:"img/demo/furra/hd.webp",h:"06:00–20:00",
  t:"Bukë e ngrohtë çdo mëngjes nga ora 6.",
  p:[["Bukë e bardhë","30 den","img/demo/furra/p1.webp"],["Bukë fshati","60 den","img/demo/furra/p2.webp"],["Bukë misri","40 den","img/demo/furra/p3.webp"],["Pite","70 den","img/demo/furra/p4.webp"],["Kifle me djathë","20 den","img/demo/furra/p5.webp"],["Kroasan","40 den","img/demo/furra/p6.webp"]]},
 {k:"kafe",n:"Kafe Liqeni",c:"Kafene",ic:"cup",g:["#3b2a20","#a0703f"],img:"img/demo/kafe/hd.webp",h:"07:00–23:00",
  t:"Kafe me pamje nga Liqeni i Ohrit.",
  p:[["Ekspres","60 den","img/demo/kafe/p1.webp"],["Makiato","70 den","img/demo/kafe/p2.webp"],["Kafe me qumësht","80 den","img/demo/kafe/p3.webp"],["Salep","100 den","img/demo/kafe/p4.webp"],["Kafe e ftohtë","120 den","img/demo/kafe/p5.webp"],["Lëng portokalli","120 den","img/demo/kafe/p6.webp"]]},
 {k:"embel",n:"Ëmbëltorja Mjalti",c:"Ëmbëltore",ic:"cake",g:["#6a3b12","#f0b04a"],img:"img/demo/embel/hd.webp",h:"08:00–23:00",
  t:"Bakllava, tullumba dhe torta me porosi.",
  p:[["Bakllava (copa)","60 den","img/demo/embel/p1.webp"],["Tullumba","50 den","img/demo/embel/p2.webp"],["Revani","60 den","img/demo/embel/p3.webp"],["Tortë me fruta 1 kg","900 den","img/demo/embel/p4.webp"],["Tortë për ditëlindje","me porosi","img/demo/embel/p5.webp"],["Akullore (topth)","40 den","img/demo/embel/p6.webp"]]},
 {k:"optika",n:"Optika Qartë",c:"Optikë",ic:"glasses",g:["#1d3557","#4f86c6"],img:"img/demo/optika/hd.webp",h:"09:00–19:00",
  t:"Kontroll i shikimit, syze optike dhe syze dielli.",
  p:[["Kontroll i shikimit","300 den","img/demo/optika/p1.webp"],["Kornizë optike","2.490 den","img/demo/optika/p2.webp"],["Syze dielli","1.990 den","img/demo/optika/p3.webp"],["Lente kontakti","790 den","img/demo/optika/p4.webp"],["Kuti syzesh","250 den","img/demo/optika/p5.webp"],["Syze për lexim","690 den","img/demo/optika/p6.webp"]]},
 {k:"lule",n:"Lule & Dhurata",c:"Lulishte",ic:"flower",g:["#7a2e4d","#e27d9b"],img:"img/demo/lule/hd.webp",h:"08:00–20:00",
  t:"Buqeta dhe dhurata për çdo rast, me porosi.",
  p:[["Buqetë trëndafilash","1.200 den","img/demo/lule/p1.webp"],["Buqetë e përzier","800 den","img/demo/lule/p2.webp"],["Lule në saksi","450 den","img/demo/lule/p3.webp"],["Kuti dhuratash","800 den","img/demo/lule/p4.webp"],["Dhuratë e mbështjellë","600 den","img/demo/lule/p5.webp"],["Kartolinë","50 den","img/demo/lule/p6.webp"]]},
 {k:"mobil",n:"Mobil Shop",c:"Celularë",ic:"phone",g:["#202a3a","#5b6cff"],img:"img/demo/mobil/hd.webp",h:"09:00–21:00",
  t:"Pajisje dhe riparime për telefonin tuaj.",
  p:[["Mbrojtëse ekrani","300 den","img/demo/mobil/p1.webp"],["Karikues","450 den","img/demo/mobil/p2.webp"],["Power bank + kabllo","990 den","img/demo/mobil/p3.webp"],["Kufje pa kabllo","690 den","img/demo/mobil/p4.webp"],["Mbështjellës","250 den","img/demo/mobil/p5.webp"],["Ndërrim ekrani","nga 1.500 den","img/demo/mobil/p6.webp"]]},
 {k:"berber",n:"Sallon Stil",c:"Berber",ic:"scissors",g:["#202a33","#5e7486"],img:"img/demo/berber/hd.webp",h:"09:00–20:00",
  t:"Prerje moderne, pa pritje me termin.",
  p:[["Prerje flokësh","250 den","img/demo/berber/p1.webp"],["Rruajtje me brisk","150 den","img/demo/berber/p2.webp"],["Prerje + mjekër","350 den","img/demo/berber/p3.webp"],["Larje flokësh","100 den","img/demo/berber/p4.webp"],["Vaj për mjekër","390 den","img/demo/berber/p5.webp"],["Termin","në WhatsApp","img/demo/berber/p6.webp"]]}
];
const svg = (k,c) => `<svg viewBox="0 0 24 24" class="${c||''}">${IC[k]}</svg>`;
const ini = n => n.replace(/[&]/g,' ').split(/\s+/).filter(Boolean).slice(0,2).map(w=>w[0]).join('').toUpperCase();
const TAG = window.RK_TAG || 'Shembull';
const logo = b => b.logo ? `<span class="rk-logo im" style="background:${b.lb||'#fff'}"><img src="${b.logo}" alt="Logo ${b.n}"></span>` : `<span class="rk-logo" style="--g1:${b.g[0]};--g2:${b.g[1]}"><b>${ini(b.n)}</b></span>`;
const head = b => b.img ? `style="background-image:linear-gradient(180deg,transparent 40%,rgba(0,0,0,.45)),url(${b.img})"`
                        : `style="--g1:${b.g[0]};--g2:${b.g[1]}" data-art="1"`;
const card = b => `<button class="rk" type="button" data-k="${b.k}" aria-label="Hap ${b.n}">
  <span class="rk-ph" ${head(b)}>${b.img?'':svg(b.ic,'rk-big')}<i class="rk-ex">${TAG}</i>${badge(b)}${isFav(b)?'<i class="rk-fv" aria-label="E ruajtur">♥</i>':''}</span>
  ${logo(b)}
  <span class="rk-tx"><small>${b.c} · Strugë</small><b>${b.n}</b><em>${b.t}</em><u>${hit(b)?'Ka: '+hit(b)+' →':'Shiko produktet →'}</u></span></button>`;
const slot = `<a class="rk rk-you" href="https://wa.me/${WA}?text=${encodeURIComponent("Përshëndetje Brixsite! Dua ta reklamoj biznesin tim te faqja juaj.")}" target="_blank" rel="noopener">
  <span class="rk-tx"><small>Hapësirë e lirë</small><b>Biznesi juaj këtu</b><em>Na shkruani në WhatsApp ↗</em></span></a>`;
const m = document.getElementById('rk-marq'); if(!m) return;

/* ora e Strugës: hapur / mbyllur tani */
const GR = {ush:['pica','market','furra','kafe','embel'], dyq:['butik','lule','mobil'], sh:['optika','berber']};
const mins = s => { const [h,mi]=s.split(':').map(Number); return h*60+mi; };
const nowM = () => { try{ const p=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Skopje',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date()).split(':'); return +p[0]*60 + +p[1]; }catch(e){ const d=new Date(); return d.getHours()*60+d.getMinutes(); } };
const hrs = b => b.h.split('–');
const isOpen = b => { const [a,z]=hrs(b).map(mins), n=nowM(); return n>=a && n<z; };
const stTxt = b => isOpen(b) ? `Hapur tani · mbyllet ${hrs(b)[1]==='24:00'?'00:00':hrs(b)[1]}` : `Mbyllur · hapet ${hrs(b)[0]}`;
const badge = b => `<i class="rk-st${isOpen(b)?' ok':''}" data-st="${b.k}">${isOpen(b)?'Hapur':'Mbyllur'}</i>`;

/* të ruajturat (në këtë telefon) + kërkimi */
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let fav=LS.get('rkFav',[]); const isFav=b=>fav.includes(b.k);
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const hay=b=>norm([b.n,b.c,b.t].concat(b.p.map(x=>x[0])).join(' '));
let q=''; const match=b=>!q||hay(b).includes(q);
const hit=b=>{ if(!q||norm(b.n+' '+b.c+' '+b.t).includes(q)) return ''; const p=b.p.find(x=>norm(x[0]).includes(q)); return p?p[0]:''; };

/* filtrat */
const grp = b => b.gr || Object.keys(GR).find(g=>GR[g].includes(b.k));
const FL = [['all','Të gjitha',()=>true],['ush','Ushqim & pije',b=>grp(b)==='ush'],['dyq','Dyqane',b=>grp(b)==='dyq'],['sh','Shërbime',b=>grp(b)==='sh'],['open','● Hapur tani',isOpen],['fav','♥ Të ruajturat',isFav]];
let flt='all';
const chips = document.createElement('div'); chips.className='rk-chips'; chips.setAttribute('role','toolbar'); chips.setAttribute('aria-label','Filtro bizneset');
const sb = document.createElement('div'); sb.className='rk-search';
sb.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input type="search" placeholder="Kërko biznes ose produkt…" aria-label="Kërko biznes ose produkt" enterkeyhint="search" autocomplete="off"><button type="button" class="rk-clr" aria-label="Fshij kërkimin" hidden>×</button>`;
const empty = document.createElement('p'); empty.className='rk-empty'; empty.setAttribute('aria-live','polite'); empty.hidden=true;
m.parentNode.insertBefore(sb, m); m.parentNode.insertBefore(chips, m); m.parentNode.insertBefore(empty, m);
const inp=sb.querySelector('input'), clr=sb.querySelector('.rk-clr'); let qt=0;
const doSearch=()=>{ q=norm(inp.value.trim()); clr.hidden=!inp.value; drawChips(); build(); auto(); };
inp.addEventListener('input',()=>{ clearTimeout(qt); qt=setTimeout(doSearch,160); });
inp.addEventListener('keydown',e=>{ if(e.key==='Enter'){ e.preventDefault(); inp.blur(); } });
clr.addEventListener('click',()=>{ inp.value=''; doSearch(); inp.focus(); });
const drawChips = () => { chips.innerHTML = FL.map(([k,t,f])=>{ const n=B.filter(b=>f(b)&&match(b)).length;
  if(k==='fav' && !fav.length && flt!=='fav') return '';
  return `<button type="button" class="rk-chip${k===flt?' on':''}${k==='open'?' live':''}${k==='fav'?' fv':''}" data-f="${k}" aria-pressed="${k===flt}"${n||k===flt?'':' disabled'}>${t}<span>${n}</span></button>`; }).join(''); };

/* karusel 3D (si te Hoxhallarët Tanë): rrotullohet vetë, karta në mes ndriçon; me gisht shtyhet majtas/djathtas */
m.innerHTML = `<span class="cf-echo t" aria-hidden="true">BIZNESET</span><span class="cf-echo b" aria-hidden="true">E STRUGËS</span>
 <div class="cf-stage"><i class="cf-beam" aria-hidden="true"></i><div class="cf-track"></div></div>
 <div class="cf-nav"><button class="cf-btn" type="button" data-cfm="-1" aria-label="Para">‹</button><span class="cf-cnt"><b class="cf-i">1</b> / <span class="cf-n"></span></span><button class="cf-btn" type="button" data-cfm="1" aria-label="Pas">›</button></div>`;
const stage=m.querySelector('.cf-stage'), track=m.querySelector('.cf-track'), cnt=m.querySelector('.cf-i'), cntN=m.querySelector('.cf-n');
let cards=[],N=0,cur=0,pos=0,timer=0,drag=null,moved=false,raf=0,cw=0,vis=true;
const measure=()=>{ cw=(cards[0]&&cards[0].offsetWidth)||260; };
const place=()=>{
  cards.forEach((c,i)=>{ let d=(((i-pos)%N)+N)%N; if(d>N/2) d-=N; const a=Math.abs(d);
    if(a>3.4){ c.style.visibility='hidden'; c.style.opacity=0; c.classList.remove('on'); return; }
    c.style.visibility='';
    const sc=d===0?1:Math.max(.6,.84-(a-1)*.1);
    c.style.transform=`translate3d(${(d*cw*.6+Math.sign(d)*Math.min(a,1)*cw*.12).toFixed(1)}px,0,0) scale(${sc.toFixed(3)}) rotateY(${(-Math.sign(d)*Math.min(a,3)*16).toFixed(1)}deg)`;
    c.style.zIndex=100-Math.round(a*10); c.style.opacity=(1-a*.18).toFixed(2);
    const on=Math.round(d)===0&&a<.5; c.classList.toggle('on',on);
    c.querySelectorAll('button,a').forEach(x=>x.tabIndex=on?0:-1); });
  cnt.textContent=((Math.round(pos)%N)+N)%N+1;
};
const build=()=>{
  const f=FL.find(x=>x[0]===flt)[2], list=B.filter(b=>f(b)&&match(b));
  empty.hidden=!!list.length; if(!list.length) empty.textContent = q ? `Asnjë biznes për "${inp.value.trim()}". Provoni: pica, bukë, kafe, syze.` : (flt==='fav' ? 'Ende nuk keni ruajtur asnjë biznes. Hapni një biznes dhe shtypni ♥ Ruaj.' : 'Asnjë biznes këtu tani.');
  const html=list.map(card).concat(slot);
  m.classList.remove('anim');
  track.innerHTML=html.map((h,i)=>`<div class="cf" data-cf="${i}">${h}</div>`).join('');
  cards=[...track.querySelectorAll('.cf')]; N=cards.length; cntN.textContent=N; cur=0; pos=0;
  measure(); place();
};
const go=t=>{ cur=t; m.classList.add('anim'); pos=cur; place(); };
const auto=()=>{ clearInterval(timer); if(matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  timer=setInterval(()=>{ if(document.hidden||!vis||document.documentElement.classList.contains('rk-open')||N<2) return; go(cur+1); },2800); };
if(window.IntersectionObserver) new IntersectionObserver(es=>{vis=es[0].isIntersecting},{rootMargin:'100px'}).observe(m);
chips.addEventListener('click',e=>{ const c=e.target.closest('[data-f]'); if(!c||c.disabled||c.dataset.f===flt) return; flt=c.dataset.f; drawChips(); build(); auto(); });
m.addEventListener('click',e=>{
  const b=e.target.closest('[data-cfm]'); if(b){ go(cur+ +b.dataset.cfm); auto(); return; }
  const c=e.target.closest('.cf'); if(!c) return;
  if(moved){ e.preventDefault(); return; }
  if(!c.classList.contains('on')){ e.preventDefault(); let d=+c.dataset.cf-(((cur%N)+N)%N); if(d>N/2) d-=N; if(d<-N/2) d+=N; go(cur+d); auto(); return; }
  const r=e.target.closest('button.rk'); if(r) open(r.dataset.k);
});
stage.addEventListener('pointerdown',e=>{ drag={x:e.clientX,p:pos}; moved=false; m.classList.remove('anim'); clearInterval(timer); });
addEventListener('pointermove',e=>{ if(!drag) return; const dx=e.clientX-drag.x; if(Math.abs(dx)>6) moved=true; pos=drag.p-dx/(cw*.6); if(!raf) raf=requestAnimationFrame(()=>{raf=0;place();}); },{passive:true});
const up=()=>{ if(!drag) return; drag=null; go(Math.round(pos)); auto(); setTimeout(()=>{moved=false},60); };
addEventListener('pointerup',up); addEventListener('pointercancel',up);
if(matchMedia('(hover:hover) and (pointer:fine)').matches){ stage.addEventListener('mouseenter',()=>clearInterval(timer)); stage.addEventListener('mouseleave',auto); }
m.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft'){ go(cur-1); auto(); } else if(e.key==='ArrowRight'){ go(cur+1); auto(); } });
let W=innerWidth; addEventListener('resize',()=>{ if(innerWidth===W) return; W=innerWidth; measure(); place(); });
drawChips(); build(); auto();
/* çdo minutë rifreskohet hapur/mbyllur */
setInterval(()=>{ document.querySelectorAll('[data-st]').forEach(el=>{ const b=B.find(x=>x.k===el.dataset.st); if(!b) return;
  if(el.classList.contains('rk-st')){ el.classList.toggle('ok',isOpen(b)); el.textContent=isOpen(b)?'Hapur':'Mbyllur'; }
  else { el.classList.toggle('ok',isOpen(b)); el.textContent=stTxt(b); } });
  drawChips(); },60000);

/* faqja e biznesit */
const dlg = document.getElementById('rk-dlg'), inn = dlg.querySelector('.rk-in');
const price = s => /^\d[\d.]* den$/.test(s) ? +s.replace(/\D/g,'') : 0;
const fmt = n => n.toLocaleString('de-DE')+' den';
let shown=null, pushed=false, cart={}, ord={mode:'merr',note:''};
const saveOrd=()=>{ if(!shown) return; const all=LS.get('rkCart',{}); if(Object.values(cart).some(Boolean)||ord.note) all[shown.k]={c:cart,mode:ord.mode,note:ord.note}; else delete all[shown.k]; LS.set('rkCart',all); };
const toast = t => { let el=document.querySelector('.rk-toast'); if(!el){ el=document.createElement('div'); el.className='rk-toast'; el.setAttribute('role','status'); document.body.appendChild(el); }
  el.textContent=t; el.classList.add('on'); clearTimeout(el._t); el._t=setTimeout(()=>el.classList.remove('on'),2200); };
function drawCart(){
  const b=shown; if(!b) return; const bar=inn.querySelector('.rk-cart'); let q=0,sum=0;
  b.p.forEach(([n,pr],i)=>{ const c=cart[i]||0; q+=c; sum+=c*price(pr); const el=inn.querySelector(`[data-pi="${i}"] .rk-q`); if(el){ el.textContent=c; el.parentNode.classList.toggle('has',c>0); } });
  bar.classList.toggle('on',q>0); bar.querySelector('.rk-ct').textContent=`${q} ${q===1?'artikull':'artikuj'} · ${fmt(sum)}`;
  const o=inn.querySelector('.rk-ord'); o.hidden=!q;
  o.querySelector('.rk-ol').innerHTML=b.p.map(([n,pr],i)=>cart[i]?`<li><span>${cart[i]} × ${n}</span><b>${fmt(cart[i]*price(pr))}</b></li>`:'').join('')+`<li class="tot"><span>Gjithsej</span><b>${fmt(sum)}</b></li>`;
  o.querySelectorAll('[data-mode]').forEach(x=>{ const on=x.dataset.mode===ord.mode; x.classList.toggle('on',on); x.setAttribute('aria-pressed',on); });
  saveOrd();
}
function open(k,fromNav){
  const b = B.find(x=>x.k===k); if(!b) return;
  shown=b; const sv=LS.get('rkCart',{})[k]||{}; cart=sv.c||{}; ord={mode:sv.mode||'merr',note:sv.note||''};
  const heart='<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
  const items = b.p.map(([n,pr,img],i)=>`<li data-pi="${i}">${img?`<img src="${img}" alt="" loading="lazy">`:`<span class="rk-pi" style="--g1:${b.g[0]};--g2:${b.g[1]}">${svg(b.ic)}</span>`}<span>${n}</span><b>${pr}</b>${price(pr)?`<span class="rk-add"><button type="button" data-q="-1" aria-label="Hiq një ${n}">−</button><i class="rk-q">0</i><button type="button" data-q="1" aria-label="Shto ${n}">+</button></span>`:''}</li>`).join('');
  inn.innerHTML = `
   <div class="rk-hd" ${head(b)}><span class="rk-grab" aria-hidden="true"></span>${b.img?'':svg(b.ic,'rk-big')}<button class="rk-x" type="button" aria-label="Mbyll">×</button><i class="rk-ex">${TAG}</i></div>
   <div class="rk-id">${logo(b)}<div><small>${b.c} · Strugë</small><h3>${b.n}</h3><p>${b.t}</p>
     <div class="rk-meta"><span class="rk-now${isOpen(b)?' ok':''}" data-st="${b.k}">${stTxt(b)}</span><span>Orari ${b.h}</span>${b.a?`<span>${b.a}</span>`:''}</div></div></div>
   <div class="rk-acts">
     <a href="#rk-pl" data-go="pl"><svg viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.6a1 1 0 0 0 1-.8L19.5 8H6.2"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>Porosit</a>
     <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.mq||'Strugë, Maqedoni')}" target="_blank" rel="noopener"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>Harta</a>
     <button type="button" data-fav="${b.k}" aria-pressed="${isFav(b)}">${heart}<span>${isFav(b)?'E ruajtur':'Ruaj'}</span></button>
     <button type="button" data-share="${b.k}"><svg viewBox="0 0 24 24"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>Ndaj</button>
   </div>
   <h4 id="rk-pl">Produktet dhe çmimet</h4><ul class="rk-pl">${items}</ul>
   <div class="rk-ord" hidden><h4>Porosia juaj</h4><ul class="rk-ol"></ul>
     <div class="rk-mode"><button type="button" data-mode="merr">Merr vetë</button><button type="button" data-mode="dergese">Dërgesë në shtëpi</button></div>
     <textarea class="rk-nt" rows="2" maxlength="200" placeholder="Shënim (p.sh. pa qepë, ora 19:00)" aria-label="Shënim për porosinë"></textarea>
     <button type="button" class="rk-clear">Fshij porosinë</button></div>
   <div class="rk-note">${b.note||'<b>Kjo është faqe shembull.</b> Kështu mund të duket edhe biznesi juaj: me produktet, çmimet, porosinë dhe butonin e WhatsApp-it.'}
     <a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent("Përshëndetje Brixsite! Dua një faqe si kjo për biznesin tim ("+b.c.toLowerCase()+").")}" target="_blank" rel="noopener">Dua një faqe si kjo</a></div>
   <div class="rk-cart"><button type="button" class="rk-ct" data-go="ord" aria-label="Shiko porosinë"></button><button type="button" class="rk-send">Dërgo porosinë</button></div>`;
  inn.querySelector('.rk-nt').value=ord.note;
  drawCart();
  if(!fromNav){ history.pushState({rk:k},'','#biznes-'+k); pushed=true; }
  dlg.hidden = false; document.documentElement.classList.add('rk-open');
  inn.style.transform=''; inn.scrollTop = 0;
  requestAnimationFrame(()=>dlg.classList.add('on'));
  if(matchMedia('(pointer:fine)').matches) setTimeout(()=>{ const x=inn.querySelector('.rk-x'); if(x) x.focus({preventScroll:true}); },60);
}
function close(fromNav){
  if(!shown) return; shown=null; if(flt==='fav') build();
  dlg.classList.remove('on'); document.documentElement.classList.remove('rk-open');
  setTimeout(()=>{ if(!shown){ dlg.hidden=true; inn.style.transform=''; } },250);
  if(!fromNav){ if(pushed){ pushed=false; history.back(); } else history.replaceState(null,'',location.pathname+location.search+'#reklama'); }
}
dlg.addEventListener('click', e=>{
  if(e.target===dlg || e.target.closest('.rk-x')) return close();
  const q=e.target.closest('[data-q]');
  if(q){ const i=+q.closest('[data-pi]').dataset.pi; cart[i]=Math.max(0,(cart[i]||0)+ +q.dataset.q); drawCart(); if(navigator.vibrate) navigator.vibrate(8); return; }
  const g=e.target.closest('[data-go]');
  if(g){ e.preventDefault(); inn.querySelector(g.dataset.go==='ord'?'.rk-ord':'#rk-pl').scrollIntoView({behavior:'smooth',block:'start'}); return; }
  const md=e.target.closest('[data-mode]'); if(md){ ord.mode=md.dataset.mode; drawCart(); return; }
  if(e.target.closest('.rk-clear')){ cart={}; ord.note=''; inn.querySelector('.rk-nt').value=''; drawCart(); toast('Porosia u fshi'); return; }
  const fv=e.target.closest('[data-fav]');
  if(fv){ const k=fv.dataset.fav, on=!fav.includes(k); fav=on?fav.concat(k):fav.filter(x=>x!==k); LS.set('rkFav',fav);
    fv.setAttribute('aria-pressed',on); fv.querySelector('span').textContent=on?'E ruajtur':'Ruaj';
    const ph=track.querySelector(`.rk[data-k="${k}"] .rk-ph`); if(ph){ const old=ph.querySelector('.rk-fv'); if(on&&!old) ph.insertAdjacentHTML('beforeend','<i class="rk-fv" aria-label="E ruajtur">♥</i>'); if(!on&&old) old.remove(); }
    drawChips(); toast(on?'U ruajt te ♥ Të ruajturat':'U hoq nga të ruajturat'); return; }
  const s=e.target.closest('[data-share]');
  if(s){ const b=B.find(x=>x.k===s.dataset.share), url=location.origin+location.pathname+'#biznes-'+b.k;
    if(navigator.share) navigator.share({title:b.n+' · Brixsite',text:b.n+' – '+b.t,url}).catch(()=>{});
    else if(navigator.clipboard) navigator.clipboard.writeText(url).then(()=>toast('Lidhja u kopjua ✓'),()=>toast(url));
    else toast(url);
    return; }
  if(e.target.closest('.rk-send')){
    const b=shown, lines=b.p.map(([n,pr],i)=>cart[i]?`• ${cart[i]} × ${n}`:'').filter(Boolean).join('\n');
    const tot=b.p.reduce((a,[n,pr],i)=>a+(cart[i]||0)*price(pr),0);
    const msg=`Përshëndetje Brixsite! Provova porosinë te shembulli "${b.n}":\n${lines}\nGjithsej: ${fmt(tot)}\n${ord.mode==='dergese'?'Dërgesë në shtëpi':'Merr vetë'}${ord.note?'\nShënim: '+ord.note:''}\nDua një faqe me porosi në WhatsApp për biznesin tim.`;
    toast(window.RK_TOAST||'Shembull: te biznesi juaj porosia shkon direkt në WhatsApp-in tuaj');
    setTimeout(()=>window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`,'_blank','noopener'),900);
  }
});
dlg.addEventListener('input', e=>{ if(e.target.classList.contains('rk-nt')){ ord.note=e.target.value; saveOrd(); } });
document.addEventListener('keydown', e=>{ if(e.key==='Escape' && shown) close(); });
/* mbyll me gisht poshtë (telefon): tërhiq kokën e faqes */
let sw=null;
inn.addEventListener('pointerdown',e=>{ if(!e.target.closest('.rk-hd')||e.target.closest('button')||inn.scrollTop>0||innerWidth>560) return; sw={y:e.clientY,dy:0,id:e.pointerId}; inn.style.transition='none'; });
inn.addEventListener('pointermove',e=>{ if(!sw||e.pointerId!==sw.id) return; sw.dy=Math.max(0,e.clientY-sw.y); inn.style.transform=`translateY(${sw.dy}px)`; });
const swEnd=()=>{ if(!sw) return; const d=sw.dy; sw=null; inn.style.transition=''; if(d>90) close(); else inn.style.transform=''; };
inn.addEventListener('pointerup',swEnd); inn.addEventListener('pointercancel',swEnd);
/* lidhje direkte: brixsite.github.io/#biznes-pica ; butoni "mbrapa" i telefonit mbyll faqen */
const hashK = () => { const h=location.hash.match(/^#biznes-([a-z]+)$/); return h&&B.some(x=>x.k===h[1]) ? h[1] : null; };
addEventListener('popstate',()=>{ pushed=false; const k=hashK(); if(k) open(k,true); else close(true); });
const k0=hashK(); if(k0){ document.getElementById('reklama').scrollIntoView(); open(k0,true); }
})();
