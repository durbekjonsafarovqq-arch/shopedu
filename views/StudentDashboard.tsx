
import React from 'react';
import { User, Task } from '../types';

interface Props {
  user: User;
  students: User[];
  updateCoins: (id: string, amount: number) => void;
  tasks: Task[];
}

const StudentDashboard: React.FC<Props> = ({ user, students }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <span className="text-2xl">💵</span>
        <h2 className="text-2xl font-black text-white tracking-tighter">Mening Xisobim</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Profile Section */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-[#111218] border border-white/5 rounded-[24px] p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden group">
            <div className="relative">
              <img 
                src={user.avatar} 
                className="w-28 h-28 rounded-full border-4 border-[#22c55e] p-1 bg-[#1a1b23] shadow-[0_0_30px_rgba(34,197,94,0.2)]" 
                alt="" 
              />
              <div className="absolute -bottom-2 right-4 bg-[#22c55e] text-white rounded-full p-1 shadow-lg">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
              </div>
            </div>
            
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                <h3 className="text-2xl font-black text-white">{user.name}</h3>
                <span className="text-[#22c55e] text-xl">✔️</span>
              </div>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-wider">Foydalanuvchi ID: {user.id.slice(0, 5)}</p>
            </div>
          </div>

          <div className="bg-[#111218]/40 border border-[#22c55e]/20 rounded-[24px] p-8 neon-glow">
            <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[4px] mb-4">Umumiy Balans</p>
            <div className="flex items-baseline gap-4">
              <h4 className="text-6xl font-black text-[#22c55e] tracking-tighter">{user.coins}</h4>
              <span className="text-2xl font-black text-[#22c55e]/60">Coin</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#1a1b23] border border-white/5 rounded-[20px] p-6">
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Status</p>
              <p className="text-md font-black text-white">Faol</p>
            </div>
            <div className="bg-[#1a1b23] border border-white/5 rounded-[20px] p-6">
              <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Reytingi</p>
              <p className="text-md font-black text-white">A'lochqi</p>
            </div>
          </div>
        </div>

        {/* Right Activity Section */}
        <div className="lg:col-span-5">
          <div className="bg-[#111218] border border-white/5 rounded-[24px] p-8 h-full">
            <h3 className="text-xl font-black text-white mb-8">Faoliyat</h3>
            
            <div className="space-y-6">
              <div className="flex justify-between items-center p-4 bg-[#1a1b23] rounded-xl border border-white/5 group hover:border-[#22c55e]/30 transition-all">
                <span className="text-gray-400 font-bold text-sm">Sovg'a sotib olishlar</span>
                <span className="text-[#22c55e] font-black text-lg">5</span>
              </div>
              
              <div className="flex justify-between items-center p-4 bg-[#1a1b23] rounded-xl border border-white/5 group hover:border-[#22c55e]/30 transition-all">
                <span className="text-gray-400 font-bold text-sm">Reyting o'yinlari</span>
                <span className="text-[#22c55e] font-black text-lg">12</span>
              </div>

              <div className="flex justify-between items-center p-4 bg-[#1a1b23] rounded-xl border border-white/5 group hover:border-[#22c55e]/30 transition-all">
                <span className="text-gray-400 font-bold text-sm">Jami ishtirok</span>
                <span className="text-[#22c55e] font-black text-lg">17</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
