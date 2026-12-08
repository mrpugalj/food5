/* Naranza Groups – site script (cart, WhatsApp ordering, subscriptions, forms) */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rs=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const byId=id=>PRODUCTS.find(p=>p.id===id);
const WA_ICON='<svg viewBox="0 0 24 24" class="w"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function openWA(text){
  const url='https://wa.me/'+WHATSAPP+'?text='+encodeURIComponent(text);
  const w=window.open(url,'_blank');if(!w)location.href=url;
}

/* ---------- cart ---------- */
let cart={};
try{cart=JSON.parse(localStorage.getItem('naranza-cart'))||{}}catch(e){}
const cartLines=()=>Object.entries(cart).filter(([id,q])=>byId(id)&&q>0);
const cartSum=()=>cartLines().reduce((a,[id,q])=>a+byId(id).price*q,0);
function saveCart(){try{localStorage.setItem('naranza-cart',JSON.stringify(cart))}catch(e){}}
function renderCart(){
  const e=cartLines(),count=e.reduce((a,[,q])=>a+q,0),sum=cartSum();
  $$('.badge').forEach(b=>b.textContent=count);
  const items=$('#items');if(!items)return;
  items.innerHTML=e.length?e.map(([id,q])=>{const p=byId(id);return`<div class="line"><img src="${p.img}" alt=""><div><b>${esc(p.name)}</b><br><small>${p.size} · ${rs(p.price)}</small><div class="qty"><button data-q="${id}" data-d="-1" aria-label="Remove one">−</button>${q}<button data-q="${id}" data-d="1" aria-label="Add one">+</button></div></div><span class="price">${rs(p.price*q)}</span></div>`}).join(''):'<p class="empty">Your cart is empty. Add millets, health mix or fresh bowls from the shop.</p>';
  $('#sum').textContent=rs(sum);
  $('#ship').textContent=sum>=FREE_DELIVERY?'You get free delivery 🎉':`Add ${rs(FREE_DELIVERY-sum)} more for free delivery`;
  $('#shipbar').style.width=Math.min(100,sum/FREE_DELIVERY*100)+'%';
  saveCart();
}
function add(id,btn){
  const p=byId(id);cart[id]=(cart[id]||0)+1;renderCart();toast(p.name+' added to cart');
  if(!btn)return;
  if(btn.classList.contains('add')&&!btn.classList.contains('done')){const old=btn.textContent;btn.classList.add('done');btn.textContent='Added ✓';setTimeout(()=>{btn.classList.remove('done');btn.textContent=old},1200)}
  const target=innerWidth<=760?$('.tabbar [data-open=cart]'):$('#cartBtn');
  if(!target||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const a=btn.getBoundingClientRect(),z=target.getBoundingClientRect(),f=new Image();
  f.src=p.img;f.className='fly';f.style.left=a.left+a.width/2-35+'px';f.style.top=a.top-50+'px';document.body.append(f);
  const dx=z.left+z.width/2-(a.left+a.width/2),dy=z.top+z.height/2-(a.top-15);
  f.animate([{transform:'none'},{transform:`translate(${dx*.45}px,${dy*.45-90}px) scale(.8)`,offset:.5},{transform:`translate(${dx}px,${dy}px) scale(.15)`,opacity:.4}],{duration:750,easing:'ease-in-out'}).onfinish=()=>{f.remove();const b=target.querySelector('.badge');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump')};
}

/* ---------- product cards ---------- */
function card(p){
  const off=p.mrp?Math.round((1-p.price/p.mrp)*100):0;
  return `<article class="card">
  <div class="ph" data-view="${p.id}"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy">${p.tag?`<span class="tag">${p.tag}</span>`:''}${off?`<span class="off">${off}% off</span>`:''}</div>
  <div class="info"><b>${esc(p.name)}</b><small>${p.size}</small><span class="price">${rs(p.price)}${p.mrp?`<s>${rs(p.mrp)}</s>`:''}</span>
  <div class="cardbtns"><button class="btn add" data-add="${p.id}">Add to Cart</button><button class="wa-mini" data-waitem="${p.id}" aria-label="Order ${esc(p.name)} on WhatsApp" title="Order on WhatsApp">${WA_ICON}</button></div></div></article>`;
}
function renderRail(el){
  const rail=$(el);if(!rail)return;
  rail.innerHTML=PRODUCTS.filter(p=>p.featured).map(card).join('');
  const box=rail.parentElement,prev=$('.prev',box),next=$('.next',box);
  const arrows=()=>{prev.disabled=rail.scrollLeft<5;next.disabled=rail.scrollLeft+rail.clientWidth>rail.scrollWidth-5};
  const slide=d=>rail.scrollBy({left:d*(rail.firstElementChild.offsetWidth+16),behavior:'smooth'});
  prev.onclick=()=>slide(-1);next.onclick=()=>slide(1);rail.onscroll=arrows;addEventListener('resize',arrows);arrows();
}
function renderTray(el,link){
  const t=$(el);if(!t)return;
  t.innerHTML=CATEGORIES.map(c=>link?`<a class="cat" href="shop.html?cat=${c.id}"><i><img src="${c.img}" alt=""></i>${c.name}</a>`:'').join('')+(link?`<a class="cat" href="subscription.html"><i><img src="images/natural-badge.jpg" alt=""></i>Monthly Plans</a>`:'');
}

/* shop page */
function initShop(){
  const grid=$('#grid');if(!grid)return;
  let cat=new URLSearchParams(location.search).get('cat')||'all',q='',sort='pop';
  $('#chips').innerHTML=`<button class="chip" data-chip="all">All</button>`+CATEGORIES.map(c=>`<button class="chip" data-chip="${c.id}">${c.name}</button>`).join('');
  const draw=()=>{
    $$('.chip').forEach(c=>c.classList.toggle('on',c.dataset.chip===cat));
    let list=PRODUCTS.filter(p=>(cat==='all'||p.cat===cat)&&(p.name+' '+p.desc+' '+(CATEGORIES.find(c=>c.id===p.cat)||{}).name).toLowerCase().includes(q));
    if(sort==='low')list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==='high')list=[...list].sort((a,b)=>b.price-a.price);
    grid.innerHTML=list.length?list.map(card).join(''):'<p class="empty">No products match. Try another word – or ask us on WhatsApp.</p>';
    $('#count').textContent=list.length+' product'+(list.length===1?'':'s');
  };
  $('#chips').onclick=e=>{const c=e.target.closest('[data-chip]');if(!c)return;cat=c.dataset.chip;history.replaceState(null,'',cat==='all'?'shop.html':'shop.html?cat='+cat);draw()};
  $('#find').oninput=e=>{q=e.target.value.trim().toLowerCase();draw()};
  $('#sort').onchange=e=>{sort=e.target.value;draw()};
  draw();
}

/* plans */
function renderPlans(el){
  const box=$(el);if(!box)return;
  box.innerHTML=PLANS.map(p=>`<div class="plan rv${p.popular?' pop':''}">${p.popular?'<span class="ribbon">Most popular</span>':''}
   <img src="${p.img}" alt=""><h3>${p.name}</h3><div class="amt">${rs(p.price)}<small> / ${p.per}</small></div><div class="note">${p.note}</div>
   <ul>${p.items.map(i=>`<li>${i}</li>`).join('')}</ul><button class="btn wa block" data-plan="${p.id}">${WA_ICON} Subscribe on WhatsApp</button></div>`).join('');
}

/* ---------- overlays ---------- */
let opener;
function open(id){close();opener=document.activeElement;const el=$('#'+id);el.classList.add('open');$('#scrim').classList.add('open');setTimeout(()=>(el.querySelector('input,select')||el.querySelector('[data-close]'))?.focus(),80)}
function close(){$$('.drawer,.modal,.scrim').forEach(e=>e.classList.remove('open'))}
function modal(html){$('#mbody').innerHTML=html;open('modal')}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2400)}

const today=()=>{const d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
const customerFields=`
 <div class="frow"><div><label class="f" for="c_name">Full name *</label><input class="field" id="c_name" name="name" required autocomplete="name"></div>
 <div><label class="f" for="c_phone">Mobile number *</label><input class="field" id="c_phone" name="phone" type="tel" required inputmode="tel" pattern="[0-9+ ]{10,15}" autocomplete="tel" placeholder="10-digit mobile"></div></div>
 <label class="f" for="c_addr">Delivery address *</label><textarea class="field" id="c_addr" name="address" required style="min-height:80px" autocomplete="street-address" placeholder="House no, street, area, city"></textarea>
 <div class="frow"><div><label class="f" for="c_pin">Pincode *</label><input class="field" id="c_pin" name="pin" required inputmode="numeric" pattern="[0-9]{6}" placeholder="6 digits"></div>
 <div><label class="f" for="c_pay">Payment</label><select class="field" id="c_pay" name="pay"><option>Cash on delivery</option><option>UPI / GPay / PhonePe</option><option>Bank transfer</option></select></div></div>`;
let saved={};try{saved=JSON.parse(localStorage.getItem('naranza-customer'))||{}}catch(e){}
function fillSaved(f){['name','phone','address','pin'].forEach(k=>{if(saved[k]&&f.elements[k])f.elements[k].value=saved[k]})}
function remember(d){saved={name:d.name,phone:d.phone,address:d.address,pin:d.pin};try{localStorage.setItem('naranza-customer',JSON.stringify(saved))}catch(e){}}
const fdata=f=>Object.fromEntries(new FormData(f).entries());

/* checkout: one-time or monthly subscription */
function checkout(){
  if(!cartLines().length){toast('Your cart is empty');return}
  const sum=cartSum();
  modal(`<button class="ib x" data-close aria-label="Close"><svg class="i"><use href="#x"/></svg></button><h2>Order on WhatsApp</h2>
  <p style="color:var(--muted);margin-top:6px">Fill in your details – we'll open WhatsApp with your order ready to send.</p>
  <form id="coForm" novalidate>
   <label class="f">Order type</label>
   <div class="seg"><label><input type="radio" name="type" value="once" checked><b>One-time order</b>Deliver once</label>
   <label><input type="radio" name="type" value="monthly"><b>Monthly subscription</b>Save ${SUB_DISCOUNT}% every month</label></div>
   <div id="subOpts" hidden><div class="frow"><div><label class="f" for="c_start">First delivery date</label><input class="field" type="date" id="c_start" name="start" min="${today()}" value="${today()}"></div>
   <div><label class="f" for="c_months">Subscribe for</label><select class="field" id="c_months" name="months"><option>1 month</option><option selected>3 months</option><option>6 months</option><option>12 months</option><option>Until I cancel</option></select></div></div>
   <label class="f" for="c_freq">Delivery frequency</label><select class="field" id="c_freq" name="freq"><option>Once a month</option><option>Twice a month</option><option>Every week</option></select></div>
   ${customerFields}
   <label class="f" for="c_note">Notes (optional)</label><input class="field" id="c_note" name="note" placeholder="Landmark, delivery time, etc.">
   <div class="sumbox" id="coSum"></div>
   <button class="btn wa block" style="margin-top:16px">${WA_ICON} Send order on WhatsApp</button>
   <p class="formnote">Orders are confirmed by our team on WhatsApp.</p>
  </form>`);
  const f=$('#coForm');fillSaved(f);
  const upd=()=>{const m=f.elements.type.value==='monthly';$('#subOpts').hidden=!m;const disc=m?sum*SUB_DISCOUNT/100:0,del=sum>=FREE_DELIVERY?0:40;
    $('#coSum').innerHTML=`<div><span>Items</span><span>${rs(sum)}</span></div>${m?`<div><span>Subscription discount (${SUB_DISCOUNT}%)</span><span>−${rs(disc)}</span></div>`:''}<div><span>Delivery</span><span>${del?rs(del):'Free'}</span></div><div class="g"><span>Total${m?' per delivery':''}</span><span>${rs(sum-disc+del)}</span></div>`;return{m,disc,del}};
  f.onchange=upd;upd();
  f.onsubmit=e=>{e.preventDefault();if(!valid(f))return;const d=fdata(f),{m,disc,del}=upd();remember(d);
    const lines=cartLines().map(([id,q],i)=>{const p=byId(id);return`${i+1}. ${p.name} (${p.size}) × ${q} = ${rs(p.price*q)}`}).join('\n');
    const msg=`🛒 *New ${m?'MONTHLY SUBSCRIPTION':'Order'} – Naranza Groups*\n\n${lines}\n\nItems: ${rs(sum)}${m?`\nSubscription discount: −${rs(disc)}`:''}\nDelivery: ${del?rs(del):'Free'}\n*Total${m?' per delivery':''}: ${rs(sum-disc+del)}*\n`+
     (m?`\n📅 *Subscription*\nStart: ${d.start}\nFrequency: ${d.freq}\nDuration: ${d.months}\n`:'')+
     `\n👤 *Customer*\nName: ${d.name}\nMobile: ${d.phone}\nAddress: ${d.address}\nPincode: ${d.pin}\nPayment: ${d.pay}`+(d.note?`\nNote: ${d.note}`:'');
    openWA(msg);cart={};renderCart();close();toast('Opening WhatsApp… please press Send');};
}

/* subscribe to a plan */
function planForm(id){
  const p=PLANS.find(x=>x.id===id);
  modal(`<button class="ib x" data-close aria-label="Close"><svg class="i"><use href="#x"/></svg></button><span class="eyebrow">Monthly subscription</span><h2>${p.name}</h2>
  <p style="margin-top:6px"><b style="font-size:20px;color:var(--green-d)">${rs(p.price)}</b> / ${p.per} · <span style="color:var(--muted)">${p.note}</span></p>
  <form id="plForm" novalidate>
   <div class="frow"><div><label class="f" for="p_start">Start date</label><input class="field" type="date" id="p_start" name="start" min="${today()}" value="${today()}"></div>
   <div><label class="f" for="p_slot">Delivery time</label><select class="field" id="p_slot" name="slot"><option>Morning (7–10 AM)</option><option>Afternoon (12–3 PM)</option><option>Evening (5–8 PM)</option></select></div></div>
   <div class="frow"><div><label class="f" for="p_months">Duration</label><select class="field" id="p_months" name="months"><option>1 month</option><option>3 months</option><option>6 months</option><option>Until I cancel</option></select></div>
   <div><label class="f" for="p_people">For how many people?</label><select class="field" id="p_people" name="people"><option>1</option><option>2</option><option>3–4</option><option>5+</option></select></div></div>
   ${customerFields}
   <label class="f" for="p_note">Food preferences / allergies (optional)</label><input class="field" id="p_note" name="note" placeholder="e.g. no onion, egg only, less sweet">
   <button class="btn wa block" style="margin-top:18px">${WA_ICON} Subscribe on WhatsApp</button>
   <p class="formnote">No advance needed now – we confirm the plan and payment on WhatsApp.</p>
  </form>`);
  const f=$('#plForm');fillSaved(f);
  f.onsubmit=e=>{e.preventDefault();if(!valid(f))return;const d=fdata(f);remember(d);
    openWA(`📦 *New Monthly Subscription – Naranza Groups*\n\nPlan: *${p.name}*\nPrice: ${rs(p.price)} / ${p.per} (${p.note})\nIncludes: ${p.items.join(', ')}\n\nStart date: ${d.start}\nDelivery time: ${d.slot}\nDuration: ${d.months}\nPeople: ${d.people}\n\n👤 *Customer*\nName: ${d.name}\nMobile: ${d.phone}\nAddress: ${d.address}\nPincode: ${d.pin}\nPayment: ${d.pay}`+(d.note?`\nPreferences: ${d.note}`:''));
    close();toast('Opening WhatsApp… please press Send');};
}

function valid(f){
  $$('.err',f).forEach(e=>e.remove());let ok=true;
  $$('[required]',f).forEach(el=>{if(!el.checkValidity()){ok=false;const m=document.createElement('div');m.className='err';m.textContent=el.validity.valueMissing?'Please fill this in':'Please check this value';el.after(m)}});
  if(!ok){const first=$('.err',f);first.previousElementSibling.focus()}
  return ok;
}

function view(id){
  const p=byId(id),c=CATEGORIES.find(c=>c.id===p.cat);
  modal(`<button class="ib x" data-close aria-label="Close"><svg class="i"><use href="#x"/></svg></button><div class="pview"><img src="${p.img}" alt="${esc(p.name)}"><div>
  <span class="eyebrow">${c.name}</span><h2 style="font-size:26px">${esc(p.name)}</h2><p style="color:var(--muted);margin:4px 0 10px">${p.size}</p>
  <div class="price" style="font-size:22px">${rs(p.price)}${p.mrp?`<s>${rs(p.mrp)}</s>`:''}</div><p style="margin:12px 0 18px">${p.desc}</p>
  <div style="display:grid;gap:8px"><button class="btn add" data-add="${p.id}">Add to Cart</button><button class="btn wa" data-waitem="${p.id}">${WA_ICON} Order on WhatsApp</button></div>
  <p class="formnote" style="text-align:left">Want it every month? Add to cart and choose “Monthly subscription” at checkout to save ${SUB_DISCOUNT}%.</p></div></div>`);
}
function search(){
  modal(`<button class="ib x" data-close aria-label="Close"><svg class="i"><use href="#x"/></svg></button><h2>Search products</h2><input class="field" id="q" placeholder="Try ragi, health mix, salad, nuts" aria-label="Search products"><div id="res"></div>`);
  const run=()=>{const v=$('#q').value.trim().toLowerCase();const r=PRODUCTS.filter(p=>(p.name+' '+p.desc).toLowerCase().includes(v));
   $('#res').innerHTML=r.length?r.map(p=>`<div class="hit"><img src="${p.img}" alt=""><span><b>${esc(p.name)}</b><br>${rs(p.price)} · ${p.size}</span><button class="btn add" data-add="${p.id}">Add</button></div>`).join(''):'<p class="empty">No products match. Try another word.</p>'};
  $('#q').oninput=run;run();
}

/* ---------- global clicks ---------- */
document.addEventListener('click',e=>{
  const t=e.target.closest('button,a,[data-view]');if(!t)return;const d=t.dataset;
  if('close' in d){close();opener?.focus()}
  else if(d.open){renderCart();open(d.open)}
  else if(d.add!==undefined)add(d.add,t);
  else if(d.q!==undefined){cart[d.q]+=+d.d;if(cart[d.q]<=0)delete cart[d.q];renderCart()}
  else if(d.view)view(d.view);
  else if(d.waitem){const p=byId(d.waitem);openWA(`Hi Naranza Groups, I'd like to order:\n*${p.name}* (${p.size}) – ${rs(p.price)}\nQuantity: 1\n\nPlease share delivery details.`)}
  else if(d.plan)planForm(d.plan);
  else if(d.act==='search')search();
  else if(d.act==='checkout')checkout();
  else if(d.act==='wa')openWA(d.msg||'Hi Naranza Groups, I have a question about your healthy foods.');
});
$('#scrim').onclick=close;
addEventListener('keydown',e=>{if(e.key==='Escape'){close();opener?.focus()}});

/* contact form */
const cf=$('#contactForm');
if(cf)cf.onsubmit=e=>{e.preventDefault();if(!valid(cf))return;const d=fdata(cf);
  openWA(`📩 *Website Enquiry – Naranza Groups*\n\nName: ${d.name}\nMobile: ${d.phone}${d.email?`\nEmail: ${d.email}`:''}\nCity: ${d.city||'-'}\nInterested in: ${d.topic}\n\nMessage:\n${d.message}`);
  cf.reset();toast('Opening WhatsApp… please press Send');};

/* footer newsletter → WhatsApp offers list */
const nl=$('#nl');
if(nl)nl.onsubmit=e=>{e.preventDefault();const v=$('#nlPhone').value.trim();if(v.replace(/\D/g,'').length<10){toast('Please enter a valid mobile number');return}
  openWA(`Hi Naranza Groups, please add me to your offers & healthy recipes list.\nMy number: ${v}`);nl.reset()};

/* header, reveal */
const hdr=$('#hdr');addEventListener('scroll',()=>hdr.classList.toggle('scrolled',scrollY>20),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.1});
function observe(){$$('.rv:not(.in)').forEach(el=>io.observe(el))}

/* init */
renderTray('#tray',true);renderRail('#rail');renderPlans('#plans');initShop();renderCart();observe();
$$('#year').forEach(y=>y.textContent=new Date().getFullYear());
