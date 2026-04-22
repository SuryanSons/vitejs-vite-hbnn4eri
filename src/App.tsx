import { useState, useEffect, useContext, createContext, useRef } from “react”;

// ─── GLOBAL STATE ────────────────────────────────────────────────────────────
const AppContext = createContext();

const ADMIN_PASSWORD = “SuryanSons@2024”;
const ADMIN_EMAIL = “suryanabhishek2015@gmail.com”;
const WHATSAPP_NUMBER = “919310062035”;

// EmailJS config – owner fills in their EmailJS keys
const EMAILJS_SERVICE = “service_suryansons”;
const EMAILJS_TEMPLATE_ORDER = “template_order”;
const EMAILJS_TEMPLATE_CONFIRM = “template_confirm”;
const EMAILJS_PUBLIC_KEY = “YOUR_EMAILJS_PUBLIC_KEY”;

const CATEGORIES = [
{ id: “kurtis”, label: “Kurtis”, emoji: “👗” },
{ id: “suits”, label: “Suits & Dress Material”, emoji: “✨” },
{ id: “raw”, label: “Raw Material / Fabric”, emoji: “🧵” },
{ id: “readymade”, label: “Readymade Wear”, emoji: “👚” },
{ id: “nightsuits”, label: “Night Suits”, emoji: “🌙” },
{ id: “pjs”, label: “PJs / Loungewear”, emoji: “🌸” },
{ id: “kids”, label: “Kids Wear”, emoji: “🎀” },
{ id: “tshirts”, label: “T-Shirts”, emoji: “👕” },
{ id: “bangles”, label: “Bangles & Accessories”, emoji: “💫” },
{ id: “blankets”, label: “Blankets”, emoji: “🌿” },
];

const INITIAL_PRODUCTS = [
// Kurtis
{ id: 1, name: “Floral Anarkali Kurti”, category: “kurtis”, price: 899, originalPrice: 1299, stock: 15, sizes: [“S”,“M”,“L”,“XL”,“XXL”], description: “Elegant floral printed anarkali kurti in soft georgette fabric. Perfect for casual and festive occasions.”, image: “https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80”, featured: true, new: true },
{ id: 2, name: “Cotton Straight Kurti”, category: “kurtis”, price: 649, originalPrice: 849, stock: 22, sizes: [“S”,“M”,“L”,“XL”], description: “Breathable pure cotton straight cut kurti with delicate embroidery.”, image: “https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=400&q=80”, featured: false, new: false },
{ id: 3, name: “Chanderi Silk Kurti”, category: “kurtis”, price: 1299, originalPrice: 1799, stock: 8, sizes: [“S”,“M”,“L”,“XL”,“XXL”], description: “Luxurious Chanderi silk kurti with zari border detailing.”, image: “https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80”, featured: true, new: false },
// Suits
{ id: 4, name: “Embroidered Salwar Suit”, category: “suits”, price: 1899, originalPrice: 2499, stock: 10, sizes: [“S”,“M”,“L”,“XL”], description: “Beautifully embroidered salwar suit set with dupatta. Ready to wear.”, image: “https://images.unsplash.com/photo-1609349093478-f8f56b76c934?w=400&q=80”, featured: true, new: true },
{ id: 5, name: “Georgette Dress Material”, category: “suits”, price: 799, originalPrice: 999, stock: 30, sizes: [“Free Size”], description: “Premium georgette fabric dress material for custom stitching.”, image: “https://images.unsplash.com/photo-1558171813-2c2d8cf27a7e?w=400&q=80”, featured: false, new: false },
// Raw Material
{ id: 6, name: “Pure Silk Fabric (1m)”, category: “raw”, price: 599, originalPrice: 799, stock: 50, sizes: [“Per Meter”], description: “Pure Banarasi silk fabric. Sold per meter. Ideal for blouses and festive wear.”, image: “https://images.unsplash.com/photo-1558171813-2c2d8cf27a7e?w=400&q=80”, featured: false, new: false },
{ id: 7, name: “Cotton Lawn Fabric (1m)”, category: “raw”, price: 149, originalPrice: 199, stock: 100, sizes: [“Per Meter”], description: “Soft cotton lawn fabric perfect for casual wear.”, image: “https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=400&q=80”, featured: false, new: false },
// Readymade
{ id: 8, name: “Embellished Party Wear”, category: “readymade”, price: 2499, originalPrice: 3499, stock: 5, sizes: [“S”,“M”,“L”,“XL”], description: “Stunning readymade embellished party wear perfect for celebrations.”, image: “https://images.unsplash.com/photo-1583391733981-8498408ee4b6?w=400&q=80”, featured: true, new: true },
{ id: 9, name: “Casual Printed Co-ord Set”, category: “readymade”, price: 999, originalPrice: 1299, stock: 18, sizes: [“S”,“M”,“L”,“XL”,“XXL”], description: “Trendy printed co-ord set for effortless everyday styling.”, image: “https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400&q=80”, featured: false, new: true },
// Night Suits
{ id: 10, name: “Satin Night Suit Set”, category: “nightsuits”, price: 799, originalPrice: 1099, stock: 20, sizes: [“S”,“M”,“L”,“XL”,“XXL”], description: “Silky smooth satin night suit with printed top and trousers.”, image: “https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80”, featured: false, new: false },
{ id: 11, name: “Hooded Winter Night Suit”, category: “nightsuits”, price: 1099, originalPrice: 1499, stock: 12, sizes: [“S”,“M”,“L”,“XL”], description: “Warm and cozy hooded night suit with fleece lining.”, image: “https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=400&q=80”, featured: false, new: false },
// PJs
{ id: 12, name: “Cotton PJ Set – Floral”, category: “pjs”, price: 549, originalPrice: 699, stock: 25, sizes: [“S”,“M”,“L”,“XL”,“XXL”], description: “Comfortable pure cotton PJ set with a pretty floral print.”, image: “https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400&q=80”, featured: false, new: false },
// Kids
{ id: 13, name: “Girls Frock – Butterfly Print”, category: “kids”, price: 499, originalPrice: 699, stock: 30, sizes: [“2-3Y”,“3-4Y”,“4-5Y”,“5-6Y”,“6-7Y”], description: “Adorable butterfly printed frock for little girls.”, image: “https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&q=80”, featured: true, new: true },
{ id: 14, name: “Kids Cotton Kurta Set”, category: “kids”, price: 649, originalPrice: 849, stock: 15, sizes: [“2-3Y”,“3-4Y”,“4-5Y”,“5-6Y”,“6-7Y”,“7-8Y”], description: “Festive cotton kurta set for kids with matching bottom.”, image: “https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=400&q=80”, featured: false, new: false },
// T-Shirts
{ id: 15, name: “Women’s Graphic Tee”, category: “tshirts”, price: 449, originalPrice: 599, stock: 40, sizes: [“XS”,“S”,“M”,“L”,“XL”], description: “Trendy graphic printed tee in 100% cotton.”, image: “https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400&q=80”, featured: false, new: false },
{ id: 16, name: “Solid Crop T-Shirt”, category: “tshirts”, price: 349, originalPrice: 499, stock: 35, sizes: [“XS”,“S”,“M”,“L”,“XL”], description: “Casual solid crop tee – a wardrobe essential.”, image: “https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=400&q=80”, featured: false, new: true },
// Bangles
{ id: 17, name: “Gold Plated Bangle Set”, category: “bangles”, price: 299, originalPrice: 499, stock: 50, sizes: [“2.4”,“2.6”,“2.8”], description: “Elegant gold plated bangle set of 12 pieces.”, image: “https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400&q=80”, featured: false, new: false },
{ id: 18, name: “Oxidised Silver Bangles”, category: “bangles”, price: 249, originalPrice: 399, stock: 45, sizes: [“2.4”,“2.6”,“2.8”], description: “Trendy oxidised silver bangles set of 6.”, image: “https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80”, featured: false, new: true },
// Blankets
{ id: 19, name: “Woolen Throw Blanket”, category: “blankets”, price: 1299, originalPrice: 1799, stock: 20, sizes: [“Single”,“Double”], description: “Soft woolen throw blanket with ethnic block print.”, image: “https://images.unsplash.com/photo-1580301762395-21ce84d00bc6?w=400&q=80”, featured: false, new: false },
{ id: 20, name: “AC Mink Blanket”, category: “blankets”, price: 899, originalPrice: 1199, stock: 25, sizes: [“Single”,“Double”,“King”], description: “Lightweight yet warm mink AC blanket – perfect for summers.”, image: “https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400&q=80”, featured: false, new: false },
];

function generateOrderId() {
return “SS” + Date.now().toString().slice(-8);
}

// ─── ROOT APP ─────────────────────────────────────────────────────────────────
export default function App() {
const [page, setPage] = useState(“home”);
const [products, setProducts] = useState(() => {
try { return JSON.parse(localStorage.getItem(“ss_products”)) || INITIAL_PRODUCTS; } catch { return INITIAL_PRODUCTS; }
});
const [cart, setCart] = useState(() => {
try { return JSON.parse(localStorage.getItem(“ss_cart”)) || []; } catch { return []; }
});
const [orders, setOrders] = useState(() => {
try { return JSON.parse(localStorage.getItem(“ss_orders”)) || []; } catch { return []; }
});
const [users, setUsers] = useState(() => {
try { return JSON.parse(localStorage.getItem(“ss_users”)) || []; } catch { return []; }
});
const [currentUser, setCurrentUser] = useState(() => {
try { return JSON.parse(localStorage.getItem(“ss_currentUser”)) || null; } catch { return null; }
});
const [isAdmin, setIsAdmin] = useState(false);
const [selectedCategory, setSelectedCategory] = useState(“all”);
const [selectedProduct, setSelectedProduct] = useState(null);
const [searchQuery, setSearchQuery] = useState(””);
const [toast, setToast] = useState(null);

useEffect(() => { localStorage.setItem(“ss_products”, JSON.stringify(products)); }, [products]);
useEffect(() => { localStorage.setItem(“ss_cart”, JSON.stringify(cart)); }, [cart]);
useEffect(() => { localStorage.setItem(“ss_orders”, JSON.stringify(orders)); }, [orders]);
useEffect(() => { localStorage.setItem(“ss_users”, JSON.stringify(users)); }, [users]);
useEffect(() => { localStorage.setItem(“ss_currentUser”, JSON.stringify(currentUser)); }, [currentUser]);

const showToast = (msg, type = “success”) => {
setToast({ msg, type });
setTimeout(() => setToast(null), 3000);
};

const addToCart = (product, size, qty = 1) => {
const existing = cart.find(i => i.productId === product.id && i.size === size);
if (existing) {
setCart(cart.map(i => i.productId === product.id && i.size === size ? { …i, qty: i.qty + qty } : i));
} else {
setCart([…cart, { productId: product.id, size, qty, price: product.price, name: product.name, image: product.image }]);
}
showToast(`${product.name} added to cart!`);
};

const removeFromCart = (productId, size) => setCart(cart.filter(i => !(i.productId === productId && i.size === size)));
const updateCartQty = (productId, size, qty) => {
if (qty < 1) { removeFromCart(productId, size); return; }
setCart(cart.map(i => i.productId === productId && i.size === size ? { …i, qty } : i));
};
const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
const cartCount = cart.reduce((s, i) => s + i.qty, 0);

const placeOrder = (orderData) => {
const order = { …orderData, id: generateOrderId(), date: new Date().toISOString(), status: “Confirmed” };
const updatedOrders = [order, …orders];
setOrders(updatedOrders);
localStorage.setItem(“ss_orders”, JSON.stringify(updatedOrders));
// Deduct stock
const updatedProducts = products.map(p => {
const item = order.items.find(i => i.productId === p.id);
if (item) return { …p, stock: Math.max(0, p.stock - item.qty) };
return p;
});
setProducts(updatedProducts);
setCart([]);
sendWhatsAppNotification(order);
return order;
};

const sendWhatsAppNotification = (order) => {
const items = order.items.map(i => `${i.name} (${i.size}) x${i.qty}`).join(”, “);
const msg = `🛍️ *New Order – SuryanSons*\n\nOrder ID: ${order.id}\nCustomer: ${order.customerName}\nPhone: ${order.phone}\nEmail: ${order.email}\nItems: ${items}\nTotal: ₹${order.total}\nAddress: ${order.address}, ${order.city}, ${order.pincode}\n\n_Payment: Online (Prepaid)_`;
window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`, “_blank”);
};

const ctx = {
page, setPage, products, setProducts, cart, addToCart, removeFromCart, updateCartQty,
cartTotal, cartCount, orders, setOrders, users, setUsers, currentUser, setCurrentUser,
isAdmin, setIsAdmin, selectedCategory, setSelectedCategory, selectedProduct, setSelectedProduct,
searchQuery, setSearchQuery, showToast, placeOrder
};

return (
<AppContext.Provider value={ctx}>
<style>{GLOBAL_CSS}</style>
{toast && <Toast msg={toast.msg} type={toast.type} />}
{!isAdmin && <Navbar />}
<main>
{isAdmin ? <AdminDashboard /> :
page === “home” ? <HomePage /> :
page === “shop” ? <ShopPage /> :
page === “product” ? <ProductPage /> :
page === “cart” ? <CartPage /> :
page === “checkout” ? <CheckoutPage /> :
page === “orders” ? <OrdersPage /> :
page === “account” ? <AccountPage /> :
page === “about” ? <AboutPage /> :
page === “contact” ? <ContactPage /> :
page === “login” ? <LoginPage /> :
page === “signup” ? <SignupPage /> :
page === “admin-login” ? <AdminLoginPage /> :
<HomePage />}
</main>
{!isAdmin && <Footer />}
</AppContext.Provider>
);
}

// ─── TOAST ────────────────────────────────────────────────────────────────────
function Toast({ msg, type }) {
return <div className={`toast toast-${type}`}>{msg}</div>;
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
const { setPage, cartCount, currentUser, setCurrentUser, setIsAdmin, searchQuery, setSearchQuery, setSelectedCategory } = useContext(AppContext);
const [menuOpen, setMenuOpen] = useState(false);
const [searchOpen, setSearchOpen] = useState(false);

const logout = () => { setCurrentUser(null); setPage(“home”); };

const handleSearch = (e) => {
e.preventDefault();
if (searchQuery.trim()) { setSelectedCategory(“all”); setPage(“shop”); }
};

return (
<nav className="navbar">
<div className="nav-inner">
<button className=“nav-menu-btn” onClick={() => setMenuOpen(!menuOpen)}>☰</button>
<div className=“nav-logo” onClick={() => setPage(“home”)}>
<span className="logo-main">SURYAN</span><span className="logo-sub">SONS</span>
</div>
<div className="nav-links">
<button onClick={() => { setSelectedCategory(“all”); setPage(“shop”); }}>Shop</button>
<button onClick={() => setPage(“about”)}>About</button>
<button onClick={() => setPage(“contact”)}>Contact</button>
</div>
<div className="nav-actions">
{searchOpen ? (
<form onSubmit={handleSearch} className="nav-search-form">
<input autoFocus value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder=“Search…” className=“nav-search-input” />
<button type=“button” onClick={() => setSearchOpen(false)}>✕</button>
</form>
) : (
<button className=“icon-btn” onClick={() => setSearchOpen(true)} title=“Search”>🔍</button>
)}
<button className=“icon-btn” onClick={() => setPage(currentUser ? “account” : “login”)} title=“Account”>👤</button>
<button className=“icon-btn cart-btn” onClick={() => setPage(“cart”)} title=“Cart”>
🛍️ {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
</button>
</div>
</div>
{menuOpen && (
<div className="mobile-menu">
<button onClick={() => { setSelectedCategory(“all”); setPage(“shop”); setMenuOpen(false); }}>Shop All</button>
{CATEGORIES.slice(0, 5).map(c => (
<button key={c.id} onClick={() => { setSelectedCategory(c.id); setPage(“shop”); setMenuOpen(false); }}>{c.emoji} {c.label}</button>
))}
<button onClick={() => { setPage(“about”); setMenuOpen(false); }}>About Us</button>
<button onClick={() => { setPage(“contact”); setMenuOpen(false); }}>Contact</button>
{currentUser ? (
<>
<button onClick={() => { setPage(“orders”); setMenuOpen(false); }}>My Orders</button>
<button onClick={() => { logout(); setMenuOpen(false); }}>Logout</button>
</>
) : (
<button onClick={() => { setPage(“login”); setMenuOpen(false); }}>Login / Signup</button>
)}
</div>
)}
</nav>
);
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage() {
const { setPage, setSelectedCategory, products } = useContext(AppContext);
const featured = products.filter(p => p.featured).slice(0, 4);
const newArrivals = products.filter(p => p.new).slice(0, 4);

return (
<div className="home">
{/* Hero */}
<section className="hero">
<div className="hero-bg">
<div className="hero-overlay" />
<img src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=1400&q=80" alt="hero" className="hero-img" />
</div>
<div className="hero-content">
<p className="hero-eyebrow">EST. 2024 · NEW DELHI</p>
<h1 className="hero-title">SURYAN<br /><span>SONS</span></h1>
<p className="hero-tagline">An exclusive collection of shades<br />for every modern-day woman.</p>
<div className="hero-btns">
<button className=“btn-primary” onClick={() => setPage(“shop”)}>Explore Collection</button>
<button className=“btn-ghost” onClick={() => { setSelectedCategory(“kurtis”); setPage(“shop”); }}>Shop Kurtis</button>
</div>
</div>
<div className="hero-scroll">scroll ↓</div>
</section>

```
  {/* Marquee */}
  <div className="marquee-bar">
    <div className="marquee-inner">
      {["Kurtis", "Suits", "Readymade Wear", "Kids Wear", "Night Suits", "PJ Sets", "Bangles", "Fabrics", "T-Shirts", "Blankets"].map((t, i) => (
        <span key={i}>✦ {t}</span>
      ))}
      {["Kurtis", "Suits", "Readymade Wear", "Kids Wear", "Night Suits", "PJ Sets", "Bangles", "Fabrics", "T-Shirts", "Blankets"].map((t, i) => (
        <span key={`b${i}`}>✦ {t}</span>
      ))}
    </div>
  </div>

  {/* Category Grid */}
  <section className="section">
    <div className="section-header">
      <h2>Shop by Category</h2>
      <p>Your one stop for all your clothing needs</p>
    </div>
    <div className="category-grid">
      {CATEGORIES.map(c => (
        <button key={c.id} className="cat-card" onClick={() => { setSelectedCategory(c.id); setPage("shop"); }}>
          <span className="cat-emoji">{c.emoji}</span>
          <span className="cat-label">{c.label}</span>
        </button>
      ))}
    </div>
  </section>

  {/* Featured */}
  <section className="section section-dark">
    <div className="section-header light">
      <h2>Featured Collection</h2>
      <p>Handpicked favourites from our store</p>
    </div>
    <ProductGrid products={featured} />
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <button className="btn-outline-white" onClick={() => setPage("shop")}>View All Products →</button>
    </div>
  </section>

  {/* USP Strip */}
  <section className="usp-strip">
    {[
      { icon: "🚚", title: "Pan India Delivery", desc: "We ship everywhere in India" },
      { icon: "💳", title: "Online Payment", desc: "Secure UPI, cards & net banking" },
      { icon: "📦", title: "Easy Returns", desc: "7-day return policy" },
      { icon: "💬", title: "WhatsApp Support", desc: "Chat with us directly" },
    ].map((u, i) => (
      <div key={i} className="usp-item">
        <span className="usp-icon">{u.icon}</span>
        <div><strong>{u.title}</strong><p>{u.desc}</p></div>
      </div>
    ))}
  </section>

  {/* New Arrivals */}
  <section className="section">
    <div className="section-header">
      <h2>New Arrivals</h2>
      <p>Fresh styles, just dropped</p>
    </div>
    <ProductGrid products={newArrivals} />
  </section>

  {/* Banner */}
  <section className="mid-banner">
    <div className="mid-banner-content">
      <h2>Dress for Every Occasion</h2>
      <p>From daily casuals to festive wear — SuryanSons has it all.</p>
      <button className="btn-primary" onClick={() => setPage("shop")}>Shop Now</button>
    </div>
  </section>
</div>
```

);
}

// ─── PRODUCT GRID ─────────────────────────────────────────────────────────────
function ProductGrid({ products }) {
const { setSelectedProduct, setPage, addToCart, showToast } = useContext(AppContext);
if (!products.length) return <p style={{ textAlign: “center”, padding: “2rem”, opacity: .5 }}>No products found.</p>;
return (
<div className="product-grid">
{products.map(p => (
<ProductCard key={p.id} product={p} />
))}
</div>
);
}

function ProductCard({ product: p }) {
const { setSelectedProduct, setPage } = useContext(AppContext);
const discount = Math.round((1 - p.price / p.originalPrice) * 100);
return (
<div className=“product-card” onClick={() => { setSelectedProduct(p); setPage(“product”); }}>
<div className="product-img-wrap">
<img src={p.image} alt={p.name} className="product-img" loading="lazy" />
<div className="product-badges">
{p.new && <span className="badge badge-new">NEW</span>}
{discount > 0 && <span className="badge badge-sale">-{discount}%</span>}
{p.stock === 0 && <span className="badge badge-oos">OUT OF STOCK</span>}
</div>
{p.stock > 0 && p.stock <= 5 && <div className="low-stock">Only {p.stock} left!</div>}
</div>
<div className="product-info">
<p className="product-cat">{CATEGORIES.find(c => c.id === p.category)?.label}</p>
<h3 className="product-name">{p.name}</h3>
<div className="product-price-row">
<span className="product-price">₹{p.price.toLocaleString()}</span>
{p.originalPrice > p.price && <span className="product-original">₹{p.originalPrice.toLocaleString()}</span>}
</div>
</div>
</div>
);
}

// ─── SHOP PAGE ────────────────────────────────────────────────────────────────
function ShopPage() {
const { products, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useContext(AppContext);
const [sort, setSort] = useState(“default”);
const [priceMax, setPriceMax] = useState(5000);
const [showFilters, setShowFilters] = useState(false);

let filtered = products.filter(p => {
const matchCat = selectedCategory === “all” || p.category === selectedCategory;
const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.description.toLowerCase().includes(searchQuery.toLowerCase());
const matchPrice = p.price <= priceMax;
return matchCat && matchSearch && matchPrice;
});

if (sort === “price-asc”) filtered = […filtered].sort((a, b) => a.price - b.price);
if (sort === “price-desc”) filtered = […filtered].sort((a, b) => b.price - a.price);
if (sort === “new”) filtered = […filtered].sort((a, b) => b.new - a.new);

return (
<div className="shop-page">
<div className="shop-header">
<h1>Our Collection</h1>
<p>{filtered.length} product{filtered.length !== 1 ? “s” : “”}</p>
</div>
<div className="shop-layout">
{/* Sidebar */}
<aside className={`shop-sidebar ${showFilters ? "open" : ""}`}>
<div className="sidebar-section">
<h4>Categories</h4>
<button className={`cat-btn ${selectedCategory === "all" ? "active" : ""}`} onClick={() => setSelectedCategory(“all”)}>All Products</button>
{CATEGORIES.map(c => (
<button key={c.id} className={`cat-btn ${selectedCategory === c.id ? "active" : ""}`} onClick={() => setSelectedCategory(c.id)}>
{c.emoji} {c.label}
</button>
))}
</div>
<div className="sidebar-section">
<h4>Max Price: ₹{priceMax.toLocaleString()}</h4>
<input type=“range” min=“100” max=“5000” step=“100” value={priceMax} onChange={e => setPriceMax(Number(e.target.value))} className=“price-range” />
</div>
<div className="sidebar-section">
<h4>Sort By</h4>
<select value={sort} onChange={e => setSort(e.target.value)} className=“sort-select”>
<option value="default">Default</option>
<option value="price-asc">Price: Low to High</option>
<option value="price-desc">Price: High to Low</option>
<option value="new">New Arrivals First</option>
</select>
</div>
</aside>
{/* Products */}
<div className="shop-products">
<div className="shop-toolbar">
<button className=“filter-toggle-btn” onClick={() => setShowFilters(!showFilters)}>⚙ Filters</button>
<div className="search-bar">
<input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder=“Search products…” className=“search-input” />
</div>
</div>
<ProductGrid products={filtered} />
</div>
</div>
</div>
);
}

// ─── PRODUCT PAGE ─────────────────────────────────────────────────────────────
function ProductPage() {
const { selectedProduct: p, addToCart, setPage, products, setSelectedProduct } = useContext(AppContext);
const [size, setSize] = useState(””);
const [qty, setQty] = useState(1);
if (!p) { setPage(“shop”); return null; }
const discount = Math.round((1 - p.price / p.originalPrice) * 100);
const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 4);

const handleAddToCart = () => {
if (!size) { alert(“Please select a size.”); return; }
addToCart(p, size, qty);
};

const handleWhatsApp = () => {
const msg = `Hi SuryanSons! I'm interested in *${p.name}* (₹${p.price}). Please let me know about availability.`;
window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`, “_blank”);
};

return (
<div className="product-page">
<button className=“back-btn” onClick={() => setPage(“shop”)}>← Back to Shop</button>
<div className="product-detail">
<div className="product-detail-img">
<img src={p.image} alt={p.name} />
{discount > 0 && <div className="detail-badge">-{discount}% OFF</div>}
</div>
<div className="product-detail-info">
<p className="detail-cat">{CATEGORIES.find(c => c.id === p.category)?.label}</p>
<h1>{p.name}</h1>
<div className="detail-price-row">
<span className="detail-price">₹{p.price.toLocaleString()}</span>
{p.originalPrice > p.price && <span className="detail-original">₹{p.originalPrice.toLocaleString()}</span>}
{discount > 0 && <span className="detail-discount">{discount}% off</span>}
</div>
<p className="detail-desc">{p.description}</p>
<div className="size-section">
<p className="size-label">Select Size:</p>
<div className="size-btns">
{p.sizes.map(s => (
<button key={s} className={`size-btn ${size === s ? "active" : ""}`} onClick={() => setSize(s)}>{s}</button>
))}
</div>
</div>
<div className="qty-row">
<span>Qty:</span>
<button onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
<span>{qty}</span>
<button onClick={() => setQty(Math.min(p.stock, qty + 1))}>+</button>
<span className="stock-info">{p.stock > 0 ? `${p.stock} in stock` : “Out of stock”}</span>
</div>
<div className="detail-actions">
<button className=“btn-primary full-width” onClick={handleAddToCart} disabled={p.stock === 0}>
{p.stock === 0 ? “Out of Stock” : “Add to Cart”}
</button>
<button className="btn-whatsapp full-width" onClick={handleWhatsApp}>
💬 Ask on WhatsApp
</button>
</div>
<div className="detail-meta">
<span>🚚 Free shipping above ₹999</span>
<span>📦 7-day returns</span>
<span>✅ Genuine products</span>
</div>
</div>
</div>
{related.length > 0 && (
<div className="related">
<h3>You may also like</h3>
<ProductGrid products={related} />
</div>
)}
</div>
);
}

// ─── CART PAGE ────────────────────────────────────────────────────────────────
function CartPage() {
const { cart, removeFromCart, updateCartQty, cartTotal, setPage, products } = useContext(AppContext);
if (cart.length === 0) return (
<div className="empty-state">
<div className="empty-icon">🛍️</div>
<h2>Your cart is empty</h2>
<p>Add some beautiful items to your cart</p>
<button className=“btn-primary” onClick={() => setPage(“shop”)}>Start Shopping</button>
</div>
);
const shipping = cartTotal >= 999 ? 0 : 79;
return (
<div className="cart-page">
<h1>Shopping Cart</h1>
<div className="cart-layout">
<div className="cart-items">
{cart.map((item, i) => {
const product = products.find(p => p.id === item.productId);
return (
<div key={i} className="cart-item">
<img src={item.image} alt={item.name} className="cart-item-img" />
<div className="cart-item-info">
<h4>{item.name}</h4>
<p>Size: {item.size}</p>
<p className="cart-item-price">₹{item.price.toLocaleString()}</p>
</div>
<div className="cart-item-actions">
<div className="qty-row small">
<button onClick={() => updateCartQty(item.productId, item.size, item.qty - 1)}>−</button>
<span>{item.qty}</span>
<button onClick={() => updateCartQty(item.productId, item.size, item.qty + 1)}>+</button>
</div>
<p className="cart-item-subtotal">₹{(item.price * item.qty).toLocaleString()}</p>
<button className=“remove-btn” onClick={() => removeFromCart(item.productId, item.size)}>✕</button>
</div>
</div>
);
})}
</div>
<div className="cart-summary">
<h3>Order Summary</h3>
<div className="summary-row"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
<div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? “FREE” : `₹${shipping}`}</span></div>
{shipping > 0 && <p className="free-ship-note">Add ₹{999 - cartTotal} more for free shipping!</p>}
<div className="summary-row total"><span>Total</span><span>₹{(cartTotal + shipping).toLocaleString()}</span></div>
<button className=“btn-primary full-width” onClick={() => setPage(“checkout”)}>Proceed to Checkout</button>
<button className=“btn-ghost full-width” onClick={() => setPage(“shop”)}>Continue Shopping</button>
</div>
</div>
</div>
);
}

// ─── CHECKOUT PAGE ────────────────────────────────────────────────────────────
function CheckoutPage() {
const { cart, cartTotal, currentUser, setPage, placeOrder, showToast } = useContext(AppContext);
const [form, setForm] = useState({
name: currentUser?.name || “”, email: currentUser?.email || “”,
phone: “”, address: “”, city: “”, state: “”, pincode: “”,
paymentMethod: “upi”
});
const [placed, setPlaced] = useState(null);
const [loading, setLoading] = useState(false);

const shipping = cartTotal >= 999 ? 0 : 79;
const total = cartTotal + shipping;

const handleChange = e => setForm({ …form, [e.target.name]: e.target.value });

const handleSubmit = async () => {
const required = [“name”, “email”, “phone”, “address”, “city”, “state”, “pincode”];
if (required.some(f => !form[f].trim())) { showToast(“Please fill all required fields.”, “error”); return; }
if (!cart.length) { showToast(“Your cart is empty!”, “error”); return; }
setLoading(true);
const order = placeOrder({
…form, customerName: form.name, items: cart,
total, shipping, subtotal: cartTotal
});
setPlaced(order);
setLoading(false);
showToast(“Order placed successfully! 🎉”);
};

if (placed) return (
<div className="order-success">
<div className="success-icon">✅</div>
<h2>Order Confirmed!</h2>
<p className="order-id">Order ID: <strong>{placed.id}</strong></p>
<p>Thank you, <strong>{placed.customerName}</strong>! We’ve received your order.</p>
<p>A confirmation has been sent to <strong>{placed.email}</strong>.</p>
<p>The owner has been notified via WhatsApp.</p>
<div className="success-actions">
<button className=“btn-primary” onClick={() => setPage(“orders”)}>Track My Order</button>
<button className=“btn-ghost” onClick={() => setPage(“shop”)}>Continue Shopping</button>
</div>
</div>
);

return (
<div className="checkout-page">
<h1>Checkout</h1>
<div className="checkout-layout">
<div className="checkout-form">
<h3>Delivery Details</h3>
{[
{ name: “name”, label: “Full Name*”, type: “text” },
{ name: “email”, label: “Email Address*”, type: “email” },
{ name: “phone”, label: “Phone Number*”, type: “tel” },
{ name: “address”, label: “Address*”, type: “text” },
{ name: “city”, label: “City*”, type: “text” },
{ name: “state”, label: “State*”, type: “text” },
{ name: “pincode”, label: “Pincode*”, type: “text” },
].map(f => (
<div key={f.name} className="form-group">
<label>{f.label}</label>
<input name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} className="form-input" />
</div>
))}
<h3 style={{ marginTop: “1.5rem” }}>Payment Method</h3>
<div className="payment-options">
{[
{ value: “upi”, label: “UPI (PhonePe / GPay / Paytm)” },
{ value: “card”, label: “Credit / Debit Card” },
{ value: “netbanking”, label: “Net Banking” },
].map(opt => (
<label key={opt.value} className={`payment-opt ${form.paymentMethod === opt.value ? "active" : ""}`}>
<input type=“radio” name=“paymentMethod” value={opt.value} checked={form.paymentMethod === opt.value} onChange={handleChange} />
{opt.label}
</label>
))}
</div>
<p className="cod-note">⚠️ Cash on Delivery is not available currently. Online payment only.</p>
</div>
<div className="checkout-summary">
<h3>Your Order</h3>
{cart.map((item, i) => (
<div key={i} className="checkout-item">
<img src={item.image} alt={item.name} />
<div>
<p>{item.name}</p>
<p className="checkout-item-meta">Size: {item.size} · Qty: {item.qty}</p>
</div>
<span>₹{(item.price * item.qty).toLocaleString()}</span>
</div>
))}
<div className="summary-row"><span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span></div>
<div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? “FREE” : `₹${shipping}`}</span></div>
<div className="summary-row total"><span>Total</span><span>₹{total.toLocaleString()}</span></div>
<button className="btn-primary full-width" onClick={handleSubmit} disabled={loading}>
{loading ? “Placing Order…” : `Pay ₹${total.toLocaleString()} →`}
</button>
</div>
</div>
</div>
);
}

// ─── ORDERS PAGE ──────────────────────────────────────────────────────────────
function OrdersPage() {
const { orders, currentUser, setPage } = useContext(AppContext);
if (!currentUser) return (
<div className="empty-state">
<h2>Please login to view orders</h2>
<button className=“btn-primary” onClick={() => setPage(“login”)}>Login</button>
</div>
);
const myOrders = orders.filter(o => o.email === currentUser.email);
if (!myOrders.length) return (
<div className="empty-state">
<div className="empty-icon">📦</div>
<h2>No orders yet</h2>
<button className=“btn-primary” onClick={() => setPage(“shop”)}>Start Shopping</button>
</div>
);
return (
<div className="orders-page">
<h1>My Orders</h1>
{myOrders.map(o => (
<div key={o.id} className="order-card">
<div className="order-card-header">
<div><strong>Order #{o.id}</strong><span className="order-date">{new Date(o.date).toLocaleDateString(“en-IN”, { day: “numeric”, month: “short”, year: “numeric” })}</span></div>
<span className={`order-status status-${o.status.toLowerCase()}`}>{o.status}</span>
</div>
<div className="order-items-preview">
{o.items.map((item, i) => (
<div key={i} className="order-item-row">
<img src={item.image} alt={item.name} />
<span>{item.name} ({item.size}) × {item.qty}</span>
<span>₹{(item.price * item.qty).toLocaleString()}</span>
</div>
))}
</div>
<div className="order-total-row">
<span>Total Paid:</span><strong>₹{o.total.toLocaleString()}</strong>
</div>
</div>
))}
</div>
);
}

// ─── ACCOUNT PAGE ─────────────────────────────────────────────────────────────
function AccountPage() {
const { currentUser, setCurrentUser, setPage, orders } = useContext(AppContext);
if (!currentUser) { setPage(“login”); return null; }
const myOrders = orders.filter(o => o.email === currentUser.email);
return (
<div className="account-page">
<div className="account-hero">
<div className="account-avatar">{currentUser.name[0].toUpperCase()}</div>
<h2>Hello, {currentUser.name.split(” “)[0]}!</h2>
<p>{currentUser.email}</p>
</div>
<div className="account-grid">
<div className=“account-card” onClick={() => setPage(“orders”)}>
<span className="acc-icon">📦</span>
<h4>My Orders</h4>
<p>{myOrders.length} order{myOrders.length !== 1 ? “s” : “”} placed</p>
</div>
<div className=“account-card” onClick={() => setPage(“shop”)}>
<span className="acc-icon">🛍️</span>
<h4>Shop</h4>
<p>Browse our collection</p>
</div>
<div className=“account-card” onClick={() => {
const msg = “Hi SuryanSons! I need help with my order.”;
window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`, “_blank”);
}}>
<span className="acc-icon">💬</span>
<h4>Support</h4>
<p>Chat on WhatsApp</p>
</div>
<div className=“account-card danger” onClick={() => { setCurrentUser(null); setPage(“home”); }}>
<span className="acc-icon">🚪</span>
<h4>Logout</h4>
<p>Sign out of account</p>
</div>
</div>
</div>
);
}

// ─── LOGIN ────────────────────────────────────────────────────────────────────
function LoginPage() {
const { users, setCurrentUser, setPage, showToast } = useContext(AppContext);
const [form, setForm] = useState({ email: “”, password: “” });
const handleChange = e => setForm({ …form, [e.target.name]: e.target.value });
const handleSubmit = () => {
const user = users.find(u => u.email === form.email && u.password === form.password);
if (!user) { showToast(“Invalid email or password.”, “error”); return; }
setCurrentUser(user);
showToast(`Welcome back, ${user.name}!`);
setPage(“account”);
};
return (
<div className="auth-page">
<div className="auth-card">
<h2>Welcome Back</h2>
<p>Sign in to your SuryanSons account</p>
<div className="form-group"><label>Email</label><input name="email" type="email" value={form.email} onChange={handleChange} className="form-input" /></div>
<div className="form-group"><label>Password</label><input name="password" type="password" value={form.password} onChange={handleChange} className="form-input" /></div>
<button className="btn-primary full-width" onClick={handleSubmit}>Login</button>
<p className="auth-switch">Don’t have an account? <button onClick={() => setPage(“signup”)}>Sign up</button></p>
</div>
</div>
);
}

function SignupPage() {
const { users, setUsers, setCurrentUser, setPage, showToast } = useContext(AppContext);
const [form, setForm] = useState({ name: “”, email: “”, phone: “”, password: “” });
const handleChange = e => setForm({ …form, [e.target.name]: e.target.value });
const handleSubmit = () => {
if (!form.name || !form.email || !form.password) { showToast(“Please fill all fields.”, “error”); return; }
if (users.find(u => u.email === form.email)) { showToast(“Email already registered.”, “error”); return; }
const newUser = { …form, id: Date.now(), joinedAt: new Date().toISOString() };
const updated = […users, newUser];
setUsers(updated);
setCurrentUser(newUser);
showToast(`Welcome to SuryanSons, ${form.name}!`);
setPage(“account”);
};
return (
<div className="auth-page">
<div className="auth-card">
<h2>Create Account</h2>
<p>Join the SuryanSons family</p>
{[
{ name: “name”, label: “Full Name”, type: “text” },
{ name: “email”, label: “Email”, type: “email” },
{ name: “phone”, label: “Phone (optional)”, type: “tel” },
{ name: “password”, label: “Password”, type: “password” },
].map(f => (
<div key={f.name} className="form-group"><label>{f.label}</label><input name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} className="form-input" /></div>
))}
<button className="btn-primary full-width" onClick={handleSubmit}>Create Account</button>
<p className="auth-switch">Already have an account? <button onClick={() => setPage(“login”)}>Login</button></p>
</div>
</div>
);
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function AboutPage() {
return (
<div className="about-page">
<div className="about-hero">
<h1>About SuryanSons</h1>
<p>Your one stop for all your clothing needs</p>
</div>
<div className="about-content">
<div className="about-block">
<h2>Our Story</h2>
<p>SuryanSons was born from a passion for fashion and a deep understanding of the modern Indian woman. We believe every woman deserves to look and feel extraordinary — whether she’s dressing for a festive occasion, a casual outing, or a quiet evening at home.</p>
<p>From carefully curated kurtis and suits to comfortable nightwear, kids wear, and beautiful accessories — we bring you quality clothing at prices that make sense.</p>
</div>
<div className="about-values">
{[
{ title: “Quality First”, desc: “Every product is hand-selected for quality, comfort, and style.”, icon: “⭐” },
{ title: “Inclusive Sizing”, desc: “We offer a wide range of sizes so every woman finds her fit.”, icon: “👗” },
{ title: “Customer Love”, desc: “Your satisfaction is our priority — always.”, icon: “❤️” },
{ title: “Honest Pricing”, desc: “Great fashion shouldn’t cost a fortune.”, icon: “💰” },
].map((v, i) => (
<div key={i} className="value-card">
<span>{v.icon}</span>
<h4>{v.title}</h4>
<p>{v.desc}</p>
</div>
))}
</div>
<div className="about-taglines">
<blockquote>“An exclusive collection of shades for every modern-day woman.”</blockquote>
<blockquote>“Your one stop for all your clothing needs.”</blockquote>
</div>
</div>
</div>
);
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function ContactPage() {
const handleWhatsApp = () => {
const msg = “Hi SuryanSons! I have a query.”;
window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`, “_blank”);
};
return (
<div className="contact-page">
<h1>Get in Touch</h1>
<p className="contact-sub">Have a question or feedback? We’re here to help.</p>
<div className="contact-grid">
<div className="contact-card whatsapp-card" onClick={handleWhatsApp}>
<div className="contact-icon">💬</div>
<h3>WhatsApp Us</h3>
<p>Chat with us directly on WhatsApp for queries, complaints, or help with orders.</p>
<button className="btn-whatsapp">Open WhatsApp</button>
</div>
<div className="contact-card email-card">
<div className="contact-icon">📧</div>
<h3>Email Us</h3>
<p>Write to us at:<br /><a href="mailto:suryanabhishek2015@gmail.com">suryanabhishek2015@gmail.com</a></p>
<p style={{ marginTop: “.5rem”, fontSize: “.85rem”, opacity: .7 }}>We respond within 24 hours.</p>
</div>
<div className="contact-card">
<div className="contact-icon">⏰</div>
<h3>Business Hours</h3>
<p>Monday – Saturday<br />10:00 AM – 8:00 PM</p>
<p style={{ marginTop: “.5rem”, fontSize: “.85rem”, opacity: .7 }}>Sunday: 11:00 AM – 6:00 PM</p>
</div>
<div className="contact-card">
<div className="contact-icon">📦</div>
<h3>Returns & Refunds</h3>
<p>7-day easy return policy. Contact us via WhatsApp or email to initiate a return.</p>
</div>
</div>
</div>
);
}

// ─── ADMIN LOGIN ──────────────────────────────────────────────────────────────
function AdminLoginPage() {
const { setIsAdmin, setPage, showToast } = useContext(AppContext);
const [password, setPassword] = useState(””);
const handleLogin = () => {
if (password === ADMIN_PASSWORD) { setIsAdmin(true); setPage(“home”); }
else showToast(“Incorrect admin password.”, “error”);
};
return (
<div className="auth-page">
<div className="auth-card">
<h2>Admin Access</h2>
<p>SuryanSons Control Panel</p>
<div className="form-group"><label>Admin Password</label><input type=“password” value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === “Enter” && handleLogin()} className=“form-input” /></div>
<button className="btn-primary full-width" onClick={handleLogin}>Login as Admin</button>
<p className="auth-switch"><button onClick={() => setPage(“home”)}>← Back to Store</button></p>
</div>
</div>
);
}

// ─── ADMIN DASHBOARD ──────────────────────────────────────────────────────────
function AdminDashboard() {
const { products, setProducts, orders, setOrders, users, setIsAdmin } = useContext(AppContext);
const [tab, setTab] = useState(“overview”);
const [editProduct, setEditProduct] = useState(null);
const [newProduct, setNewProduct] = useState(null);

const totalRevenue = orders.filter(o => o.status !== “Cancelled”).reduce((s, o) => s + o.total, 0);
const todayOrders = orders.filter(o => new Date(o.date).toDateString() === new Date().toDateString());

const updateProductField = (id, field, value) => {
setProducts(products.map(p => p.id === id ? { …p, [field]: field === “price” || field === “stock” || field === “originalPrice” ? Number(value) : value } : p));
};

const deleteProduct = (id) => {
if (confirm(“Delete this product?”)) setProducts(products.filter(p => p.id !== id));
};

const updateOrderStatus = (id, status) => {
setOrders(orders.map(o => o.id === id ? { …o, status } : o));
};

const addProduct = () => {
if (!newProduct?.name || !newProduct?.price) { alert(“Name and price are required.”); return; }
const prod = {
id: Date.now(), name: newProduct.name, category: newProduct.category || “kurtis”,
price: Number(newProduct.price), originalPrice: Number(newProduct.originalPrice || newProduct.price),
stock: Number(newProduct.stock || 10), sizes: (newProduct.sizes || “S,M,L,XL”).split(”,”).map(s => s.trim()),
description: newProduct.description || “”, image: newProduct.image || “https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&q=80”,
featured: false, new: true
};
setProducts([…products, prod]);
setNewProduct(null);
alert(“Product added!”);
};

return (
<div className="admin">
<div className="admin-header">
<div className="admin-logo">SURYAN<span>SONS</span> Admin</div>
<button className=“admin-logout” onClick={() => setIsAdmin(false)}>Exit Admin</button>
</div>
<div className="admin-layout">
<nav className="admin-nav">
{[
{ id: “overview”, label: “📊 Overview” },
{ id: “orders”, label: “📦 Orders” },
{ id: “products”, label: “👗 Products” },
{ id: “inventory”, label: “🗂 Inventory” },
{ id: “customers”, label: “👥 Customers” },
].map(t => (
<button key={t.id} className={`admin-nav-btn ${tab === t.id ? "active" : ""}`} onClick={() => setTab(t.id)}>{t.label}</button>
))}
</nav>
<div className="admin-content">
{tab === “overview” && (
<div>
<h2>Dashboard Overview</h2>
<div className="admin-stats">
<div className="stat-card"><h3>₹{totalRevenue.toLocaleString()}</h3><p>Total Revenue</p></div>
<div className="stat-card"><h3>{orders.length}</h3><p>Total Orders</p></div>
<div className="stat-card"><h3>{todayOrders.length}</h3><p>Today’s Orders</p></div>
<div className="stat-card"><h3>{users.length}</h3><p>Registered Users</p></div>
<div className="stat-card"><h3>{products.length}</h3><p>Products</p></div>
<div className="stat-card warning"><h3>{products.filter(p => p.stock <= 5).length}</h3><p>Low Stock Items</p></div>
</div>
<h3 style={{ marginTop: “2rem” }}>Recent Orders</h3>
<table className="admin-table">
<thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
<tbody>
{orders.slice(0, 5).map(o => (
<tr key={o.id}>
<td>{o.id}</td><td>{o.customerName}</td><td>₹{o.total.toLocaleString()}</td>
<td><span className={`status-pill status-${o.status.toLowerCase()}`}>{o.status}</span></td>
<td>{new Date(o.date).toLocaleDateString(“en-IN”)}</td>
</tr>
))}
</tbody>
</table>
</div>
)}
{tab === “orders” && (
<div>
<h2>All Orders ({orders.length})</h2>
<table className="admin-table">
<thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
<tbody>
{orders.map(o => (
<tr key={o.id}>
<td>{o.id}</td>
<td><strong>{o.customerName}</strong><br /><small>{o.email}</small><br /><small>{o.phone}</small></td>
<td><small>{o.items.map(i => `${i.name} (${i.size})×${i.qty}`).join(”, “)}</small></td>
<td>₹{o.total.toLocaleString()}</td>
<td>
<select value={o.status} onChange={e => updateOrderStatus(o.id, e.target.value)} className=“status-select”>
{[“Confirmed”, “Processing”, “Shipped”, “Delivered”, “Cancelled”].map(s => <option key={s}>{s}</option>)}
</select>
</td>
<td>
<button className=“admin-wa-btn” onClick={() => {
const msg = `Dear ${o.customerName}, your SuryanSons order #${o.id} is now *${o.status}*. Thank you for shopping with us! 🛍️`;
window.open(`https://api.whatsapp.com/send?phone=${o.phone?.replace(/\D/g, "")}&text=${encodeURIComponent(msg)}`, “_blank”);
}}>📱 Notify</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
{tab === “products” && (
<div>
<div className="admin-section-header">
<h2>Products ({products.length})</h2>
<button className=“btn-primary small” onClick={() => setNewProduct({})}>+ Add Product</button>
</div>
{newProduct !== null && (
<div className="add-product-form">
<h3>Add New Product</h3>
<div className="add-product-grid">
{[
{ key: “name”, label: “Product Name*” },
{ key: “price”, label: “Price*”, type: “number” },
{ key: “originalPrice”, label: “Original Price”, type: “number” },
{ key: “stock”, label: “Stock”, type: “number” },
{ key: “sizes”, label: “Sizes (comma separated)” },
{ key: “image”, label: “Image URL” },
].map(f => (
<div key={f.key} className="form-group">
<label>{f.label}</label>
<input type={f.type || “text”} value={newProduct[f.key] || “”} onChange={e => setNewProduct({ …newProduct, [f.key]: e.target.value })} className=“form-input small” />
</div>
))}
<div className="form-group">
<label>Category</label>
<select value={newProduct.category || “kurtis”} onChange={e => setNewProduct({ …newProduct, category: e.target.value })} className=“form-input small”>
{CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
</select>
</div>
<div className="form-group full">
<label>Description</label>
<textarea value={newProduct.description || “”} onChange={e => setNewProduct({ …newProduct, description: e.target.value })} className=“form-input small” rows={2} />
</div>
</div>
<div style={{ display: “flex”, gap: “1rem”, marginTop: “1rem” }}>
<button className="btn-primary small" onClick={addProduct}>Add Product</button>
<button className=“btn-ghost small” onClick={() => setNewProduct(null)}>Cancel</button>
</div>
</div>
)}
<table className="admin-table">
<thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
<tbody>
{products.map(p => (
<tr key={p.id}>
<td><img src={p.image} alt={p.name} style={{ width: 50, height: 50, objectFit: “cover”, borderRadius: 4 }} /></td>
<td>{p.name}</td>
<td>{CATEGORIES.find(c => c.id === p.category)?.label}</td>
<td>
<input type=“number” value={p.price} onChange={e => updateProductField(p.id, “price”, e.target.value)} className=“admin-inline-input” style={{ width: 80 }} />
</td>
<td>
<input type=“number” value={p.stock} onChange={e => updateProductField(p.id, “stock”, e.target.value)} className=“admin-inline-input” style={{ width: 60 }} />
</td>
<td>
<button className=“admin-del-btn” onClick={() => deleteProduct(p.id)}>🗑</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
)}
{tab === “inventory” && (
<div>
<h2>Inventory Management</h2>
<div className="inventory-grid">
{products.sort((a, b) => a.stock - b.stock).map(p => (
<div key={p.id} className={`inv-card ${p.stock === 0 ? "oos" : p.stock <= 5 ? "low" : ""}`}>
<img src={p.image} alt={p.name} />
<div>
<p className="inv-name">{p.name}</p>
<p className="inv-cat">{CATEGORIES.find(c => c.id === p.category)?.label}</p>
</div>
<div className="inv-stock-ctrl">
<button onClick={() => updateProductField(p.id, “stock”, Math.max(0, p.stock - 1))}>−</button>
<span className={p.stock === 0 ? “stock-zero” : p.stock <= 5 ? “stock-low” : “stock-ok”}>{p.stock}</span>
<button onClick={() => updateProductField(p.id, “stock”, p.stock + 1)}>+</button>
</div>
</div>
))}
</div>
</div>
)}
{tab === “customers” && (
<div>
<h2>Customers ({users.length})</h2>
<table className="admin-table">
<thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Orders</th></tr></thead>
<tbody>
{users.map(u => (
<tr key={u.id}>
<td>{u.name}</td>
<td>{u.email}</td>
<td>{u.phone || “—”}</td>
<td>{new Date(u.joinedAt).toLocaleDateString(“en-IN”)}</td>
<td>{orders.filter(o => o.email === u.email).length}</td>
</tr>
))}
{users.length === 0 && <tr><td colSpan={5} style={{ textAlign: “center”, opacity: .5 }}>No customers yet</td></tr>}
</tbody>
</table>
</div>
)}
</div>
</div>
</div>
);
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
const { setPage, setSelectedCategory } = useContext(AppContext);
const handleWhatsApp = () => {
const msg = “Hi SuryanSons!”;
window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(msg)}`, “_blank”);
};
return (
<footer className="footer">
<div className="footer-inner">
<div className="footer-brand">
<div className="footer-logo">SURYAN<span>SONS</span></div>
<p>An exclusive collection of shades for every modern-day woman.</p>
<p>Your one stop for all your clothing needs.</p>
<button className=“btn-whatsapp small” onClick={handleWhatsApp} style={{ marginTop: “1rem” }}>💬 WhatsApp Us</button>
</div>
<div className="footer-links">
<h4>Categories</h4>
{CATEGORIES.slice(0, 6).map(c => (
<button key={c.id} onClick={() => { setSelectedCategory(c.id); setPage(“shop”); }}>{c.label}</button>
))}
</div>
<div className="footer-links">
<h4>Quick Links</h4>
<button onClick={() => setPage(“home”)}>Home</button>
<button onClick={() => setPage(“shop”)}>Shop All</button>
<button onClick={() => setPage(“about”)}>About Us</button>
<button onClick={() => setPage(“contact”)}>Contact</button>
<button onClick={() => setPage(“login”)}>My Account</button>
<button onClick={() => setPage(“orders”)}>Track Order</button>
</div>
<div className="footer-links">
<h4>Policies</h4>
<button>Shipping Policy</button>
<button>Return Policy</button>
<button>Privacy Policy</button>
<button>Terms of Service</button>
<h4 style={{ marginTop: “1.5rem” }}>Contact</h4>
<a href="mailto:suryanabhishek2015@gmail.com">suryanabhishek2015@gmail.com</a>
<a href={`tel:+91${WHATSAPP_NUMBER.slice(2)}`}>+91 93100 62035</a>
<button className=“footer-admin-btn” onClick={() => setPage(“admin-login”)}>Admin</button>
</div>
</div>
<div className="footer-bottom">
<p>© 2024 SuryanSons. All rights reserved. Made with ❤️ for the modern Indian woman.</p>
</div>
</footer>
);
}

// ─── CSS ──────────────────────────────────────────────────────────────────────
const GLOBAL_CSS = `
@import url(‘https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap’);

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
–black: #0a0a0a;
–white: #fafafa;
–gray-100: #f4f4f4;
–gray-200: #e8e8e8;
–gray-400: #9a9a9a;
–gray-600: #555;
–accent: #c8a96e;
–accent-light: #e8d5b0;
–green: #25D366;
–font-display: ‘Playfair Display’, Georgia, serif;
–font-body: ‘DM Sans’, system-ui, sans-serif;
–radius: 8px;
–shadow: 0 4px 24px rgba(0,0,0,0.08);
–shadow-hover: 0 12px 40px rgba(0,0,0,0.16);
}

html { scroll-behavior: smooth; }
body { font-family: var(–font-body); background: var(–white); color: var(–black); }
button { cursor: pointer; border: none; background: none; font-family: var(–font-body); }
a { color: inherit; text-decoration: none; }
input, select, textarea { font-family: var(–font-body); }
img { display: block; }

/* TOAST */
.toast {
position: fixed; top: 5rem; right: 1.5rem; z-index: 9999;
padding: .75rem 1.5rem; border-radius: var(–radius);
font-size: .9rem; font-weight: 500;
animation: slideIn .3s ease; pointer-events: none;
}
.toast-success { background: var(–black); color: var(–white); }
.toast-error { background: #e53e3e; color: var(–white); }
@keyframes slideIn { from { transform: translateX(120%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

/* NAVBAR */
.navbar {
position: sticky; top: 0; z-index: 100;
background: rgba(250,250,250,0.95); backdrop-filter: blur(12px);
border-bottom: 1px solid var(–gray-200);
}
.nav-inner {
max-width: 1400px; margin: 0 auto;
display: flex; align-items: center; gap: 1.5rem;
padding: 0 1.5rem; height: 64px;
}
.nav-logo {
cursor: pointer; font-family: var(–font-display); font-size: 1.4rem;
letter-spacing: .1em; flex: 0 0 auto; font-weight: 700;
}
.logo-main { color: var(–black); }
.logo-sub { color: var(–accent); }
.nav-links { display: flex; gap: .25rem; flex: 1; justify-content: center; }
.nav-links button {
padding: .5rem .85rem; font-size: .85rem; font-weight: 500;
letter-spacing: .05em; text-transform: uppercase;
color: var(–gray-600); border-radius: 4px; transition: all .2s;
}
.nav-links button:hover { color: var(–black); }
.nav-actions { display: flex; align-items: center; gap: .5rem; flex: 0 0 auto; }
.icon-btn { padding: .5rem; font-size: 1.1rem; position: relative; border-radius: 4px; transition: transform .2s; }
.icon-btn:hover { transform: scale(1.1); }
.cart-btn { display: flex; align-items: center; gap: .25rem; }
.cart-badge {
background: var(–black); color: var(–white);
border-radius: 50%; width: 18px; height: 18px;
display: flex; align-items: center; justify-content: center;
font-size: .7rem; font-weight: 700;
}
.nav-search-form { display: flex; gap: .5rem; align-items: center; }
.nav-search-input {
border: 1px solid var(–gray-200); border-radius: 4px;
padding: .4rem .75rem; font-size: .85rem; outline: none; width: 200px;
}
.nav-menu-btn { display: none; font-size: 1.3rem; padding: .5rem; }
.mobile-menu {
display: flex; flex-direction: column; border-top: 1px solid var(–gray-200);
background: var(–white);
}
.mobile-menu button {
padding: .9rem 1.5rem; text-align: left; font-size: .9rem;
border-bottom: 1px solid var(–gray-100); font-weight: 500;
transition: background .2s;
}
.mobile-menu button:hover { background: var(–gray-100); }

/* HOME */
.home { overflow: hidden; }
.hero { position: relative; height: 100vh; min-height: 580px; display: flex; align-items: center; }
.hero-bg { position: absolute; inset: 0; overflow: hidden; }
.hero-img { width: 100%; height: 100%; object-fit: cover; filter: brightness(.6); }
.hero-overlay {
position: absolute; inset: 0;
background: linear-gradient(135deg, rgba(0,0,0,.7) 0%, rgba(0,0,0,.3) 60%, rgba(10,10,10,.5) 100%);
}
.hero-content {
position: relative; z-index: 2; max-width: 680px; margin: 0 auto;
text-align: center; padding: 2rem;
animation: fadeUp .8s ease;
}
@keyframes fadeUp { from { transform: translateY(30px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.hero-eyebrow { font-size: .75rem; letter-spacing: .25em; text-transform: uppercase; color: var(–accent); margin-bottom: 1rem; }
.hero-title {
font-family: var(–font-display); font-size: clamp(4rem, 12vw, 8rem);
color: var(–white); line-height: 1; letter-spacing: -.02em; margin-bottom: 1rem;
}
.hero-title span { color: var(–accent); font-style: italic; }
.hero-tagline { font-size: clamp(.95rem, 2vw, 1.15rem); color: rgba(255,255,255,.85); margin-bottom: 2.5rem; line-height: 1.6; }
.hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
.hero-scroll {
position: absolute; bottom: 2rem; left: 50%; transform: translateX(-50%);
color: rgba(255,255,255,.5); font-size: .75rem; letter-spacing: .15em; text-transform: uppercase;
animation: bounce 2s infinite;
}
@keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(6px); } }

/* MARQUEE */
.marquee-bar { background: var(–black); overflow: hidden; padding: .75rem 0; }
.marquee-inner {
display: flex; gap: 2rem; white-space: nowrap;
animation: marquee 25s linear infinite; width: max-content;
}
.marquee-inner span { font-size: .8rem; letter-spacing: .1em; text-transform: uppercase; color: var(–accent); padding: 0 .5rem; }
@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* SECTIONS */
.section { max-width: 1400px; margin: 0 auto; padding: 5rem 1.5rem; }
.section-dark { background: var(–black); max-width: 100%; padding: 5rem 0; }
.section-dark .section { max-width: 1400px; margin: 0 auto; padding: 0 1.5rem; }
.section-header { text-align: center; margin-bottom: 3rem; }
.section-header h2 { font-family: var(–font-display); font-size: clamp(2rem, 4vw, 2.8rem); }
.section-header p { color: var(–gray-400); margin-top: .5rem; font-size: 1.05rem; }
.section-header.light h2 { color: var(–white); }
.section-header.light p { color: rgba(255,255,255,.5); }

/* CATEGORIES */
.category-grid {
display: grid; grid-template-columns: repeat(auto-fill, minmax(140px, 1fr)); gap: 1rem;
}
.cat-card {
background: var(–gray-100); border-radius: var(–radius);
padding: 1.5rem 1rem; text-align: center; transition: all .25s;
display: flex; flex-direction: column; align-items: center; gap: .5rem;
border: 1px solid transparent;
}
.cat-card:hover { background: var(–black); color: var(–white); transform: translateY(-4px); box-shadow: var(–shadow-hover); }
.cat-emoji { font-size: 2rem; }
.cat-label { font-size: .8rem; font-weight: 600; letter-spacing: .04em; text-transform: uppercase; }

/* PRODUCT GRID */
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 1.5rem; }
.product-card { cursor: pointer; border-radius: var(–radius); overflow: hidden; transition: transform .25s, box-shadow .25s; background: var(–white); }
.product-card:hover { transform: translateY(-6px); box-shadow: var(–shadow-hover); }
.product-img-wrap { position: relative; aspect-ratio: 3/4; overflow: hidden; background: var(–gray-100); }
.product-img { width: 100%; height: 100%; object-fit: cover; transition: transform .4s; }
.product-card:hover .product-img { transform: scale(1.05); }
.product-badges { position: absolute; top: .75rem; left: .75rem; display: flex; flex-direction: column; gap: .3rem; }
.badge { padding: .2rem .5rem; font-size: .7rem; font-weight: 700; letter-spacing: .05em; border-radius: 3px; }
.badge-new { background: var(–black); color: var(–white); }
.badge-sale { background: var(–accent); color: var(–black); }
.badge-oos { background: #e53e3e; color: var(–white); }
.low-stock { position: absolute; bottom: .75rem; left: 0; right: 0; text-align: center; background: rgba(197,82,82,.85); color: var(–white); font-size: .72rem; padding: .3rem; font-weight: 600; }
.product-info { padding: 1rem; }
.product-cat { font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; color: var(–accent); margin-bottom: .25rem; }
.product-name { font-family: var(–font-display); font-size: 1.05rem; margin-bottom: .5rem; line-height: 1.3; }
.product-price-row { display: flex; gap: .5rem; align-items: baseline; }
.product-price { font-weight: 700; font-size: 1.05rem; }
.product-original { text-decoration: line-through; color: var(–gray-400); font-size: .85rem; }

/* USP */
.usp-strip { background: var(–gray-100); display: flex; flex-wrap: wrap; justify-content: center; gap: 0; border-top: 1px solid var(–gray-200); border-bottom: 1px solid var(–gray-200); }
.usp-item { display: flex; align-items: center; gap: 1rem; padding: 1.5rem 2.5rem; min-width: 200px; }
.usp-icon { font-size: 1.8rem; flex-shrink: 0; }
.usp-item strong { font-size: .9rem; font-weight: 600; display: block; }
.usp-item p { font-size: .8rem; color: var(–gray-400); margin-top: .1rem; }

/* MID BANNER */
.mid-banner {
background: var(–black); background-image: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
padding: 5rem 1.5rem; text-align: center; position: relative; overflow: hidden;
}
.mid-banner::before {
content: ‘’; position: absolute; inset: 0;
background: radial-gradient(ellipse at center, rgba(200,169,110,.12) 0%, transparent 70%);
}
.mid-banner-content { position: relative; z-index: 1; }
.mid-banner h2 { font-family: var(–font-display); font-size: clamp(2rem, 4vw, 3.5rem); color: var(–white); margin-bottom: 1rem; }
.mid-banner p { color: rgba(255,255,255,.6); margin-bottom: 2rem; font-size: 1.1rem; }

/* BUTTONS */
.btn-primary {
background: var(–black); color: var(–white);
padding: .85rem 2rem; border-radius: var(–radius);
font-weight: 600; font-size: .9rem; letter-spacing: .05em; text-transform: uppercase;
transition: all .25s; border: 2px solid var(–black);
}
.btn-primary:hover { background: var(–accent); border-color: var(–accent); color: var(–black); }
.btn-primary.full-width { width: 100%; margin-bottom: .75rem; }
.btn-primary.small { padding: .5rem 1.2rem; font-size: .8rem; }
.btn-primary:disabled { opacity: .5; cursor: not-allowed; }
.btn-ghost {
background: transparent; color: var(–black); border: 2px solid var(–black);
padding: .85rem 2rem; border-radius: var(–radius);
font-weight: 600; font-size: .9rem; letter-spacing: .05em; text-transform: uppercase;
transition: all .25s;
}
.btn-ghost:hover { background: var(–black); color: var(–white); }
.btn-ghost.full-width { width: 100%; margin-bottom: .75rem; }
.btn-ghost.small { padding: .5rem 1.2rem; font-size: .8rem; }
.btn-outline-white {
background: transparent; color: var(–white); border: 2px solid var(–white);
padding: .85rem 2.5rem; border-radius: var(–radius);
font-weight: 600; font-size: .9rem; letter-spacing: .05em; text-transform: uppercase;
transition: all .25s;
}
.btn-outline-white:hover { background: var(–white); color: var(–black); }
.btn-whatsapp {
background: var(–green); color: var(–white);
padding: .85rem 2rem; border-radius: var(–radius);
font-weight: 600; font-size: .9rem; transition: all .25s;
}
.btn-whatsapp:hover { background: #1ebe5d; }
.btn-whatsapp.full-width { width: 100%; margin-bottom: .75rem; }
.btn-whatsapp.small { padding: .5rem 1.2rem; font-size: .8rem; }

/* SHOP PAGE */
.shop-page { max-width: 1400px; margin: 0 auto; padding: 2rem 1.5rem; }
.shop-header { margin-bottom: 2rem; }
.shop-header h1 { font-family: var(–font-display); font-size: 2.5rem; }
.shop-header p { color: var(–gray-400); margin-top: .25rem; }
.shop-layout { display: grid; grid-template-columns: 240px 1fr; gap: 2rem; }
.shop-sidebar { background: var(–gray-100); border-radius: var(–radius); padding: 1.5rem; height: fit-content; position: sticky; top: 80px; }
.sidebar-section { margin-bottom: 2rem; }
.sidebar-section h4 { font-size: .75rem; text-transform: uppercase; letter-spacing: .1em; color: var(–gray-400); margin-bottom: .75rem; }
.cat-btn {
display: block; width: 100%; text-align: left;
padding: .5rem .75rem; border-radius: 4px; font-size: .88rem;
margin-bottom: .25rem; transition: all .15s; font-weight: 500;
}
.cat-btn.active { background: var(–black); color: var(–white); }
.cat-btn:hover:not(.active) { background: var(–gray-200); }
.price-range { width: 100%; accent-color: var(–black); }
.sort-select { width: 100%; padding: .5rem .75rem; border: 1px solid var(–gray-200); border-radius: 4px; font-size: .88rem; outline: none; background: var(–white); }
.shop-toolbar { display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: center; }
.filter-toggle-btn { display: none; padding: .5rem 1rem; border: 1px solid var(–gray-200); border-radius: 4px; font-size: .88rem; font-weight: 500; }
.search-bar { flex: 1; }
.search-input { width: 100%; padding: .6rem 1rem; border: 1px solid var(–gray-200); border-radius: var(–radius); font-size: .9rem; outline: none; }
.search-input:focus { border-color: var(–black); }

/* PRODUCT PAGE */
.product-page { max-width: 1400px; margin: 0 auto; padding: 2rem 1.5rem; }
.back-btn { font-size: .85rem; color: var(–gray-400); margin-bottom: 2rem; padding: .4rem 0; letter-spacing: .03em; transition: color .2s; }
.back-btn:hover { color: var(–black); }
.product-detail { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-bottom: 5rem; }
.product-detail-img { position: relative; border-radius: var(–radius); overflow: hidden; aspect-ratio: 3/4; background: var(–gray-100); }
.product-detail-img img { width: 100%; height: 100%; object-fit: cover; }
.detail-badge { position: absolute; top: 1rem; right: 1rem; background: var(–accent); color: var(–black); padding: .3rem .7rem; border-radius: 3px; font-size: .8rem; font-weight: 700; }
.detail-cat { font-size: .75rem; letter-spacing: .1em; text-transform: uppercase; color: var(–accent); margin-bottom: .5rem; }
.product-detail-info h1 { font-family: var(–font-display); font-size: clamp(1.8rem, 3vw, 2.5rem); margin-bottom: 1rem; line-height: 1.2; }
.detail-price-row { display: flex; align-items: baseline; gap: 1rem; margin-bottom: 1.5rem; }
.detail-price { font-size: 2rem; font-weight: 700; }
.detail-original { text-decoration: line-through; color: var(–gray-400); font-size: 1.2rem; }
.detail-discount { background: #f0faf0; color: #2d7a2d; padding: .2rem .5rem; border-radius: 3px; font-size: .85rem; font-weight: 600; }
.detail-desc { color: var(–gray-600); line-height: 1.7; margin-bottom: 1.5rem; }
.size-section { margin-bottom: 1.5rem; }
.size-label { font-size: .85rem; font-weight: 600; margin-bottom: .75rem; }
.size-btns { display: flex; flex-wrap: wrap; gap: .5rem; }
.size-btn {
padding: .4rem .9rem; border: 1.5px solid var(–gray-200); border-radius: 4px;
font-size: .85rem; font-weight: 500; transition: all .2s; cursor: pointer;
}
.size-btn.active { border-color: var(–black); background: var(–black); color: var(–white); }
.size-btn:hover:not(.active) { border-color: var(–black); }
.qty-row { display: flex; align-items: center; gap: .75rem; margin-bottom: 1.5rem; font-size: .9rem; }
.qty-row button { width: 32px; height: 32px; border: 1.5px solid var(–gray-200); border-radius: 50%; font-size: 1.1rem; line-height: 1; transition: all .2s; display: flex; align-items: center; justify-content: center; }
.qty-row button:hover { border-color: var(–black); }
.qty-row.small button { width: 26px; height: 26px; font-size: .95rem; }
.stock-info { font-size: .8rem; color: var(–gray-400); }
.detail-actions { margin-bottom: 1.5rem; }
.detail-meta { display: flex; flex-wrap: wrap; gap: 1rem; }
.detail-meta span { font-size: .8rem; color: var(–gray-400); display: flex; align-items: center; gap: .3rem; }
.related { margin-top: 3rem; }
.related h3 { font-family: var(–font-display); font-size: 1.8rem; margin-bottom: 1.5rem; }

/* CART */
.cart-page { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }
.cart-page h1 { font-family: var(–font-display); font-size: 2.5rem; margin-bottom: 2rem; }
.cart-layout { display: grid; grid-template-columns: 1fr 360px; gap: 2.5rem; }
.cart-item { display: flex; gap: 1rem; padding: 1.25rem 0; border-bottom: 1px solid var(–gray-200); align-items: flex-start; }
.cart-item-img { width: 90px; height: 110px; object-fit: cover; border-radius: var(–radius); flex-shrink: 0; }
.cart-item-info { flex: 1; }
.cart-item-info h4 { font-family: var(–font-display); margin-bottom: .3rem; }
.cart-item-info p { font-size: .85rem; color: var(–gray-400); margin-bottom: .2rem; }
.cart-item-price { font-weight: 600; }
.cart-item-actions { display: flex; flex-direction: column; align-items: flex-end; gap: .75rem; }
.cart-item-subtotal { font-weight: 700; }
.remove-btn { font-size: .75rem; color: var(–gray-400); padding: .2rem .5rem; transition: color .2s; }
.remove-btn:hover { color: #e53e3e; }
.cart-summary { background: var(–gray-100); border-radius: var(–radius); padding: 1.5rem; height: fit-content; position: sticky; top: 80px; }
.cart-summary h3 { font-family: var(–font-display); font-size: 1.4rem; margin-bottom: 1.25rem; }
.summary-row { display: flex; justify-content: space-between; margin-bottom: .75rem; font-size: .95rem; }
.summary-row.total { font-weight: 700; font-size: 1.1rem; padding-top: .75rem; border-top: 1px solid var(–gray-200); margin-top: .75rem; }
.free-ship-note { font-size: .78rem; color: var(–accent); text-align: center; margin-bottom: .75rem; }

/* CHECKOUT */
.checkout-page { max-width: 1100px; margin: 0 auto; padding: 2rem 1.5rem; }
.checkout-page h1 { font-family: var(–font-display); font-size: 2.5rem; margin-bottom: 2rem; }
.checkout-layout { display: grid; grid-template-columns: 1fr 380px; gap: 2.5rem; }
.checkout-form h3 { font-family: var(–font-display); font-size: 1.3rem; margin-bottom: 1.25rem; }
.form-group { margin-bottom: 1.1rem; }
.form-group label { font-size: .8rem; font-weight: 600; letter-spacing: .05em; text-transform: uppercase; display: block; margin-bottom: .4rem; color: var(–gray-600); }
.form-input {
width: 100%; padding: .7rem 1rem; border: 1.5px solid var(–gray-200);
border-radius: var(–radius); font-size: .9rem; outline: none; transition: border-color .2s;
background: var(–white);
}
.form-input:focus { border-color: var(–black); }
.form-input.small { padding: .4rem .7rem; font-size: .85rem; }
.payment-options { display: flex; flex-direction: column; gap: .75rem; margin-bottom: 1.25rem; }
.payment-opt {
display: flex; align-items: center; gap: .75rem; padding: .9rem 1rem;
border: 1.5px solid var(–gray-200); border-radius: var(–radius); cursor: pointer;
font-size: .9rem; transition: all .2s;
}
.payment-opt.active { border-color: var(–black); background: var(–gray-100); font-weight: 600; }
.payment-opt input { accent-color: var(–black); }
.cod-note { font-size: .8rem; color: #c05621; background: #fff8f0; padding: .75rem; border-radius: 4px; margin-top: 1rem; }
.checkout-summary { background: var(–gray-100); border-radius: var(–radius); padding: 1.5rem; height: fit-content; position: sticky; top: 80px; }
.checkout-summary h3 { font-family: var(–font-display); font-size: 1.3rem; margin-bottom: 1rem; }
.checkout-item { display: flex; gap: .75rem; align-items: center; margin-bottom: .75rem; padding-bottom: .75rem; border-bottom: 1px solid var(–gray-200); }
.checkout-item img { width: 54px; height: 64px; object-fit: cover; border-radius: 4px; }
.checkout-item div { flex: 1; }
.checkout-item div p { font-size: .88rem; font-weight: 500; }
.checkout-item-meta { font-size: .78rem; color: var(–gray-400); margin-top: .15rem; }
.checkout-item span { font-weight: 600; font-size: .9rem; white-space: nowrap; }

/* SUCCESS */
.order-success { text-align: center; max-width: 520px; margin: 5rem auto; padding: 3rem 1.5rem; }
.success-icon { font-size: 4rem; margin-bottom: 1.5rem; }
.order-success h2 { font-family: var(–font-display); font-size: 2.5rem; margin-bottom: 1rem; }
.order-id { font-size: 1.1rem; color: var(–gray-400); margin-bottom: 1rem; }
.order-success p { color: var(–gray-600); margin-bottom: .5rem; }
.success-actions { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; margin-top: 2rem; }

/* EMPTY STATE */
.empty-state { text-align: center; padding: 6rem 1.5rem; }
.empty-icon { font-size: 4rem; margin-bottom: 1rem; }
.empty-state h2 { font-family: var(–font-display); font-size: 2rem; margin-bottom: .75rem; }
.empty-state p { color: var(–gray-400); margin-bottom: 2rem; }

/* ORDERS */
.orders-page { max-width: 800px; margin: 0 auto; padding: 2rem 1.5rem; }
.orders-page h1 { font-family: var(–font-display); font-size: 2.5rem; margin-bottom: 2rem; }
.order-card { border: 1px solid var(–gray-200); border-radius: var(–radius); margin-bottom: 1.5rem; overflow: hidden; }
.order-card-header { display: flex; justify-content: space-between; align-items: center; padding: 1rem 1.25rem; background: var(–gray-100); }
.order-date { font-size: .82rem; color: var(–gray-400); margin-left: .75rem; }
.order-status { font-size: .78rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; padding: .3rem .7rem; border-radius: 20px; }
.status-confirmed { background: #e6f3ff; color: #1a5fa8; }
.status-processing { background: #fff8e6; color: #8a6000; }
.status-shipped { background: #e6f7ff; color: #0070a8; }
.status-delivered { background: #e6ffe6; color: #1a6b1a; }
.status-cancelled { background: #ffe6e6; color: #a81a1a; }
.order-items-preview { padding: 1rem 1.25rem; display: flex; flex-direction: column; gap: .5rem; }
.order-item-row { display: flex; align-items: center; gap: .75rem; font-size: .9rem; }
.order-item-row img { width: 48px; height: 56px; object-fit: cover; border-radius: 4px; }
.order-item-row span:last-child { margin-left: auto; font-weight: 600; }
.order-total-row { display: flex; justify-content: flex-end; gap: .5rem; padding: .75rem 1.25rem; border-top: 1px solid var(–gray-200); font-size: .95rem; }

/* ACCOUNT */
.account-page { max-width: 700px; margin: 0 auto; padding: 3rem 1.5rem; }
.account-hero { text-align: center; margin-bottom: 3rem; }
.account-avatar {
width: 80px; height: 80px; border-radius: 50%; background: var(–black);
color: var(–white); font-family: var(–font-display); font-size: 2.5rem;
display: flex; align-items: center; justify-content: center; margin: 0 auto 1rem;
}
.account-hero h2 { font-family: var(–font-display); font-size: 2rem; }
.account-hero p { color: var(–gray-400); margin-top: .3rem; }
.account-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
.account-card {
background: var(–gray-100); border-radius: var(–radius); padding: 1.75rem;
cursor: pointer; transition: all .25s; border: 1.5px solid transparent;
}
.account-card:hover { border-color: var(–black); background: var(–white); box-shadow: var(–shadow-hover); }
.account-card.danger:hover { border-color: #e53e3e; }
.acc-icon { font-size: 2rem; display: block; margin-bottom: .75rem; }
.account-card h4 { font-size: 1rem; font-weight: 600; margin-bottom: .25rem; }
.account-card p { font-size: .85rem; color: var(–gray-400); }

/* AUTH */
.auth-page { display: flex; align-items: center; justify-content: center; min-height: calc(100vh - 64px); padding: 2rem; background: var(–gray-100); }
.auth-card { background: var(–white); border-radius: 12px; padding: 2.5rem; width: 100%; max-width: 420px; box-shadow: var(–shadow-hover); }
.auth-card h2 { font-family: var(–font-display); font-size: 2rem; margin-bottom: .25rem; }
.auth-card > p { color: var(–gray-400); margin-bottom: 2rem; font-size: .95rem; }
.auth-switch { text-align: center; margin-top: 1.25rem; font-size: .9rem; color: var(–gray-400); }
.auth-switch button { color: var(–black); font-weight: 600; text-decoration: underline; }

/* ABOUT */
.about-page { max-width: 900px; margin: 0 auto; padding: 4rem 1.5rem; }
.about-hero { text-align: center; margin-bottom: 4rem; padding: 4rem 2rem; background: var(–black); border-radius: 12px; color: var(–white); }
.about-hero h1 { font-family: var(–font-display); font-size: clamp(2.5rem, 5vw, 4rem); margin-bottom: .5rem; }
.about-hero p { color: var(–accent); font-size: 1.1rem; }
.about-block { margin-bottom: 3rem; }
.about-block h2 { font-family: var(–font-display); font-size: 2rem; margin-bottom: 1rem; }
.about-block p { color: var(–gray-600); line-height: 1.8; margin-bottom: .75rem; }
.about-values { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; margin: 2rem 0; }
.value-card { background: var(–gray-100); border-radius: var(–radius); padding: 1.5rem; text-align: center; }
.value-card span { font-size: 2rem; display: block; margin-bottom: .75rem; }
.value-card h4 { font-weight: 600; margin-bottom: .4rem; }
.value-card p { font-size: .85rem; color: var(–gray-400); }
.about-taglines { margin-top: 3rem; }
.about-taglines blockquote { font-family: var(–font-display); font-size: 1.4rem; font-style: italic; color: var(–gray-600); border-left: 3px solid var(–accent); padding-left: 1.5rem; margin-bottom: 1.25rem; }

/* CONTACT */
.contact-page { max-width: 900px; margin: 0 auto; padding: 4rem 1.5rem; text-align: center; }
.contact-page h1 { font-family: var(–font-display); font-size: 3rem; margin-bottom: .5rem; }
.contact-sub { color: var(–gray-400); margin-bottom: 3rem; font-size: 1.05rem; }
.contact-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1.25rem; text-align: left; }
.contact-card { background: var(–gray-100); border-radius: var(–radius); padding: 1.75rem; transition: box-shadow .25s; }
.contact-card:hover { box-shadow: var(–shadow-hover); }
.whatsapp-card { cursor: pointer; }
.contact-icon { font-size: 2.5rem; margin-bottom: 1rem; }
.contact-card h3 { font-family: var(–font-display); font-size: 1.2rem; margin-bottom: .5rem; }
.contact-card p { font-size: .9rem; color: var(–gray-600); line-height: 1.6; }
.contact-card a { color: var(–black); text-decoration: underline; }

/* ADMIN */
.admin { min-height: 100vh; background: #0f0f0f; color: var(–white); font-family: var(–font-body); }
.admin-header {
background: #1a1a1a; border-bottom: 1px solid #333; height: 60px;
display: flex; align-items: center; justify-content: space-between; padding: 0 1.5rem;
}
.admin-logo { font-family: var(–font-display); font-size: 1.2rem; letter-spacing: .05em; }
.admin-logo span { color: var(–accent); }
.admin-logout { background: #333; color: var(–white); padding: .4rem 1rem; border-radius: 4px; font-size: .82rem; transition: background .2s; }
.admin-logout:hover { background: #444; }
.admin-layout { display: grid; grid-template-columns: 200px 1fr; min-height: calc(100vh - 60px); }
.admin-nav { background: #151515; border-right: 1px solid #222; padding: 1.5rem 0; display: flex; flex-direction: column; }
.admin-nav-btn { padding: .9rem 1.5rem; text-align: left; font-size: .88rem; font-weight: 500; color: #888; transition: all .2s; border-left: 3px solid transparent; }
.admin-nav-btn.active { color: var(–white); border-left-color: var(–accent); background: #1e1e1e; }
.admin-nav-btn:hover:not(.active) { color: var(–white); background: #1a1a1a; }
.admin-content { padding: 2rem; overflow-y: auto; max-height: calc(100vh - 60px); }
.admin-content h2 { font-family: var(–font-display); font-size: 1.8rem; margin-bottom: 1.5rem; }
.admin-content h3 { font-size: 1.1rem; font-weight: 600; margin-bottom: 1rem; color: #ccc; }
.admin-stats { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
.stat-card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: var(–radius); padding: 1.25rem; }
.stat-card.warning { border-color: #8a5000; }
.stat-card h3 { font-family: var(–font-display); font-size: 2rem; color: var(–accent); margin-bottom: .25rem; }
.stat-card p { font-size: .8rem; color: #888; text-transform: uppercase; letter-spacing: .05em; }
.admin-table { width: 100%; border-collapse: collapse; font-size: .88rem; }
.admin-table th { text-align: left; padding: .75rem 1rem; border-bottom: 1px solid #333; color: #888; font-size: .75rem; letter-spacing: .08em; text-transform: uppercase; }
.admin-table td { padding: .85rem 1rem; border-bottom: 1px solid #1e1e1e; vertical-align: middle; color: #ccc; }
.admin-table tr:hover td { background: #1a1a1a; }
.status-pill { padding: .2rem .6rem; border-radius: 20px; font-size: .72rem; font-weight: 700; text-transform: uppercase; letter-spacing: .05em; }
.status-select { background: #2a2a2a; color: var(–white); border: 1px solid #444; padding: .3rem .6rem; border-radius: 4px; font-size: .82rem; cursor: pointer; outline: none; }
.admin-wa-btn { background: var(–green); color: var(–white); padding: .3rem .7rem; border-radius: 4px; font-size: .78rem; font-weight: 600; transition: background .2s; }
.admin-wa-btn:hover { background: #1ebe5d; }
.admin-del-btn { background: #3a1a1a; color: #e53e3e; padding: .3rem .6rem; border-radius: 4px; font-size: .9rem; transition: background .2s; }
.admin-del-btn:hover { background: #e53e3e; color: var(–white); }
.admin-inline-input { background: #2a2a2a; border: 1px solid #444; color: var(–white); border-radius: 4px; padding: .3rem .5rem; font-size: .85rem; text-align: center; }
.admin-section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; }
.add-product-form { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: var(–radius); padding: 1.5rem; margin-bottom: 1.5rem; }
.add-product-form h3 { font-size: 1.1rem; margin-bottom: 1.25rem; color: var(–accent); }
.add-product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 1rem; }
.add-product-grid .full { grid-column: 1 / -1; }
.add-product-grid .form-group label { color: #888; }
.add-product-grid .form-input { background: #2a2a2a; border-color: #444; color: var(–white); }
.inventory-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: .75rem; }
.inv-card { background: #1a1a1a; border: 1px solid #2a2a2a; border-radius: var(–radius); padding: 1rem; display: flex; align-items: center; gap: .75rem; }
.inv-card.low { border-color: #8a5000; }
.inv-card.oos { border-color: #8a1a1a; opacity: .7; }
.inv-card img { width: 52px; height: 60px; object-fit: cover; border-radius: 4px; }
.inv-name { font-size: .9rem; font-weight: 500; color: #ddd; }
.inv-cat { font-size: .75rem; color: #888; margin-top: .1rem; }
.inv-stock-ctrl { margin-left: auto; display: flex; align-items: center; gap: .5rem; }
.inv-stock-ctrl button { width: 28px; height: 28px; background: #2a2a2a; color: var(–white); border-radius: 50%; font-size: 1rem; display: flex; align-items: center; justify-content: center; transition: background .2s; border: none; cursor: pointer; }
.inv-stock-ctrl button:hover { background: #444; }
.stock-ok { font-size: 1rem; font-weight: 700; color: #6bcc6b; min-width: 32px; text-align: center; }
.stock-low { font-size: 1rem; font-weight: 700; color: #e5a020; min-width: 32px; text-align: center; }
.stock-zero { font-size: 1rem; font-weight: 700; color: #e53e3e; min-width: 32px; text-align: center; }

/* FOOTER */
.footer { background: var(–black); color: rgba(255,255,255,.7); padding: 4rem 1.5rem 0; }
.footer-inner { max-width: 1400px; margin: 0 auto; display: grid; grid-template-columns: 2fr 1fr 1fr 1.5fr; gap: 3rem; }
.footer-logo { font-family: var(–font-display); font-size: 1.5rem; letter-spacing: .08em; color: var(–white); margin-bottom: 1rem; }
.footer-logo span { color: var(–accent); }
.footer-brand p { font-size: .88rem; line-height: 1.7; margin-bottom: .3rem; }
.footer-links h4 { color: var(–white); font-size: .75rem; letter-spacing: .12em; text-transform: uppercase; margin-bottom: 1rem; }
.footer-links button, .footer-links a {
display: block; font-size: .88rem; color: rgba(255,255,255,.55);
margin-bottom: .6rem; transition: color .2s; line-height: 1.4;
}
.footer-links button:hover, .footer-links a:hover { color: var(–white); }
.footer-admin-btn { margin-top: 1rem; opacity: .3; font-size: .75rem; }
.footer-admin-btn:hover { opacity: .7; }
.footer-bottom { max-width: 1400px; margin: 3rem auto 0; padding: 1.5rem 0; border-top: 1px solid rgba(255,255,255,.1); text-align: center; font-size: .82rem; }

/* RESPONSIVE */
@media (max-width: 900px) {
.shop-layout { grid-template-columns: 1fr; }
.shop-sidebar { display: none; }
.shop-sidebar.open { display: block; position: fixed; inset: 0; z-index: 200; overflow-y: auto; border-radius: 0; }
.filter-toggle-btn { display: block; }
.product-detail { grid-template-columns: 1fr; gap: 2rem; }
.product-detail-img { aspect-ratio: 4/3; }
.cart-layout, .checkout-layout { grid-template-columns: 1fr; }
.cart-summary, .checkout-summary { position: static; }
.footer-inner { grid-template-columns: 1fr 1fr; gap: 2rem; }
.nav-links { display: none; }
.nav-menu-btn { display: block; }
}
@media (max-width: 600px) {
.hero-title { font-size: 3.5rem; }
.product-grid { grid-template-columns: repeat(2, 1fr); gap: 1rem; }
.footer-inner { grid-template-columns: 1fr; }
.account-grid { grid-template-columns: 1fr; }
.admin-layout { grid-template-columns: 1fr; }
.admin-nav { flex-direction: row; overflow-x: auto; }
.admin-nav-btn { border-left: none; border-bottom: 3px solid transparent; white-space: nowrap; }
.admin-nav-btn.active { border-bottom-color: var(–accent); border-left-color: transparent; }
}
`;

