import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import ProductShowcase from "./ProductShowcase";
import NewArrivals from "./NewArrivals";
import DealsGrid from "./DealsGrid";
import ReelsCarousel from "./ReelsCarousel";
import heroVideo from "../assest/logo/hailuo-2_3_Create_a_luxury_cinematic_perfume_advertisement_for_a_premium_fragrance_brand_na-0.mp4";

// ─────────────────────────────────────────────────────────
//  PRODUCT IMAGES — apni real product photos yahan import karo
// ─────────────────────────────────────────────────────────
import productImg1 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import productImg2 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import productImg3 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import productImg4 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";


const StarIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);
const HeartIcon = ({ filled }) => (
  <svg width="20" height="20" viewBox="0 0 24 24"
    fill={filled ? "#e11d48" : "none"}
    stroke={filled ? "#e11d48" : "#fff"} strokeWidth="2">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
  </svg>
);
const BagIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const sortOptions = ["Relevance", "Price: Low to High", "Price: High to Low", "Rating"];

// ─────────────────────────────────────────────────────────
//  STATIC PRODUCT DATA — no backend, sab yahin se aata hai
//  Naya product add karna ho to bas ek object aur daal do
// ─────────────────────────────────────────────────────────
const STATIC_PRODUCTS = [
  {
    id: 1,
    brand: "THE ZURO",
    title: "The Zuro Signature Eau De Parfum",
    base_price: 1499,
    sale_price: 999,
    rating: 4.7,
    review_count: 155,
    media: [{ media_url: productImg1, is_primary: true, media_type: "image" }],
  },
  {
    id: 2,
    brand: "THE ZURO",
    title: "The Zuro Oud Intense Perfume",
    base_price: 1899,
    sale_price: 1299,
    rating: 4.8,
    review_count: 320,
    media: [{ media_url: productImg2, is_primary: true, media_type: "image" }],
  },
  {
    id: 3,
    brand: "THE ZURO",
    title: "The Zuro White Musk Eau De Parfum",
    base_price: 1699,
    sale_price: null,
    rating: 4.6,
    review_count: 98,
    media: [{ media_url: productImg3, is_primary: true, media_type: "image" }],
  },
  {
    id: 4,
    brand: "THE ZURO",
    title: "The Zuro Amber Wood Perfume",
    base_price: 2199,
    sale_price: 1599,
    rating: 4.9,
    review_count: 210,
    media: [{ media_url: productImg4, is_primary: true, media_type: "image" }],
  },
];

const getPrimaryImage = (media) => {
  if (!Array.isArray(media) || !media.length) return null;
  return (
    media.find(m => m.is_primary && m.media_type === "image") ||
    media.find(m => m.media_type === "image")
  )?.media_url || null;
};

// ─────────────────────────────────────────────────────────
//  HERO — Single Video
// ─────────────────────────────────────────────────────────
const HERO_DATA = {
  video: heroVideo,
  bg: "linear-gradient(135deg,#1a0810 0%,#2e0f22 100%)",
};

export default function HomePage() {
  const navigate = useNavigate();
  const [products]                    = useState(STATIC_PRODUCTS);
  const [wishlistIds, setWishlistIds] = useState(new Set());
  const [sortBy, setSortBy]           = useState("Relevance");
  const [priceRange, setPriceRange]   = useState(Infinity);
  const [toast, setToast]             = useState(null);
  const [addingId, setAddingId]       = useState(null);

  const showToast = (msg, color = "#16a34a") => {
    setToast({ msg, color });
    setTimeout(() => setToast(null), 2500);
  };

  // ── wishlist toggle (local only, no backend) ──
  const toggleWishlist = useCallback((e, productId) => {
    e.stopPropagation();
    setWishlistIds(prev => {
      const n = new Set(prev);
      if (n.has(productId)) {
        n.delete(productId);
        showToast("Removed from Wishlist", "#6b7280");
      } else {
        n.add(productId);
        showToast("❤️ Saved to Wishlist");
      }
      return n;
    });
  }, []);

  // ── add to bag (local only, no backend) ──
  const addToBag = useCallback((e, product) => {
    e.stopPropagation();
    setAddingId(product.id);
    setTimeout(() => {
      setAddingId(null);
      showToast("🛒 Added to Bag!");
    }, 400);
  }, []);

  // ── filter + sort ──
  let filtered = priceRange === Infinity ? products : products.filter(p => (p.sale_price ?? p.base_price ?? 0) <= priceRange);
  if (sortBy === "Price: Low to High")
    filtered = [...filtered].sort((a, b) => (a.sale_price ?? a.base_price) - (b.sale_price ?? b.base_price));
  else if (sortBy === "Price: High to Low")
    filtered = [...filtered].sort((a, b) => (b.sale_price ?? b.base_price) - (a.sale_price ?? a.base_price));
  else if (sortBy === "Rating")
    filtered = [...filtered].sort((a, b) => b.rating - a.rating);

  return (
    <div style={{ minHeight: "100vh", background: "#f8f7f4" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Jost:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }

        /* ── cards ── */
        .card-hover { transition: transform .3s ease, box-shadow .3s ease; }
        .card-hover:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,.14) !important; }
        .product-card:hover .overlay-actions { opacity: 1 !important; }
        .product-card:hover .card-img { transform: scale(1.06); }
        .card-img { transition: transform .45s ease; }
        .heart-btn { transition: transform .2s ease !important; }
        .heart-btn:hover { transform: scale(1.2) !important; }
        .btn-dark:hover { background: #333 !important; }

        /* ── hero text animation ── */
        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .slide-in-0 { animation: fadeUp .45s 0s   ease both; }
        .slide-in-1 { animation: fadeUp .45s .08s ease both; }
        .slide-in-2 { animation: fadeUp .45s .16s ease both; }

        /* ── range slider ── */
        .range-styled { -webkit-appearance:none; height:3px; border-radius:2px; outline:none; cursor:pointer; }
        .range-styled::-webkit-slider-thumb {
          -webkit-appearance:none; width:16px; height:16px; border-radius:50%;
          background:#c9a84c; cursor:pointer;
          box-shadow: 0 0 0 3px rgba(201,168,76,.2);
        }

        /* ── hero image / video panel ── */
        .dot-btn { transition: all .3s ease; border:none; cursor:pointer; padding:0; }
        .hero-img-wrap { overflow:hidden; }
        .hero-img-wrap img {
          width:100%; height:100%; object-fit:cover; display:block;
          transition: transform 7s ease, opacity .45s ease;
        }
        .hero-img-wrap video {
          width:100%; height:100%; object-fit:cover; display:block;
        }
        .hero-img-wrap:hover img { transform: scale(1.05); }
      `}</style>

      {/* ── TOAST ── */}
      {toast && (
        <div style={{
          position:"fixed", top:80, left:"50%", transform:"translateX(-50%)",
          background:toast.color, color:"#fff", padding:"11px 22px", borderRadius:5,
          zIndex:9999, fontSize:13, fontWeight:600, fontFamily:"'Jost',sans-serif",
          boxShadow:"0 8px 24px rgba(0,0,0,.2)", letterSpacing:".5px", whiteSpace:"nowrap",
        }}>
          {toast.msg}
        </div>
      )}

      {/* ════════════════════════════════════════
          HERO  — Single Video 420 px tall
      ════════════════════════════════════════ */}
      <div style={{
        position:"relative", height:420, overflow:"hidden",
        background:HERO_DATA.bg, transition:"background .7s ease",
      }}>

        {/* subtle grid lines */}
        <div style={{
          position:"absolute", inset:0, pointerEvents:"none",
          backgroundImage:"repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0,rgba(255,255,255,.025) 1px,transparent 1px,transparent 80px)",
        }} />

        {/* ── VIDEO ── */}
        <div
          className="hero-img-wrap"
          style={{
            position:"absolute", inset:0,
            width:"100%", height:"100%",
          }}
        >
          <video
            autoPlay
            muted
            loop
            playsInline
            style={{
              width:"100%", height:"100%",
              objectFit:"cover", display:"block",
            }}
          >
            <source src={HERO_DATA.video} type="video/mp4" />
          </video>

          {/* gradient blend: left edge fades into dark bg */}
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:"linear-gradient(to right, rgba(5,5,10,.95) 0%, rgba(5,5,10,.35) 28%, transparent 58%)",
          }} />
          {/* bottom vignette */}
          <div style={{
            position:"absolute", inset:0, pointerEvents:"none",
            background:"linear-gradient(to top, rgba(0,0,0,.45) 0%, transparent 40%)",
          }} />
        </div>
      </div>

      {/* ════════════════════════════════════════
          PRODUCT SHOWCASE — Bestsellers / New Arrivals
      ════════════════════════════════════════ */}
      <ProductShowcase />

      <div style={{ height: 20, background: "#f8f7f4" }} />

      {/* ════════════════════════════════════════
          NEW ARRIVAL
      ════════════════════════════════════════ */}
      <NewArrivals />

      <div style={{ height: 20, background: "#f8f7f4" }} />

      {/* ════════════════════════════════════════
          PARFUM PRIVÉ DEALS
      ════════════════════════════════════════ */}
      <DealsGrid />

      <div style={{ height: 20, background: "#f8f7f4" }} />

      {/* ════════════════════════════════════════
          SHOP FROM REELS
      ════════════════════════════════════════ */}
      <ReelsCarousel />

      {/* ════════════════════════════════════════
          FILTER BAR
      ════════════════════════════════════════ */}
      <div style={{
        background:"#fff", borderBottom:"1px solid #ebebeb",
        padding:"13px 40px", display:"flex", alignItems:"center", gap:20,
      }}>
        {/* sort dropdown */}
        <select value={sortBy} onChange={e => setSortBy(e.target.value)}
          style={{
            border:"none", background:"transparent", fontSize:11,
            color:"#666", cursor:"pointer", outline:"none",
            letterSpacing:1, textTransform:"uppercase",
            fontFamily:"'Jost',sans-serif", fontWeight:500,
          }}>
          {sortOptions.map(o => <option key={o}>{o}</option>)}
        </select>

        <div style={{ width:1, height:18, background:"#e5e5e5" }} />

        <span style={{ fontSize:11, color:"#bbb", fontFamily:"'Jost',sans-serif", letterSpacing:1 }}>
          {`${filtered.length} ${filtered.length === 1 ? "product" : "products"}`}
        </span>

        {/* price slider */}
        <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:12 }}>
          <span style={{
            fontSize:11, color:"#aaa", letterSpacing:1,
            textTransform:"uppercase", fontFamily:"'Jost',sans-serif",
          }}>
            Max Price
          </span>
          <input type="range" min="100" max="5000" value={priceRange === Infinity ? 5000 : priceRange}
            onChange={e => setPriceRange(Number(e.target.value))}
            className="range-styled"
            style={{
              width:130,
              background:`linear-gradient(to right,#c9a84c ${(((priceRange === Infinity ? 5000 : priceRange) - 100) / 4900) * 100}%,#e0e0e0 0%)`,
            }} />
          <span style={{
            fontSize:13, fontWeight:600, color:"#1a1a1a",
            fontFamily:"'Jost',sans-serif", minWidth:60,
          }}>
            ₹{(priceRange === Infinity ? 5000 : priceRange).toLocaleString()}
          </span>
        </div>
      </div>

      {/* ════════════════════════════════════════
          PRODUCT GRID
      ════════════════════════════════════════ */}
      <div style={{ padding:"36px 40px 80px" }}>

        {/* section header */}
        <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:28 }}>
          <h2 style={{
            margin:0, fontSize:24, fontWeight:700,
            color:"#1a1a1a", fontFamily:"'Playfair Display',serif",
          }}>
            All Products
          </h2>
          <div style={{ flex:1, height:1, background:"linear-gradient(to right,#e0e0e0,transparent)" }} />
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"70px 20px" }}>
            <div style={{ fontSize:52 }}>🔍</div>
            <p style={{ color:"#888", fontFamily:"'Jost',sans-serif", fontSize:14, marginTop:12 }}>
              No products found
            </p>
            <button onClick={() => setPriceRange(Infinity)}
              style={{
                marginTop:14, padding:"11px 26px", background:"#1a1a1a",
                color:"#fff", border:"none", borderRadius:3, cursor:"pointer",
                fontSize:11, letterSpacing:2, textTransform:"uppercase",
                fontFamily:"'Jost',sans-serif",
              }}>
              Reset Filter
            </button>
          </div>
        )}

        {filtered.length > 0 && (
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:32 }}>
            {filtered.map(product => {
              const imgUrl    = getPrimaryImage(product.media);
              const salePrice = product.sale_price ?? null;
              const basePrice = product.base_price ?? 0;
              const pct       = basePrice && salePrice
                ? Math.round(((basePrice - salePrice) / basePrice) * 100) : 0;
              const inWish    = wishlistIds.has(product.id);
              const isAdding  = addingId === product.id;

              return (
                <div key={product.id} className="card-hover product-card"
                  onClick={() => navigate(`/product/${product.id}`)}
                  style={{
                    background:"#fff", borderRadius:8, overflow:"hidden",
                    cursor:"pointer", position:"relative",
                    boxShadow:"0 2px 10px rgba(0,0,0,.06)",
                  }}>

                  {/* image */}
                  <div style={{ position:"relative", height:340, background:"#f5f4f0", overflow:"hidden" }}>
                    {imgUrl
                      ? <img src={imgUrl} alt={product.title} className="card-img"
                          style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                          onError={e => { e.target.style.display = "none"; }} />
                      : <div style={{ height:"100%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:52 }}>🛍️</div>
                    }

                    {pct > 0 && (
                      <div style={{
                        position:"absolute", top:11, left:11,
                        background:"#e11d48", color:"#fff", fontSize:10,
                        fontWeight:700, padding:"3px 7px", borderRadius:2,
                        letterSpacing:1, fontFamily:"'Jost',sans-serif",
                      }}>
                        {pct}% OFF
                      </div>
                    )}

                    {/* hover overlay */}
                    <div className="overlay-actions" style={{
                      position:"absolute", inset:0, background:"rgba(0,0,0,.22)",
                      display:"flex", alignItems:"flex-end", justifyContent:"center",
                      padding:"0 14px 14px", opacity:0, transition:"opacity .25s ease",
                    }}>
                      <button onClick={e => addToBag(e, product)} disabled={isAdding}
                        style={{
                          width:"100%", padding:"11px 0", background:"#fff",
                          color:"#1a1a1a", border:"none", borderRadius:3, fontSize:10,
                          fontWeight:700, cursor:"pointer", letterSpacing:2,
                          textTransform:"uppercase", fontFamily:"'Jost',sans-serif",
                          display:"flex", alignItems:"center", justifyContent:"center", gap:6,
                        }}>
                        <BagIcon /> {isAdding ? "Adding…" : "Add to Bag"}
                      </button>
                    </div>

                    {/* wishlist */}
                    <button className="heart-btn" onClick={e => toggleWishlist(e, product.id)}
                      style={{
                        position:"absolute", top:11, right:11,
                        background: inWish ? "rgba(225,29,72,.12)" : "rgba(255,255,255,.88)",
                        border:"none", borderRadius:"50%", width:35, height:35,
                        display:"flex", alignItems:"center", justifyContent:"center",
                        cursor:"pointer", backdropFilter:"blur(4px)",
                        boxShadow:"0 2px 8px rgba(0,0,0,.14)",
                      }}>
                      <HeartIcon filled={inWish} />
                    </button>
                  </div>

                  {/* info */}
                  <div style={{ padding:"14px 16px 18px" }}>
                    <p style={{
                      margin:"0 0 3px", fontSize:10, color:"#c9a84c",
                      fontWeight:600, letterSpacing:2, textTransform:"uppercase",
                      fontFamily:"'Jost',sans-serif",
                    }}>
                      {product.brand}
                    </p>
                    <h4 style={{
                      margin:"0 0 10px", fontSize:14, fontWeight:400,
                      color:"#1a1a1a", lineHeight:1.4,
                      fontFamily:"'Playfair Display',serif",
                      whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis",
                    }}>
                      {product.title}
                    </h4>

                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:12 }}>
                      <div style={{ display:"flex", alignItems:"baseline", gap:7 }}>
                        <span style={{ fontSize:16, fontWeight:700, color:"#1a1a1a", fontFamily:"'Jost',sans-serif" }}>
                          ₹{(salePrice ?? basePrice).toLocaleString()}
                        </span>
                        {salePrice && (
                          <span style={{ fontSize:11, color:"#c0b9b9", textDecoration:"line-through", fontFamily:"'Jost',sans-serif" }}>
                            ₹{basePrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                      <div style={{
                        display:"flex", alignItems:"center", gap:3,
                        background:"#f8f7f4", padding:"3px 8px", borderRadius:12,
                      }}>
                        <span style={{ color:"#c9a84c" }}><StarIcon /></span>
                        <span style={{ fontSize:11, fontWeight:600, color:"#555", fontFamily:"'Jost',sans-serif" }}>
                          {Number(product.rating).toFixed(1)}
                        </span>
                        <span style={{ fontSize:10, color:"#bbb", fontFamily:"'Jost',sans-serif" }}>
                          ({product.review_count})
                        </span>
                      </div>
                    </div>

                    <button onClick={e => addToBag(e, product)} disabled={isAdding} className="btn-dark"
                      style={{
                        width:"100%", padding:"10px 0", background:"#1a1a1a",
                        color:"#fff", border:"none", borderRadius:3, fontSize:10,
                        fontWeight:600, cursor:"pointer", letterSpacing:2,
                        textTransform:"uppercase", fontFamily:"'Jost',sans-serif",
                        display:"flex", alignItems:"center", justifyContent:"center",
                        gap:7, transition:"background .2s",
                      }}>
                      <BagIcon /> {isAdding ? "Adding…" : "Add to Bag"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}