{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=JSON.parse($('#data').textContent);let rev=+$('#data').dataset.rev,isOwner='owner'in $('#data').dataset;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const en=s=>String(s??'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const num=s=>{const v=parseFloat(en(s).replace('٫','.').replace(/[^\d.]/g,''));return v>=0?v:null};
const egp=n=>ar(n)+' جنيه';
const src=i=>i;
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const TBD='السعر يتأكد على واتساب';
const WA='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
const BAG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M5 8h14l1 12H4zM8.5 10.5V7a3.5 3.5 0 0 1 7 0v3.5"/></svg>';

/* drawings for products that have no photo yet */
const draw=p=>{
 const c=/^#[0-9a-f]{6}$/i.test(p.c||'')?p.c:'#8a6153',f=(b,v='0 0 200 250')=>`<svg viewBox="${v}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="رسم توضيحي لـ ${esc(p.n)}"><rect x="-200" width="800" height="600" fill="${c}26"/>${b}</svg>`;
 const pen=(x,h,k,t)=>`<g transform="translate(${x} ${250-h})"><path d="${t}" fill="${k}"/></g>`;
 const five=['#d9574a','#e0a800','#4c9a63','#3d74b8','#8b5cc0'];
 if(p.ic=='book')return f(`<rect x="50" y="52" width="104" height="146" rx="5" fill="#fff"/><rect x="44" y="46" width="104" height="146" rx="5" fill="${c}"/><rect x="54" y="56" width="84" height="126" rx="3" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.5"/><path d="M96 84l9 9h13v13l9 9-9 9v13h-13l-9 9-9-9H74v-13l-9-9 9-9V93h13z" fill="#fff" fill-opacity=".9"/>`);
 if(p.ic=='ring')return f(`<ellipse cx="100" cy="150" rx="46" ry="42" fill="none" stroke="${c}" stroke-width="13"/><rect x="62" y="74" width="76" height="52" rx="17" fill="${c}"/><rect x="73" y="84" width="38" height="24" rx="5" fill="#fff"/><text x="92" y="102" font-size="17" text-anchor="middle" fill="${c}" font-family="sans-serif">٣٣</text><circle cx="124" cy="97" r="7" fill="#fff"/>`);
 if(p.ic=='marker')return f(['#ffd400','#7ad14f','#ff7fb0','#4fc3e8'].map((k,j)=>pen(28+j*38,170-j%2*16,k,'M0 60q0-10 8-14V28l14-8v26q8 4 8 14v200H0z')).join(''));
 if(p.ic=='pens')return f(five.map((k,j)=>pen(24+j*32,170-j%2*18,k,'M0 40q0-6 5-9l3-19q4-5 8 0l3 19q5 3 5 9v220H0z')).join(''));
 if(p.ic=='pencils')return f(five.map((k,j)=>pen(24+j*32,176-j%2*18,k,'M0 38L12 0l12 38v220H0z')+pen(24+j*32,176-j%2*18,'#f3dcb8','M4 26L12 0l8 26q-8 8-16 0z')).join(''));
 if(p.ic=='color')return f(`<rect x="42" y="46" width="116" height="152" rx="6" fill="#fff" stroke="${c}" stroke-width="4"/><circle cx="128" cy="78" r="12" fill="#ffd66b" stroke="${c}" stroke-width="3"/><path d="M62 172v-40l34-28 34 28v40zM86 172v-24h20v24" fill="none" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><path d="M62 132l34-28 34 28z" fill="${c}"/>`);
 if(p.ic=='sizes'){let x=352;return `<svg viewBox="0 0 360 250" role="img" aria-label="مقارنة المقاسات الأربعة">${[[10,15],[15,20],[20,30],[30,40]].map(([w,h])=>{const W=w*4.1,H=h*4.1;x-=W;const o=`<g><rect x="${x}" y="${204-H}" width="${W}" height="${H}" rx="3" fill="#fff"/><rect x="${x+4}" y="${208-H}" width="${W-8}" height="${H-8}" rx="2" fill="none" stroke="#8a6153" stroke-opacity=".5"/><path d="M${x+W*.26} ${204-H*.62}h${W*.48}M${x+W*.2} ${204-H*.48}h${W*.6}M${x+W*.26} ${204-H*.34}h${W*.48}" stroke="#8a6153" stroke-width="2"/><text x="${x+W/2}" y="230" text-anchor="middle" fill="#fff" font-size="14" font-family="Readex Pro,Tahoma">${ar(w)}×${ar(h)}</text></g>`;x-=14;return o}).join('')}<path d="M0 205h360" stroke="#fff" stroke-opacity=".5" stroke-width="2"/></svg>`}
 return f(`<image href="${esc(src(D.logo[1]))}" x="50" y="70" width="100" height="110" opacity=".55"/>`)};
const pic=(p,i,eager)=>i?`<img src="${esc(src(i))}" alt="${esc(p.n)}" ${eager?'':'loading="lazy"'} decoding="async">`:draw(p);

/* prices */
const item=id=>D.items.find(p=>p.id==id),live=p=>p&&!p.off;
const unit=(p,sel)=>{let v=p.p;(p.o||[]).forEach((o,j)=>{const c=o.v[sel?.[j]??0];if(c?.p!=null)v=c.p});return v??null};
const label=p=>{let ps=[p.p];(p.o||[]).forEach(o=>{const q=o.v.map(c=>c.p).filter(x=>x!=null);if(q.length)ps=q});ps=ps.filter(x=>x!=null);
 return ps.length?`<div class="pr">${new Set(ps).size>1?'<small>من</small> ':''}${ar(Math.min(...ps))} <small>جنيه</small></div>`:`<div class="pr tbd">${TBD}</div>`};
const offer=p=>p.b?{k:'p'+p.id,...p.b,n:p.n}:(x=>x?.b?{k:'s'+x.id,...x.b,n:x.n}:null)(D.secs.find(x=>x.id==p.s));
const clean=c=>(Array.isArray(c)?c:[]).filter(l=>live(item(l.id))&&l.q>0&&(l.s||[]).length==(item(l.id).o||[]).length&&(item(l.id).o||[]).every((o,j)=>o.v[l.s[j]]));
const bill=()=>{let sum=0,tbd=0,save=0;const g={},tips=[];
 cart.forEach(l=>{const p=item(l.id),u=unit(p,l.s);if(u==null){tbd++;return}sum+=u*l.q;const o=offer(p);if(o){g[o.k]??={o,u:[]};for(let i=0;i<l.q;i++)g[o.k].u.push(u)}});
 Object.values(g).forEach(({o,u})=>{u.sort((a,b)=>b-a);const cost=a=>{let t=0;for(let i=0;i<a.length;i+=o.q){const s=a.slice(i,i+o.q),n=s.reduce((x,y)=>x+y,0);t+=s.length==o.q?Math.min(n,o.p):n}return t};
  const now=cost(u);save+=u.reduce((x,y)=>x+y,0)-now;
  if(u.length%o.q==o.q-1){const more=cost([...u,u[u.length-1]])-now;if(more<u[u.length-1])tips.push(more>0?`ضيف قطعة كمان من «${o.n}» بـ${egp(more)} بس.`:more<0?`ضيف قطعة كمان من «${o.n}» والحساب يقل ${egp(-more)}.`:`ضيف قطعة كمان من «${o.n}» من غير ما الحساب يزيد.`)}});
 return{sum,save,total:sum-save,tbd,tips,n:cart.reduce((a,l)=>a+l.q,0)}};
const chosen=(p,s)=>(p.o||[]).map((o,j)=>`${o.n}: ${o.v[s[j]].l}`).join('، ');

let cart=clean(store.get('dn-cart')),form=store.get('dn-form')||{},sent=false;
const put=(id,s,n)=>{sent=false;const k=JSON.stringify(s);let l=cart.find(l=>l.id==id&&JSON.stringify(l.s)==k);if(!l&&n>0)cart.push(l={id,s,q:0});if(l){l.q+=n;if(l.q<1)cart=cart.filter(x=>x!=l)}store.set('dn-cart',cart);sync()};
let tt;const toast=t=>{let e=$('.toast');if(!e){e=document.createElement('div');e.className='toast';e.setAttribute('role','status')}($$('dialog[open]').pop()||document.body).append(e);e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>e.hidden=true,2600)};

/* shop */
const buy=p=>{if(p.off)return'<button class="add" disabled>غير متاح الآن</button>';if(p.o?.length)return`<button class="add" data-open="${esc(p.id)}">اختار وأضف</button>`;const l=cart.find(l=>l.id==p.id);return l?`<div class="step"><button data-less="${esc(p.id)}" aria-label="أقل">−</button><b>${ar(l.q)}</b><button data-more="${esc(p.id)}" aria-label="أكتر">+</button></div>`:`<button class="add" data-more="${esc(p.id)}" data-first="1">أضف للسلة</button>`};
const card=p=>`<article class="card"><button class="pic" data-open="${esc(p.id)}" aria-label="تفاصيل ${esc(p.n)}">${pic(p,p.i[0])}${p.i.length?p.t?`<i>${esc(p.t)}</i>`:'':'<i>رسم توضيحي</i>'}</button><h3>${esc(p.n)}</h3><p>${esc(p.d)}</p>${label(p)}${p.b?`<div class="bn">${ar(p.b.q)} بـ${egp(p.b.p)}</div>`:''}<div class="buy" data-buy="${esc(p.id)}">${buy(p)}</div></article>`;
const tone=s=>['wine','brand','blush'].includes(s.tone)?s.tone:'';
const secs=()=>D.secs.map(s=>[s,D.items.filter(p=>p.s==s.id&&live(p))]).filter(x=>x[1].length);
const section=([s,ps])=>{const dark=/wine|brand/.test(tone(s));
 if(dark&&ps.length==1)return`<section id="s-${esc(s.id)}" class="solo ${tone(s)}"><div class="w" data-pk="${esc(ps[0].id)}"></div></section>`;
 return`<section id="s-${esc(s.id)}" class="${dark?'blush':tone(s)}"><div class="w"><div class="sh"><div><h2>${esc(s.n)}</h2><p>${esc(s.d)}</p></div>${s.b?`<div class="deal">أي ${ar(s.b.q)} بـ${egp(s.b.p)}</div>`:''}</div><div class="grid" style="--n:${{3:3,5:5,6:3,9:3}[ps.length]||4}">${ps.map(card).join('')}</div></div></section>`};
const shelf=(a,k0)=>a.length?`<div class="shelf">${a.map(([i,id],k)=>`<button data-open="${esc(id)}" style="--k:${k+k0}" aria-label="${esc(item(id).n)}">${pic(item(id),i,1)}</button>`).join('')}</div>`:'';
const paint=()=>{const S=secs(),sh=D.shelf.filter(x=>live(item(x[1])));
 $('#root').innerHTML=`<div class="own" id="own" hidden></div>
<header class="top"><div class="w"><a class="logo" href="#top" aria-label="ذات النقاب"><img src="${esc(src(D.logo[1]))}" alt="ذات النقاب" width="43" height="52"></a><button class="cartb" data-cart>${BAG}<span>السلة</span><b data-n>٠</b></button></div>
<nav aria-label="الأقسام"><div class="w">${S.map(([s])=>`<a href="#s-${esc(s.id)}">${esc(s.n)}</a>`).join('')}</div></nav></header>
<main id="top"><div class="hero"><div class="w"><div><h1>${esc(D.title)}</h1><p>${esc(D.sub)}</p>${S[0]?`<a class="btn" href="#s-${esc(S[0][0].id)}">شوف المنتجات</a>`:''}</div>${sh.length?`<div>${shelf(sh.slice(0,5),0)}${shelf(sh.slice(5),5)}</div>`:''}</div></div>
${S.map(section).join('')}
<section class="how"><div class="w"><div class="sh"><h2>إزاي تطلب؟</h2></div><ol><li><div><b>اختار منتجاتك</b>ضيف اللي يعجبك للسلة وحدد المقاس أو اللون.</div></li><li><div><b>اكتب بياناتك</b>الاسم ورقم الموبايل والعنوان.</div></li><li><div><b>ابعت على واتساب</b>هتفتح لك رسالة جاهزة بالطلب، دوس إرسال وبنأكد معاك.</div></li></ol></div></section></main>
<footer><div class="w"><img src="${esc(src(D.logo[0]))}" alt="ذات النقاب" loading="lazy" width="85" height="104"><div><p>للاستفسار والطلب على واتساب</p><p><a href="https://wa.me/${esc(D.phone)}" target="_blank" rel="noopener" dir="ltr">${esc(D.phone.replace(/^20/,'0'))}</a></p></div></div></footer>
<button class="bar" data-cart hidden><span data-bn></span><span>عرض السلة</span></button>
<dialog id="prod" aria-label="تفاصيل المنتج"></dialog><dialog id="cart" aria-label="السلة"></dialog><dialog id="adm" aria-label="تعديل المتجر"></dialog>`;
 $$('[data-pk]').forEach(e=>picker(e,item(e.dataset.pk)));
 $$('dialog').forEach(d=>{d.addEventListener('close',()=>document.body.classList.toggle('lock',!!$('dialog[open]')));d.addEventListener('click',e=>{if(e.target==d&&d.id!='adm')d.close()})});
 const links=$$('nav a');
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.hash=='#'+e.target.id;a.classList.toggle('on',on);if(on){const n=$('nav');n.scrollTo({left:n.scrollLeft+a.getBoundingClientRect().left-n.clientWidth/2+a.offsetWidth/2,behavior:'smooth'})}})}),{rootMargin:'-35% 0px -60%'});
 $$('section[id]').forEach(s=>io.observe(s));sync()};
const show=d=>{if(!d.open)d.showModal();document.body.classList.add('lock');d.scrollTop=0};

const picker=(root,p,done)=>{const s=(p.o||[]).map(()=>0);let im=(p.o||[]).flatMap(o=>o.v[0].i||[])[0]||p.i[0];
 const go=()=>{const u=unit(p,s);root.innerHTML=`<div class="pk"><div><div class="big">${pic(p,im,1)}</div>${p.i.length>1?`<div class="th">${p.i.map((i,k)=>`<button data-im="${k}" aria-pressed="${i==im}" aria-label="صورة ${ar(k+1)}">${pic(p,i)}</button>`).join('')}</div>`:''}</div>
<div><h2>${esc(p.n)}</h2><p class="ds">${esc(p.d)}</p>${(p.o||[]).map((o,j)=>`<fieldset><legend>${esc(o.n)}</legend><div class="ops">${o.v.map((v,k)=>`<button data-o="${j}" data-v="${k}" aria-pressed="${s[j]==k}"><bdi>${esc(v.l)}</bdi>${v.p!=null?`<small>${egp(v.p)}</small>`:''}</button>`).join('')}</div></fieldset>`).join('')}
<div class="go">${u!=null?`<div class="pr">${ar(u)} <small>جنيه</small></div>`:`<div class="pr tbd">${TBD}</div>`}<button class="btn" data-put ${p.off?'disabled':''}>${p.off?'غير متاح الآن':'أضف للسلة'}</button>${p.w?`<a class="btn line" target="_blank" rel="noopener" href="https://wa.me/${esc(D.phone)}?text=${encodeURIComponent('السلام عليكم، عايز أعرف أسعار الجملة والتوزيعات لـ '+p.n)}">${WA}اسأل عن سعر الجملة</a>`:''}</div></div></div>`};
 root.onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.im)im=p.i[b.dataset.im];
  else if(b.dataset.o){s[b.dataset.o]=+b.dataset.v;im=p.o[b.dataset.o].v[b.dataset.v].i||im}
  else if('put'in b.dataset){put(p.id,[...s],1);done?.();toast('اتضاف للسلة');return}else return;
  const q=b.dataset.im?`[data-im="${b.dataset.im}"]`:`[data-o="${b.dataset.o}"][data-v="${b.dataset.v}"]`,x=$('.th',root)?.scrollLeft;go();if(x)$('.th',root).scrollLeft=x;$(q,root)?.focus({preventScroll:true})};
 go()};
const openP=id=>{const p=item(id),d=$('#prod');if(!p)return;d.innerHTML=`<div class="dh"><span>${esc(D.secs.find(s=>s.id==p.s)?.n)}</span><button class="x" data-x aria-label="إغلاق">×</button></div><div class="db"></div>`;picker($('.db',d),p,()=>d.close());show(d)};

/* cart */
const GOV=['القاهرة','الجيزة','الإسكندرية','القليوبية','الشرقية','الدقهلية','الغربية','المنوفية','البحيرة','كفر الشيخ','دمياط','بورسعيد','الإسماعيلية','السويس','الفيوم','بني سويف','المنيا','أسيوط','سوهاج','قنا','الأقصر','أسوان','البحر الأحمر','الوادي الجديد','مطروح','شمال سيناء','جنوب سيناء'];
const message=()=>{const b=bill();return['السلام عليكم، ده طلب جديد من موقع ذات النقاب','','*الطلب*',...cart.map((l,i)=>{const p=item(l.id),u=unit(p,l.s),c=chosen(p,l.s);return`${ar(i+1)}. ${p.n}${c?` (${c})`:''}\n   العدد: ${ar(l.q)} | ${u==null?'السعر يتأكد':egp(u*l.q)}`}),'',
 ...(b.save?[`خصم العروض: ${egp(b.save)}`]:[]),`*الإجمالي: ${egp(b.total)}*${b.tbd?' + المنتجات اللي سعرها يتأكد':''}`,'(من غير مصاريف الشحن)','','*البيانات*',`الاسم: ${form.name}`,`الموبايل: ${en(form.tel)}`,`المحافظة: ${form.gov}`,`العنوان: ${form.addr}`,...(form.note?.trim()?[`ملاحظات: ${form.note}`]:[])].join('\n')};
const sums=()=>{const b=bill();return`${b.tips.map(t=>`<div class="tip">${esc(t)}</div>`).join('')}<div class="sum">${b.save?`<div><span>قبل العروض</span><span>${egp(b.sum)}</span></div><div><span>خصم العروض</span><span>− ${egp(b.save)}</span></div>`:''}<div class="tot"><span>الإجمالي</span><span>${egp(b.total)}</span></div>${b.tbd?`<div class="note">فيه منتجات سعرها هيتأكد معاك على واتساب، ومش محسوبة هنا.</div>`:''}<div class="note">مصاريف الشحن بتتحدد على واتساب.</div></div>`};
const lines=()=>cart.map((l,k)=>{const p=item(l.id),u=unit(p,l.s),i=(p.o||[]).map((o,j)=>o.v[l.s[j]].i).find(Boolean)||p.i[0];return`<div class="ln"><div class="pic">${pic(p,i)}</div><div><h3>${esc(p.n)}</h3>${p.o?.length?`<p>${esc(chosen(p,l.s))}</p>`:''}<p>${u==null?TBD:egp(u*l.q)}</p></div><div class="step"><button data-lk="${k}" data-by="-1" aria-label="أقل">−</button><b>${ar(l.q)}</b><button data-lk="${k}" data-by="1" aria-label="أكتر">+</button></div></div>`}).join('');
const F=(id,t,h)=>`<label for="f-${id}">${t}${h}<span class="err" id="e-${id}" hidden></span></label>`;
const openC=()=>{const d=$('#cart');d.innerHTML=`<div class="dh"><h2>السلة</h2><button class="x" data-x aria-label="إغلاق">×</button></div><div class="db" id="cb"></div>`;cartBody();show(d)};
const cartBody=()=>{const r=$('#cb');if(!r)return;
 if(!cart.length){r.innerHTML=`<div class="empty"><p>السلة فاضية. اختار منتج وهتلاقيه هنا.</p><button class="btn" data-x>شوف المنتجات</button></div>`;return}
 r.innerHTML=`<div id="cl">${lines()}</div><div id="cs">${sums()}</div>
<form class="fm" id="fm" novalidate><h3>بيانات التوصيل</h3>
${F('name','الاسم','<input id="f-name" autocomplete="name">')}
${F('tel','رقم الموبايل','<input id="f-tel" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="01xxxxxxxxx">')}
${F('gov','المحافظة',`<select id="f-gov"><option value="">اختار المحافظة</option>${GOV.map(g=>`<option>${g}</option>`).join('')}</select>`)}
${F('addr','العنوان بالتفصيل','<textarea id="f-addr" autocomplete="street-address"></textarea>')}
${F('note','ملاحظات (اختياري)','<textarea id="f-note"></textarea>')}</form>
<div class="end"><a class="btn wa" id="send" target="_blank" rel="noopener" href="#">${WA}ابعت الطلب على واتساب</a><div id="sent"></div></div>`;
 Object.keys(form).forEach(k=>{const e=$('#f-'+k);if(e)e.value=form[k]});link()};
const okTel=t=>/^(\+?20|0020)?0?1[0125]\d{8}$/.test(en(t).replace(/[\s-]/g,''));
const link=()=>{const a=$('#send');if(a)a.href=`https://wa.me/${D.phone}?text=${encodeURIComponent(message())}`};
const check=()=>{const bad={name:!form.name?.trim()&&'اكتب الاسم.',tel:!okTel(form.tel||'')&&'اكتب رقم موبايل مصري من ١١ رقم.',gov:!form.gov&&'اختار المحافظة.',addr:!form.addr?.trim()&&'اكتب العنوان.'};let first;
 for(const k in bad){const i=$('#f-'+k),e=$('#e-'+k);i.setAttribute('aria-invalid',!!bad[k]);i.setAttribute('aria-describedby',e.id);e.hidden=!bad[k];e.textContent=bad[k]||'';if(bad[k])first??=i}first?.focus();return!first};
const sync=()=>{const b=bill();$$('[data-n]').forEach(e=>e.textContent=ar(b.n));const bar=$('.bar');if(bar){bar.hidden=!b.n;$('[data-bn]').textContent=`${ar(b.n)} في السلة، ${b.total?egp(b.total):'السعر يتأكد'}`}
 $$('[data-buy]').forEach(e=>{const p=item(e.dataset.buy);if(p)e.innerHTML=buy(p)});
 if($('#cart')?.open){if(!cart.length||!$('#cl'))cartBody();else{$('#cl').innerHTML=lines();$('#cs').innerHTML=sums();if(!sent)$('#sent').innerHTML='';link()}}};

document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const t=b.dataset;
 if('x'in t)b.closest('dialog').close();
 else if('cart'in t)openC();
 else if(t.open)openP(t.open);
 else if(t.more||t.less){const id=t.more||t.less;put(id,[],t.more?1:-1);($(`[data-buy="${CSS_(id)}"] ${t.more?'[data-more]':'[data-less],[data-buy="'+CSS_(id)+'"] [data-more]'}`))?.focus({preventScroll:true});if(t.first)toast('اتضاف للسلة')}
 else if(t.lk){const l=cart[t.lk];if(l){put(l.id,l.s,+t.by);$(`[data-lk="${t.lk}"][data-by="${t.by}"]`)?.focus({preventScroll:true})}}
 else if(b.id=='send'){if(!check()){e.preventDefault();return}link();sent=true;$('#sent').innerHTML=`<div class="sent"><span>لو واتساب فتح، دوس إرسال علشان الطلب يوصل. لو ما فتحش، انسخ الرسالة وابعتها على <span dir="ltr">${esc(D.phone.replace(/^20/,'0'))}</span></span><button class="btn line" id="copy">نسخ الرسالة</button><button class="btn line" id="clr">بعتها، فضّي السلة</button></div>`}
 else if(b.id=='copy')navigator.clipboard.writeText(message()).then(()=>toast('الرسالة اتنسخت'),()=>toast('النسخ مش متاح هنا'));
 else if(b.id=='clr'){cart=[];sent=false;store.set('dn-cart',cart);sync();$('#cart').close();toast('شكرًا لطلبك')}});
const CSS_=s=>window.CSS.escape(s);
document.addEventListener('input',e=>{const m=/^f-(\w+)$/.exec(e.target.id);if(!m)return;form[m[1]]=e.target.value;store.set('dn-form',form);e.target.removeAttribute('aria-invalid');const x=$('#e-'+m[1]);if(x)x.hidden=true;link()});
document.addEventListener('submit',e=>e.preventDefault());

/* owner: the server only accepts changes from someone who has signed in with the password */
let N=null,busy=false,base=JSON.stringify(D);
const dirty=()=>N&&JSON.stringify(N)!=base,keep=()=>store.set('dn-draft',dirty()?{base,d:N}:null);
const api=async(path,o={})=>{const r=await fetch('/api/'+path,{method:'POST',...o,headers:{'x-store':'1',...o.headers}}).catch(()=>null);const j=await r?.json().catch(()=>null);if(!r?.ok)throw{code:r?.status||0,...j};return j};
/* two people can edit: keep what the other one saved, and put this person's own changes on top */
const merge=(b,mine,theirs)=>{const s=JSON.stringify,out={...theirs};
 for(const k in mine)if(!['items','secs'].includes(k)&&s(mine[k])!=s(b[k]))out[k]=mine[k];
 for(const k of['secs','items']){const at=(l,id)=>l.find(x=>x.id==id);
  out[k]=theirs[k].filter(t=>at(mine[k],t.id)||!at(b[k],t.id)).map(t=>{const m=at(mine[k],t.id),o=at(b[k],t.id);return m&&s(m)!=s(o)?m:t});
  mine[k].forEach(m=>{const o=at(b[k],m.id);if(!at(theirs[k],m.id)&&(!o||s(o)!=s(m)))out[k].push(m)})}
 out.items.forEach(p=>{if(!out.secs.some(x=>x.id==p.s))out.secs.push(mine.secs.concat(b.secs).find(x=>x.id==p.s))});return out};
const adopt=(d,r)=>{for(const k in D)delete D[k];Object.assign(D,JSON.parse(JSON.stringify(d)));base=JSON.stringify(D);N=JSON.parse(base);rev=r;cart=clean(cart);store.set('dn-draft',null)};
const owner=()=>{if(!isOwner){if(location.pathname=='/admin')login();return}
 if(!N){const s=store.get('dn-draft');N=JSON.parse(base);if(s?.d)N=s.base==base?s.d:merge(JSON.parse(s.base),s.d,N)}
 const o=$('#own');o.hidden=false;o.innerHTML=`<div class="w"><button class="mini" id="aout">خروج</button><button class="btn" id="aopen">تعديل المتجر</button></div>`;
 $('#aopen').onclick=()=>{admin();show($('#adm'))};
 $('#aout').onclick=()=>api('logout').finally(()=>location.href='/')};
const login=()=>{const d=$('#adm');d.innerHTML=head('دخول إدارة المتجر')+`<form class="db ed" id="lg"><label>الباسورد<input id="l-p" type="password" autocomplete="current-password" required></label><span class="err" id="l-e" role="alert" hidden></span><button class="btn">دخول</button></form>`;show(d);$('#l-p').focus();
 $('#lg').onsubmit=async e=>{e.preventDefault();const b=$('#lg .btn'),x=$('#l-e');b.disabled=true;x.hidden=true;
  try{await api('login',{body:JSON.stringify({password:$('#l-p').value})});location.reload()}
  catch(e){x.textContent={401:'الباسورد غلط.',429:'محاولات كتير. استنى دقيقة وجرّب تاني.',503:'الباسورد لسه ما اتحددش على السيرفر، أو أقصر من ٨ حروف.'}[e.code]||'مفيش اتصال. جرّب تاني.';x.hidden=false;b.disabled=false}}};
const uid=()=>'x'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const head=(t,back)=>`<div class="dh"><h2>${t}</h2>${back?'<button class="mini" id="bk">رجوع</button>':'<button class="x" data-x aria-label="إغلاق">×</button>'}</div>`;
const saveBar=()=>{const b=$('#pub');if(b){const d=dirty();b.disabled=!d||busy;b.style.opacity=d?1:.5;b.textContent=busy?'جاري الحفظ…':d?'حفظ ونشر التعديلات':'مفيش تعديلات جديدة';$('#undo').hidden=!d}};
const varies=p=>(p.o||[]).some(o=>o.v.some(v=>v.p!=null));
const admin=top=>{const d=$('#adm');d.innerHTML=head('تعديل المتجر')+`<div class="db"><button class="btn" id="new" style="width:100%">إضافة منتج جديد</button>
${N.secs.map(s=>{const ps=N.items.filter(p=>p.s==s.id);return ps.length||s.id?`<div class="ash"><h3>${esc(s.n)}</h3><button class="mini" data-sec="${esc(s.id)}">تعديل القسم</button></div>${ps.map(p=>`<div class="row"><div class="pic">${pic(p,p.i[0])}</div><div class="nm ${p.off?'off':''}"><b>${esc(p.n)}</b><small>${p.off?'مخفي':varies(p)?'السعر حسب الاختيار':'السعر بالجنيه'}</small></div>${varies(p)?'':`<input inputmode="decimal" id="pr-${esc(p.id)}" data-pr="${esc(p.id)}" value="${p.p??''}" placeholder="بدون" aria-label="سعر ${esc(p.n)}">`}<button class="mini" data-ed="${esc(p.id)}">تعديل</button></div>`).join('')}`:''}).join('')}
<div class="ash"><h3>بيانات الموقع</h3></div><div class="ed" style="margin-top:10px"><label>رقم واتساب الطلبات<input id="g-phone" inputmode="tel" dir="ltr" value="${esc(N.phone.replace(/^20/,'0'))}"></label><label>العنوان الكبير<input id="g-title" value="${esc(N.title)}"></label><label>السطر اللي تحته<input id="g-sub" value="${esc(N.sub)}"></label></div>
<div class="end"><button class="btn" id="pub"></button><button class="mini" id="undo" style="width:100%;margin-top:8px">إلغاء كل التعديلات</button></div></div>`;saveBar();
 if(top!=null)d.scrollTop=top;
 $('#new').onclick=()=>edit(null);
 $('#undo').onclick=e=>{const b=e.currentTarget;if(!b.dataset.s){b.dataset.s=1;b.textContent='متأكد؟ دوس تاني للإلغاء';return}N=JSON.parse(base);keep();admin()};
 $('#pub').onclick=publish;
 $$('[data-pr]').forEach(i=>i.oninput=()=>{N.items.find(p=>p.id==i.dataset.pr).p=i.value.trim()?num(i.value):null;keep();saveBar()});
 $$('[data-ed]').forEach(b=>b.onclick=()=>edit(b.dataset.ed));
 $$('[data-sec]').forEach(b=>b.onclick=()=>editSec(b.dataset.sec));
 $('#g-phone').oninput=e=>{const v=en(e.target.value).replace(/\D/g,'').replace(/^00/,'').replace(/^0/,'20');if(v.length>9)N.phone=v;keep();saveBar()};
 $('#g-title').oninput=e=>{N.title=e.target.value;keep();saveBar()};$('#g-sub').oninput=e=>{N.sub=e.target.value;keep();saveBar()}};
const publish=async()=>{if(busy||!dirty())return;busy=true;saveBar();
 try{let r;for(let i=0;;i++)try{r=await api('data',{method:'PUT',body:JSON.stringify({rev,data:N})});break}
  catch(e){if(e.code!=409||i>2)throw e;const mine=N,was=JSON.parse(base);adopt(e.data,e.rev);N=merge(was,mine,e.data);keep();if(!dirty()){r={rev};break}}
  busy=false;adopt(N,r.rev);const y=scrollY;document.body.classList.remove('lock');paint();owner();scrollTo(0,y);toast('اتحفظ، والتعديل ظهر على الموقع')}
 catch(e){busy=false;saveBar();toast(e.code==401?'سجّل دخول تاني علشان تحفظ. تعديلاتك محفوظة هنا.':e.code==413?'البيانات كبيرة زيادة. قلّل المنتجات أو الوصف.':'الحفظ ما تمّش، تعديلاتك محفوظة هنا. جرّب تاني.');if(e.code==401)setTimeout(()=>{isOwner=false;login()},1500)}};
const offerF=b=>`<div class="two"><label>عرض: عدد القطع<input id="p-bq" inputmode="numeric" value="${b?.q??''}" placeholder="مثلًا ٣"></label><label>سعرهم مع بعض<input id="p-bp" inputmode="decimal" value="${b?.p??''}" placeholder="مثلًا ١٠٥"></label></div>`;
const readB=()=>{const q=Math.round(num($('#p-bq').value)||0),p=num($('#p-bp').value);return q>1&&p?{q,p}:undefined};
const twice=(b,t,f)=>b.onclick=()=>{if(!b.dataset.s){b.dataset.s=1;b.textContent=t;return}f()};
const editSec=id=>{const s=N.secs.find(s=>s.id==id),d=$('#adm'),top=d.scrollTop,has=N.items.some(p=>p.s==id);
 d.innerHTML=head('تعديل القسم',1)+`<div class="db ed"><label>اسم القسم<input id="p-n" value="${esc(s.n)}"></label><label>الوصف<input id="p-d" value="${esc(s.d)}"></label>${offerF(s.b)}<p class="hint">العرض بيتحسب على أي منتجات من القسم مع بعض. سيبه فاضي لو مفيش عرض.</p><button class="btn" id="ok">تمام</button>${has?'':'<button class="mini red" id="del">حذف القسم</button>'}</div>`;d.scrollTop=0;
 $('#bk').onclick=()=>admin(top);if(!has)twice($('#del'),'متأكد؟ دوس تاني للحذف',()=>{N.secs=N.secs.filter(x=>x!=s);keep();admin(top)});
 $('#ok').onclick=()=>{s.n=$('#p-n').value.trim()||s.n;s.d=$('#p-d').value.trim();s.b=readB();keep();admin(top)}};
const shrink=async f=>{const u=URL.createObjectURL(f);try{const m=new Image();m.src=u;await m.decode();const k=Math.min(1,900/Math.max(m.width,m.height)),c=document.createElement('canvas');c.width=Math.round(m.width*k);c.height=Math.round(m.height*k);const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(m,0,0,c.width,c.height);return await new Promise((r,j)=>c.toBlob(b=>b?r(b):j(),'image/jpeg',.82))}finally{URL.revokeObjectURL(u)}};
const edit=id=>{const d=$('#adm'),top=d.scrollTop,old=N.items.find(p=>p.id==id),p=old?JSON.parse(JSON.stringify(old)):{id:uid(),s:N.secs[0]?.id,n:'',d:'',p:null,i:[]};p.o??=[];
 const read=()=>{p.n=$('#p-n').value.trim();p.d=$('#p-d').value.trim();p.t=$('#p-t').value.trim()||undefined;p.p=$('#p-p').value.trim()?num($('#p-p').value):null;p.b=readB();p.off=$('#p-off').checked||undefined;p.w=$('#p-w').checked||undefined;p.s=$('#p-s').value;p.ns=$('#p-ns').value;
  $$('.og',d).forEach((g,j)=>{p.o[j].n=$('[data-gn]',g).value.trim();$$('.ov',g).forEach((r,k)=>{const v=p.o[j].v[k],x=$$('input',r);v.l=x[0].value.trim();const q=x[1].value.trim()?num(x[1].value):null;q==null?delete v.p:v.p=q})})};
 const go=y=>{d.innerHTML=head(old?'تعديل منتج':'منتج جديد',1)+`<div class="db ed"><div class="phs">${p.i.map((i,k)=>`<div><img src="${esc(src(i))}" alt=""><button data-di="${k}" aria-label="حذف الصورة">×</button></div>`).join('')}<label id="upl"><span>إضافة صورة</span><input type="file" id="p-f" accept="image/*" multiple></label></div>
<label>اسم المنتج<input id="p-n" value="${esc(p.n)}"><span class="err" id="p-e" hidden>اكتب اسم المنتج.</span></label><label>الوصف<textarea id="p-d">${esc(p.d)}</textarea></label>
<div class="two"><label>السعر بالجنيه<input id="p-p" inputmode="decimal" value="${p.p??''}" placeholder="فاضي = يتأكد"></label><label>ملصق على الصورة<input id="p-t" value="${esc(p.t)}" placeholder="مثلًا: معاه قلم"></label></div>
<label>القسم<select id="p-s">${N.secs.map(s=>`<option value="${esc(s.id)}" ${s.id==p.s?'selected':''}>${esc(s.n)}</option>`).join('')}<option value="+" ${p.s=='+'?'selected':''}>قسم جديد…</option></select></label><label id="nsl" ${p.s=='+'?'':'hidden'}>اسم القسم الجديد<input id="p-ns" value="${esc(p.ns)}"></label>
${offerF(p.b)}
<div><b>اختيارات (مقاس، لون، شكل)</b><p class="hint">اكتب سعر جنب الاختيار لو سعره مختلف، أو سيبه فاضي.</p></div>
${p.o.map((o,j)=>`<div class="og"><input data-gn value="${esc(o.n)}" placeholder="اسم الاختيار، مثلًا: المقاس" aria-label="اسم الاختيار">${o.v.map((v,k)=>`<div class="ov"><input value="${esc(v.l)}" placeholder="مثلًا: A5" aria-label="القيمة"><input inputmode="decimal" value="${v.p??''}" placeholder="السعر" aria-label="السعر"><button class="mini red" data-dv="${j},${k}" aria-label="حذف">×</button></div>`).join('')}<button class="mini" data-av="${j}">إضافة قيمة</button></div>`).join('')}
<button class="mini" id="ao">إضافة اختيار</button>
<label class="ck"><input type="checkbox" id="p-off" ${p.off?'checked':''}>إخفاء المنتج مؤقتًا من الموقع</label><label class="ck"><input type="checkbox" id="p-w" ${p.w?'checked':''}>زرار سؤال عن سعر الجملة</label>
<div class="end"><button class="btn" id="ok">${old?'تمام':'إضافة المنتج'}</button>${old?'<button class="mini red" id="del" style="width:100%;margin-top:8px">حذف المنتج</button>':''}</div></div>`;d.scrollTop=y||0;
  const re=f=>()=>{read();f();go(d.scrollTop)};
  $('#bk').onclick=()=>admin(top);
  $('#p-s').onchange=e=>$('#nsl').hidden=e.target.value!='+';
  $('#ao').onclick=re(()=>p.o.push({n:'',v:[{l:''}]}));
  $$('[data-av]').forEach(b=>b.onclick=re(()=>p.o[b.dataset.av].v.push({l:''})));
  $$('[data-dv]').forEach(b=>b.onclick=re(()=>{const[j,k]=b.dataset.dv.split(',');p.o[j].v.splice(k,1);if(!p.o[j].v.length)p.o.splice(j,1)}));
  $$('[data-di]').forEach(b=>b.onclick=re(()=>{const[i]=p.i.splice(b.dataset.di,1);p.o.forEach(o=>o.v.forEach(v=>{if(v.i==i)delete v.i}))}));
  $('#p-f').onchange=async e=>{const fs=[...e.target.files];if(!fs.length)return;$('#upl span').textContent='بترفع…';$('#ok').disabled=true;const got=[];
   for(const f of fs)try{got.push((await api('image',{body:await shrink(f),headers:{'content-type':'image/jpeg'}})).src)}catch{toast('صورة ما اترفعتش، جرّب صورة JPG تانية.')}
   if(!$('#upl'))return;read();p.i.push(...got);go(d.scrollTop)};
  if(old)twice($('#del'),'متأكد؟ دوس تاني للحذف',()=>{N.items=N.items.filter(x=>x!=old);keep();admin(top)});
  $('#ok').onclick=()=>{read();if(!p.n){$('#p-e').hidden=false;$('#p-n').focus();return}
   if(p.s=='+'){const s={id:uid(),n:p.ns?.trim()||'قسم جديد',d:''};N.secs.push(s);p.s=s.id}delete p.ns;
   p.o=p.o.map(o=>({n:o.n||'الاختيار',v:o.v.filter(v=>v.l)})).filter(o=>o.v.length);if(!p.o.length)delete p.o;
   const q=JSON.parse(JSON.stringify(p));if(old)N.items[N.items.indexOf(old)]=q;else N.items.push(q);keep();admin(top)}};
 go()};

paint();owner();
}
