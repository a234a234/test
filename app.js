'use strict';
let products=[
{id:'apple',name:'아삭한 사과',category:'fruit',unit:'1개',price:2000,tag:'DAILY PICK'},
{id:'orange',name:'과즙 가득 오렌지',category:'fruit',unit:'1개',price:1500,tag:'FRESH MOOD'},
{id:'broccoli',name:'초록 브로콜리',category:'vegetable',unit:'1개',price:2500},
{id:'strawberry',name:'새콤달콤 딸기',category:'fruit',unit:'1팩',price:8900},
{id:'avocado',name:'부드러운 아보카도',category:'fruit',unit:'1개',price:3000},
{id:'carrot',name:'흙내음 당근',category:'vegetable',unit:'1개',price:1200},
{id:'tomato',name:'싱그러운 토마토',category:'vegetable',unit:'1팩',price:4200,tag:'TABLE ESSENTIAL'},
{id:'banana',name:'달콤한 바나나',category:'fruit',unit:'1송이',price:4500},
{id:'grape',name:'탱글탱글 포도',category:'fruit',unit:'1팩',price:6500},
{id:'cucumber',name:'아삭아삭 오이',category:'vegetable',unit:'1개',price:1000},
{id:'potato',name:'포슬포슬 감자',category:'vegetable',unit:'1봉',price:3500},
{id:'corn',name:'알알이 옥수수',category:'vegetable',unit:'1개',price:1800}];
const $=s=>document.querySelector(s),money=n=>n.toLocaleString('ko-KR')+'원';
const KEY='plump-market-v1',MAX=99,FREE=30000,FEE=3000;
let cart={},category='all',query='',sort='default',timer,lastFocus;
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('#toast').classList.remove('show'),2800)}
function persist(){try{localStorage.setItem(KEY,JSON.stringify({version:1,cart}));return true}catch{toast('저장에 실패했어요. 새로고침하면 변경사항이 사라질 수 있어요.');return false}}
function load(){try{const data=JSON.parse(localStorage.getItem(KEY));if(data?.version===1&&data.cart&&typeof data.cart==='object')for(const p of products)if(Number.isInteger(data.cart[p.id])&&data.cart[p.id]>0&&data.cart[p.id]<=MAX)cart[p.id]=data.cart[p.id]}catch{toast('저장한 장바구니를 불러오지 못했어요.')}}
function totals(){const items=products.filter(p=>cart[p.id]>0),subtotal=items.reduce((n,p)=>n+p.price*cart[p.id],0),shipping=subtotal>0&&subtotal<FREE?FEE:0;return{items,subtotal,shipping,total:subtotal+shipping,count:items.reduce((n,p)=>n+cart[p.id],0)}}
function renderProducts(){const list=products.filter(p=>(category==='all'||category===p.category)&&p.name.includes(query));if(sort!=='default')list.sort((a,b)=>sort==='low'?a.price-b.price:b.price-a.price);$('#result-count').textContent=`${list.length} ITEMS`;$('#no-results').hidden=Boolean(list.length);$('#products').innerHTML=list.map(p=>`<article class="product"><div class="product-photo-wrap"><img src="assets/${p.id}.jpg" alt="${p.name}" width="500" height="500" loading="lazy">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}<button class="quick-add" data-add="${p.id}" aria-label="${p.name} 장바구니 담기" ${cart[p.id]>=MAX?'disabled':''}>${cart[p.id]>=MAX?'99': '+'}</button></div><div class="product-meta"><span>${p.category==='fruit'?'FRUIT':'VEGETABLE'}</span><span>${p.unit}</span></div><h3>${p.name}</h3><div class="product-bottom"><p class="product-price">${p.price.toLocaleString('ko-KR')}<small>원</small></p><span class="in-bag">${cart[p.id]?`${cart[p.id]}개 담김`:''}</span></div></article>`).join('');document.querySelectorAll('[data-category]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===category)))}
function renderCart(){const t=totals();$('#bag-count').textContent=t.count;$('#cart-items').innerHTML=t.items.length?t.items.map(p=>`<article class="cart-item"><img src="assets/${p.id}.jpg" alt="" width="74" height="86"><div><h3>${p.name}</h3><p class="cart-unit">${p.unit} · ${money(p.price)}</p><div class="cart-row"><div class="quantity"><button data-minus="${p.id}" aria-label="${p.name} 수량 줄이기">−</button><input data-quantity="${p.id}" type="number" inputmode="numeric" min="1" max="99" step="1" value="${cart[p.id]}" aria-label="${p.name} 수량"><button data-add="${p.id}" ${cart[p.id]>=MAX?'disabled':''} aria-label="${p.name} 수량 늘리기">+</button></div><span class="cart-price">${money(p.price*cart[p.id])}</span></div></div><button class="remove" data-remove="${p.id}" aria-label="${p.name} 삭제">×</button></article>`).join(''):'<div class="cart-empty"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M14 22h36l3 34H11l3-34Z"/><path d="M23 25V17a9 9 0 0 1 18 0v8"/></svg><h3>아직 담은 상품이 없어요.</h3><p>마음에 드는 상품의 +를 눌러보세요.</p></div>';$('#subtotal').textContent=money(t.subtotal);$('#shipping').textContent=t.subtotal>=FREE?'무료':money(t.shipping);$('#total').textContent=money(t.total);$('#shipping-note').textContent=t.subtotal>=FREE?'무료배송, 기분 좋은 보너스.':t.subtotal?`${money(FREE-t.subtotal)} 더 담으면 무료배송`:'30,000원 이상 담으면 무료배송';$('#shipping-progress').value=Math.min(t.subtotal,FREE);$('#review-order').disabled=!t.count;$('#clear-cart').disabled=!t.count}
function render(){renderProducts();renderCart()}
function change(id,delta){const p=products.find(p=>p.id===id);if(!p)return;const n=(cart[id]||0)+delta;if(n>MAX){toast('한 상품은 최대 99개까지 담을 수 있어요.');return}if(n<=0)delete cart[id];else cart[id]=n;const ok=persist();render();if(ok)toast(delta>0?`${p.name}, 좋은 선택이에요.`:'수량을 변경했어요.')}
function openCart(){lastFocus=document.activeElement;$('#cart-dialog').showModal();document.body.classList.add('dialog-open')}
$('#open-cart').onclick=openCart;$('#close-cart').onclick=()=>$('#cart-dialog').close();
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.category){category=b.dataset.category;renderProducts()}else if(b.dataset.add)change(b.dataset.add,1);else if(b.dataset.minus)change(b.dataset.minus,-1);else if(b.dataset.remove){delete cart[b.dataset.remove];const ok=persist();render();if(ok)toast('상품을 꺼냈어요.')}});
document.addEventListener('change',e=>{const input=e.target,id=input.dataset.quantity;if(!id||!products.some(p=>p.id===id))return;const n=Number(input.value);if(!input.value.trim()||!Number.isInteger(n)||n<1||n>MAX){input.value=cart[id];toast('수량은 1~99 사이의 정수로 입력해주세요.');return}cart[id]=n;persist();render()});
$('#search').oninput=e=>{query=e.target.value.trim();renderProducts()};$('#sort').onchange=e=>{sort=e.target.value;renderProducts()};$('#reset-search').onclick=()=>{query='';category='all';$('#search').value='';renderProducts()};$('#clear-cart').onclick=()=>{if(!confirm('장바구니를 모두 비울까요?'))return;cart={};persist();render()};
$('#review-order').onclick=()=>{const t=totals();if(!t.count)return;$('#order-items').innerHTML=t.items.map(p=>`<div><span><img src="assets/${p.id}.jpg" alt="">${p.name} × ${cart[p.id]}</span><b>${money(p.price*cart[p.id])}</b></div>`).join('')+`<div><span>배송비</span><b>${money(t.shipping)}</b></div><div><strong>합계</strong><strong>${money(t.total)}</strong></div>`;$('#cart-dialog').close();$('#order-dialog').showModal();document.body.classList.add('dialog-open')};$('#close-order').onclick=()=>$('#order-dialog').close();$('#back-cart').onclick=()=>{$('#order-dialog').close();openCart()};
for(const dialog of [$('#cart-dialog'),$('#order-dialog')]){dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))document.body.classList.remove('dialog-open');if(dialog.id==='cart-dialog')lastFocus?.focus()});dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()})}
load();render();
loadCatalog();

async function loadCatalog(){
 const config=window.PLUMP_CONFIG;if(!config)return;
 const controller=new AbortController();const timeout=setTimeout(()=>controller.abort(),10000);
 try{
  const response=await fetch(config.supabaseUrl+'/rest/v1/products?select=id,name,category,unit,price,tag,position&order=position.asc',{headers:{apikey:config.supabasePublishableKey},signal:controller.signal});
  if(!response.ok)throw new Error('Catalog '+response.status);
  const data=await response.json();
  const escape=value=>value.replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  if(!Array.isArray(data)||!data.every(p=>p&&typeof p.id==='string'&&/^[a-z-]+$/.test(p.id)&&typeof p.name==='string'&&p.name.length<=120&&['fruit','vegetable'].includes(p.category)&&typeof p.unit==='string'&&p.unit.length<=40&&Number.isInteger(p.price)&&p.price>=0&&p.price<=1000000&&(p.tag===null||typeof p.tag==='string'))||new Set(data.map(p=>p.id)).size!==data.length)throw new Error('Invalid catalog');
  products=data.map(p=>({...p,name:escape(p.name),unit:escape(p.unit),tag:p.tag?escape(p.tag):null}));
  for(const id of Object.keys(cart))if(!products.some(p=>p.id===id))delete cart[id];
  for(const button of document.querySelectorAll('[data-category]')){const value=button.dataset.category;button.querySelector('sup').textContent=products.filter(p=>value==='all'||p.category===value).length}
  render();document.documentElement.dataset.catalog='supabase';
 }catch(error){document.documentElement.dataset.catalog='fallback';toast('\uC0C1\uD488 \uC815\uBCF4\uB97C \uBD88\uB7EC\uC624\uC9C0 \uBABB\uD574 \uAE30\uBCF8 \uBAA9\uB85D\uC744 \uD45C\uC2DC\uD569\uB2C8\uB2E4.');console.warn('Supabase catalog unavailable');}
 finally{clearTimeout(timeout)}
}
