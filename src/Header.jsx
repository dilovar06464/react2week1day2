import React from 'react'
import Navlists from './components/Navlists'
import { Avatar } from '@mui/material';
import { ChevronDown } from 'lucide-react';

export default function Header() {
  return (
    <div>
        <header className="flex items-center justify-between w-full h-24 px-16 bg-white font-sans">
      {/* Левая часть: Логотип */}
      <div className="flex items-center">
        <div className="relative flex items-center justify-center w-11 h-11 border-[3px] border-[#49BBBD] rotate-45 rounded-xl">
          <span className="-rotate-45 font-black text-[15px] tracking-tighter text-[#252641]">
            TOTC
          </span>
        </div>
      </div>

      {/* Правая часть: Навигация и Профиль */}
      <div className="flex items-center gap-16">
        {/* Ссылки (прописаны вручную без циклов) */}
        <nav className="flex items-center gap-12 text-[16px] tracking-wide text-[#252641]">
         <Navlists/>
        </nav>

        {/* Секция пользователя */}
        <div className="flex items-center gap-3 cursor-pointer">
          <Avatar 
            src="https://pravatar.cc" 
            alt="Lina"
            sx={{ 
              width: 55, 
              height: 55, 
              borderRadius: '12px',
              objectFit: 'cover'
            }}
          />
          <div className="flex items-center gap-1">
            <span className="text-[20px] font-medium text-[#252641]">Lina</span>
            <ChevronDown size={22} strokeWidth={3} className="text-[#252641] mt-1" />
          </div>
        </div>
      </div>
    </header>
    
    </div>
  )
}
