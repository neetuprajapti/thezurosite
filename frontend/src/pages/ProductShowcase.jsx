import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────────────────
//  IMAGES — apni product images yahan import karo
//  (Homepage.jsx me jaisa video import hua hai waise hi pattern)
// ─────────────────────────────────────────────────────────
import product1Img from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import product2Img from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";

const StarIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="#f5a623">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const BagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
    <line x1="3" y1="6" x2="21" y2="6"/>
    <path d="M16 10a4 4 0 01-8 0"/>
  </svg>
);

const CheckBadge = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="#3b82f6">
    <path d="M12 2l2.4 2.2 3.2-.6.9 3.1 3.1.9-.6 3.2L23 12l-2.2 2.4.6 3.2-3.1.9-.9 3.1-3.2-.6L12 23l-2.4-2.2-3.2.6-.9-3.1-3.1-.9.6-3.2L1 12l2.2-2.4-.6-3.2 3.1-.9.9-3.1 3.2.6L12 2z"/>
    <path d="M8.5 12.5l2.2 2.2 4.8-4.8" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// ─────────────────────────────────────────────────────────
//  PRODUCT DATA — aapke diye 2 products, duplicate kar ke
//  4 slots fill kiye hain. Baad me real data / API se
//  replace kar sakte ho.
// ─────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1,
    image: product1Img,
    badge: "BEST SELLER",
    discount: "32% OFF",
    tagline: "UNLEASH THE BEAST WITHIN",
    title: "Beast Mode Perfume Gift Set for Men",
    rating: 4.7,
    reviews: "155",
    price: 549,
    mrp: 799,
    ctaType: "cart", // "cart" | "view"
    category: "bestsellers",
  },
  {
    id: 2,
    image: product2Img,
    badge: "BESTSELLER",
    discount: "48% OFF",
    tagline: "FOR EVERY VERSION OF YOU",
    title: "Luxury Perfume Gift Set For Men",
    rating: 4.7,
    reviews: "1.3K",
    price: 449,
    mrp: 849,
    ctaType: "cart",
    category: "bestsellers",
  },
  // duplicate #1 (3rd card) — replace image/title jab naya product mile
  {
    id: 3,
    image: product1Img,
    badge: "BEST SELLER",
    discount: "32% OFF",
    tagline: "UNLEASH THE BEAST WITHIN",
    title: "Beast Mode Perfume Gift Set for Men",
    rating: 4.7,
    reviews: "155",
    price: 549,
    mrp: 799,
    ctaType: "view",
    category: "new",
  },
  // duplicate #2 (4th card)
  {
    id: 4,
    image: product2Img,
    badge: "BESTSELLER",
    discount: "48% OFF",
    tagline: "FOR EVERY VERSION OF YOU",
    title: "Luxury Perfume Gift Set For Men",
    rating: 4.7,
    reviews: "1.3K",
    price: 449,
    mrp: 849,
    ctaType: "view",
    category: "new",
  },
];

export default function ProductShowcase() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("bestsellers"); // "bestsellers" | "new"

  const visibleProducts =
    activeTab === "bestsellers"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === "new").concat(
          PRODUCTS.filter(p => p.category === "bestsellers")
        );

  return (
    <div style={{ width: "100%", boxSizing: "border-box", background: "#f8f7f4", padding: "56px 40px 70px" }}>
      <style>{`
        * { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Jost:wght@300;400;500;600;700&display=swap');
        .ps-card { transition: transform .3s ease, box-shadow .3s ease; }
        .ps-card:hover { transform: translateY(-6px); box-shadow: 0 20px 40px rgba(0,0,0,.12); }
        .ps-card:hover .ps-img { transform: scale(1.05); }
        .ps-img { transition: transform .45s ease; }
        .ps-cta:hover { background:#333 !important; }
        .ps-tab { transition: color .2s ease; }
      `}</style>

      {/* ── Tabs Header ── */}
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        gap: 14, marginBottom: 40,
      }}>
        <button
          className="ps-tab"
          onClick={() => setActiveTab("bestsellers")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Jost',sans-serif", fontSize: 22, fontWeight: 600,
            letterSpacing: 1, textTransform: "uppercase",
            color: activeTab === "bestsellers" ? "#1a1a1a" : "#c9c5bd",
          }}
        >
          Bestsellers
        </button>
        <span style={{ color: "#d8d4cc", fontSize: 20 }}>|</span>
        <button
          className="ps-tab"
          onClick={() => setActiveTab("new")}
          style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Jost',sans-serif", fontSize: 22, fontWeight: 600,
            letterSpacing: 1, textTransform: "uppercase",
            color: activeTab === "new" ? "#1a1a1a" : "#c9c5bd",
          }}
        >
          New Arrivals
        </button>
      </div>

      {/* ── Product Grid ── */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 32,
      }}>
        {visibleProducts.map(product => {
          const isCart = product.ctaType === "cart";
          return (
            <div
              key={product.id}
              className="ps-card card-hover"
              onClick={() => navigate(`/product/${product.id}`)}
              style={{
                background: "#fff", borderRadius: 8, overflow: "hidden",
                cursor: "pointer", boxShadow: "0 2px 10px rgba(0,0,0,.06)",
              }}
            >
              {/* image */}
              <div style={{ position: "relative", height: 340, background: "#f0efe9", overflow: "hidden" }}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="ps-img"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  onError={e => { e.target.style.display = "none"; }}
                />

                {/* top-left discount badge (red pill, matches All Products) */}
                <div style={{
                  position: "absolute", top: 11, left: 11,
                  background: "#e11d48", color: "#fff",
                  fontSize: 10, fontWeight: 700, padding: "3px 7px",
                  borderRadius: 2, letterSpacing: 1, fontFamily: "'Jost',sans-serif",
                }}>
                  {product.discount}
                </div>
              </div>

              {/* info */}
              <div style={{ padding: "14px 16px 18px" }}>
                <p style={{
                  margin: "0 0 3px", fontSize: 10, color: "#c9a84c",
                  fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
                  fontFamily: "'Jost',sans-serif",
                }}>
                  {product.badge}
                </p>
                <h4 style={{
                  margin: "0 0 10px", fontSize: 15, fontWeight: 600,
                  color: "#1a1a1a", lineHeight: 1.35,
                  fontFamily: "'Jost',sans-serif",
                  whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
                }}>
                  {product.title}
                </h4>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", fontFamily: "'Jost',sans-serif" }}>
                      ₹{product.price.toFixed(2)}
                    </span>
                    <span style={{ fontSize: 12, color: "#c0b9b9", textDecoration: "line-through", fontFamily: "'Jost',sans-serif" }}>
                      ₹{product.mrp.toFixed(2)}
                    </span>
                  </div>
                  <div style={{
                    display: "flex", alignItems: "center", gap: 3,
                    background: "#f8f7f4", padding: "3px 8px", borderRadius: 12,
                  }}>
                    <StarIcon />
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#555", fontFamily: "'Jost',sans-serif" }}>
                      {product.rating}
                    </span>
                    <span style={{ fontSize: 10, color: "#bbb", fontFamily: "'Jost',sans-serif" }}>
                      ({product.reviews})
                    </span>
                  </div>
                </div>

                <button
                  className="ps-cta btn-dark"
                  onClick={e => { e.stopPropagation(); }}
                  style={{
                    width: "100%", padding: "12px 0", background: "#1a1a1a",
                    color: "#fff", border: "none", borderRadius: 3,
                    fontSize: 11, fontWeight: 600, cursor: "pointer",
                    letterSpacing: 2, textTransform: "uppercase",
                    fontFamily: "'Jost',sans-serif",
                    display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
                  }}
                >
                  <BagIcon /> {isCart ? "Add to Bag" : "View Product"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}