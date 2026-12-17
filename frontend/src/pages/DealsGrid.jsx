import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────────────────
//  IMAGES — apni real deal-banner photos yahan import karo
// ─────────────────────────────────────────────────────────
import dealImg1 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import dealImg2 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import dealImg3 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import dealImg4 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import dealImg5 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";

const DEALS = [
  { id: 1, image: dealImg1, headline: "BUY 5 FOR", sub: "₹650", label: "BUY5@650", link: "/shop?deal=buy5" },
  { id: 2, image: dealImg2, headline: "UPTO", sub: "50% OFF", label: "GIFT SETS", link: "/shop?deal=giftsets" },
  { id: 3, image: dealImg3, headline: "BUY 2 FOR", sub: "₹499", label: "60ML PERFUME", link: "/shop?deal=60ml" },
  { id: 4, image: dealImg4, headline: "BUY 3 FOR", sub: "₹499", label: "BUY3@499", link: "/shop?deal=buy3" },
  { id: 5, image: dealImg5, headline: "BUY 2 FOR", sub: "₹299", label: "30ML PERFUME", link: "/shop?deal=30ml" },
];

export default function DealsGrid() {
  const navigate = useNavigate();

  return (
    <div style={{ width: "100%", boxSizing: "border-box", background: "#fff", padding: "50px 40px 60px" }}>
      <style>{`
        * { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Jost:wght@300;400;500;600;700&display=swap');
        .deal-card { transition: transform .3s ease; }
        .deal-card:hover { transform: translateY(-4px); }
        .deal-label { transition: opacity .2s ease; }
        .deal-label:hover { opacity: .7; }
      `}</style>

      <h2 style={{
        textAlign: "center", margin: "0 0 32px", fontSize: 22, fontWeight: 700,
        letterSpacing: 2, textTransform: "uppercase", color: "#1a1a1a",
        fontFamily: "'Jost',sans-serif",
      }}>
        Parfum Priv&eacute; Deals
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: 24,
      }}>
        {DEALS.map(deal => (
          <div key={deal.id}>
            <div
              className="deal-card"
              onClick={() => navigate(deal.link)}
              style={{
                position: "relative", height: 300, borderRadius: 6,
                overflow: "hidden", cursor: "pointer",
                background: "linear-gradient(160deg,#3a0d10 0%,#5c1414 100%)",
              }}
            >
              <img
                src={deal.image}
                alt={deal.label}
                style={{
                  position: "absolute", inset: 0,
                  width: "100%", height: "100%", objectFit: "cover", opacity: .92,
                }}
                onError={e => { e.target.style.display = "none"; }}
              />
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,.45) 0%, rgba(0,0,0,.05) 55%)",
              }} />
              <div style={{
                position: "absolute", top: 18, left: 0, right: 0,
                textAlign: "center", color: "#fff",
                fontFamily: "'Jost',sans-serif",
              }}>
                <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: 1 }}>{deal.headline}</div>
                <div style={{ fontSize: 24, fontWeight: 800, marginTop: 2 }}>{deal.sub}</div>
              </div>
            </div>
            <div
              className="deal-label"
              onClick={() => navigate(deal.link)}
              style={{
                marginTop: 10, fontSize: 11, fontWeight: 600, letterSpacing: 1,
                color: "#1a1a1a", textTransform: "uppercase", cursor: "pointer",
                fontFamily: "'Jost',sans-serif",
              }}
            >
              {deal.label} <span style={{ marginLeft: 3 }}>&rarr;</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}