import { Star, BookOpen, Download, Users, PlayCircle } from "lucide-react";
import img1 from "../assets/Images/Group 57.png"
import img2 from '../assets/Images/Mask Group (3).png'
 
export default function Comp2() {
  return (
    <div >
 
      {/* ══════════════════════════════
          SECTION 1 — Class Management / GradeBook
      ══════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-10 pt-16 pb-20 flex items-center gap-12">
 
        {/* LEFT text */}
        <div className="flex-1 flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-extrabold leading-snug">
            <span style={{ color: "#2eccc1" }}>Class Management</span>
            <br />
            <span className="text-gray-900">Tools for Educators</span>
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Class provides tools to help run and manage the class such as Class Roster,
            Attendance, and more. With the Gradebook, teachers can review and grade tests and
            quizzes in real-time.
          </p>
        </div>
 
        {/* RIGHT — GradeBook card mock */}
        <div className="flex-1 relative flex justify-center items-start" style={{ minHeight: 300 }}>
 
          {/* Small cyan dot top-right */}
          <div className="absolute rounded-full w-4 h-4" style={{ top: 0, right: "12%", backgroundColor: "#38bdf8", zIndex: 10 }} />
          <div className="absolute rounded-full w-2.5 h-2.5" style={{ top: 14, right: "6%", backgroundColor: "#93c5fd", zIndex: 10 }} />
 
          {/* GradeBook card */}
          <div
            className="relative z-10 bg-white rounded-2xl shadow-xl overflow-visible w-full"
            style={{ maxWidth: 340, paddingBottom: 20 }}
          >
            {/* Star icon floating top-left */}
            <div
              className="absolute -top-4 -left-4 w-12 h-12 rounded-full flex items-center justify-center shadow-md z-20"
              style={{ backgroundColor: "#fef3c7" }}
            >
              <Star size={22} color="#f59e0b" fill="#f59e0b" />
            </div>
 
            {/* Header bar */}
            <div
              className="flex items-center justify-between px-5 py-3 rounded-t-2xl"
              style={{ backgroundColor: "#38bdf8" }}
            >
              <span className="text-white font-semibold text-sm">GradeBook</span>
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: "rgba(255,255,255,0.25)" }}
              >
                <BookOpen size={16} color="white" />
              </div>
            </div>
 
            {/* Grade rows */}
            <div className="px-5 pt-4 flex flex-col gap-4">
 
              {/* Row 1 */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img src="" alt="s1" className="w-full h-full object-cover" style={{ backgroundColor: "#c4a882" }} />
                </div>
                <div className="flex-1 relative">
                  <div className="h-2 rounded-full" style={{ backgroundColor: "#38bdf8", width: "78%" }} />
                </div>
                <span
                  className="text-xs font-bold text-white px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#38bdf8" }}
                >
                  100
                </span>
              </div>
 
              {/* Row 2 */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img src="" alt="s2" className="w-full h-full object-cover" style={{ backgroundColor: "#a8b5c2" }} />
                </div>
                <div className="flex-1 relative">
                  <div className="h-2 rounded-full" style={{ backgroundColor: "#e2e8f0", width: "100%" }}>
                    <div className="h-2 rounded-full" style={{ backgroundColor: "#818cf8", width: "18%" }} />
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold text-gray-700">9</span>
                  <span className="text-xs text-gray-400">8</span>
                </div>
              </div>
 
              {/* Row 3 */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img src="" alt="s3" className="w-full h-full object-cover" style={{ backgroundColor: "#b5a89e" }} />
                </div>
                <div className="flex-1 relative">
                  <div className="h-2 rounded-full" style={{ backgroundColor: "#e2e8f0", width: "100%" }}>
                    <div className="h-2 rounded-full" style={{ backgroundColor: "#4ade80", width: "55%" }} />
                  </div>
                </div>
                <span
                  className="text-xs font-bold text-white px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: "#f9a8d4" }}
                >
                  75
                </span>
              </div>
 
              {/* Row 4 */}
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                  <img src="" alt="s4" className="w-full h-full object-cover" style={{ backgroundColor: "#a8c2b5" }} />
                </div>
                <div className="flex-1 relative">
                  <div className="h-2 rounded-full" style={{ backgroundColor: "#e2e8f0", width: "100%" }}>
                    <div className="h-2 rounded-full" style={{ backgroundColor: "#fb923c", width: "42%" }} />
                  </div>
                </div>
                <span className="text-xs font-bold" style={{ color: "#fb923c" }}>85</span>
              </div>
            </div>
 
            {/* Export button */}
            <div className="flex justify-end px-5 mt-5">
              <button
                className="flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-semibold shadow"
                style={{ backgroundColor: "#6366f1" }}
              >
                <Download size={14} />
                Export
              </button>
            </div>
 
            {/* Wave decoration bottom-left */}
            <div className="px-5 mt-3">
              <svg width="60" height="16" viewBox="0 0 60 16" fill="none">
                <path d="M0 8 Q7.5 0 15 8 Q22.5 16 30 8 Q37.5 0 45 8 Q52.5 16 60 8" stroke="#38bdf8" strokeWidth="2" fill="none" opacity="0.4"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
 
      {/* ══════════════════════════════
          SECTION 2 — One-on-One Discussions
      ══════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-10 pb-16 flex items-center gap-12">
 
        {/* LEFT — Private Discussion card mock */}
        <div className="flex-1 relative" style={{ minHeight: 320 }}>
 
          {/* Cyan arc / half circle top-right of card */}
          <div
            className="absolute rounded-full border-4"
            style={{
              top: 10,
              right: 30,
              width: 60,
              height: 60,
              borderColor: "#38bdf8",
              backgroundColor: "transparent",
              zIndex: 0,
            }}
          />
 
          {/* Small orange play triangle */}
          <div
            className="absolute"
            style={{ top: 40, right: 20, zIndex: 10 }}
          >
            <PlayCircle size={20} color="#fb923c" fill="#fb923c" />
          </div>
 
          {/* Blue sidebar accent */}
          <div
            className="absolute left-0 top-10 w-12 rounded-xl"
            style={{
              height: 200,
              background: "linear-gradient(180deg,#38bdf8,#818cf8)",
              zIndex: 0,
              borderRadius: 16,
              opacity: 0.7,
            }}
          />
 
          {/* Browser card */}
          <div
            className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden"
            style={{ marginLeft: 28, maxWidth: 340 }}
          >
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5 px-4 pt-3 pb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
            </div>
 
            {/* Blurred avatars row */}
            <div className="flex gap-2 px-4 pb-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden" style={{ filter: "blur(3px)" }}>
                <img src={img1} alt="" className="w-full h-full object-cover" style={{ backgroundColor: "#94a3b8" }} />
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden" style={{ filter: "blur(3px)" }}>
                <img src={img2} alt="" className="w-full h-full object-cover" style={{ backgroundColor: "#7c8fa0" }} />
              </div>
              <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden" style={{ filter: "blur(3px)" }}>
                <img src="" alt="" className="w-full h-full object-cover" style={{ backgroundColor: "#8a9ba8" }} />
              </div>
            </div>
 
            {/* Two video tiles */}
            <div className="flex gap-2 px-4 pb-2">
              <div className="flex-1 rounded-xl overflow-hidden" style={{ height: 100 }}>
                <img src={img1} alt="user1" className="w-full h-full object-cover" style={{ backgroundColor: "#c9b99a" }} />
              </div>
              <div className="flex-1 relative rounded-xl overflow-hidden" style={{ height: 100 }}>
                <img src={img2} alt="Patricia Mendoza" className="w-full h-full object-cover" style={{ backgroundColor: "#a8b5a0" }} />
                <span
                  className="absolute bottom-1 left-1 text-white text-xs px-1.5 py-0.5 rounded-md font-medium"
                  style={{ backgroundColor: "rgba(0,0,0,0.5)", fontSize: 9 }}
                >
                  Patricia Mendoza
                </span>
              </div>
            </div>
 
            {/* Bottom row */}
            <div className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="text-xs font-bold text-gray-800">Private Discussion</p>
                <p className="text-gray-400" style={{ fontSize: 10 }}>Your video can't be seen by others</p>
              </div>
              <button
                className="px-3 py-1.5 rounded-full text-white text-xs font-semibold shadow"
                style={{ backgroundColor: "#f43f5e" }}
              >
                End Discussion
              </button>
            </div>
          </div>
 
          {/* Users icon card — left side */}
          <div
            className="absolute left-1 top-20 w-10 h-10 rounded-xl flex items-center justify-center shadow z-20"
            style={{ backgroundColor: "#eff6ff" }}
          >
            <Users size={18} color="#3b82f6" />
          </div>
        </div>
 
        {/* RIGHT text */}
        <div className="flex-1 flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-extrabold leading-snug">
            <span className="text-gray-900">One-on-One</span>
            <br />
            <span style={{ color: "#2eccc1" }}>Discussions</span>
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Teachers and teacher assistants can talk with students privately without leaving the
            Zoom environment.
          </p>
        </div>
      </section>
 
      {/* ── See more features button ── */}
      <div className="flex justify-center pb-20">
        <button
          className="px-8 py-3 rounded-full border-2 text-sm font-semibold hover:bg-gray-50 transition-all"
          style={{ borderColor: "#d1d5db", color: "#374151" }}
        >
          See more features
        </button>
      </div>
    </div>
  );
}