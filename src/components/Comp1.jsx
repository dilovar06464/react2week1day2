import React from 'react'
import { LayoutGrid, Table2, XCircle, CheckCircle, Send } from "lucide-react";
import img1 from '../assets/Images/Group 122.png'
import img2 from '../assets/Images/Mask Group (4).png'


export default function Comp1() {
  return (
    <div>
      <section className="max-w-5xl mx-auto px-10 pt-16 pb-20 flex items-center gap-10">
 
        {/* LEFT text */}
        <div className="flex-1 flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-extrabold leading-snug text-gray-900">
            <span style={{ color: "#2eccc1" }}>Tools</span> For Teachers
            <br />And Learners
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Class has a dynamic set of teaching tools built to be deployed and used during class.
            Teachers can handout assignments in real-time for students to complete and submit.
          </p>
        </div>
 
        {/* RIGHT — student image with decorations */}
        <div className="flex-1 relative flex justify-center items-center" style={{ minHeight: 280 }}>
 
          {/* Red/pink circle behind student */}
          <div
            className="absolute rounded-full"
            style={{
              width: 180,
              height: 180,
              backgroundColor: "#fca5a5",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -54%)",
              zIndex: 0,
            }}
          />
 
          {/* Floating LayoutGrid icon — top left */}
          <div
            className="absolute z-20 w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
            style={{ top: 10, left: "18%", backgroundColor: "#ede9fe" }}
          >
            <LayoutGrid size={20} color="#7c3aed" />
          </div>
 
          {/* Floating Table icon — right */}
          <div
            className="absolute z-20 w-10 h-10 rounded-xl flex items-center justify-center shadow-md"
            style={{ top: "30%", right: "8%", backgroundColor: "#dbeafe" }}
          >
            <Table2 size={20} color="#3b82f6" />
          </div>
 
          {/* Small dot decorations */}
          <div className="absolute rounded-full w-3 h-3" style={{ top: "20%", left: "6%", backgroundColor: "#f97316", zIndex: 10 }} />
          <div className="absolute rounded-full w-3 h-3" style={{ bottom: "20%", right: "14%", backgroundColor: "#a78bfa", zIndex: 10 }} />
          <div className="absolute rounded-full w-2 h-2" style={{ top: "12%", right: "20%", backgroundColor: "#4ade80", zIndex: 10 }} />
 
          {/* Gray dot cluster (decorative) */}
          <div className="absolute grid grid-cols-3 gap-1" style={{ bottom: "28%", left: "10%", opacity: 0.25, zIndex: 1 }}>
            {[...Array(9)].map((_, i) => (
              <span key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400 block" />
            ))}
          </div>
 
          {/* Student image */}
          <img
            src={img1}
            alt="Student"
            className="relative z-10 object-cover object-top"
            style={{
              width: 220,
              height: 270,
              borderRadius: "12px",
              backgroundColor: "rgba(0,0,0,0.08)",
              display: "block",
            }}
          />
        </div>
      </section>
 
      {/* ══════════════════════════════
          SECTION 2 — Assessments, Quizzes, Tests
      ══════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-10 pb-24 flex items-center gap-12">
 
        {/* LEFT — quiz card mock */}
        <div className="flex-1 relative" style={{ minHeight: 340 }}>
 
          {/* Purple/indigo half-circle top-left */}
          <div
            className="absolute rounded-full"
            style={{
              top: 10,
              left: -20,
              width: 70,
              height: 70,
              background: "linear-gradient(135deg,#818cf8,#6366f1)",
              zIndex: 0,
            }}
          />
 
          {/* Small dot decorations */}
          <div className="absolute rounded-full w-3 h-3" style={{ top: 30, right: "30%", backgroundColor: "#fb923c", zIndex: 10 }} />
          <div className="absolute rounded-full w-3 h-3" style={{ bottom: 10, left: 30, backgroundColor: "#4ade80", zIndex: 10 }} />
          <div className="absolute rounded-full w-2.5 h-2.5" style={{ bottom: "30%", right: "10%", backgroundColor: "#f472b6", zIndex: 10 }} />
 
          {/* Quiz card */}
          <div
            className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden"
            style={{ marginLeft: 20, maxWidth: 290 }}
          >
            {/* Card header row */}
            <div className="flex items-center justify-between px-4 pt-4 pb-2">
              <span
                className="text-xs font-semibold px-3 py-1 rounded-full"
                style={{ backgroundColor: "#e0f2fe", color: "#0284c7" }}
              >
                Question 1
              </span>
              <div className="flex items-center gap-2">
                <XCircle size={20} color="#f87171" />
                <CheckCircle size={20} color="#34d399" />
              </div>
            </div>
 
            {/* Question text */}
            <div className="px-4 pb-3">
              <p className="font-bold text-gray-900 text-base leading-snug">
                True or false? This play
                <br />takes place in Italy
              </p>
            </div>
 
            {/* Question image */}
            <div className="mx-4 mb-4 rounded-xl overflow-hidden" style={{ height: 130 }}>
              <img
                src={img2}
                alt="Venice"
                className="w-full h-full object-cover"
                style={{ backgroundColor: "#bfdbfe" }}
              />
            </div>
 
            {/* Success toast */}
            <div
              className="mx-4 mb-4 flex items-center gap-3 rounded-xl px-4 py-3 shadow-md"
              style={{ backgroundColor: "#f0fdf4" }}
            >
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ backgroundColor: "#4ade80" }}
              >
                <Send size={16} color="white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-700 leading-none">Your answer was</p>
                <p className="text-xs font-semibold text-gray-700">sent successfully</p>
              </div>
            </div>
          </div>
        </div>
 
        {/* RIGHT text */}
        <div className="flex-1 flex flex-col gap-4 max-w-xs">
          <h2 className="text-2xl font-extrabold leading-snug text-gray-900">
            Assessments,
            <br />
            <span style={{ color: "#2eccc1" }}>Quizzes</span>
            {", "}
            <span className="text-gray-900">Tests</span>
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed">
            Easily launch live assignments, quizzes, and tests. Student results are automatically
            entered in the online gradebook.
          </p>
        </div>
      </section>
    </div>
  )
}
