import React from 'react'
import { PlayCircle, Calendar, Mail, BarChart3,FileText,  Users, Monitor, Phone,LayoutGrid , Square, Stars } from "lucide-react";
import img1 from '../assets/Images/lovely-teenage-girl-with-curly-hair-posing-yellow-tshirt-min 1.png'
import img4 from '../assets/Images/confident-teacher-explaining-lesson-pupils 1.png'
 import img2 from '../assets/Images/Group 22.png'
 import img3 from '../assets/Images/Group 23.png'
import rect1 from '../assets/Images/Group 57.png'
import rect2 from '../assets/Images/Mask Group.png'
import rect3 from '../assets/Images/Mask Group (1).png'
import rect4 from '../assets/Images/Mask Group (2).png'
import rect5 from '../assets/Images/Mask Group (3).png'
import Comp1 from '../components/Comp1';
import Comp2 from '../components/Comp2';
import Comp3 from '../components/Comp3';
import Comp4 from '../components/Comp4';
export default function Home() {
  return (
    <div>
        <div className="relative w-full min-h-screen bg-white overflow-hidden font-sans">
      {/* Teal curved background */}
      <div
        className="absolute top-0 left-0 w-full"
        style={{
          height: "88%",
          backgroundColor: "#2eccc1",
          borderBottomLeftRadius: "50% 12%",
          borderBottomRightRadius: "50% 12%",
          zIndex: 0,
        }}
      />
 
      {/* Content wrapper */}
      <div className="relative z-10 max-w-6xl mx-auto px-10 pt-16 flex items-center justify-between min-h-[85vh]">
 
        {/* LEFT: Text + CTA */}
        <div className="flex flex-col gap-6 max-w-sm">
          {/* Headline */}
          <h1 className="text-white text-5xl font-bold leading-tight">
            <span style={{ color: "#f97316" }}>Studying</span> Online is now
            <br />much easier
          </h1>
 
          {/* Subtitle */}
          <p className="text-white/80 text-base leading-relaxed">
            TOTC is an interesting platform that will teach
            <br />you in more an interactive way
          </p>
 
          {/* CTA Buttons */}
          <div className="flex items-center gap-5 mt-2">
            {/* Join for free button */}
            <button
              className="px-6 py-3 rounded-full font-semibold text-sm border-2 border-white/60 text-white/90 hover:bg-white/10 transition-all"
              style={{ backdropFilter: "blur(4px)" }}
            >
              Join for free
            </button>
 
            {/* Watch how it works */}
            <div className="flex items-center gap-3 cursor-pointer group">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform"
                style={{ backgroundColor: "#1ab5ab" }}
              >
                <PlayCircle size={26} color="white" fill="white" />
              </div>
              <span className="text-white font-medium text-sm">Watch how it works</span>
            </div>
          </div>
        </div>
 
        {/* RIGHT: Student image + floating cards */}
        <div className="relative flex-1 flex justify-end items-end" style={{ minHeight: 520 }}>
 
          {/* 250k Assisted Student card — top left of image area */}
          <div
            className="absolute flex items-center gap-3 bg-white rounded-2xl shadow-xl px-4 py-3"
            style={{ top: 60, left: 30, zIndex: 20, minWidth: 200 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "#e8f4ff" }}
            >
              <Calendar size={20} color="#5b9bd5" />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-base leading-none">250k</p>
              <p className="text-gray-500 text-xs mt-0.5">Assisted Student</p>
            </div>
          </div>
 
          {/* Bar chart icon — top right */}
          <div
            className="absolute flex items-center justify-center bg-white rounded-2xl shadow-lg"
            style={{ top: 30, right: 40, width: 52, height: 52, zIndex: 20 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#ffe4e6" }}
            >
              <BarChart3 size={20} color="#f43f5e" />
            </div>
          </div>
 
          {/* Congratulations card — right side middle */}
          <div
            className="absolute flex items-center gap-3 bg-white rounded-2xl shadow-xl px-4 py-3"
            style={{ top: 200, right: 0, zIndex: 20, minWidth: 240 }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: "#fff3e0" }}
            >
              <Mail size={20} color="#f97316" />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm leading-none">Congratulations</p>
              <p className="text-gray-500 text-xs mt-1">Your admission completed</p>
            </div>
          </div>
 
          {/* User Experience Class card — bottom left of image */}
          <div
            className="absolute flex flex-col gap-2 bg-white rounded-2xl shadow-xl px-4 py-4"
            style={{ bottom: 80, left: 0, zIndex: 20, minWidth: 220 }}
          >
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="relative">
                <div
                  className="w-10 h-10 rounded-full overflow-hidden bg-gray-300 flex-shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #a0a0a0, #c0c0c0)",
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">
                    UX
                  </div>
                </div>
                {/* Online dot */}
                <span
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white"
                  style={{ backgroundColor: "#22c55e" }}
                />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm leading-none">User Experience Class</p>
                <p className="text-gray-400 text-xs mt-0.5">Today at 12.00 PM</p>
              </div>
            </div>
 
            {/* Join Now button */}
            <button
              className="w-full py-2 rounded-lg text-white text-sm font-semibold hover:opacity-90 transition-opacity"
              style={{ backgroundColor: "#e91e8c" }}
            >
              Join Now
            </button>
          </div>
 
          {/* Student image */}
          <img
            src={img1}
            alt="student"
            className="relative z-10 object-cover object-top"
            style={{
              width: 380,
              height: 520,
              marginRight: 60,
              borderRadius: "12px",
              backgroundColor: "rgba(255,255,255,0.15)",
              display: "block",
            }}
          />
        </div>
      </div>
 
      {/* Bottom white area */}
      <div className="relative z-0 w-full h-24 bg-white" />
    </div>
     <div className="w-full bg-white font-sans">
 
      {/* ── Our Success ── */}
      <section className="max-w-3xl mx-auto px-6 pt-16 pb-10 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Our Success</h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          Ornare id fames interdum porttitor nulla turpis etiam. Diam vitae sollicitudin at nec
          <br />
          nam et pharetra gravida. Adipiscing a quis ultrices eu ornare tristique vel nisl orci.
        </p>
      </section>
 
      {/* ── Stats row ── */}
      <section className="max-w-5xl mx-auto px-6 pb-16 flex items-start justify-between">
 
        {/* 15K+ Students */}
        <div className="flex flex-col items-start gap-1">
          <span
            className="text-6xl font-bold"
            style={{ color: "#2eccc1" }}
          >
            15K+
          </span>
          <span className="text-gray-700 font-medium text-base">Students</span>
        </div>
 
        {/* 75% Total success */}
        <div className="flex flex-col items-start gap-1">
          <span
            className="text-6xl font-bold"
            style={{ color: "#2eccc1" }}
          >
            75%
          </span>
          <span className="text-gray-700 font-medium text-base">Total success</span>
        </div>
 
        {/* 35 Main questions */}
        <div className="flex flex-col items-start gap-1">
          <span
            className="text-6xl font-bold"
            style={{ color: "#2eccc1" }}
          >
            35
          </span>
          <span className="text-gray-700 font-medium text-base">Main questions</span>
        </div>
 
        {/* 26 Chief experts */}
        <div className="flex flex-col items-start gap-1">
          <span
            className="text-6xl font-bold"
            style={{ color: "#2eccc1" }}
          >
            26
          </span>
          <span className="text-gray-700 font-medium text-base">Chief experts</span>
        </div>
 
        {/* 16 Years of experience */}
        <div className="flex flex-col items-start gap-1">
          <span
            className="text-6xl font-bold"
            style={{ color: "#2eccc1" }}
          >
            16
          </span>
          <span className="text-gray-700 font-medium text-base">Years of experience</span>
        </div>
      </section>
 
      {/* ── All-In-One Cloud Software ── */}
      <section className="max-w-2xl mx-auto px-6 pb-12 text-center">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-4">
          All-In-One{" "}
          <span style={{ color: "#2eccc1" }}>Cloud Software.</span>
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          TOTC is one powerful online software suite that combines all the tools
          <br />
          needed to run a successful school or office.
        </p>
      </section>
 
      {/* ── Feature Cards ── */}
      <section className="max-w-5xl mx-auto px-6 pb-20 flex items-stretch gap-6">
 
        {/* Card 1 — Online Billing */}
        <div className="flex-1 relative bg-white rounded-2xl shadow-md pt-14 pb-8 px-8 text-center border border-gray-100">
          {/* Icon bubble */}
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "linear-gradient(135deg, #6b7ff0, #4f5de8)" }}
          >
            <FileText size={24} color="white" />
          </div>
 
          <h3
            className="text-base font-bold mb-3 leading-snug"
            style={{ color: "#2eccc1" }}
          >
            Online Billing,
            <br />Invoicing, &amp; Contracts
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Simple and secure control of your organization's financial and legal
            transactions. Send customized invoices and contracts
          </p>
        </div>
 
        {/* Card 2 — Easy Scheduling */}
        <div className="flex-1 relative bg-white rounded-2xl shadow-md pt-14 pb-8 px-8 text-center border border-gray-100">
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "linear-gradient(135deg, #2eccc1, #20b2aa)" }}
          >
            <Calendar size={24} color="white" />
          </div>
 
          <h3
            className="text-base font-bold mb-3 leading-snug"
            style={{ color: "#2eccc1" }}
          >
            Easy Scheduling &amp;
            <br />Attendance Tracking
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Schedule and reserve classrooms at one campus or multiple campuses.
            Keep detailed records of student attendance
          </p>
        </div>
 
        {/* Card 3 — Customer Tracking */}
        <div className="flex-1 relative bg-white rounded-2xl shadow-md pt-14 pb-8 px-8 text-center border border-gray-100">
          <div
            className="absolute -top-7 left-1/2 -translate-x-1/2 w-14 h-14 rounded-full flex items-center justify-center shadow-md"
            style={{ background: "linear-gradient(135deg, #3db8f5, #1a9de0)" }}
          >
            <Users size={24} color="white" />
          </div>
 
          <h3
            className="text-base font-bold mb-3 leading-snug"
            style={{ color: "#3b4a9e" }}
          >
            Customer Tracking
          </h3>
          <p className="text-gray-500 text-sm leading-relaxed">
            Automate and track emails to individuals or groups. Skilline's
            built-in system helps organize your organization
          </p>
        </div>
      </section>
    </div>

      <div className="w-full bg-white font-sans">
 
      {/* ── What is TOTC? ── */}
      <section className="max-w-2xl mx-auto px-6 pt-16 pb-10 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-5">
          What is <span style={{ color: "#2eccc1" }}>TOTC?</span>
        </h2>
        <p className="text-gray-500 text-sm leading-relaxed">
          TOTC is a platform that allows educators to create online classes whereby they can
          store the course materials online; manage assignments, quizzes and exams; monitor
          due dates; grade results and provide students with feedback all in one place.
        </p>
      </section>
 
      {/* ── Two image cards ── */}
      <section className="max-w-4xl mx-auto px-6 pb-20 flex gap-6">
 
        {/* FOR INSTRUCTORS */}
        <div
          className="flex-1 relative rounded-2xl overflow-hidden flex flex-col items-center justify-center"
          style={{ minHeight: 220 }}
        >
          {/* Empty image */}
          <img
            src={img2}
            alt="For Instructors"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ backgroundColor: "#b0bec5" }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(30,40,60,0.45)" }} />
 
          {/* Text content */}
          <div className="relative z-10 flex flex-col items-center gap-4 px-6 py-10">
            <p className="text-white font-bold text-lg tracking-widest uppercase">
              For Instructors
            </p>
            <button
              className="px-7 py-2.5 rounded-full border-2 border-white text-white text-sm font-medium hover:bg-white/20 transition-all"
            >
              Start a class today
            </button>
          </div>
        </div>
 
        {/* FOR STUDENTS */}
        <div
          className="flex-1 relative rounded-2xl overflow-hidden flex flex-col items-center justify-center"
          style={{ minHeight: 220 }}
        >
          <img
            src={img3}
            alt="For Students"
            className="absolute inset-0 w-full h-full object-cover"
            style={{ backgroundColor: "#90a4ae" }}
          />
          <div className="absolute inset-0" style={{ backgroundColor: "rgba(30,40,60,0.45)" }} />
 
          <div className="relative z-10 flex flex-col items-center gap-4 px-6 py-10">
            <p className="text-white font-bold text-lg tracking-widest uppercase">
              For Students
            </p>
            <button
              className="px-7 py-2.5 rounded-full text-white text-sm font-medium hover:opacity-90 transition-all"
              style={{ backgroundColor: "#2eccc1" }}
            >
              Enter access code
            </button>
          </div>
        </div>
      </section>
 
      {/* ── Everything you can do ── */}
      <section className="max-w-5xl mx-auto px-6 pb-24 flex items-center gap-16">
 
        {/* Left text */}
        <div className="flex-1 flex flex-col gap-5">
          {/* Green dot accent */}
          <div className="relative">
            <span
              className="absolute -left-5 top-1 w-8 h-8 rounded-full"
              style={{ backgroundColor: "#2eccc1", zIndex: 0 }}
            />
            <h3
              className="relative z-10 text-2xl font-extrabold text-gray-900 leading-snug"
            >
              Everything you can do in a physical
              classroom,{" "}
              <span style={{ color: "#2eccc1" }}>you can do with TOTC</span>
            </h3>
          </div>
 
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm">
            TOTC's school management software helps traditional and online schools manage
            scheduling, attendance, payments and virtual classrooms all in one secure
            cloud-based system.
          </p>
 
          <a
            href="#"
            className="text-gray-700 text-sm font-medium underline underline-offset-2 hover:text-teal-500 transition-colors w-fit"
          >
            Learn more
          </a>
        </div>
 
        {/* Right video/image block */}
        <div className="flex-1 relative" style={{ minHeight: 280 }}>
          {/* Cyan top-left accent rectangle */}
          <div
            className="absolute rounded-xl"
            style={{
              top: -18,
              left: -18,
              width: 80,
              height: 55,
              backgroundColor: "#2eccc1",
              zIndex: 0,
            }}
          />
 
          {/* Green bottom-right accent rectangle */}
          <div
            className="absolute rounded-xl"
            style={{
              bottom: -18,
              right: -18,
              width: 80,
              height: 55,
              backgroundColor: "#4ade80",
              zIndex: 0,
            }}
          />
 
          {/* Main image */}
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-lg" style={{ height: 270 }}>
            <img
              src={img4}
              alt="Classroom"
              className="w-full h-full object-cover"
              style={{ backgroundColor: "#cfd8dc" }}
            />
 
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl"
                style={{ backgroundColor: "rgba(255,255,255,0.9)" }}
              >
                <PlayCircle size={32} color="#2eccc1" fill="#2eccc1" />
              </div>
            </div>
          </div>
 
          {/* Small green dot accent */}
          <div
            className="absolute w-4 h-4 rounded-full"
            style={{
              bottom: 60,
              left: -28,
              backgroundColor: "#4ade80",
              zIndex: 20,
            }}
          />
        </div>
      </section>
    </div>
     <div className="w-full bg-white font-sans">
 
      {/* ── Our Features heading ── */}
      <section className="max-w-2xl mx-auto px-6 pt-16 pb-12 text-center">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">
          Our <span style={{ color: "#2eccc1" }}>Features</span>
        </h2>
        <p className="text-gray-500 text-sm">
          This very extraordinary feature, can make learning activities more efficient
        </p>
      </section>
 
      {/* ── Main content row ── */}
      <section className="max-w-5xl mx-auto px-6 pb-24 flex items-center gap-12">
 
        {/* ══ LEFT: Mock video call UI ══ */}
        <div className="flex-1 relative" style={{ minHeight: 400 }}>
 
          {/* Green half-circle decoration top-left */}
          <div
            className="absolute rounded-full"
            style={{
              top: -10,
              left: 10,
              width: 80,
              height: 80,
              backgroundColor: "#4ade80",
              zIndex: 0,
            }}
          />
          {/* Small cyan dot */}
          <div
            className="absolute rounded-full"
            style={{
              top: 10,
              left: 100,
              width: 16,
              height: 16,
              backgroundColor: "#38bdf8",
              zIndex: 0,
            }}
          />
          {/* Red/coral dot bottom center */}
          <div
            className="absolute rounded-full"
            style={{
              bottom: 30,
              left: "42%",
              width: 18,
              height: 18,
              backgroundColor: "#f87171",
              zIndex: 20,
            }}
          />
          {/* Purple/blue half-circle bottom right */}
          <div
            className="absolute rounded-full"
            style={{
              bottom: -10,
              right: 20,
              width: 90,
              height: 90,
              background: "linear-gradient(135deg,#818cf8,#6366f1)",
              zIndex: 0,
            }}
          />
 
          {/* Browser-like card */}
          <div
            className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden"
            style={{ padding: "0 0 20px 0" }}
          >
            {/* Traffic lights */}
            <div className="flex items-center gap-1.5 px-4 pt-3 pb-3">
              <span className="w-3 h-3 rounded-full bg-red-400" />
              <span className="w-3 h-3 rounded-full bg-yellow-400" />
              <span className="w-3 h-3 rounded-full bg-green-400" />
            </div>
 
            {/* Grid of 4 video tiles */}
            <div className="grid grid-cols-2 gap-3 px-4">
 
              {/* Tile 1 — large, instructor */}
              <div
                className="relative rounded-xl overflow-hidden col-span-1 row-span-2"
                style={{ height: 220, backgroundColor: "#d1d5db" }}
              >
                <img src={rect1} alt="Eveny Howard" className="w-full h-full object-cover" style={{ backgroundColor: "#c9b99a" }} />
                <span
                  className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "#6366f1" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>▐▐▐</span> Instructor · Eveny Howard
                  </span>
                </span>
              </div>
 
              {/* Tile 2 — Tamara Clarke */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{ height: 104, backgroundColor: "#d1d5db" }}
              >
                <img src={rect2} alt="Tamara Clarke" className="w-full h-full object-cover" style={{ backgroundColor: "#a8b5c2" }} />
                <span
                  className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>▐▐▐</span> Tamara Clarke
                  </span>
                </span>
              </div>
 
              {/* Tile 3 — Adam Levin */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{ height: 104, backgroundColor: "#d1d5db" }}
              >
                <img src={rect3} alt="Adam Levin" className="w-full h-full object-cover" style={{ backgroundColor: "#b5b0aa" }} />
                <span
                  className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>▐▐▐</span> Adam Levin
                  </span>
                </span>
              </div>
 
              {/* Tile 4 — Humbert Holland */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{ height: 104, backgroundColor: "#d1d5db" }}
              >
                <img src={rect4} alt="Humbert Holland" className="w-full h-full object-cover" style={{ backgroundColor: "#a8b8a5" }} />
                <span
                  className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>▐▐▐</span> Humbert Holland
                  </span>
                </span>
              </div>
 
              {/* Tile 5 — Patricia Mendoza (right column, spans) */}
              <div
                className="relative rounded-xl overflow-hidden"
                style={{ height: 104, backgroundColor: "#d1d5db" }}
              >
                <img src={rect5} alt="Patricia Mendoza" className="w-full h-full object-cover" style={{ backgroundColor: "#b5a89e" }} />
                <span
                  className="absolute bottom-2 left-2 text-white text-xs px-2 py-0.5 rounded-full font-medium"
                  style={{ backgroundColor: "rgba(0,0,0,0.45)" }}
                >
                  <span className="inline-flex items-center gap-1">
                    <span style={{ fontSize: 8 }}>▐▐▐</span> Patricia Mendoza
                  </span>
                </span>
              </div>
 
            </div>
 
            {/* Bottom action buttons */}
            <div className="flex items-center gap-3 px-4 mt-5">
              <button
                className="flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-semibold shadow"
                style={{ backgroundColor: "#6366f1" }}
              >
                <Monitor size={15} />
                Present
              </button>
              <button
                className="flex items-center gap-2 px-5 py-2 rounded-full text-white text-sm font-semibold shadow"
                style={{ backgroundColor: "#f43f5e" }}
              >
                <Phone size={15} />
                Call
              </button>
            </div>
          </div>
        </div>
 
        {/* ══ RIGHT: Text + feature list ══ */}
        <div className="flex-1 flex flex-col gap-7">
          <h3 className="text-2xl font-extrabold text-gray-900 leading-snug">
            A{" "}
            <span style={{ color: "#38bdf8" }}>user interface</span>{" "}
            <span style={{ color: "#2eccc1" }}>designed</span>
            <br />for the classroom
          </h3>
 
          {/* Feature 1 */}
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#ede9fe" }}
            >
              <LayoutGrid size={20} color="#7c3aed" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Teachers don't get lost in the grid view
              <br />and have a dedicated Podium space.
            </p>
          </div>
 
          {/* Feature 2 */}
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#fff7ed" }}
            >
              <Square size={20} color="#f97316" fill="#f97316" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              TA's and presenters can be moved to
              <br />the front of the class.
            </p>
          </div>
 
          {/* Feature 3 */}
          <div className="flex items-start gap-4">
            <div
              className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: "#eff6ff" }}
            >
              <Users size={20} color="#3b82f6" />
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Teachers can easily see all students
              <br />and class data at one time.
            </p>
          </div>
        </div>
      </section>
    </div>

      <div className="w-full bg-white font-sans">
        <Comp1/>
      </div>
      <div className="w-full bg-white font-sans">
        <Comp2/>
      </div>
      <div>
        <Comp3/>
      </div>
      <div>
        <Comp4/>
      </div>
    </div>
  
  )
}
