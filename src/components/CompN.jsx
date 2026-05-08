import React from 'react'
import { Avatar } from '@mui/material';
import { Layout, Clock, ChevronLeft, ChevronRight } from 'lucide-react';
import img1 from '../assets/Images/Rectangle 33.png'
import img2 from '../assets/Images/Group 40.png'

export default function CompN() {
  return (
    <div>
       <section className="w-full bg-[#EBF5FF] py-20 px-10 font-sans">
      {/* Заголовок и ссылка "See all" */}
      <div className="flex justify-between items-center mb-12 max-w-7xl mx-auto px-4">
        <h2 className="text-[28px] font-bold text-[#252641]">Recommended for you</h2>
        <a href="#" className="text-[#49BBBD] font-semibold text-[18px] hover:underline">See all</a>
      </div>

      {/* Сетка карточек прописана вручную без циклов */}
      <div className="flex flex-wrap justify-center gap-6 mb-12 max-w-7xl mx-auto">
        
        {/* Карточка 1 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.06)]">
          <img src={img1} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Layout size={16} /> <span>Design</span>
            </div>
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Clock size={16} /> <span>3 Month</span>
            </div>
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] leading-tight mb-4">AWS Certified solutions Architect</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src="https://pravatar.cc" sx={{ width: 35, height: 35 }} />
              <span className="text-[14px] font-semibold text-[#252641]">Lina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#696984] line-through text-[14px] font-medium">$100</span>
              <span className="text-[#49BBBD] font-bold text-[18px]">$80</span>
            </div>
          </div>
        </div>

        {/* Карточка 2 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.06)]">
          <img src={img2} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Layout size={16} /> <span>Design</span>
            </div>
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Clock size={16} /> <span>3 Month</span>
            </div>
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] leading-tight mb-4">AWS Certified solutions Architect</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src="https://pravatar.cc" sx={{ width: 35, height: 35 }} />
              <span className="text-[14px] font-semibold text-[#252641]">Lina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#696984] line-through text-[14px] font-medium">$100</span>
              <span className="text-[#49BBBD] font-bold text-[18px]">$80</span>
            </div>
          </div>
        </div>

        {/* Карточка 3 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.06)]">
          <img src={img1} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Layout size={16} /> <span>Design</span>
            </div>
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Clock size={16} /> <span>3 Month</span>
            </div>
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] leading-tight mb-4">AWS Certified solutions Architect</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src="https://pravatar.cc" sx={{ width: 35, height: 35 }} />
              <span className="text-[14px] font-semibold text-[#252641]">Lina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#696984] line-through text-[14px] font-medium">$100</span>
              <span className="text-[#49BBBD] font-bold text-[18px]">$80</span>
            </div>
          </div>
        </div>

        {/* Карточка 4 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.06)]">
          <img src={img2} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Layout size={16} /> <span>Design</span>
            </div>
            <div className="flex items-center gap-2 text-[#696984] text-[14px]">
              <Clock size={16} /> <span>3 Month</span>
            </div>
          </div>
          <h3 className="text-[20px] font-bold text-[#252641] leading-tight mb-4">AWS Certified solutions Architect</h3>
          <p className="text-[#696984] text-[14px] leading-relaxed mb-6">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar src="https://pravatar.cc" sx={{ width: 35, height: 35 }} />
              <span className="text-[14px] font-semibold text-[#252641]">Lina</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#696984] line-through text-[14px] font-medium">$100</span>
              <span className="text-[#49BBBD] font-bold text-[18px]">$80</span>
            </div>
          </div>
        </div>

      </div>

      {/* Навигация внизу справа */}
      <div className="flex justify-end gap-4 max-w-7xl mx-auto px-4">
        <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#49BBBD]/20 text-[#49BBBD] hover:bg-[#49BBBD] hover:text-white transition-all">
          <ChevronLeft size={24} />
        </button>
        <button className="w-12 h-12 flex items-center justify-center rounded-lg bg-[#49BBBD] text-white shadow-lg shadow-[#49BBBD]/30 hover:bg-[#3ca6a8] transition-all">
          <ChevronRight size={24} />
        </button>
      </div>
    </section>
    </div>
  )
}
