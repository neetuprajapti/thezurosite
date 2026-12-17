import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────────────────
//  IMAGES — apni real product photos yahan import karo
// ─────────────────────────────────────────────────────────
import arrivalImg1 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import arrivalImg2 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import arrivalImg3 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import arrivalImg4 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";

const StarRow = ({ rating }) => (
  <span style={{ color: "#f5a623", fontSize: 12, letterSpacing: 1 }}>
    {"★".repeat(Math.round(rating))}
    <span style={{ color: "#ddd" }}>{"★".repeat(5 - Math.round(rating))}</span>
  </span>
);

const NEW_ARRIVALS = [
  {
    id: 1,
    image: arrivalImg1,
    badge: "Sale",
    title: "Oud Rush Unisex Luxury Perfume – 100ml",
    rating: 5,
    reviews: 106,
    price: 679,
    mrp: 999,
  },
  {
    id: 2,
    image: arrivalImg2,
    badge: "Sale",
    title: "Luxury Perfume Gift Set For Women – 4 x 15ml",
    rating: 5,
    reviews: 57,
    price: 699,
    mrp: 749,
  },
  {
    id: 3,
    image: arrivalImg3,
    badge: "Sale",
    title: "Luxury Perfume Gift Set For Men – 4 x 15ml",
    rating: 5,
    reviews: 26,
    price: 699,
    mrp: 749,
  },
  {
    id: 4,
    image: arrivalImg4,
    badge: "Sale",
    title: "Unisex Luxury Perfume Gift Combo – Pack of 6 (30ml Each)",
    rating: 5,
    reviews: 53,
    price: 899,
    mrp: 1149,
  },
];

export default function NewArrivals() {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", boxSizing: "border-box", background: "#fff", padding: "50px 40px 60px" }}>
      <style>{`
        * { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Jost:wght@300;400;500;600;700&display=swap');
        .na-card:hover .na-img { transform: scale(1.04); }
        .na-img { transition: transform .4s ease; }
        .na-btn { transition: background .2s ease, color .2s ease; }
        .na-btn:hover { background:#1a1a1a !important; color:#fff !important; }
        .na-view-all { transition: opacity .2s ease; }
        .na-view-all:hover { opacity: .75; }
      `}</style>

      <h2 style={{
        textAlign: "center", margin: "0 0 32px", fontSize: 22, fontWeight: 700,
        letterSpacing: 2, textTransform: "uppercase", color: "#1a1a1a",
        fontFamily: "'Jost',sans-serif",
      }}>
        New Arrival
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 1fr)",
        gap: 32,
      }}>
        {NEW_ARRIVALS.map(item => (
          <div
            key={item.id}
            className="na-card"
            onClick={() => navigate(`/product/${item.id}`)}
            style={{
              cursor: "pointer", background: "#fff", borderRadius: 8,
              overflow: "hidden", boxShadow: "0 2px 10px rgba(0,0,0,.06)",
            }}
          >
            {/* image */}
            <div style={{ position: "relative", height: 340, background: "#f5f4f0", overflow: "hidden" }}>
              <img
                src={item.image}
                alt={item.title}
                className="na-img"
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                onError={e => { e.target.style.display = "none"; }}
              />
              {item.badge && (
                <div style={{
                  position: "absolute", top: 11, left: 11,
                  background: "#e11d48", color: "#fff", fontSize: 10,
                  fontWeight: 700, padding: "3px 7px", borderRadius: 2,
                  letterSpacing: 1, fontFamily: "'Jost',sans-serif",
                }}>
                  {item.badge.toUpperCase()}
                </div>
              )}
            </div>

            {/* info */}
            <div style={{ padding: "14px 16px 18px" }}>
              <p style={{
                margin: "0 0 3px", fontSize: 10, color: "#c9a84c",
                fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
                fontFamily: "'Jost',sans-serif",
              }}>
                THE ZURO
              </p>
              <h4 style={{
                margin: "0 0 10px", fontSize: 15, fontWeight: 600,
                color: "#1a1a1a", lineHeight: 1.35,
                fontFamily: "'Jost',sans-serif",
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {item.title}
              </h4>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#1a1a1a", fontFamily: "'Jost',sans-serif" }}>
                    Rs. {item.price.toFixed(2)}
                  </span>
                  <span style={{ fontSize: 12, color: "#c0b9b9", textDecoration: "line-through", fontFamily: "'Jost',sans-serif" }}>
                    Rs. {item.mrp.toFixed(2)}
                  </span>
                </div>
                <div style={{
                  display: "flex", alignItems: "center", gap: 3,
                  background: "#f8f7f4", padding: "3px 8px", borderRadius: 12,
                }}>
                  <StarRow rating={item.rating} />
                  <span style={{ fontSize: 10, color: "#bbb", fontFamily: "'Jost',sans-serif" }}>
                    ({item.reviews})
                  </span>
                </div>
              </div>

              <button
                className="na-btn"
                onClick={e => { e.stopPropagation(); }}
                style={{
                  width: "100%", padding: "12px 0", background: "#1a1a1a",
                  color: "#fff", border: "none", borderRadius: 3,
                  fontSize: 11, fontWeight: 600, cursor: "pointer",
                  letterSpacing: 2, textTransform: "uppercase",
                  fontFamily: "'Jost',sans-serif",
                }}
              >
                Add to Bag
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: 30 }}>
        <button
          className="na-view-all"
          onClick={() => navigate("/shop")}
          style={{
            padding: "12px 40px", background: "#1a1a1a", color: "#fff",
            border: "none", borderRadius: 2, fontSize: 12, fontWeight: 600,
            letterSpacing: 1, textTransform: "uppercase", cursor: "pointer",
            fontFamily: "'Jost',sans-serif",
          }}
        >
          View all
        </button>
      </div>
    </div>
  );
}