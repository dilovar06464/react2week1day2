import { Star, ArrowRight } from "lucide-react";
import img1 from '../assets/Images/smiling-woman-with-afro-posing-pink-sweater 1.png'
import img2 from '../assets/Images/Group 40.png'
import img3 from '../assets/Images/Group 42.png'
import img4 from '../assets/Images/Group 43.png'
 
function Stars({ count = 5 }) {
  return (
    <div style={{ display: "flex", gap: 2 }}>
      <Star size={12} color="#f59e0b" fill="#f59e0b" />
      <Star size={12} color="#f59e0b" fill="#f59e0b" />
      <Star size={12} color="#f59e0b" fill="#f59e0b" />
      <Star size={12} color="#f59e0b" fill="#f59e0b" />
      <Star size={12} color={count >= 5 ? "#f59e0b" : "#e2e8f0"} fill={count >= 5 ? "#f59e0b" : "#e2e8f0"} />
    </div>
  );
}
 
export default function Comp4() {
  return (
    <div style={{ width: "100%", backgroundColor: "#fff", fontFamily: "'Segoe UI', sans-serif" }}>
 
      {/* ══════════════════════════════
          SECTION 1 — What They Say?
      ══════════════════════════════ */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "64px 48px 80px", display: "flex", alignItems: "center", gap: 56 }}>
 
        {/* LEFT text */}
        <div style={{ flex: 1, maxWidth: 360, display: "flex", flexDirection: "column", gap: 20 }}>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#111827", margin: 0, lineHeight: 1.2 }}>
            What They Say?
          </h2>
          <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, margin: 0 }}>
            TOTC has got more than 100k positive ratings from our users around the world. Some of our students and teachers were greatly helped by the Skilline.
          </p>
          <p style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.7, margin: 0 }}>
            Are you too? Please give us your assessment
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <button style={{
              padding: "10px 22px", borderRadius: 999, border: "2px solid #e2e8f0",
              fontSize: 13, fontWeight: 600, color: "#374151", backgroundColor: "#fff",
              cursor: "pointer",
            }}>
              Write your assessment →
            </button>
          </div>
        </div>
 
        {/* RIGHT — testimonial card + student image */}
        <div style={{ flex: 1, position: "relative", display: "flex", justifyContent: "flex-end", alignItems: "center", minHeight: 300 }}>
 
          {/* Student image */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <img
              src={img1}
              alt="student"
              style={{
                width: 320, height: 380, objectFit: "cover", objectPosition: "top",
                borderRadius: 16, backgroundColor: "#fde68a", display: "block",
              }}
            />
          </div>
 
          {/* Testimonial card — overlaps image from right */}
          <div style={{
            position: "absolute", right: 0, top: "100%", transform: "translateY(-50%)",
            width: 260, backgroundColor: "#fff", borderRadius: 16,
            boxShadow: "0 8px 40px rgba(0,0,0,0.13)", padding: "20px 18px",
            zIndex: 10,
          }}>
            <p style={{ fontSize: 12, color: "#374151", lineHeight: 1.65, margin: "0 0 14px 0" }}>
              "Taking this program has been the most time-friendly step I've taken in a while. In class learning is way better. My only regret is not joining in earlier"
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#111827", margin: 0 }}>Dorian Grey</p>
              </div>
              <Stars count={5} />
            </div>
          </div>
        </div>
      </section>
 
      {/* ══════════════════════════════
          SECTION 2 — Latest News and Resources
      ══════════════════════════════ */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 48px 80px" }}>
 
        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h2 style={{ fontSize: 24, fontWeight: 800, color: "#111827", margin: "0 0 8px 0" }}>
            Latest News and Resources
          </h2>
          <p style={{ fontSize: 13, color: "#6b7280", margin: 0 }}>
            See the latest events, announcements, and initiatives from TOTC
          </p>
        </div>
 
        {/* News grid: 1 big left + 3 small right */}
        <div style={{ display: "flex", gap: 24, alignItems: "stretch" }}>
 
          {/* Big card LEFT */}
          <div style={{ flex: 1.2, display: "flex", flexDirection: "column", borderRadius: 16, overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.08)", border: "1px solid #f1f5f9" }}>
            <div style={{ height: 200, position: "relative", backgroundColor: "#dbeafe" }}>
              <img src={img2} alt="news1" style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#93c5fd" }} />
              {/* Tag */}
              <span style={{
                position: "absolute", top: 14, left: 14,
                backgroundColor: "#10b981", color: "#fff",
                fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 999,
              }}>TIPS</span>
            </div>
            <div style={{ padding: "18px 20px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
              <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>June 28, 2021 • 7 min read</p>
              <h3 style={{ fontSize: 15, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.35 }}>
                Class adds $30 million to its Series B lead by Zoom to bring virtual classroom features to Zoom
              </h3>
              <p style={{ fontSize: 12, color: "#6b7280", margin: 0, lineHeight: 1.6 }}>
                Viverra ipsum nunc aliquet bibendum enim. In amet nisl viverra justo. Neque magna imperdiet.
              </p>
            </div>
          </div>
 
          {/* 3 small cards RIGHT */}
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
 
            {/* Small card 1 */}
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9", padding: 14 }}>
              <div style={{ width: 90, height: 72, borderRadius: 10, overflow: "hidden", flexShrink: 0, backgroundColor: "#e0e7ff" }}>
                <img src="" alt="n2" style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#a5b4fc" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>June 28, 2021 • 7 min read</p>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.35 }}>
                  Class Technologies Inc. Raises $30 Million Series A Introducing its leading high standard
                </p>
              </div>
            </div>
 
            {/* Small card 2 */}
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9", padding: 14 }}>
              <div style={{ width: 90, height: 72, borderRadius: 10, overflow: "hidden", flexShrink: 0, backgroundColor: "#fce7f3" }}>
                <img src={img3} alt="n3" style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#f9a8d4" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>June 28, 2021 • 7 min read</p>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.35 }}>
                  Zoom's video classrooms are seeing explosive growth, as 1 billion+ logins for schools
                </p>
              </div>
            </div>
 
            {/* Small card 3 */}
            <div style={{ display: "flex", gap: 14, alignItems: "flex-start", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #f1f5f9", padding: 14 }}>
              <div style={{ width: 90, height: 72, borderRadius: 10, overflow: "hidden", flexShrink: 0, backgroundColor: "#dcfce7" }}>
                <img src={img4} alt="n4" style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: "#86efac" }} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <p style={{ fontSize: 10, color: "#9ca3af", margin: 0 }}>June 28, 2021 • 7 min read</p>
                <p style={{ fontSize: 12, fontWeight: 700, color: "#111827", margin: 0, lineHeight: 1.35 }}>
                  Dutton Edu increases 30% in Integrant Feature to Zoom Classrooms for virtual settings
                </p>
              </div>
            </div>
 
          </div>
        </div>
      </section>
 
    </div>
  );
}