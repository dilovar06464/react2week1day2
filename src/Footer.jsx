import React from 'react'
import { Button } from '@mui/material';


export default function Footer() {
  return (
   <footer className="flex flex-col items-center justify-center w-full py-20 bg-[#252641] font-sans text-white">
      {/* Верхняя часть: Логотип и текст */}
      <div className="flex items-center gap-10 mb-20">
        <div className="flex items-center gap-4">
          <div className="relative flex items-center justify-center w-12 h-12 border-[3px] border-[#49BBBD] rotate-45 rounded-xl">
            <span className="-rotate-45 font-black text-[16px] tracking-tighter text-white">
              TOTC
            </span>
          </div>
          <div className="w-[1px] h-10 bg-[#626381]"></div>
          <span className="text-[22px] font-semibold leading-tight tracking-wide text-white">
            Virtual Class<br />for Zoom
          </span>
        </div>
      </div>

      {/* Средняя часть: Подписка */}
      <div className="flex flex-col items-center gap-6 mb-20">
        <h3 className="text-[#B2B3CF] text-[26px] font-medium tracking-wide">
          Subscribe to get our Newsletter
        </h3>
        <div className="flex items-center gap-4">
          <input 
            type="email" 
            placeholder="Your Email"
            className="w-[400px] h-[60px] bg-transparent border border-[#8385A3] rounded-full px-8 text-white placeholder-[#8385A3] focus:outline-none focus:border-[#49BBBD] transition-colors text-[18px]"
          />
          <Button 
            variant="contained" 
            sx={{ 
              backgroundColor: '#49BBBD', 
              color: 'white', 
              borderRadius: '30px', 
              padding: '14px 38px',
              fontSize: '20px',
              textTransform: 'none',
              fontWeight: 600,
              boxShadow: 'none',
              '&:hover': { backgroundColor: '#3ca6a8', boxShadow: 'none' }
            }}
          >
            Subscribe
          </Button>
        </div>
      </div>

      {/* Нижняя часть: Ссылки и копирайт */}
      <div className="flex flex-col items-center gap-5">
        <nav className="flex items-center gap-6 text-[#B2B3CF] text-[18px]">
          <a href="#" className="hover:text-white transition-colors">Careers</a>
          <span className="text-[#626381]">|</span>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <span className="text-[#626381]">|</span>
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
        </nav>
        <p className="text-[#B2B3CF] text-[18px] mt-2">
          © 2021 Class Technologies Inc.
        </p>
      </div>
    </footer>
  )
}
