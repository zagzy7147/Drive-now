// ---------- Utilities ----------
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
const fmtTHB = new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' });

function readLS(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function writeLS(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

// ---------- Data ----------
const PRODUCTS = [
  // EV (4)
  {id:'ev1', cat:'EV', name:{th:'Volvo C40 Twin mortor', en:'Volvo C40 Twin mortor'}, price: 2499000, img:'https://i.ibb.co/xtYLnVPk/250e50c7-4755-47b8-abf4-a21d686fac90-volvo-c40-recharge-2024-rhd-front34static-jpg.jpg" alt="250e50c7-4755-47b8-abf4-a21d686fac90-volvo-c40-recharge-2024-rhd-front34static-jpg'},
  {id:'ev2', cat:'EV', name:{th:'BMW IX 50 Sport', en:'BMW IX 50 Sport'}, price: 5999000, img:'https://i.ibb.co/4ZFpv6kg/bmw-x-series-ix-onepager-ms-exterieur.jpg" alt="bmw-x-series-ix-onepager-ms-exterieur'},
  {id:'ev3', cat:'EV', name:{th:'Tesla Model Y', en:'Tesla Model Y'}, price: 2069000, img:'https://i.ibb.co/jn4996f/2026-tesla-model-y-long-range-awd-121-688bc237a2711-jpg.jpg" alt="2026-tesla-model-y-long-range-awd-121-688bc237a2711-jpg'},
  {id:'ev4', cat:'EV', name:{th:'Xpeng X9', en:'Xpeng X9'}, price: 2790000, img:'https://i.ibb.co/twQ5Wwmz/Cover.jpg" alt="Cover"'},
  // Gasoline (4)
  {id:'gas1', cat:'Gasoline', name:{th:'BMW 220i Grand Cope', en:'BMW 220i Grand Cope'}, price: 1999000, img:'https://i.ibb.co/YBHqmdxr/BMW-220i-Gran-Coupe-Sport-6.jpg" alt="BMW-220i-Gran-Coupe-Sport-6'},
  {id:'gas2', cat:'Gasoline', name:{th:'Mercedes-Benz GLA 200', en:'Mercedes-Benz GLA 200'}, price: 2399000, img:'https://i.ibb.co/ywbJ8gh/000000787218-95073131-9577-438c-82e7-586a179877fb.jpg" alt="000000787218-95073131-9577-438c-82e7-586a179877fb'},
  {id:'gas3', cat:'Gasoline', name:{th:'Honda Civic Type R', en:'Honda Civic Type R'}, price: 3999000, img:'https://i.ibb.co/Z6Bqy6Sr/000000305292-7aef3f7c-bccc-4028-a342-21c042b02606.jpg" alt="000000305292-7aef3f7c-bccc-4028-a342-21c042b02606'},
  {id:'gas4', cat:'Gasoline', name:{th:'Alpine a110s', en:'Alpine a110s'}, price: 6870000, img:'https://i.ibb.co/4RYYsSK4/4av-190522-alpine-lm-1531.jpg" alt="4av-190522-alpine-lm-1531"'},
  // Hybrid (4)
  {id:'hyb1', cat:'Hybrid', name:{th:'Lexus NX350h', en:'Lexus NX350h'}, price: 3399000, img:'https://i.ibb.co/8DCYzqCz/2025-lexus-nx-4dr-suv-350h-luxury-fq-oem-1-1600-jpg.jpg" alt="2025-lexus-nx-4dr-suv-350h-luxury-fq-oem-1-1600-jpg'},
  {id:'hyb2', cat:'Hybrid', name:{th:'BMW 530e Msport', en:'BMW 530e Msport'}, price: 3949000, img:'https://i.ibb.co/PVDc4v0/520d-M-Sport-Pro-006.jpg" alt="520d-M-Sport-Pro-006"'},
  {id:'hyb3', cat:'Hybrid', name:{th:'Mercedes-Benz C350e AMG Dynamic', en:'Mercedes-Benz C350e AMG Dynamic'}, price: 3350000, img:'https://i.ibb.co/M5MbSJSS/2024-mercedes-benz-c350e-amg-dynamic-night-edition-01.webp" alt="2024-mercedes-benz-c350e-amg-dynamic-night-edition-01'},
  {id:'hyb4', cat:'Hybrid', name:{th:'BYD Seal 5', en:'BYD Seal 5'}, price: 699900, img:'https://i.ibb.co/Ngp0B2gG/BYD-Seal-5-DM-i-Exterior-05.jpg" alt="BYD-Seal-5-DM-i-Exterior-05'},
];

// ---------- i18n ----------
const I18N = {
  brand_name: {th:'DriveNow', en:'DriveNow'},
  nav_home: {th:'หน้าหลัก', en:'Home'},
  nav_products: {th:'สินค้า', en:'Products'},
  nav_cart: {th:'ตะกร้า', en:'Cart'},
  nav_checkout: {th:'ชำระเงิน', en:'Checkout'},
  nav_contact: {th:'ติดต่อ', en:'Contact'},
  footer_rights: {th:'สงวนลิขสิทธิ์', en:'All rights reserved'},
  hero_title: {th:'ค้นหารถคันโปรดของคุณได้ที่นี่', en:'Find your dream car here'},
  hero_sub: {th:'EV · น้ำมัน · ไฮบริด — เลือกได้ตามสไตล์ พร้อมดีลสุดคุ้ม', en:'EV · Gasoline · Hybrid — Choose your style with great deals'},
  hero_cta: {th:'ดูสินค้าทั้งหมด', en:'Browse all cars'},
  cat_title: {th:'หมวดหมู่ยอดนิยม', en:'Popular categories'},
  cat_ev: {th:'รถไฟฟ้า ประหยัดพลังงาน', en:'Electric vehicles, energy efficient'},
  cat_gas_title: {th:'น้ำมัน', en:'Gasoline'},
  cat_gas: {th:'สมรรถนะเร้าใจ', en:'Thrilling performance'},
  cat_hybrid: {th:'ลงตัวทั้งแรงและประหยัด', en:'Best of both worlds'},
  feat_title: {th:'แนะนำพิเศษ', en:'Featured'},
  products_title: {th:'สินค้าทั้งหมด', en:'All Products'},
  form_search: {th:'ค้นหา', en:'Search'},
  form_category: {th:'หมวดหมู่', en:'Category'},
  cat_all: {th:'ทั้งหมด', en:'All'},
  form_min: {th:'ราคาต่ำสุด (฿)', en:'Min price (฿)'},
  form_max: {th:'ราคาสูงสุด (฿)', en:'Max price (฿)'},
  form_sort: {th:'เรียงตาม', en:'Sort by'},
  sort_default: {th:'แนะนำ', en:'Featured'},
  sort_price_asc: {th:'ราคาต่ำไปสูง', en:'Price: Low to High'},
  sort_price_desc: {th:'ราคาสูงไปต่ำ', en:'Price: High to Low'},
  btn_apply: {th:'ใช้ตัวกรอง', en:'Apply filters'},
  btn_reset: {th:'ล้าง', en:'Reset'},
  cart_title: {th:'ตะกร้าสินค้า', en:'Your Cart'},
  cart_continue: {th:'เลือกสินค้าต่อ', en:'Continue shopping'},
  cart_checkout: {th:'ไปชำระเงิน', en:'Go to Checkout'},
  checkout_title: {th:'ชำระเงิน', en:'Checkout'},
  checkout_info: {th:'ข้อมูลผู้รับสินค้า', en:'Shipping Information'},
  label_fullname: {th:'ชื่อ-นามสกุล', en:'Full name'},
  label_phone: {th:'เบอร์โทร', en:'Phone'},
  label_email: {th:'อีเมล', en:'Email'},
  label_address: {th:'ที่อยู่จัดส่ง', en:'Address'},
  label_city: {th:'เขต/อำเภอ', en:'City/District'},
  label_province: {th:'จังหวัด', en:'Province'},
  label_postal: {th:'รหัสไปรษณีย์', en:'Postal code'},
  checkout_payment: {th:'วิธีชำระเงิน', en:'Payment Method'},
  pay_cod: {th:'เก็บเงินปลายทาง (โอนมัดจำ 10%)', en:'Cash on delivery'},
  pay_bank: {th:'โอนผ่านธนาคาร', en:'Bank transfer'},
  checkout_shipping: {th:'การจัดส่ง', en:'Shipping'},
  label_shipping: {th:'วิธีจัดส่ง', en:'Shipping method'},
  ship_std: {th:'มาตรฐาน (3–5 วัน)', en:'Standard (3–5 days)'},
  ship_exp: {th:'ด่วน (1–2 วัน)', en:'Express (1–2 days)'},
  btn_place_order: {th:'ยืนยันคำสั่งซื้อ', en:'Place order'},
  contact_title: {th:'ติดต่อเรา', en:'Contact us'},
  label_subject: {th:'เรื่อง', en:'Subject'},
  label_message: {th:'ข้อความ', en:'Message'},
};

function getLang(){
  return localStorage.getItem('lang') || 'th';
}
function setLang(lang){
  localStorage.setItem('lang', lang);
  applyI18n();
}
function applyI18n(){
  const lang = getLang();
  $$('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const entry = I18N[key];
    if(entry && entry[lang]) el.textContent = entry[lang];
  });
  // Update dynamic product names where applicable
  if (document.body.dataset.page === 'products' || document.body.dataset.page === 'home' || document.body.dataset.page === 'cart'){
    // Trigger re-render to update name language
    const evt = new Event('render:refresh');
    window.dispatchEvent(evt);
  }
}

// ---------- Cart ----------
function getCart(){ return readLS('cart_v1', []); }
function saveCart(cart){ writeLS('cart_v1', cart); updateCartCount(); }
function updateCartCount(){
  const count = getCart().reduce((sum, item)=> sum + item.qty, 0);
  const badge = $('#cartCount');
  if (badge) badge.textContent = count;
}

// Add to cart (click event)
function addToCart(productId){
  const cart = getCart();
  const idx = cart.findIndex(i=> i.id === productId);
  if(idx >= 0){ cart[idx].qty += 1; }
  else { cart.push({id: productId, qty: 1}); }
  saveCart(cart);
}

// Remove / Update qty (change event)
function removeFromCart(productId){
  const cart = getCart().filter(i=> i.id !== productId);
  saveCart(cart);
}
function setQty(productId, qty){
  const cart = getCart();
  const it = cart.find(i=> i.id === productId);
  if(it){ it.qty = Math.max(1, qty|0); saveCart(cart); }
}

// ---------- Page: Home ----------
function initHome(){
  const featured = $('#featuredGrid');
  if(!featured) return;

  function render(){
    const picks = PRODUCTS.slice(0, 6);
    featured.innerHTML = picks.map(renderProductCard).join('');
  }

  render();

  featured.addEventListener('mouseover', (e)=>{
    const card = e.target.closest('.product-card');
    if(card) card.classList.add('hovered');
  });
  featured.addEventListener('mouseout', (e)=>{
    const card = e.target.closest('.product-card');
    if(card) card.classList.remove('hovered');
  });

  featured.addEventListener('click', (e)=>{
    const btn = e.target.closest('.add-to-cart');
    if(!btn) return;
    addToCart(btn.dataset.id);
    btn.textContent = '✓';
    setTimeout(()=> btn.textContent = 'Add', 600);
  });
  window.addEventListener('render:refresh', render);
}

// ---------- Page: Products (FORM #1) ----------
function matchesFilters(p, {q, cat, min, max}){
  const lang = getLang();
  const name = p.name[lang].toLowerCase();
  const hitQ = !q || name.includes(q.toLowerCase());
  const hitCat = cat === 'all' || p.cat === cat;
  const hitMin = !min || p.price >= min;
  const hitMax = !max || p.price <= max;
  return hitQ && hitCat && hitMin && hitMax;
}

function renderProductCard(p){
  const lang = getLang();
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-media"><img src="${p.img}" alt="${p.name[lang]}"></div>
    <div class="product-body">
      <div class="row" style="display:flex;align-items:center;justify-content:space-between;">
        <strong>${p.name[lang]}</strong>
        <span class="tag">${p.cat}</span>
      </div>
      <div class="price">${fmtTHB.format(p.price)}</div>
      <div class="product-actions">
        <button class="btn primary add-to-cart" data-id="${p.id}">Add</button>
        <a class="btn ghost" href="cart.html">Cart</a>
      </div>
    </div>
  </article>`;
}

function initProducts(){
  const form = $('#filterForm');
  const grid = $('#productGrid');
  if(!form || !grid) return;

  // Preselect category if hash provided
  const hash = decodeURIComponent(location.hash.replace('#',''));
  if(['EV','Gasoline','Hybrid'].includes(hash)){
    $('#categorySelect').value = hash;
  }

  const state = { q:'', cat: $('#categorySelect').value, min: null, max: null, sort: 'default' };

  function render(){
    let list = PRODUCTS.filter(p=> matchesFilters(p, state));
    if(state.sort === 'price_asc') list.sort((a,b)=> a.price - b.price);
    if(state.sort === 'price_desc') list.sort((a,b)=> b.price - a.price);
    grid.innerHTML = list.map(renderProductCard).join('');
    // Click (add to cart) & mouse enter/leave
    $$('.add-to-cart', grid).forEach(btn => btn.addEventListener('click', (e)=>{
      addToCart(btn.dataset.id);
      btn.textContent = '✓';
      setTimeout(()=> btn.textContent = 'Add', 600);
    }));
    $$('.product-card', grid).forEach(card=>{
      card.addEventListener('mouseenter', ()=> card.classList.add('hovered'));
      card.addEventListener('mouseleave', ()=> card.classList.remove('hovered'));
    });
  }

  // Submit (apply), Reset, Input/Change, Keydown/Keyup
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    render();
  });

  $('#resetFilters').addEventListener('click', ()=>{
    state.q=''; state.cat='all'; state.min=null; state.max=null; state.sort='default';
    form.reset();
    render();
  });

  $('#searchInput').addEventListener('input', (e)=>{ state.q = e.target.value; });
  $('#searchInput').addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){ e.preventDefault(); render(); }
  });
  $('#searchInput').addEventListener('keyup', ()=>{ /* live feel */ });

  $('#categorySelect').addEventListener('change', (e)=>{ state.cat = e.target.value; });
  $('#minPrice').addEventListener('change', (e)=>{ state.min = +e.target.value || null; });
  $('#maxPrice').addEventListener('change', (e)=>{ state.max = +e.target.value || null; });
  $('#sortSelect').addEventListener('change', (e)=>{ state.sort = e.target.value; });

  // Focus/Blur validation style
  $$('input,select', form).forEach(el=>{
    el.addEventListener('focus', ()=> el.classList.add('focus'));
    el.addEventListener('blur', ()=> el.classList.remove('focus'));
  });

  render();
  window.addEventListener('render:refresh', render);
}

// ---------- Page: Cart ----------
function initCart(){
  const wrap = $('#cartContainer');
  if(!wrap) return;

  function renderCart(){
    const cart = getCart();
    if(cart.length === 0){
      wrap.innerHTML = `<p>ยังไม่มีสินค้าในตะกร้า · No items in cart.</p>`;
      return;
    }
    const rows = cart.map((line)=>{
      const p = PRODUCTS.find(pp=> pp.id === line.id);
      const subtotal = line.qty * p.price;
      const lang = getLang();
      return `
      <div class="cart-item" data-id="${p.id}">
        <img src="${p.img}" alt="${p.name[lang]}" width="80" height="56">
        <div><strong>${p.name[lang]}</strong><div class="tag">${p.cat}</div></div>
        <div>${fmtTHB.format(p.price)}</div>
        <input type="number" class="qty" min="1" value="${line.qty}">
        <button class="btn ghost remove">✕</button>
      </div>`;
    }).join('');

    const total = cart.reduce((sum, line)=> sum + line.qty * (PRODUCTS.find(p=>p.id===line.id)?.price || 0), 0);
    wrap.innerHTML = rows + `<div class="totals"><span>รวม · Total:</span> <span>${fmtTHB.format(total)}</span></div>`;

    // Change (qty), Click (remove)
    $$('.cart-item').forEach(row=>{
      const id = row.dataset.id;
      $('.qty', row).addEventListener('change', (e)=>{
        setQty(id, +e.target.value);
        renderCart();
      });
      $('.remove', row).addEventListener('click', ()=>{
        removeFromCart(id);
        renderCart();
      });
    });
  }

  renderCart();
  window.addEventListener('render:refresh', renderCart);
}

// ---------- Page: Checkout (FORM #2) ----------
function initCheckout(){
  const sumEl = $('#orderSummary');
  const form = $('#checkoutForm');
  const success = $('#orderSuccess');
  if(!form) return;

  function renderSummary(){
    const cart = getCart();
    if(cart.length === 0){
      sumEl.innerHTML = `<p>ตะกร้าว่างเปล่า · Your cart is empty.</p>`;
      return;
    }
    const items = cart.map(line=>{
      const p = PRODUCTS.find(pp=> pp.id === line.id);
      const lang = getLang();
      return `<li>${p.name[lang]} × ${line.qty} — ${fmtTHB.format(p.price*line.qty)}</li>`;
    }).join('');
    const total = cart.reduce((sum, line)=> sum + line.qty * (PRODUCTS.find(p=>p.id===line.id)?.price || 0), 0);
    sumEl.innerHTML = `<div class="card"><h3>Order summary</h3><ul>${items}</ul><p style="text-align:right"><strong>${fmtTHB.format(total)}</strong></p></div>`;
  }

  // Focus / Blur input validation
  $$('input,select', form).forEach(el=>{
    el.addEventListener('focus', ()=> el.classList.add('focus'));
    el.addEventListener('blur', ()=> {
      el.classList.remove('focus');
      if(el.checkValidity()){ el.classList.remove('invalid'); }
      else { el.classList.add('invalid'); }
    });
  });

  // Submit (place order) -> generate receipt JSON and download (no backend)
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    if(!form.checkValidity()){
      // Simple UX to highlight first invalid
      const bad = form.querySelector(':invalid');
      if(bad){ bad.focus(); bad.classList.add('invalid'); }
      return;
    }
    const data = Object.fromEntries(new FormData(form).entries());
    const cart = getCart();
    const items = cart.map(line=>{
      const p = PRODUCTS.find(pp=> pp.id === line.id);
      return {id:p.id, name:p.name[getLang()], unit_price:p.price, qty: line.qty, subtotal: p.price*line.qty};
    });
    const total = items.reduce((s,x)=> s+x.subtotal, 0);
    const order = {
      id: 'ORD-' + Date.now(),
      date: new Date().toISOString(),
      customer: data,
      currency: 'THB',
      items, total
    };
    // Download JSON receipt
    const blob = new Blob([JSON.stringify(order, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = `${order.id}.json`; a.click();
    URL.revokeObjectURL(url);

    // Show success & clear cart
    success.classList.remove('hidden');
    success.innerHTML = `<h3>สั่งซื้อสำเร็จ · Order placed!</h3><p>หมายเลขคำสั่งซื้อ: ${order.id}</p>`;
    writeLS('cart_v1', []); updateCartCount(); renderSummary();
    form.reset();
  });

  renderSummary();
  window.addEventListener('render:refresh', renderSummary);
}

// ---------- Page: Contact (FORM #3) ----------
function initContact(){
  const form = $('#contactForm');
  const success = $('#contactSuccess');
  if(!form) return;

  // Focus / Blur style
  $$('input,textarea', form).forEach(el=>{
    el.addEventListener('focus', ()=> el.classList.add('focus'));
    el.addEventListener('blur', ()=> el.classList.remove('focus'));
  });

  // Submit -> fake send (no backend)
  form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    success.classList.remove('hidden');
    success.innerHTML = `<h3>รับเรื่องเรียบร้อย</h3><p>เราจะติดต่อกลับที่อีเมล/เบอร์ที่ให้ไว้</p>
      <pre style="white-space:pre-wrap;background:#f9fafb;padding:10px;border-radius:12px">${JSON.stringify(data, null, 2)}</pre>`;
    form.reset();
  });
}

// ---------- Global header, language toggle, scroll/back-to-top, beforeunload, storage sync ----------
function initGlobal(){
  // Year
  const yearEl = $('#year'); if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Language toggle (CLICK) —— Counts as an event
  const btn = $('#langToggle');
  if(btn){
    btn.addEventListener('click', ()=>{
      const lang = getLang() === 'th' ? 'en' : 'th';
      setLang(lang);
    });
  }

  // Back to top (SCROLL + CLICK)
  const back = $('#backToTop');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 100) back?.classList.add('show'); else back?.classList.remove('show');
  });
  back?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

  // Update cart badge initially & on storage change (STORAGE event)
  updateCartCount();
  window.addEventListener('storage', (e)=>{
    if(e.key === 'cart_v1'){ updateCartCount(); }
    if(e.key === 'lang'){ applyI18n(); }
  });

  let internalNav = false;

  // กดลิงก์ภายในเว็บ
  document.addEventListener('click', (e)=>{
    const a = e.target.closest('a');
    if(a && a.href && a.href.includes(location.host)){
      internalNav = true;
    }
  });

  // เตือนเฉพาะกรณีออกจริง ๆ (ไม่ใช่คลิกลิงก์ไปหน้าถัดไปในเว็บเราเอง)
  window.addEventListener('beforeunload', (e)=>{
    if(getCart().length > 0 && !internalNav){
      e.preventDefault();
      e.returnValue = '';
    }
  });

  // Apply language
  applyI18n();
}

// ---------- Router by page ----------
document.addEventListener('DOMContentLoaded', ()=>{
  initGlobal();
  switch(document.body.dataset.page){
    case 'home': initHome(); break;
    case 'products': initProducts(); break;
    case 'cart': initCart(); break;
    case 'checkout': initCheckout(); break;
    case 'contact': initContact(); break;
  }
});
