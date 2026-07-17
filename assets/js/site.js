
const icon = (name) => {
 const icons={
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  cart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 5h2l2 10h9l2-7H7"/><circle cx="10" cy="19" r="1"/><circle cx="17" cy="19" r="1"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/></svg>',
  menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.4 5.4 0 0 0-7.6 0L12 5.8l-1.2-1.2a5.4 5.4 0 1 0-7.6 7.6L12 21l8.8-8.8a5.4 5.4 0 0 0 0-7.6Z"/></svg>',
  truck:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 6h11v10H3zM14 10h4l3 3v3h-7z"/><circle cx="7" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  shield:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 3 4 6v5c0 5 3 8 8 10 5-2 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
  exchange:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M7 7h11l-3-3M17 17H6l3 3M18 7v5M6 17v-5"/></svg>',
  message:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 4h16v12H8l-4 4z"/></svg>'
 }; return icons[name]||'';
};
function getCart(){return JSON.parse(localStorage.getItem('srCart')||'[]')}
function saveCart(c){localStorage.setItem('srCart',JSON.stringify(c)); updateCartCount()}
function getWish(){return JSON.parse(localStorage.getItem('srWish')||'[]')}
function saveWish(w){localStorage.setItem('srWish',JSON.stringify(w))}
function formatPrice(n){return 'Rs. '+Number(n).toLocaleString('en-PK')}
function productById(id){return (window.PRODUCTS||[]).find(p=>p.id===id)}
function addToCart(id,qty=1){const p=productById(id);if(!p)return;let cart=getCart();const x=cart.find(i=>i.id===id);if(x)x.qty+=Number(qty);else cart.push({id,qty:Number(qty)});saveCart(cart);toast(p.name+' added to cart')}
function toggleWish(id,btn){let w=getWish(); if(w.includes(id))w=w.filter(x=>x!==id);else w.push(id);saveWish(w);if(btn)btn.classList.toggle('active');toast(w.includes(id)?'Saved to wishlist':'Removed from wishlist')}
function updateCartCount(){const n=getCart().reduce((s,i)=>s+i.qty,0);document.querySelectorAll('.cart-count').forEach(e=>e.textContent=n)}
function toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(window.__toast);window.__toast=setTimeout(()=>t.classList.remove('show'),2200)}
function navActive(path){return location.pathname.endsWith(path)?'active':''}
function renderShell(){
 const womenActive=navActive('women.html');
 const menActive=navActive('men.html');
 const header=`<div class="announcement">FREE DELIVERY ACROSS PAKISTAN ON ORDERS ABOVE RS. 5,000</div>
 <header class="site-header">
  <div class="header-upper">
   <div class="container header-upper-grid">
    <button class="icon-btn menu-btn" aria-label="Menu" onclick="document.querySelector('.mobile-panel').classList.toggle('open')">${icon('menu')}<span class="menu-label">MENU</span></button>
    <a class="brand-link brand-icon-only" href="index.html" aria-label="SR Jewellery home"><img class="brand-icon" src="assets/images/logo-icon-bronze.png" alt="SR Jewellery icon"></a>
    <div class="header-upper-tools">
      <button class="header-search-trigger" type="button" onclick="openSearch()">${icon('search')}<span>Search products...</span></button>
      <div class="mobile-top-icons">
        <button class="icon-btn" aria-label="Search" onclick="openSearch()">${icon('search')}</button>
        <a class="icon-btn" href="cart.html" aria-label="Cart">${icon('cart')}<span class="cart-count">0</span></a>
      </div>
    </div>
   </div>
  </div>
  <div class="header-nav-bar">
   <div class="container header-nav-row">
    <nav class="nav">
     <a class="${navActive('index.html')}" href="index.html">Home</a>
     <div class="nav-dropdown">
      <button class="nav-dropdown-toggle ${womenActive}" type="button" aria-expanded="false" onclick="toggleNavDropdown(this)">Women <span class="nav-caret">⌄</span></button>
      <div class="dropdown-menu">
       <a href="women.html">View All Women</a>
       <a href="women.html?type=Bracelets">Bracelets</a>
       <a href="women.html?type=Earrings">Earrings</a>
       <a href="women.html?type=Necklaces">Necklaces</a>
       <a href="women.html?type=Rings">Rings</a>
      </div>
     </div>
     <div class="nav-dropdown">
      <button class="nav-dropdown-toggle ${menActive}" type="button" aria-expanded="false" onclick="toggleNavDropdown(this)">Men <span class="nav-caret">⌄</span></button>
      <div class="dropdown-menu compact-menu">
       <a href="men.html">View All Men</a>
       <a href="men.html?type=Bracelets">Bracelets</a>
       <a href="men.html?type=Rings">Rings</a>
      </div>
     </div>
     <a class="${navActive('trending.html')}" href="trending.html">Trending</a>
     <a class="${navActive('new-arrivals.html')}" href="new-arrivals.html">New Arrivals</a>
     <a class="${navActive('contact.html')}" href="contact.html">Contact</a>
    </nav>
    <div class="header-actions"><button class="icon-btn" aria-label="Wishlist" onclick="toast('Wishlist is available on product cards')">${icon('heart')}</button><a class="icon-btn" href="contact.html" aria-label="Account">${icon('user')}</a><a class="icon-btn" href="cart.html" aria-label="Cart">${icon('cart')}<span class="cart-count">0</span></a></div>
   </div>
  </div>
  <div class="mobile-panel">
   <button class="mobile-panel-search" type="button" onclick="openSearch()">${icon('search')}<span>Search products...</span></button>
   <a href="index.html">Home</a>
   <details class="mobile-nav-group"><summary>Women</summary><div class="mobile-submenu"><a href="women.html">View All Women</a><a href="women.html?type=Bracelets">Bracelets</a><a href="women.html?type=Earrings">Earrings</a><a href="women.html?type=Necklaces">Necklaces</a><a href="women.html?type=Rings">Rings</a></div></details>
   <details class="mobile-nav-group"><summary>Men</summary><div class="mobile-submenu"><a href="men.html">View All Men</a><a href="men.html?type=Bracelets">Bracelets</a><a href="men.html?type=Rings">Rings</a></div></details>
   <a href="trending.html">Trending</a><a href="new-arrivals.html">New Arrivals</a><a href="contact.html">Contact</a>
  </div></header>`;
 const whatsappUrl='https://wa.me/923189661981?text=Assalam%20o%20Alaikum%2C%20mujhe%20jewellery%20order%20karni%20hai.';
 const whatsappSvg='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16.02 3C8.84 3 3 8.69 3 15.69c0 2.47.73 4.88 2.11 6.94L3.72 29l6.54-1.32a13.2 13.2 0 0 0 5.75 1.32H16c7.18 0 13-5.69 13-12.69S23.2 3 16.02 3Zm0 23.86h-.01a11.1 11.1 0 0 1-5.48-1.46l-.39-.23-3.88.78.82-3.7-.25-.38a10.48 10.48 0 0 1-1.7-5.72c0-5.86 4.89-10.63 10.9-10.63 2.91 0 5.65 1.11 7.71 3.12a10.45 10.45 0 0 1 3.2 7.52c-.01 5.86-4.9 10.63-10.92 10.63Zm5.98-7.96c-.33-.16-1.94-.94-2.24-1.05-.3-.11-.52-.16-.74.16-.22.32-.85 1.05-1.04 1.27-.19.21-.38.24-.71.08-.33-.16-1.38-.5-2.63-1.58a9.74 9.74 0 0 1-1.82-2.21c-.19-.32-.02-.49.14-.65.15-.14.33-.37.49-.56.16-.19.22-.32.33-.54.11-.21.05-.4-.03-.56-.08-.16-.74-1.74-1.01-2.38-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.4-.3.32-1.15 1.1-1.15 2.68s1.18 3.11 1.34 3.33c.16.21 2.32 3.46 5.63 4.85.79.33 1.4.53 1.88.68.79.24 1.5.21 2.07.13.63-.09 1.94-.78 2.21-1.53.27-.75.27-1.4.19-1.53-.08-.13-.3-.21-.63-.37Z"/></svg>';
 const footer=`<footer class="site-footer"><div class="container"><div class="footer-grid"><div class="footer-brand"><a class="footer-logo footer-logo-full" href="index.html" aria-label="SR Jewellery home"><img class="footer-full-logo" src="assets/images/sr-logo-full-white.png" alt="SR Jewellery"></a><p>Modern jewellery inspired by timeless South Asian elegance. Thoughtfully selected pieces for everyday wear, gifting and celebrations.</p><div class="credits">Demo photography sourced under the Unsplash License.</div></div><div><h4>Shop</h4><div class="footer-links"><a href="women.html">Women</a><a href="men.html">Men</a><a href="trending.html">Trending</a><a href="new-arrivals.html">New Arrivals</a></div></div><div><h4>Help</h4><div class="footer-links"><a href="contact.html">Contact Us</a><a href="contact.html">Delivery Information</a><a href="contact.html">Returns & Exchange</a><a href="contact.html">Size Guide</a><a href="contact.html">FAQs</a></div></div><div><h4>Visit & Connect</h4><div class="footer-links"><span>Karachi, Pakistan</span><a class="footer-whatsapp" href="${whatsappUrl}" target="_blank" rel="noopener">${whatsappSvg}<span>0318 9661981</span></a><a href="mailto:hello@srjewellery.pk">hello@srjewellery.pk</a></div></div></div><div class="footer-bottom"><span>© 2026 SR Jewellery. All rights reserved.</span><span>Cash on Delivery · Bank Transfer · Secure Checkout</span></div></div></footer>`;
 const headerRoot=document.getElementById('site-header');
 headerRoot.innerHTML=header;
 const stickyNav=headerRoot.querySelector('.header-nav-bar');
 if(stickyNav){stickyNav.classList.add('detached-sticky-nav');headerRoot.insertAdjacentElement('afterend',stickyNav)}
 const mobilePanel=headerRoot.querySelector('.mobile-panel');
 if(mobilePanel){mobilePanel.classList.add('detached-mobile-panel');document.body.appendChild(mobilePanel)}
 document.getElementById('site-footer').innerHTML=footer;
 document.body.insertAdjacentHTML('beforeend',`<div class="search-overlay"><div class="search-box"><form action="search.html"><input name="q" placeholder="Search rings, earrings, necklaces…" autofocus><button type="button" class="icon-btn search-close" onclick="closeSearch()">✕</button></form></div></div><a class="whatsapp-float" href="${whatsappUrl}" target="_blank" rel="noopener" aria-label="Order on WhatsApp"><span class="wa-float-icon">${whatsappSvg}</span><span>Order on WhatsApp</span></a>`);updateCartCount();
}
function initStickyHeader(){}
function toggleNavDropdown(button){
 const current=button.closest('.nav-dropdown');
 document.querySelectorAll('.nav-dropdown.open').forEach(menu=>{if(menu!==current){menu.classList.remove('open');menu.querySelector('button')?.setAttribute('aria-expanded','false')}});
 const isOpen=current.classList.toggle('open');
 button.setAttribute('aria-expanded',isOpen?'true':'false');
}
document.addEventListener('click',event=>{
 if(!event.target.closest('.nav-dropdown')) document.querySelectorAll('.nav-dropdown.open').forEach(menu=>{menu.classList.remove('open');menu.querySelector('button')?.setAttribute('aria-expanded','false')});
});
function openSearch(){document.querySelectorAll('.mobile-panel.open,.detached-mobile-panel.open').forEach(p=>p.classList.remove('open'));const overlay=document.querySelector('.search-overlay');overlay.classList.add('open');document.body.classList.add('search-open');setTimeout(()=>overlay.querySelector('input').focus(),20)}function closeSearch(){document.querySelector('.search-overlay').classList.remove('open');document.body.classList.remove('search-open')}
function productCard(p){const wish=getWish().includes(p.id)?'active':'';return `<article class="product-card" data-type="${p.type}"><div class="product-media"><span class="badge">${p.badge}</span><button class="wish-btn ${wish}" onclick="toggleWish('${p.id}',this)" aria-label="Wishlist">${icon('heart')}</button><a href="product.html?id=${p.id}"><img src="assets/images/${p.image}" alt="${p.name}" loading="lazy"></a><button class="btn btn-primary quick-add" onclick="addToCart('${p.id}')">Add to Cart</button></div><div class="product-info"><div class="product-type">${p.type}</div><a href="product.html?id=${p.id}"><h3 class="product-name">${p.name}</h3></a><div class="product-price-row"><span class="price">${formatPrice(p.price)}</span><span class="old-price">${formatPrice(p.oldPrice)}</span></div><button class="btn btn-outline product-add-btn" onclick="addToCart('${p.id}')">Add to Cart</button></div></article>`}
function renderProducts(target,items){document.querySelector(target).innerHTML=items.map(productCard).join('')}
function categoryItems(category){return PRODUCTS.filter(p=>p.category===category)}
function initCategory(category){
 let items=categoryItems(category);
 if(category==='men') items=items.filter(p=>['Bracelet','Ring'].includes(p.type));
 const groups=category==='women'
  ? {Bracelets:['Bracelet'],Earrings:['Earrings'],Necklaces:['Necklace Set','Pendant'],Rings:['Ring']}
  : {Bracelets:['Bracelet'],Rings:['Ring']};
 const grid=document.querySelector('#shop-grid');
 const requested=new URLSearchParams(location.search).get('type');
 if(requested&&groups[requested]){
  const radio=document.querySelector(`input[name="type"][value="${requested}"]`);
  if(radio) radio.checked=true;
 }
 function paint(){
  let type=document.querySelector('input[name="type"]:checked')?.value||'all';
  let sort=document.querySelector('#sort')?.value||'featured';
  let out=items.filter(p=>type==='all'||(groups[type]||[]).includes(p.type));
  if(sort==='low')out.sort((a,b)=>a.price-b.price);
  if(sort==='high')out.sort((a,b)=>b.price-a.price);
  if(sort==='name')out.sort((a,b)=>a.name.localeCompare(b.name));
  grid.innerHTML=out.map(productCard).join('');
  document.querySelector('#result-count').textContent=out.length+' products';
 }
 document.querySelectorAll('input[name="type"]').forEach(i=>i.addEventListener('change',paint));
 document.querySelector('#sort')?.addEventListener('change',paint);
 paint();
}
function initProduct(){const id=new URLSearchParams(location.search).get('id')||'w01';const p=productById(id)||PRODUCTS[0];document.title=p.name+' | SR Jewellery';document.querySelector('#product-content').innerHTML=`<div class="product-gallery"><div class="product-main-image"><img src="assets/images/${p.image}" alt="${p.name}"></div></div><div class="product-details"><div class="eyebrow">${p.type}</div><h1>${p.name}</h1><div><span class="price">${formatPrice(p.price)}</span><span class="old-price">${formatPrice(p.oldPrice)}</span></div><div class="rating">★★★★★ <span style="color:var(--muted);font-size:13px">4.9 · 37 reviews</span></div><p class="product-desc">${p.desc}</p><div class="option-label">Finish</div><div class="option-row"><button class="option active">Gold</button><button class="option">Silver</button><button class="option">Rose Gold</button></div><div class="option-label">Quantity</div><div class="buy-row"><div class="qty"><button onclick="qtyChange(-1)">−</button><input id="qty-input" value="1" inputmode="numeric"><button onclick="qtyChange(1)">+</button></div><button class="btn btn-primary" onclick="addToCart('${p.id}',document.querySelector('#qty-input').value)">Add to Cart</button><button class="icon-btn" style="border:1px solid var(--line)" onclick="toggleWish('${p.id}',this)">${icon('heart')}</button></div><div class="trust-grid" style="grid-template-columns:1fr 1fr;padding:10px 0"><div class="trust-item">${icon('truck')}<div><b>Fast Delivery</b><span>3–5 working days</span></div></div><div class="trust-item">${icon('exchange')}<div><b>Easy Exchange</b><span>Within 7 days</span></div></div></div><div class="detail-accordion"><details class="detail-item" open><summary>Product details</summary><p>Premium fashion jewellery with careful finishing. Store in the included pouch and keep away from perfume and water.</p></details><details class="detail-item"><summary>Delivery & returns</summary><p>Delivery across Pakistan. Cash on Delivery is available. Unworn items may be exchanged within 7 days.</p></details><details class="detail-item"><summary>Care guide</summary><p>Wipe gently after use and store separately in a dry place to preserve shine.</p></details></div></div>`;renderProducts('#related-grid',PRODUCTS.filter(x=>x.id!==p.id&&x.category===p.category).slice(0,4))}
function qtyChange(n){const q=document.querySelector('#qty-input');q.value=Math.max(1,Number(q.value||1)+n)}
function initCart(){const cart=getCart();const list=document.querySelector('#cart-list');if(!cart.length){list.innerHTML='<div class="empty-state"><h2>Your cart is empty</h2><p>Add something beautiful to get started.</p><a class="btn btn-primary" href="women.html">Continue Shopping</a></div>';document.querySelector('#cart-summary').style.display='none';return}list.innerHTML=cart.map(item=>{const p=productById(item.id);return `<div class="cart-item"><img src="assets/images/${p.image}" alt="${p.name}"><div><div class="product-type">${p.type}</div><h3>${p.name}</h3><span class="price">${formatPrice(p.price)}</span></div><div><div class="qty"><button onclick="cartQty('${p.id}',-1)">−</button><input value="${item.qty}" readonly><button onclick="cartQty('${p.id}',1)">+</button></div><button class="remove-btn" onclick="removeCart('${p.id}')">Remove</button></div></div>`}).join('');updateSummary()}
function cartQty(id,n){let c=getCart(),x=c.find(i=>i.id===id);x.qty=Math.max(1,x.qty+n);saveCart(c);initCart()}function removeCart(id){saveCart(getCart().filter(i=>i.id!==id));initCart()}
function updateSummary(){const sub=getCart().reduce((s,i)=>s+productById(i.id).price*i.qty,0);const ship=sub>=5000?0:250;document.querySelector('#subtotal').textContent=formatPrice(sub);document.querySelector('#shipping').textContent=ship?'Rs. 250':'FREE';document.querySelector('#total').textContent=formatPrice(sub+ship)}
function initCheckout(){const c=getCart();if(!c.length){location.href='cart.html';return}const sub=c.reduce((s,i)=>s+productById(i.id).price*i.qty,0),ship=sub>=5000?0:250;document.querySelector('#checkout-items').innerHTML=c.map(i=>{const p=productById(i.id);return `<div class="summary-row"><span>${p.name} × ${i.qty}</span><b>${formatPrice(p.price*i.qty)}</b></div>`}).join('');document.querySelector('#checkout-total').textContent=formatPrice(sub+ship);document.querySelector('#order-form').addEventListener('submit',e=>{e.preventDefault();localStorage.removeItem('srCart');document.querySelector('.checkout-layout').innerHTML='<div class="empty-state" style="grid-column:1/-1"><div style="font-size:55px">✓</div><h1>Order received</h1><p>Thank you! Your demo order has been placed. A confirmation message would be sent to the customer in a live store.</p><a class="btn btn-primary" href="index.html">Back to Home</a></div>';localStorage.removeItem('srCart');updateCartCount()})}
function initSearch(){const q=(new URLSearchParams(location.search).get('q')||'').trim().toLowerCase();document.querySelector('#search-title').textContent=q?`Results for “${q}”`:'Search products';const out=q?PRODUCTS.filter(p=>(p.name+' '+p.type+' '+p.category).toLowerCase().includes(q)):PRODUCTS;renderProducts('#search-grid',out);document.querySelector('#search-count').textContent=out.length+' products found'}
document.addEventListener('DOMContentLoaded',renderShell);
