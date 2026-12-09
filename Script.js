const CATEGORIES = [
    { id: 'silk',      name: 'Silk Sarees',     tag: 'Rich weaves with timeless zari',   c1: '#7a1230', c2: '#c2185b', c3: '#f5d98b' },
    { id: 'cotton',    name: 'Cotton Sarees',   tag: 'Light, soft, everyday elegance',   c1: '#0f5c4d', c2: '#35b59a', c3: '#fff3c4' },
    { id: 'banarasi',  name: 'Banarasi Sarees', tag: 'Royal brocades for special days',  c1: '#5b2a86', c2: '#b25fd1', c3: '#f5d98b' },
    { id: 'designer',  name: 'Designer Sarees', tag: 'Modern styles, traditional soul',  c1: '#c2410c', c2: '#f59e0b', c3: '#ffffff' },
    { id: 'bridal',    name: 'Bridal Sarees',   tag: 'Heirloom drapes for your big day', c1: '#8b0a1a', c2: '#e11d48', c3: '#fde68a' }
];

const PRODUCTS = [
    { id: 1,  name: 'Kanchipuram Royal Silk',   cat: 'silk',     price: 4999,  old: 6499,  fabric: 'Pure Kanchipuram Silk', work: 'Temple border, zari butta',    rating: 4.8, reviews: 214, badge: 'Bestseller', c1: '#7a1230', c2: '#c2185b', c3: '#f5d98b', desc: 'Traditional silk saree with elegant gold zari work and a rich contrast pallu.' },
    { id: 2,  name: 'Mysore Crepe Silk',        cat: 'silk',     price: 3799,  old: 4599,  fabric: 'Mysore Crepe Silk',     work: 'Plain body, zari border',      rating: 4.6, reviews: 98,  badge: '',           c1: '#0b3d91', c2: '#3b82f6', c3: '#f5d98b', desc: 'Lightweight crepe silk with a lustrous drape and a slim zari border.' },
    { id: 3,  name: 'Soft Handloom Cotton',     cat: 'cotton',   price: 1299,  old: 1599,  fabric: 'Handloom Cotton',       work: 'Woven stripes, tassels',       rating: 4.5, reviews: 342, badge: 'Value Pick', c1: '#0f5c4d', c2: '#35b59a', c3: '#fff3c4', desc: 'Lightweight cotton saree perfect for everyday elegance and all-day comfort.' },
    { id: 4,  name: 'Chettinad Check Cotton',   cat: 'cotton',   price: 1499,  old: 1899,  fabric: 'Chettinad Cotton',      work: 'Checks with thick border',     rating: 4.4, reviews: 121, badge: '',           c1: '#b45309', c2: '#f59e0b', c3: '#7a1230', desc: 'Bold checks and a contrast border in breathable, durable cotton.' },
    { id: 5,  name: 'Banarasi Katan Silk',      cat: 'banarasi', price: 5499,  old: 7299,  fabric: 'Katan Silk',            work: 'Brocade, Mughal jaal',         rating: 4.9, reviews: 176, badge: 'Premium',    c1: '#5b2a86', c2: '#b25fd1', c3: '#f5d98b', desc: 'Rich traditional patterns with intricate brocade, perfect for weddings.' },
    { id: 6,  name: 'Banarasi Georgette',       cat: 'banarasi', price: 3299,  old: 4199,  fabric: 'Georgette',             work: 'Floral jaal, silver zari',     rating: 4.5, reviews: 87,  badge: '',           c1: '#0e7490', c2: '#22d3ee', c3: '#e5e7eb', desc: 'Flowy georgette with Banarasi weaving, graceful and easy to drape.' },
    { id: 7,  name: 'Designer Party Wear',      cat: 'designer', price: 2499,  old: 3299,  fabric: 'Satin Georgette',       work: 'Sequin border',                rating: 4.6, reviews: 203, badge: 'Trending',   c1: '#c2410c', c2: '#f59e0b', c3: '#ffffff', desc: 'Stylish and elegant saree with sparkling sequins for parties and celebrations.' },
    { id: 8,  name: 'Ruffle Net Saree',         cat: 'designer', price: 2999,  old: 3899,  fabric: 'Soft Net',              work: 'Ruffles, embroidered blouse',  rating: 4.3, reviews: 64,  badge: 'New',        c1: '#be185d', c2: '#f472b6', c3: '#fde68a', desc: 'A trendy ruffle saree with a pre-stitched look, ideal for cocktail evenings.' },
    { id: 9,  name: 'Bridal Kanjeevaram',       cat: 'bridal',   price: 12999, old: 15999, fabric: 'Pure Zari Silk',        work: 'Heavy zari, peacock motifs',   rating: 5.0, reviews: 58,  badge: 'Bridal',     c1: '#8b0a1a', c2: '#e11d48', c3: '#fde68a', desc: 'A heavy bridal Kanjeevaram with real zari and peacock motifs, made to be passed down.' },
    { id: 10, name: 'Zardozi Bridal Red',       cat: 'bridal',   price: 9999,  old: 12499, fabric: 'Silk Blend',            work: 'Zardozi embroidery',           rating: 4.8, reviews: 41,  badge: '',           c1: '#9f1239', c2: '#fb7185', c3: '#f5d98b', desc: 'Lavish zardozi hand embroidery on rich red silk for the radiant bride.' },
    { id: 11, name: 'Linen Cotton Pastel',      cat: 'cotton',   price: 1799,  old: 2199,  fabric: 'Linen Cotton',          work: 'Minimal border',               rating: 4.4, reviews: 77,  badge: 'New',        c1: '#6d8ba3', c2: '#bcd4e6', c3: '#ffffff', desc: 'A breezy pastel linen cotton saree with a clean, minimal look for office wear.' },
    { id: 12, name: 'Tussar Silk Saree',        cat: 'silk',     price: 3499,  old: 4299,  fabric: 'Tussar Silk',           work: 'Hand block print',             rating: 4.5, reviews: 69,  badge: '',           c1: '#a16207', c2: '#e3b04b', c3: '#7a1230', desc: 'Naturally textured tussar silk with hand block print and an earthy golden glow.' },
    { id: 13, name: 'Organza Floral Saree',     cat: 'designer', price: 2799,  old: 3499,  fabric: 'Organza',               work: 'Digital floral print',         rating: 4.4, reviews: 92,  badge: '',           c1: '#15803d', c2: '#86efac', c3: '#fef9c3', desc: 'Sheer organza with a dreamy floral print and a stiff, elegant fall.' },
    { id: 14, name: 'Pochampally Ikat Silk',    cat: 'silk',     price: 4299,  old: 5299,  fabric: 'Ikat Silk',             work: 'Geometric ikat weave',         rating: 4.7, reviews: 83,  badge: 'Handloom',   c1: '#7c2d12', c2: '#ea580c', c3: '#fde68a', desc: 'Authentic Pochampally ikat in vibrant geometric patterns, woven by hand.' },
    { id: 15, name: 'Bandhani Georgette',       cat: 'designer', price: 2199,  old: 2799,  fabric: 'Georgette',             work: 'Bandhani tie-dye',             rating: 4.3, reviews: 110, badge: '',           c1: '#be123c', c2: '#fb923c', c3: '#fff7ed', desc: 'Colourful bandhani tie-dye on a flowy georgette base, great for festivals.' },
    { id: 16, name: 'Banarasi Tissue Gold',     cat: 'banarasi', price: 6299,  old: 7999,  fabric: 'Tissue Silk',           work: 'Shimmer tissue, gold zari',    rating: 4.8, reviews: 52,  badge: 'Premium',    c1: '#a8832a', c2: '#f5d98b', c3: '#7a1230', desc: 'A shimmering tissue Banarasi in gold, glowing under festive lights.' }
];

const FREE_SHIP_AT = 3000;
const SHIPPING_FEE = 99;
const COUPONS = { SAREE10: 0.10, FESTIVE5: 0.05 };

/* ---------------------------------------------------------
   2. HELPERS & STATE
   --------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const money = n => '₹' + Number(n).toLocaleString('en-IN');
const getProduct = id => PRODUCTS.find(p => p.id === Number(id));
const catName = id => (CATEGORIES.find(c => c.id === id) || {}).name || id;
const discountPct = p => Math.round((1 - p.price / p.old) * 100);

function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch (e) { return fallback; }
}
function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}

let cart   = load('se_cart', []);          // [{ id, qty }]
let coupon = load('se_coupon', '');        // applied coupon code

const page = document.body.dataset.page;

function artStyle(p) { return `--c1:${p.c1};--c2:${p.c2};--c3:${p.c3}`; }

function artHTML(p) {
    return `<div class="p-art" style="${artStyle(p)}">
        <img src="images/${p.id}.jpg" alt="${p.name}" loading="lazy" onerror="this.remove()">
    </div>`;
}

/* ---------------------------------------------------------
   3. HEADER, FOOTER, CART DRAWER, MODAL (shared on all pages)
   --------------------------------------------------------- */
function renderLayout() {
    const links = [
        ['index.html', 'Home', 'home'],
        ['collections.html', 'Collections', 'collections'],
        ['about.html', 'About', 'about'],
        ['contact.html', 'Contact', 'contact']
    ];

    $('#site-header').innerHTML = `
        <div class="topbar">🎉 Free shipping above ₹3,000 &nbsp;|&nbsp; Use code <b>SAREE10</b> for 10% off</div>
        <header class="navbar" id="navbar">
            <div class="container nav-inner">
                <a href="index.html" class="logo">Saree <span>Elegance</span></a>

                <nav>
                    <ul class="nav-links" id="nav-links">
                        ${links.map(l => `<li><a href="${l[0]}" class="${page === l[2] ? 'active' : ''}">${l[1]}</a></li>`).join('')}
                    </ul>
                </nav>

                <div class="search-wrap">
                    <form class="search-box" id="search-form" autocomplete="off">
                        <input type="text" id="search-input" placeholder="Search sarees, silk, bridal..." aria-label="Search sarees">
                        <button type="submit" aria-label="Search">🔍</button>
                    </form>
                    <div class="suggestions" id="suggestions"></div>
                </div>

                <div class="nav-actions">
                    <button class="icon-btn" id="cart-btn" aria-label="Open cart">🛍️<span class="badge" id="cart-count">0</span></button>
                    <button class="icon-btn hamburger" id="hamburger" aria-label="Menu">☰</button>
                </div>
            </div>
        </header>`;

    $('#site-footer').innerHTML = `
        <footer class="footer">
            <div class="container footer-grid">
                <div>
                    <div class="logo">Saree Elegance</div>
                    <p>Tradition woven with elegance. Authentic sarees straight from India's finest weavers.</p>
                </div>
                <div>
                    <h4>Shop</h4>
                    <ul>
                        ${CATEGORIES.map(c => `<li><a href="collections.html?cat=${c.id}">${c.name}</a></li>`).join('')}
                    </ul>
                </div>
                <div>
                    <h4>Company</h4>
                    <ul>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="contact.html">Contact</a></li>
                        <li><a href="collections.html">All Collections</a></li>
                    </ul>
                </div>
                <div>
                    <h4>Join Our Newsletter</h4>
                    <p>Get festive offers and new arrivals.</p>
                    <form class="newsletter" id="newsletter">
                        <input type="email" placeholder="Your email" required aria-label="Email">
                        <button type="submit">Join</button>
                    </form>
                    <p style="margin-top:14px">📧 sareeelegance@example.com<br>📞 +91 98765 43210</p>
                </div>
            </div>
            <div class="footer-bottom">© 2026 Saree Elegance. All Rights Reserved.</div>
        </footer>`;

    $('#overlay-root').innerHTML = `
        <div class="overlay" id="overlay"></div>

        <aside class="drawer" id="drawer" aria-label="Shopping cart">
            <div class="drawer-head">
                <h3>Your Cart</h3>
                <button class="close-btn" id="drawer-close" aria-label="Close cart">✕</button>
            </div>
            <div class="ship-bar">
                <span id="ship-text"></span>
                <div class="ship-track"><div class="ship-fill" id="ship-fill"></div></div>
            </div>
            <div class="cart-items" id="cart-items"></div>
            <div class="drawer-foot" id="drawer-foot">
                <div class="coupon">
                    <input type="text" id="coupon-input" placeholder="Coupon code (try SAREE10)">
                    <button id="coupon-apply">Apply</button>
                </div>
                <div class="coupon-msg" id="coupon-msg"></div>
                <div class="sum-row"><span>Subtotal</span><span id="sum-sub">₹0</span></div>
                <div class="sum-row"><span>Discount</span><span id="sum-disc">−₹0</span></div>
                <div class="sum-row"><span>Shipping</span><span id="sum-ship">₹0</span></div>
                <div class="sum-row total"><span>Total</span><span id="sum-total">₹0</span></div>
                <button class="btn btn-primary" id="checkout-btn">Proceed to Checkout</button>
                <button class="clear-link" id="clear-cart">Clear cart</button>
            </div>
        </aside>

        <div class="modal" id="modal" role="dialog" aria-modal="true"></div>
        <div class="toast" id="toast"></div>
        <button class="to-top" id="to-top" aria-label="Back to top">↑</button>`;
}

/* ---------------------------------------------------------
   4. PRODUCT CARD RENDERING
   --------------------------------------------------------- */
function productCard(p, i = 0) {
    const stars = '★'.repeat(Math.round(p.rating)) + '☆'.repeat(5 - Math.round(p.rating));
    return `
    <article class="product-card" style="animation-delay:${Math.min(i, 12) * 60}ms">
        <div class="p-media" data-view="${p.id}">
            ${artHTML(p)}
            ${p.badge ? `<span class="p-tag">${p.badge}</span>` : ''}
            <span class="p-discount">${discountPct(p)}% OFF</span>
            <button class="p-quick" data-view="${p.id}">👁 Quick View</button>
        </div>
        <div class="p-body">
            <span class="p-cat">${catName(p.cat)}</span>
            <h3>${p.name}</h3>
            <p class="p-desc">${p.desc}</p>
            <div class="p-rating">${stars} <span>(${p.reviews})</span></div>
            <div class="p-bottom">
                <div class="p-price"><strong>${money(p.price)}</strong><del>${money(p.old)}</del></div>
                <button class="add-btn" data-add="${p.id}">Add to Cart</button>
            </div>
        </div>
    </article>`;
}

function renderCategories() {
    const grid = $('#category-grid');
    if (!grid) return;
    grid.innerHTML = CATEGORIES.map(c => `
        <a class="category-card reveal" href="collections.html?cat=${c.id}">
            <div class="p-art" style="--c1:${c.c1};--c2:${c.c2};--c3:${c.c3}"></div>
            <div class="cat-info">
                <h3>${c.name}</h3>
                <p>${c.tag}</p>
                <span>Explore →</span>
            </div>
        </a>`).join('');
}

function renderFeatured() {
    const grid = $('#featured-grid');
    if (!grid) return;
    const featured = PRODUCTS.filter(p => p.badge).slice(0, 8);
    grid.innerHTML = featured.map((p, i) => productCard(p, i)).join('');
}

/* ---------------------------------------------------------
   5. CART
   --------------------------------------------------------- */
function cartCount() { return cart.reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() { return cart.reduce((s, i) => s + getProduct(i.id).price * i.qty, 0); }

function addToCart(id, qty = 1, silent = false) {
    const item = cart.find(i => i.id === Number(id));
    if (item) item.qty += qty;
    else cart.push({ id: Number(id), qty });
    persistCart();
    if (!silent) showToast(`✅ ${getProduct(id).name} added to cart`);
    const badge = $('#cart-count');
    badge.classList.remove('bump');
    void badge.offsetWidth;          // restart animation
    badge.classList.add('bump');
}

function changeQty(id, delta) {
    const item = cart.find(i => i.id === Number(id));
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== Number(id));
    persistCart();
}

function removeItem(id) {
    cart = cart.filter(i => i.id !== Number(id));
    persistCart();
}

function persistCart() {
    save('se_cart', cart);
    renderCart();
}

function renderCart() {
    $('#cart-count').textContent = cartCount();

    const box = $('#cart-items');
    const foot = $('#drawer-foot');

    if (!cart.length) {
        box.innerHTML = `<div class="cart-empty"><div>🛍️</div><h4>Your cart is empty</h4><p>Add some beautiful sarees!</p></div>`;
        foot.style.display = 'none';
    } else {
        foot.style.display = '';
        box.innerHTML = cart.map(i => {
            const p = getProduct(i.id);
            return `
            <div class="cart-item">
                <div class="ci-thumb p-art" style="${artStyle(p)}"><img src="images/${p.id}.jpg" alt="" onerror="this.remove()"></div>
                <div class="ci-info">
                    <h5>${p.name}</h5>
                    <small>${catName(p.cat)}</small>
                    <div class="ci-price">${money(p.price * i.qty)}</div>
                    <div class="qty">
                        <button data-dec="${p.id}" aria-label="Decrease">−</button>
                        <span>${i.qty}</span>
                        <button data-inc="${p.id}" aria-label="Increase">+</button>
                    </div>
                </div>
                <button class="ci-remove" data-remove="${p.id}" aria-label="Remove">🗑</button>
            </div>`;
        }).join('');
    }

    // totals
    const sub = cartSubtotal();
    const rate = COUPONS[coupon] || 0;
    const disc = Math.round(sub * rate);
    const ship = sub === 0 || sub - disc >= FREE_SHIP_AT ? 0 : SHIPPING_FEE;
    $('#sum-sub').textContent = money(sub);
    $('#sum-disc').textContent = '−' + money(disc);
    $('#sum-ship').textContent = ship === 0 ? 'FREE' : money(ship);
    $('#sum-total').textContent = money(sub - disc + ship);

    // free shipping progress
    const left = FREE_SHIP_AT - (sub - disc);
    $('#ship-fill').style.width = Math.min(100, ((sub - disc) / FREE_SHIP_AT) * 100) + '%';
    $('#ship-text').textContent = sub === 0
        ? `Add items worth ${money(FREE_SHIP_AT)} for free shipping`
        : left > 0 ? `Add ${money(left)} more for FREE shipping 🚚` : '🎉 You have unlocked FREE shipping!';

    if (coupon && COUPONS[coupon]) {
        setCouponMsg(`Coupon ${coupon} applied — ${Math.round(rate * 100)}% off`, true);
    }
}

function setCouponMsg(text, ok) {
    const el = $('#coupon-msg');
    el.textContent = text;
    el.className = 'coupon-msg ' + (ok ? 'ok' : 'bad');
}

function applyCoupon() {
    const code = $('#coupon-input').value.trim().toUpperCase();
    if (!code) return setCouponMsg('Please enter a coupon code.', false);
    if (!COUPONS[code]) return setCouponMsg('Invalid coupon code.', false);
    coupon = code;
    save('se_coupon', coupon);
    renderCart();
}

function openCart() {
    $('#drawer').classList.add('open');
    $('#overlay').classList.add('show');
    document.body.classList.add('no-scroll');
}
function closeAll() {
    $('#drawer').classList.remove('open');
    $('#modal').classList.remove('open');
    $('#overlay').classList.remove('show');
    document.body.classList.remove('no-scroll');
}

function checkout() {
    if (!cart.length) return;
    const total = $('#sum-total').textContent;
    const orderId = 'SE' + Math.floor(100000 + Math.random() * 900000);
    $('#drawer').classList.remove('open');
    const modal = $('#modal');
    modal.innerHTML = `
        <button class="close-btn" data-close aria-label="Close">✕</button>
        <div class="success-box">
            <div class="tick">✓</div>
            <h2>Order Placed Successfully!</h2>
            <p>Thank you for shopping with Saree Elegance.<br>
               Order ID: <b>${orderId}</b> &nbsp;|&nbsp; Amount: <b>${total}</b><br>
               <small>(Demo checkout — connect a payment gateway to go live.)</small></p>
            <a href="collections.html" class="btn btn-primary">Continue Shopping</a>
        </div>`;
    modal.classList.add('open');
    cart = []; coupon = '';
    save('se_coupon', '');
    persistCart();
}

/* ---------------------------------------------------------
   6. QUICK VIEW MODAL
   --------------------------------------------------------- */
function openQuickView(id) {
    const p = getProduct(id);
    const modal = $('#modal');
    modal.innerHTML = `
        <button class="close-btn" data-close aria-label="Close">✕</button>
        <div class="qv-grid">
            <div class="qv-media">${artHTML(p)}</div>
            <div class="qv-info">
                <span class="p-cat">${catName(p.cat)}</span>
                <h2>${p.name}</h2>
                <div class="p-rating">${'★'.repeat(Math.round(p.rating))} <span>${p.rating} (${p.reviews} reviews)</span></div>
                <p>${p.desc}</p>
                <ul class="qv-meta">
                    <li><b>Fabric</b> ${p.fabric}</li>
                    <li><b>Work</b> ${p.work}</li>
                    <li><b>Length</b> 5.5 m saree + 0.8 m blouse piece</li>
                    <li><b>Care</b> Dry clean recommended</li>
                </ul>
                <div class="qv-price">${money(p.price)}<del>${money(p.old)}</del></div>
                <div class="qv-actions">
                    <div class="qty" id="qv-qty">
                        <button data-qv="-1">−</button><span id="qv-n">1</span><button data-qv="1">+</button>
                    </div>
                    <button class="btn btn-primary" id="qv-add" data-id="${p.id}">Add to Cart</button>
                </div>
            </div>
        </div>`;
    modal.classList.add('open');
    $('#overlay').classList.add('show');
    document.body.classList.add('no-scroll');
}

/* ---------------------------------------------------------
   7. SEARCH (live suggestions + redirect to collections)
   --------------------------------------------------------- */
function searchProducts(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(p =>
        (p.name + ' ' + catName(p.cat) + ' ' + p.fabric + ' ' + p.desc + ' ' + p.work)
            .toLowerCase().includes(q));
}

function initSearch() {
    const input = $('#search-input');
    const box = $('#suggestions');

    // Pre-fill search box from URL on collections page
    const urlQ = new URLSearchParams(location.search).get('q');
    if (urlQ) input.value = urlQ;

    input.addEventListener('input', () => {
        const q = input.value;
        if (page === 'collections') { state.q = q; renderCollection(); }
        if (!q.trim()) { box.classList.remove('show'); return; }
        const res = searchProducts(q).slice(0, 5);
        box.innerHTML = res.length
            ? res.map(p => `
                <div class="sg-item" data-view="${p.id}">
                    <div class="sg-thumb p-art" style="${artStyle(p)}"></div>
                    <div><h5>${p.name}</h5><small>${catName(p.cat)} • ${money(p.price)}</small></div>
                </div>`).join('')
            : `<div class="sg-empty">No sarees found for "${q}"</div>`;
        box.classList.add('show');
    });

    $('#search-form').addEventListener('submit', e => {
        e.preventDefault();
        const q = input.value.trim();
        if (page === 'collections') {
            state.q = q; renderCollection(); box.classList.remove('show');
        } else {
            location.href = 'collections.html' + (q ? '?q=' + encodeURIComponent(q) : '');
        }
    });

    document.addEventListener('click', e => {
        if (!e.target.closest('.search-wrap')) box.classList.remove('show');
    });
}

/* ---------------------------------------------------------
   8. COLLECTIONS PAGE (filter, sort, price)
   --------------------------------------------------------- */
const state = { cat: 'all', sort: 'featured', price: 'all', q: '' };

function initCollections() {
    const params = new URLSearchParams(location.search);
    state.cat = params.get('cat') || 'all';
    state.q = params.get('q') || '';

    const chips = $('#chips');
    chips.innerHTML = [{ id: 'all', name: 'All' }, ...CATEGORIES]
        .map(c => `<button class="chip ${state.cat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');

    chips.addEventListener('click', e => {
        const b = e.target.closest('.chip');
        if (!b) return;
        state.cat = b.dataset.cat;
        $$('.chip').forEach(c => c.classList.toggle('active', c === b));
        renderCollection();
    });
    $('#sort').addEventListener('change', e => { state.sort = e.target.value; renderCollection(); });
    $('#price-filter').addEventListener('change', e => { state.price = e.target.value; renderCollection(); });
    $('#clear-filters').addEventListener('click', () => {
        state.cat = 'all'; state.sort = 'featured'; state.price = 'all'; state.q = '';
        $('#sort').value = 'featured'; $('#price-filter').value = 'all'; $('#search-input').value = '';
        $$('.chip').forEach(c => c.classList.toggle('active', c.dataset.cat === 'all'));
        renderCollection();
    });
    renderCollection();
}

function renderCollection() {
    let list = [...PRODUCTS];

    if (state.cat !== 'all') list = list.filter(p => p.cat === state.cat);
    if (state.q.trim()) {
        const found = searchProducts(state.q).map(p => p.id);
        list = list.filter(p => found.includes(p.id));
    }
    if (state.price !== 'all') {
        const [min, max] = state.price.split('-').map(Number);
        list = list.filter(p => p.price >= min && p.price < max);
    }

    switch (state.sort) {
        case 'low':    list.sort((a, b) => a.price - b.price); break;
        case 'high':   list.sort((a, b) => b.price - a.price); break;
        case 'rating': list.sort((a, b) => b.rating - a.rating); break;
        case 'name':   list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    $('#product-grid').innerHTML = list.map((p, i) => productCard(p, i)).join('');
    $('#empty').hidden = list.length > 0;
    $('#result-count').textContent =
        `Showing ${list.length} saree${list.length === 1 ? '' : 's'}` +
        (state.q.trim() ? ` for "${state.q.trim()}"` : '');
}

/* ---------------------------------------------------------
   9. UI EXTRAS: toast, reveal, countdown, scroll, forms
   --------------------------------------------------------- */
let toastTimer;
function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function initReveal() {
    const items = $$('.reveal');
    if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('visible')); return; }
    const io = new IntersectionObserver(entries => {
        entries.forEach(en => {
            if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); }
        });
    }, { threshold: 0.12 });
    items.forEach((el, i) => { el.style.transitionDelay = (i % 4) * 90 + 'ms'; io.observe(el); });
}

function initCountdown() {
    if (!$('#countdown')) return;
    let end = Number(localStorage.getItem('se_offer_end'));
    if (!end || end < Date.now()) {
        end = Date.now() + 3 * 24 * 3600 * 1000;   // offer repeats every 3 days
        try { localStorage.setItem('se_offer_end', end); } catch (e) { /* ignore */ }
    }
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
        let diff = Math.max(0, end - Date.now());
        const d = Math.floor(diff / 864e5); diff -= d * 864e5;
        const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
        const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
        const s = Math.floor(diff / 1e3);
        $('#cd-d').textContent = pad(d); $('#cd-h').textContent = pad(h);
        $('#cd-m').textContent = pad(m); $('#cd-s').textContent = pad(s);
    };
    tick(); setInterval(tick, 1000);
}

function initContactForm() {
    const form = $('#contact-form');
    if (!form) return;
    const rules = {
        'c-name':    v => v.trim().length >= 2 ? '' : 'Please enter your name.',
        'c-email':   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email.',
        'c-phone':   v => !v || /^[6-9]\d{9}$/.test(v.replace(/\s/g, '')) ? '' : 'Enter a valid 10-digit mobile number.',
        'c-message': v => v.trim().length >= 10 ? '' : 'Message should be at least 10 characters.'
    };
    form.addEventListener('submit', e => {
        e.preventDefault();
        let ok = true;
        Object.keys(rules).forEach(id => {
            const input = $('#' + id);
            const msg = rules[id](input.value);
            input.parentElement.classList.toggle('invalid', !!msg);
            input.nextElementSibling.textContent = msg;
            if (msg) ok = false;
        });
        if (ok) {
            form.reset();
            $('#form-success').hidden = false;
            showToast('✅ Message sent!');
            setTimeout(() => ($('#form-success').hidden = true), 5000);
        }
    });
}

/* ---------------------------------------------------------
   10. GLOBAL EVENT HANDLING
   --------------------------------------------------------- */
function bindEvents() {
    document.addEventListener('click', e => {
        const t = e.target;

        const add = t.closest('[data-add]');
        if (add) {
            addToCart(add.dataset.add);
            add.textContent = 'Added ✓';
            setTimeout(() => (add.textContent = 'Add to Cart'), 1200);
            return;
        }

        const view = t.closest('[data-view]');
        if (view) { $('#suggestions').classList.remove('show'); openQuickView(view.dataset.view); return; }

        if (t.closest('#cart-btn')) return openCart();
        if (t.closest('#drawer-close') || t.closest('[data-close]') || t.id === 'overlay') return closeAll();

        const inc = t.closest('[data-inc]');  if (inc) return changeQty(inc.dataset.inc, 1);
        const dec = t.closest('[data-dec]');  if (dec) return changeQty(dec.dataset.dec, -1);
        const rem = t.closest('[data-remove]'); if (rem) return removeItem(rem.dataset.remove);

        if (t.closest('#coupon-apply')) return applyCoupon();
        if (t.closest('#checkout-btn')) return checkout();
        if (t.closest('#clear-cart')) { cart = []; persistCart(); return; }

        const qv = t.closest('[data-qv]');
        if (qv) {
            const n = $('#qv-n');
            n.textContent = Math.max(1, Number(n.textContent) + Number(qv.dataset.qv));
            return;
        }
        const qvAdd = t.closest('#qv-add');
        if (qvAdd) {
            addToCart(qvAdd.dataset.id, Number($('#qv-n').textContent));
            closeAll();
            return;
        }

        if (t.closest('#hamburger')) return $('#nav-links').classList.toggle('open');
        if (t.closest('#to-top')) return window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });

    $('#newsletter').addEventListener('submit', e => {
        e.preventDefault();
        e.target.reset();
        showToast('💌 Thanks for subscribing!');
    });

    window.addEventListener('scroll', () => {
        $('#navbar').classList.toggle('scrolled', window.scrollY > 10);
        $('#to-top').classList.toggle('show', window.scrollY > 500);
    }, { passive: true });
}

/* ---------------------------------------------------------
   11. START
   --------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
    renderLayout();
    renderCategories();
    renderFeatured();
    initSearch();
    bindEvents();
    renderCart();
    if (page === 'collections') initCollections();
    initContactForm();
    initCountdown();
    initReveal();
});
