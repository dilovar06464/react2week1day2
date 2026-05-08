import React from 'react';
import { Button, LinearProgress, Avatar } from '@mui/material';
import { Star, DollarSign, Monitor, Award, BookOpen, Clock } from 'lucide-react';


export default function CompCar() {
  return (
    <div>
       <div className="flex flex-col md:flex-row gap-10 p-10 bg-white font-sans max-w-7xl mx-auto">
      
      {/* ЛЕВАЯ КОЛОНКА: Отзывы и Рейтинг */}
      <div className="flex-1 bg-[#EBF5FF] rounded-[30px] p-10">
        {/* Блок общего рейтинга */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          <div className="bg-white rounded-3xl p-8 flex flex-col items-center justify-center shadow-sm min-w-[200px]">
            <span className="text-[32px] font-bold text-[#252641]">4 out of 5</span>
            <div className="flex gap-1 my-2">
              <Star size={18} fill="#FF9B26" color="#FF9B26" />
              <Star size={18} fill="#FF9B26" color="#FF9B26" />
              <Star size={18} fill="#FF9B26" color="#FF9B26" />
              <Star size={18} fill="#FF9B26" color="#FF9B26" />
              <Star size={18} fill="#E0E0E0" color="#E0E0E0" />
            </div>
            <span className="text-[#696984] text-sm">Top Rating</span>
          </div>

          <div className="flex-grow space-y-3 pt-2">
            <div className="flex items-center gap-4 text-[#696984] text-sm">
              <span className="w-12">5 Stars</span>
              <LinearProgress variant="determinate" value={80} sx={{ flexGrow: 1, height: 8, borderRadius: 5, backgroundColor: '#D1E7FF', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} />
            </div>
            <div className="flex items-center gap-4 text-[#696984] text-sm">
              <span className="w-12">4 Stars</span>
              <LinearProgress variant="determinate" value={60} sx={{ flexGrow: 1, height: 8, borderRadius: 5, backgroundColor: '#D1E7FF', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} />
            </div>
            <div className="flex items-center gap-4 text-[#696984] text-sm">
              <span className="w-12">3 Stars</span>
              <LinearProgress variant="determinate" value={5} sx={{ flexGrow: 1, height: 8, borderRadius: 5, backgroundColor: '#D1E7FF', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} />
            </div>
            <div className="flex items-center gap-4 text-[#696984] text-sm">
              <span className="w-12">2 Stars</span>
              <LinearProgress variant="determinate" value={5} sx={{ flexGrow: 1, height: 8, borderRadius: 5, backgroundColor: '#D1E7FF', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} />
            </div>
            <div className="flex items-center gap-4 text-[#696984] text-sm">
              <span className="w-12">1 Stars</span>
              <LinearProgress variant="determinate" value={45} sx={{ flexGrow: 1, height: 8, borderRadius: 5, backgroundColor: '#D1E7FF', '& .MuiLinearProgress-bar': { backgroundColor: '#49BBBD' }}} />
            </div>
          </div>
        </div>

        {/* Список отзывов (вручную без циклов) */}
        <div className="space-y-10">
          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <Avatar src="https://pravatar.cc" sx={{ width: 50, height: 50 }} />
                <div>
                  <h4 className="font-bold text-[#252641]">Lina</h4>
                  <div className="flex gap-1">
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#696984] text-xs">
                <Clock size={14} /> <span>3 Month</span>
              </div>
            </div>
            <p className="text-[#696984] text-sm leading-relaxed">Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively..</p>
          </div>

          <div className="border-t border-gray-200 pt-8">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4">
                <Avatar src="https://pravatar.cc" sx={{ width: 50, height: 50 }} />
                <div>
                  <h4 className="font-bold text-[#252641]">Lina</h4>
                  <div className="flex gap-1">
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                    <Star size={14} fill="#FF9B26" color="#FF9B26" />
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#696984] text-xs">
                <Clock size={14} /> <span>3 Month</span>
              </div>
            </div>
            <p className="text-[#696984] text-sm leading-relaxed">Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively..</p>
          </div>
        </div>
      </div>

      {/* ПРАВАЯ КОЛОНКА: Покупка и инфо */}
      <div className="w-full md:w-[380px] space-y-10">
        <Button variant="contained" fullWidth sx={{ backgroundColor: '#49BBBD', borderRadius: '12px', py: 2, fontSize: '18px', textTransform: 'none', fontWeight: 600, '&:hover': { backgroundColor: '#3ca6a8' } }}>Buy Now</Button>
        
        <div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-6 mt-[20px]">This Course included</h3>
          <ul className="space-y-4 text-[#696984] text-sm">
            <li className="flex items-center gap-3"><DollarSign size={18} className="text-[#49BBBD]" /> Money Back Guarantee</li>
            <li className="flex items-center gap-3"><Monitor size={18} className="text-[#49BBBD]" /> Access on all devices</li>
            <li className="flex items-center gap-3"><Award size={18} className="text-[#49BBBD]" /> Certification of completion</li>
            <li className="flex items-center gap-3"><BookOpen size={18} className="text-[#49BBBD]" /> 32 Moduls</li>
          </ul>
        </div>

        <hr className="border-gray-200" />

        <div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-4">Training 5 or more people</h3>
          <p className="text-[#696984] text-sm leading-relaxed">Class, launched less than a year ago by Blackboard co-founder Michael Chasen, integrates exclusively..</p>
        </div>

        <hr className="border-gray-200" />

        <div>
          <h3 className="text-[20px] font-bold text-[#252641] mb-6">Share this course</h3>
          <div className="flex gap-4">
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
            <div className="w-9 h-9 rounded-full bg-[#696984] flex items-center justify-center text-white cursor-pointer hover:bg-[#49BBBD] transition-colors"><img src="" alt="" /></div>
          </div>
        </div>
      </div>
    </div>
    
    </div>
  )
}
