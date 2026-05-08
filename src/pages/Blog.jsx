import React from 'react'
import { Button, Avatar } from '@mui/material';
import { Box, Typography } from '@mui/material';
import { Eye, ChevronLeft, ChevronRight,Layout, Clock } from 'lucide-react';
import img1 from '../assets/Images/Group 40.png'
import img66 from '../assets/Images/Group 22.png'
import img11 from '../assets/Images/Group 42.png'
import img2 from '../assets/Images/Group 43 (1).png'
import img3 from '../assets/Images/Group 43 (2).png'
import img4 from '../assets/Images/Group 43 (3).png'
import img6 from '../assets/Images/Rectangle 33.png'
import img7 from '../assets/Images/Group 43.png'

export default function Blog() {
  return (
    <div>
     <section className="flex items-center justify-center w-full min-h-[500px] bg-[#EBF5FF] px-20 py-16 font-sans">
      <div className="flex flex-col md:flex-row items-center gap-16 max-w-7xl">
        
        {/* Левая текстовая часть */}
        <div className="flex-1 flex flex-col items-start text-left">
          <p className="text-[18px] font-medium text-[#252641] mb-6">
            By Themodbrains in <span className="text-[#49BBBD] cursor-pointer">Inspiration</span>
          </p>
          
          <h2 className="text-[36px] font-bold text-[#252641] leading-tight mb-8 max-w-[500px]">
            Why Swift UI Should Be on the Radar of Every Mobile Developer
          </h2>
          
          <p className="text-[#696984] text-[18px] leading-relaxed mb-10 max-w-[550px]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor 
          </p>
          
          <Button 
            variant="contained" 
            sx={{ 
              backgroundColor: '#49BBBD', 
              color: 'white', 
              borderRadius: '12px', 
              padding: '12px 32px',
              fontSize: '16px',
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': { backgroundColor: '#3ca6a8', boxShadow: 'none' }
            }}
          >
            Start learning now
          </Button>
        </div>

        {/* Правая часть с изображением */}
        <div className="flex-1 relative">
          <div className="w-[600px] h-[380px] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={img1}
              alt="Developer working on laptop" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section> 
       <section className="w-full py-12 px-10 bg-white font-sans pl-[120px]">
      <h2 className="text-[24px] font-bold text-[#252641] mb-8 ml-2">
        Reading blog list
      </h2>

      {/* Сетка карточек без использования циклов */}
      <div className="flex flex-wrap justify-between gap-6">
        
        {/* Карточка 1: UX/UI */}
        <div className="relative w-[280px] h-[200px] rounded-2xl overflow-hidden group cursor-pointer">
          <img 
            src={img11} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            alt="UX/UI"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Box className="bg-white/80 backdrop-blur-sm px-8 py-2 rounded-lg shadow-sm">
              <Typography sx={{ fontWeight: 700, color: '#252641', fontSize: '14px' }}>
                UX/UI
              </Typography>
            </Box>
          </div>
        </div>

        {/* Карточка 2: React */}
        <div className="relative w-[280px] h-[200px] rounded-2xl overflow-hidden group cursor-pointer">
          <img 
            src={img2} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            alt="React"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Box className="bg-white/80 backdrop-blur-sm px-8 py-2 rounded-lg shadow-sm">
              <Typography sx={{ fontWeight: 700, color: '#252641', fontSize: '14px' }}>
                React
              </Typography>
            </Box>
          </div>
        </div>

        {/* Карточка 3: PHP */}
        <div className="relative w-[280px] h-[200px] rounded-2xl overflow-hidden group cursor-pointer">
          <img 
            src={img3}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            alt="PHP"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Box className="bg-white/80 backdrop-blur-sm px-8 py-2 rounded-lg shadow-sm">
              <Typography sx={{ fontWeight: 700, color: '#252641', fontSize: '14px' }}>
                PHP
              </Typography>
            </Box>
          </div>
        </div>

        {/* Карточка 4: JavaScript */}
        <div className="relative w-[280px] h-[200px] rounded-2xl overflow-hidden group cursor-pointer">
          <img 
            src={img4} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            alt="JavaScript"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <Box className="bg-white/80 backdrop-blur-sm px-8 py-2 rounded-lg shadow-sm">
              <Typography sx={{ fontWeight: 700, color: '#252641', fontSize: '14px' }}>
                JavaScript
              </Typography>
            </Box>
          </div>
        </div>

      </div>
    </section>
      <section className="w-full bg-[#EBF5FF] py-20 px-16 font-sans">
      {/* Заголовок и ссылка */}
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-[30px] font-bold text-[#252641]">Related Blog</h2>
        <a href="#" className="text-[#49BBBD] font-bold text-[20px] uppercase tracking-wider hover:underline">
          See all
        </a>
      </div>

      {/* Сетка карточек */}
      <div className="flex gap-10 mb-12">
        
        {/* Карточка 1 */}
        <div className="flex-1 bg-white rounded-[30px] p-8 shadow-sm">
          <img 
            src={img66} 
            className="w-full h-[300px] object-cover rounded-[20px] mb-8"
            alt="Class adds $30 million"
          />
          <h3 className="text-[24px] font-semibold text-[#252641] leading-snug mb-6">
            Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution
          </h3>
          <div className="flex items-center gap-4 mb-6">
            <Avatar src="https://pravatar.cc" sx={{ width: 45, height: 45 }} />
            <span className="text-[18px] font-medium text-[#252641]">Lina</span>
          </div>
          <p className="text-[#696984] text-[16px] leading-relaxed mb-8">
            Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
          </p>
          <div className="flex justify-between items-center">
            <a href="#" className="text-[#696984] text-[16px] underline hover:text-[#49BBBD]">Read more</a>
            <div className="flex items-center gap-2 text-[#696984]">
              <Eye size={18} />
              <span className="text-[16px]">251,232</span>
            </div>
          </div>
        </div>

        {/* Карточка 2 */}
        <div className="flex-1 bg-white rounded-[30px] p-8 shadow-sm">
          <img 
            src={img1} 
            className="w-full h-[300px] object-cover rounded-[20px] mb-8"
            alt="Zoom-friendly edtech"
          />
          <h3 className="text-[24px] font-semibold text-[#252641] leading-snug mb-6">
            Class adds $30 million to its balance sheet for a Zoom-friendly edtech solution
          </h3>
          <div className="flex items-center gap-4 mb-6">
            <Avatar src="https://pravatar.cc" sx={{ width: 45, height: 45 }} />
            <span className="text-[18px] font-medium text-[#252641]">Lina</span>
          </div>
          <p className="text-[#696984] text-[16px] leading-relaxed mb-8">
            Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively...
          </p>
          <div className="flex justify-between items-center">
            <a href="#" className="text-[#696984] text-[16px] underline hover:text-[#49BBBD]">Read more</a>
            <div className="flex items-center gap-2 text-[#696984]">
              <Eye size={18} />
              <span className="text-[16px]">251,232</span>
            </div>
          </div>
        </div>

      </div>

      {/* Навигационные кнопки внизу справа */}
      <div className="flex justify-end gap-4">
        <button className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#49BBBD]/20 text-[#49BBBD] hover:bg-[#49BBBD] hover:text-white transition-colors">
          <ChevronLeft size={30} />
        </button>
        <button className="w-14 h-14 flex items-center justify-center rounded-xl bg-[#49BBBD] text-white shadow-lg shadow-[#49BBBD]/40 hover:bg-[#3ca6a8] transition-colors">
          <ChevronRight size={30} />
        </button>
      </div>
    </section>
     <section className="w-full bg-white py-20 px-10 font-sans">
      {/* Заголовок секции */}
      <div className="flex justify-between items-center mb-12 px-4">
        <h2 className="text-[28px] font-bold text-[#252641]">Marketing Articles</h2>
        <a href="#" className="text-[#49BBBD] font-semibold text-[18px] hover:underline">See all</a>
      </div>

      {/* Сетка карточек прописана вручную */}
      <div className="flex flex-wrap justify-center gap-8">
        
        {/* Карточка 1 */}
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow">
          <img src={img6} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Article" />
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
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow">
          <img src={img1} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Article" />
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
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow">
          <img src={img11} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Article" />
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
        <div className="w-[300px] bg-white rounded-[20px] p-5 shadow-[0_10px_60px_rgba(38,45,118,0.08)] hover:shadow-xl transition-shadow">
          <img src={img7} className="w-full h-[180px] object-cover rounded-[15px] mb-5" alt="Article" />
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
    </section>
    </div>
  )
}
