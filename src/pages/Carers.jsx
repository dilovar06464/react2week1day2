import React from 'react'
import { Button, Avatar } from '@mui/material';
import { Play, Layout, Clock } from 'lucide-react';
import img1 from '../assets/Images/Group 236.png'
import CompCar from '../components/CompCar';
import img11 from '../assets/Images/Rectangle 33.png'
import img2 from '../assets/Images/Group 40.png'
import img3 from '../assets/Images/Group 43 (3).png'
import img4 from '../assets/Images/Group 43 (2).png'
import images from '../assets/Images/confident-teacher-explaining-lesson-pupils 1.png'
import images2 from '../assets/Images/Group 22.png'



export default function Carers() {
  return (
    <div>
    <div className="w-full bg-white font-sans">
      {/* Контейнер с фоновым изображением */}
      <div className="relative w-full h-[600px] overflow-hidden">
        <img 
          src={img1} 
          alt="Main background"
          className="w-full h-full object-cover brightness-90"
        />
        
        {/* Маленькая карточка с превью видео (накладывается на большое фото) */}
        <div className="absolute bottom-2 right-20 w-[380px] bg-white rounded-[30px] p-4 shadow-[0_20px_50px_rgba(0,0,0,0.15)]">
          <div className="relative w-full h-[200px] rounded-[25px] overflow-hidden group cursor-pointer">
            <img 
              src={img1} 
              alt="Video preview"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Кнопка Play */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/10">
              
            </div>
          </div>

          {/* Информационная часть под превью */}
          <div className="pt-6 px-4">
            <div className="flex items-end gap-3 mb-3">
              <span className="text-[32px] font-bold text-[#252641]">$49.65</span>
              <span className="text-[20px] text-[#A9A9A9] line-through mb-1">$99.99</span>
              <span className="text-[20px] text-[#A9A9A9] mb-1">50% Off</span>
            </div>
            
            <p className="text-[#49BBBD] font-bold text-[15px] text-center mb-2 uppercase tracking-wide">
              11 hour left at this price
            </p>
          </div>
        </div>
      </div>

      {/* Нижняя панель с табами */}
      <div className="max-w-7xl mx-auto px-10 py-10 flex gap-4">
        <div className="px-10 py-3 bg-[#E0E0E0] text-[#696984] rounded-xl font-medium cursor-pointer hover:bg-gray-300 transition-colors">
          Overview
        </div>
        <div className="px-10 py-3 bg-[#E0E0E0] text-[#696984] rounded-xl font-medium cursor-pointer hover:bg-gray-300 transition-colors">
          Overview
        </div>
        <div className="px-10 py-3 bg-[#E0E0E0] text-[#696984] rounded-xl font-medium cursor-pointer hover:bg-gray-300 transition-colors">
          Overview
        </div>
        <div className="px-10 py-3 bg-[#49BBBD] text-white rounded-xl font-medium cursor-pointer shadow-lg shadow-[#49BBBD]/30 hover:bg-[#3ca6a8] transition-all">
          Overview
        </div>
      </div>
    </div>
    <div>
      <CompCar/>
    </div>
       <section className="w-full bg-[#EBF5FF] py-20 px-10 font-sans">
      {/* Заголовок и ссылка "See all" */}
      <div className="flex justify-between items-center mb-12 max-w-7xl mx-auto px-4">
        <h2 className="text-[28px] font-bold text-[#252641]">Marketing Articles</h2>
        <a href="#" className="text-[#49BBBD] font-semibold text-[18px] hover:underline">See all</a>
      </div>

      {/* Сетка карточек прописана вручную без циклов */}
      <div className="flex flex-wrap justify-center gap-6 mb-12 max-w-7xl mx-auto">
        
        {/* Карточка 1 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.06)]">
          <img src={img11} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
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
          <img src={img3} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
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
          <img src={img4} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Course" />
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
     
    </section>

     <section className="relative w-full py-20 px-10 bg-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        {/* Левая текстовая часть */}
        <div className="flex-1 relative">
          {/* Декоративный круг сверху слева */}
          <div className="absolute -top-6 -left-8 w-14 h-14 bg-[#33EFA0] rounded-full opacity-60"></div>
          
          <h2 className="text-[40px] font-bold text-[#2F327D] leading-tight mb-8 relative z-10">
            Everything you can do in a physical <br /> 
            classroom, <span className="text-[#00CBB8]">you can do with TOTC</span>
          </h2>
          
          <p className="text-[#696984] text-[20px] leading-relaxed mb-10 max-w-[550px]">
            TOTC’s school management software helps traditional and online schools manage scheduling, attendance, payments and virtual classrooms all in one secure cloud-based system.
          </p>
          
          <a href="#" className="text-[#696984] text-[18px] underline hover:text-[#00CBB8] transition-colors">
            Learn more
          </a>

          {/* Декоративный маленький круг справа */}
          <div className="absolute bottom-10 right-0 w-8 h-8 bg-[#33EFA0] rounded-full opacity-80"></div>
        </div>

        {/* Правая часть: Видео-превью с декорациями */}
        <div className="flex-1 relative">
          {/* Синяя декоративная рамка сверху слева */}
          <div className="absolute -top-6 -left-6 w-32 h-32 border-[15px] border-[#23BDEE] rounded-3xl z-0"></div>
          
          {/* Зеленая декоративная рамка снизу справа */}
          <div className="absolute -bottom-6 -right-6 w-40 h-40 border-[15px] border-[#33EFA0] rounded-3xl z-0"></div>

          {/* Основная карточка с видео */}
          <div className="relative z-10 w-full aspect-video rounded-[30px] overflow-hidden shadow-2xl group cursor-pointer">
            <img 
              src={images} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              alt="Classroom"
            />
            {/* Оверлей и кнопка Play */}
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 transition-transform duration-300 hover:scale-110">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Play fill="#23BDEE" color="#23BDEE" size={32} className="ml-1" />
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>

      <section className="w-full py-16 px-10 bg-white font-sans">
      {/* Заголовок и ссылка */}
      <div className="flex justify-between items-center mb-10 max-w-7xl mx-auto">
        <h2 className="text-[24px] font-bold text-[#252641]">
          Top Education offers and deals are listed here
        </h2>
        <a href="#" className="text-[#49BBBD] font-bold text-[18px] hover:underline">
          See all
        </a>
      </div>

      {/* Сетка карточек прописана вручную */}
      <div className="flex flex-wrap justify-center gap-8 max-w-7xl mx-auto">
        
        {/* Карточка 1 */}
        <div className="relative w-[380px] h-[450px] rounded-[30px] overflow-hidden group shadow-lg">
          <img 
            src={images2}
            alt="Offer" 
            className="absolute inset-0 w-full h-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-105"
          />
          {/* Полупрозрачный оверлей */}
          <div className="absolute inset-0 bg-black/20 p-8 flex flex-col items-start text-left">
            {/* Бэйдж 50% */}
            <div className="bg-[#FF4D4D] text-white w-16 h-16 rounded-xl flex items-center justify-center text-[20px] font-bold mb-8">
              50%
            </div>
            <h3 className="text-white text-[24px] font-bold uppercase tracking-wide mb-6">
              FOR INSTRUCTORS
            </h3>
            <p className="text-white/90 text-[18px] leading-relaxed">
              TOTC’s school management software helps traditional and online schools manage scheduling,
            </p>
          </div>
        </div>

        {/* Карточка 2 */}
        <div className="relative w-[380px] h-[450px] rounded-[30px] overflow-hidden group shadow-lg">
          <img 
            src={images2} 
            alt="Offer" 
            className="absolute inset-0 w-full h-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 p-8 flex flex-col items-start text-left">
            <div className="bg-[#FF4D4D] text-white w-16 h-16 rounded-xl flex items-center justify-center text-[20px] font-bold mb-8">
              50%
            </div>
            <h3 className="text-white text-[24px] font-bold uppercase tracking-wide mb-6">
              FOR INSTRUCTORS
            </h3>
            <p className="text-white/90 text-[18px] leading-relaxed">
              TOTC’s school management software helps traditional and online schools manage scheduling,
            </p>
          </div>
        </div>

        {/* Карточка 3 */}
        <div className="relative w-[380px] h-[450px] rounded-[30px] overflow-hidden group shadow-lg">
          <img 
            src={images2}
            alt="Offer" 
            className="absolute inset-0 w-full h-full object-cover brightness-75 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/20 p-8 flex flex-col items-start text-left">
            <div className="bg-[#FF4D4D] text-white w-16 h-16 rounded-xl flex items-center justify-center text-[20px] font-bold mb-8">
              50%
            </div>
            <h3 className="text-white text-[24px] font-bold uppercase tracking-wide mb-6">
              FOR INSTRUCTORS
            </h3>
            <p className="text-white/90 text-[18px] leading-relaxed">
              TOTC’s school management software helps traditional and online schools manage scheduling,
            </p>
          </div>
        </div>

      </div>
    </section>
    </div>
  )
}
