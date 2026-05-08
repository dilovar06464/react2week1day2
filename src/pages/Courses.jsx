import React from 'react'
import { Avatar, LinearProgress,Box, Typography,Button } from '@mui/material';
import { ChevronLeft, ChevronRight,PenTool, Monitor, HardDrive, Briefcase, BarChart3, Camera, Theater, User2 } from 'lucide-react';
import img1 from '../assets/Images/Group 40.png'
import img2 from '../assets/Images/Group 40 (1).png'
import img3 from '../assets/Images/Group 43 (3).png'
import CompN from '../components/CompN';
import CompO from '../components/CompO';

export default function Courses() {
  return (
    <div>
        <section className="w-full bg-[#EBF5FF] py-16 px-20 font-sans">
      {/* Заголовок и ссылка */}
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-[28px] font-bold text-[#252641]">Welcome back, ready for your next lesson?</h2>
        <a href="#" className="text-[#49BBBD] font-bold text-[18px] hover:underline">View history</a>
      </div>

      {/* Сетка карточек прописана вручную */}
      <div className="flex gap-8 mb-10">
        
        {/* Карточка 1 */}
        <div className="flex-1 bg-white rounded-[25px] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
          <img src={img1} className="w-full h-[200px] object-cover rounded-[20px] mb-5" alt="Lesson" />
          <h3 className="text-[18px] font-bold text-[#252641] mb-4">AWS Certified Solutions Architect</h3>
          <div className="flex items-center gap-3 mb-6">
            <Avatar src="https://pravatar.cc" sx={{ width: 32, height: 32 }} />
            <span className="text-[14px] text-[#696984]">Lina</span>
          </div>
          <div className="relative pt-1">
            <LinearProgress 
              variant="determinate" 
              value={70} 
              sx={{ height: 8, borderRadius: 5, backgroundColor: '#E0E0E0', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} 
            />
            <div className="text-right mt-2">
              <span className="text-[12px] text-[#696984] opacity-60">Lesson 5 of 7</span>
            </div>
          </div>
        </div>

        {/* Карточка 2 */}
        <div className="flex-1 bg-white rounded-[25px] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
          <img src={img2} className="w-full h-[200px] object-cover rounded-[20px] mb-5" alt="Lesson" />
          <h3 className="text-[18px] font-bold text-[#252641] mb-4">AWS Certified Solutions Architect</h3>
          <div className="flex items-center gap-3 mb-6">
            <Avatar src="https://pravatar.cc" sx={{ width: 32, height: 32 }} />
            <span className="text-[14px] text-[#696984]">Lina</span>
          </div>
          <div className="relative pt-1">
            <LinearProgress 
              variant="determinate" 
              value={70} 
              sx={{ height: 8, borderRadius: 5, backgroundColor: '#E0E0E0', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} 
            />
            <div className="text-right mt-2">
              <span className="text-[12px] text-[#696984] opacity-60">Lesson 5 of 7</span>
            </div>
          </div>
        </div>

        {/* Карточка 3 */}
        <div className="flex-1 bg-white rounded-[25px] p-5 shadow-[0_10px_40px_rgba(0,0,0,0.03)]">
          <img src={img3} className="w-full h-[200px] object-cover rounded-[20px] mb-5" alt="Lesson" />
          <h3 className="text-[18px] font-bold text-[#252641] mb-4">AWS Certified Solutions Architect</h3>
          <div className="flex items-center gap-3 mb-6">
            <Avatar src="https://pravatar.cc" sx={{ width: 32, height: 32 }} />
            <span className="text-[14px] text-[#696984]">Lina</span>
          </div>
          <div className="relative pt-1">
            <LinearProgress 
              variant="determinate" 
              value={70} 
              sx={{ height: 8, borderRadius: 5, backgroundColor: '#E0E0E0', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} 
            />
            <div className="text-right mt-2">
              <span className="text-[12px] text-[#696984] opacity-60">Lesson 5 of 7</span>
            </div>
          </div>
        </div>

      </div>

      {/* Навигация */}
      <div className="flex justify-end gap-3">
        <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#49BBBD]/20 text-[#49BBBD] hover:bg-[#49BBBD] hover:text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#49BBBD] text-white shadow-lg shadow-[#49BBBD]/30 hover:bg-[#3ca6a8] transition-all">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>

     <section className="w-full py-20 px-10 bg-white font-sans">
      {/* Заголовок */}
      <h2 className="text-[28px] font-bold text-[#252641] mb-12 text-center md:text-left md:ml-10">
        Choice favourite course from top category
      </h2>

      {/* Сетка карточек прописана вручную */}
      <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
        
        {/* 1. Design */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#E2F3F3] flex items-center justify-center mb-6">
            <PenTool size={28} className="text-[#49BBBD]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Design</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 2. Development */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#E7E9FF] flex items-center justify-center mb-6">
            <Monitor size={28} className="text-[#5B72EE]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Development</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 3. Development (Storage/Data) */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#E2F3F3] flex items-center justify-center mb-6">
            <HardDrive size={28} className="text-[#49BBBD]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Development</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 4. Business */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#E2F3F3] flex items-center justify-center mb-6">
            <Briefcase size={28} className="text-[#49BBBD]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Business</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 5. Marketing */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#FFF2E1] flex items-center justify-center mb-6">
            <BarChart3 size={28} className="text-[#FF9B26]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Marketing</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 6. Photography */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#FFEEF0] flex items-center justify-center mb-6">
            <Camera size={28} className="text-[#EE4C7D]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Photography</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 7. Acting */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#EBEBFF] flex items-center justify-center mb-6">
            <Theater size={28} className="text-[#615DEE]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Acting</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

        {/* 8. Business (вторая) */}
        <div className="w-[260px] bg-white rounded-[20px] p-8 flex flex-col items-center text-center shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow cursor-pointer">
          <div className="w-16 h-16 rounded-xl bg-[#E2F3F3] flex items-center justify-center mb-6">
            <User2 size={28} className="text-[#49BBBD]" />
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Business</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod</p>
        </div>

      </div>
    </section>
    <div>
      <CompN/>
    </div>
    <div>
      <CompO/>
    </div>
     <section className="w-full py-16 px-10 bg-white font-sans">
      <div className="max-w-7xl mx-auto bg-[#252641] rounded-[40px] py-20 px-10 flex flex-col items-center text-center">
        
        {/* Заголовок */}
        <h2 className="text-white text-[36px] font-bold mb-6 tracking-tight">
          Online coaching lessons for remote learning.
        </h2>

        {/* Описание */}
        <p className="text-[#B2B3CF] text-[18px] leading-relaxed max-w-[900px] mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          sit amet, consectetur adipiscing elit, sed do eiusmod tempor
        </p>

        {/* Кнопка MUI */}
        <Button 
          variant="contained" 
          sx={{ 
            backgroundColor: '#49BBBD', 
            color: 'white', 
            borderRadius: '12px', 
            padding: '14px 36px',
            fontSize: '18px',
            textTransform: 'none',
            fontWeight: 500,
            boxShadow: 'none',
            '&:hover': { 
              backgroundColor: '#3ca6a8', 
              boxShadow: 'none' 
            }
          }}
        >
          Start learning now
        </Button>

      </div>
      <div>
        <CompO/>
      </div>
    </section>
    </div>
  )
}
