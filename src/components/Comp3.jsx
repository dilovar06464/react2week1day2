import { Star, ArrowRight } from "lucide-react";
 
function Stars() {
  return (
    <div className="flex items-center gap-0.5">
      <Star size={11} color="#f59e0b" fill="#f59e0b" />
      <Star size={11} color="#f59e0b" fill="#f59e0b" />
      <Star size={11} color="#f59e0b" fill="#f59e0b" />
      <Star size={11} color="#f59e0b" fill="#f59e0b" />
      <Star size={11} color="#e2e8f0" fill="#e2e8f0" />
      <span style={{ fontSize: 10, color: "#9ca3af", marginLeft: 4 }}>5.0</span>
    </div>
  );
}
 
function CourseCard({ dark = false }) {
  return (
    <div style={{
      width: 200,
      backgroundColor: dark ? "#1a1060" : "#fff",
      borderRadius: 18,
      overflow: "hidden",
      boxShadow: "0 12px 40px rgba(0,0,0,0.18)",
      border: dark ? "none" : "1px solid #e2e8f0",
      flexShrink: 0,
    }}>
      <div style={{ height: 105, position: "relative", backgroundColor: dark ? "#2d1b8a" : "#bae6fd" }}>
        <img src="" alt="course" style={{ width: "100%", height: "100%", objectFit: "cover", backgroundColor: dark ? "#2d1b8a" : "#bae6fd" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color: dark ? "#a78bfa" : "#94a3b8", fontSize: 11, fontWeight: 700, letterSpacing: 2, opacity: 0.7 }}>LOREM IPSUM</span>
        </div>
      </div>
      <div style={{ padding: "12px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
        <p style={{ fontSize: 12, fontWeight: 700, color: dark ? "#fff" : "#1e293b", lineHeight: 1.35, margin: 0 }}>
          Integer id Orci Sed<br />Ante Tincidunt
        </p>
        <p style={{ fontSize: 10, color: "#94a3b8", lineHeight: 1.45, margin: 0 }}>
          Duis scelerisque magna vel augue blandit porta eros facilisis consequat.
        </p>
        <Stars />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 4 }}>
          <span style={{ fontSize: 15, fontWeight: 800, color: dark ? "#a78bfa" : "#2eccc1" }}>$400</span>
          <button style={{
            fontSize: 10, fontWeight: 600, color: "#fff", backgroundColor: dark ? "#7c3aed" : "#f43f5e",
            border: "none", borderRadius: 999, padding: "5px 14px", cursor: "pointer",
          }}>Explore</button>
        </div>
      </div>
    </div>
  );
}
 
function Domino({ label, bg, color }) {
  return (
    <div style={{
      width: 44,
      height: 130,
      backgroundColor: bg,
      borderRadius: 22,
      flexShrink: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transform: "rotate(-35deg)",
      boxShadow: "0 2px 10px rgba(0,0,0,0.07)",
    }}>
      <span style={{
        color: color,
        fontSize: 11,
        fontWeight: 700,
        writingMode: "vertical-rl",
        textOrientation: "mixed",
        transform: "rotate(180deg)",
        whiteSpace: "nowrap",
        userSelect: "none",
      }}>
        {label}
      </span>
    </div>
  );
}
 
function DominoStrip({ bg }) {
  return (
    <div style={{
      position: "absolute", inset: 0,
      backgroundColor: bg,
      borderRadius: 18,
      overflow: "hidden",
      display: "flex",
      alignItems: "center",
      paddingLeft: 24,
      gap: 14,
    }}>
      <Domino label="Algorithms"  bg="#fde68a" color="#92400e" />
      <Domino label="Data Science" bg="#bbf7d0" color="#166534" />
      <Domino label="Web Design"  bg="#fca5a5" color="#7f1d1d" />
      <Domino label="UX Research" bg="#a5f3fc" color="#164e63" />
      <Domino label="Python"      bg="#c4b5fd" color="#4c1d95" />
      <Domino label="Marketing"   bg="#fdba74" color="#78350f" />
      <Domino label="Photography" bg="#6ee7b7" color="#064e3b" />
      <Domino label="Algorithms"  bg="#fde68a" color="#92400e" />
      <Domino label="Data Science" bg="#bbf7d0" color="#166534" />
      <Domino label="Web Design"  bg="#fca5a5" color="#7f1d1d" />
      <Domino label="UX Research" bg="#a5f3fc" color="#164e63" />
      <Domino label="Python"      bg="#c4b5fd" color="#4c1d95" />
    </div>
  );
}
 
function Row({ num, label, bg, dark = false }) {
  return (
    <div style={{ marginBottom: 28 }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 10, padding: "0 4px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 24, height: 24, borderRadius: "50%", backgroundColor: "#2eccc1",
            color: "#fff", fontSize: 11, fontWeight: 700,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}>{num}</div>
          <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>{label}</span>
        </div>
        <button style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, fontWeight: 600, color: "#2eccc1", background: "none", border: "none", cursor: "pointer" }}>
          See All <ArrowRight size={13} />
        </button>
      </div>
 
      {/* Strip */}
      <div style={{ position: "relative", height: 175, borderRadius: 18 }}>
        <DominoStrip bg={bg} />
        <div style={{
          position: "absolute",
          top: "50%", right: 20,
          transform: "translateY(-50%)",
          zIndex: 20,
        }}>
          <CourseCard dark={dark} />
        </div>
      </div>
    </div>
  );
}
 
export default function Comp3() {
  return (
    <div style={{
      marginLeft:'80px',
      width: "90vw",
      minHeight: "100vh",
      backgroundColor: "#fff",
      fontFamily: "'Segoe UI', sans-serif",
      boxSizing: "border-box",
      padding: "48px 48px 80px",
    }}>
      {/* Heading */}
      <div style={{ marginBottom: 32 }}>
        <h2 style={{ fontSize: 22, fontWeight: 800, color: "#111827", margin: 0 }}>Explore Course</h2>
        <p style={{ fontSize: 12, color: "#9ca3af", marginTop: 6 }}>Customize, discover, and explore various topics</p>
      </div>
 
      <Row num="1" label="Learn Upscale"     bg="#ecfdf5" dark={false} />
      <Row num="2" label="Subtype a Concept" bg="#eff6ff" dark={true}  />
      <Row num="3" label="Assess Facilities" bg="#fefce8" dark={false} />
    </div>
     );
}
 