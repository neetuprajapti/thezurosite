import { useRef } from "react";
import { useNavigate } from "react-router-dom";

// ─────────────────────────────────────────────────────────
//  IMAGES/THUMBNAILS — apni real reel-thumbnail photos yahan import karo
// ─────────────────────────────────────────────────────────
import reelImg1 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import reelImg2 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import reelImg3 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import reelImg4 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import reelImg5 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";
import reelImg6 from "../assest/logo/gpt-image-2_create_a_perfume_bottle_with_add_The_Zuro_brand_name-0.jpg";

const REELS = [
  { id: 1, image: reelImg1, title: "Oud Rush Unisex Lu...", price: 679, mrp: 799, productId: 1 },
  { id: 2, image: reelImg2, title: "Oud Rush Unisex Lu...", price: 679, mrp: 799, productId: 1 },
  { id: 3, image: reelImg3, title: "Urban Men Luxury P...", price: 329, mrp: 350, productId: 2 },
  { id: 4, image: reelImg4, title: "Passion Deluxe Lux...", price: 199, mrp: 249, productId: 3 },
  { id: 5, image: reelImg5, title: "Oud Rush Unisex Lu...", price: 679, mrp: 799, productId: 1 },
  { id: 6, image: reelImg6, title: "Women Luxury Perf...", price: 450, mrp: 747, productId: 4 },
];

export default function ReelsCarousel() {
  const navigate = useNavigate();
  const scrollerRef = useRef(null);

  const scroll = (dir) => {
    if (!scrollerRef.current) return;
    scrollerRef.current.scrollBy({ left: dir * 300, behavior: "smooth" });
  };

  return (
    <div style={{ width: "100%", boxSizing: "border-box", background: "#fff", padding: "50px 40px 60px", position: "relative" }}>
      <style>{`
        * { box-sizing: border-box; }
        @import url('https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500;600;700&display=swap');
        .reels-track { scrollbar-width: none; }
        .reels-track::-webkit-scrollbar { display: none; }
        .reel-card:hover .reel-img { transform: scale(1.04); }
        .reel-img { transition: transform .4s ease; }
        .reel-nav { transition: background .2s ease; }
        .reel-nav:hover { background: #1a1a1a !important; color: #fff !important; }
      `}</style>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <h2 style={{
          margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: 1,
          textTransform: "uppercase", color: "#1a1a1a", fontFamily: "'Jost',sans-serif",
        }}>
          Shop From Reels
        </h2>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="reel-nav" onClick={() => scroll(-1)}
            style={{
              width: 34, height: 34, borderRadius: "50%", border: "1px solid #ddd",
              background: "#fff", color: "#1a1a1a", cursor: "pointer", fontSize: 16,
            }}>
            &larr;
          </button>
          <button className="reel-nav" onClick={() => scroll(1)}
            style={{
              width: 34, height: 34, borderRadius: "50%", border: "1px solid #ddd",
              background: "#fff", color: "#1a1a1a", cursor: "pointer", fontSize: 16,
            }}>
            &rarr;
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="reels-track"
        style={{
          display: "flex", gap: 20, overflowX: "auto",
          scrollSnapType: "x mandatory", paddingBottom: 4,
        }}
      >
        {REELS.map(reel => (
          <div
            key={reel.id}
            className="reel-card"
            onClick={() => navigate(`/product/${reel.productId}`)}
            style={{
              position: "relative", flex: "0 0 calc(25% - 15px)", height: 380,
              borderRadius: 10, overflow: "hidden", cursor: "pointer",
              scrollSnapAlign: "start", background: "#f0efe9",
            }}
          >
            <img
              src={reel.image}
              alt={reel.title}
              className="reel-img"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              onError={e => { e.target.style.display = "none"; }}
            />
            <div style={{
              position: "absolute", inset: 0,
              background: "linear-gradient(to top, rgba(0,0,0,.75) 0%, transparent 45%)",
            }} />
            <div style={{
              position: "absolute", bottom: 12, left: 12, right: 12,
              color: "#fff", fontFamily: "'Jost',sans-serif",
            }}>
              <p style={{
                margin: "0 0 4px", fontSize: 12, fontWeight: 500,
                whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis",
              }}>
                {reel.title}
              </p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span style={{ fontSize: 10, color: "#ddd", textDecoration: "line-through" }}>
                  Rs. {reel.mrp}
                </span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>
                  Rs. {reel.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}