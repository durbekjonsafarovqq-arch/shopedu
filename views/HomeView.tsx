
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { User, Task } from '../types';
import { getMotivationalMessage } from '../geminiService';

interface Props {
  user: User;
  tasks: Task[];
  claimBonus: (id: string) => void;
}

const HomeView: React.FC<Props> = ({ user, tasks, claimBonus }) => {
  const [motivation, setMotivation] = useState('Yuklanmoqda...');
  const [canClaim, setCanClaim] = useState(false);

  useEffect(() => {
    getMotivationalMessage(user.coins, user.name).then(setMotivation);
  }, [user.coins, user.name]);

  useEffect(() => {
    const lastClaim = user.lastBonusClaimedAt || 0;
    const oneDay = 24 * 60 * 60 * 1000;
    setCanClaim(Date.now() - lastClaim >= oneDay);
  }, [user.lastBonusClaimedAt]);

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      {/* Welcome Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a1b23] to-[#111218] rounded-[40px] p-10 border border-white/5">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="relative">
            <div className="w-32 h-32 rounded-3xl bg-[#22c55e]/10 border border-[#22c55e]/20 flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.1)]">
              <img src={user.avatar} className="w-24 h-24" alt="" />
            </div>
            <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-[#22c55e] rounded-xl flex items-center justify-center border-4 border-[#1a1b23] text-sm">👑</div>
          </div>
          
          <div className="text-center md:text-left space-y-3">
            <h2 className="text-4xl font-black text-white tracking-tighter">Salom, {user.name.split(' ')[0]}! 👋</h2>
            <p className="text-blue-400 font-bold text-lg leading-relaxed max-w-2xl italic">"{motivation}"</p>
            <div className="flex flex-wrap gap-4 pt-2 justify-center md:justify-start">
              <span className="px-4 py-1.5 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-gray-400">🔥 7 Kunlik Seriya</span>
              <span className="px-4 py-1.5 bg-[#22c55e]/10 rounded-full border border-[#22c55e]/20 text-[10px] font-black uppercase tracking-widest text-[#22c55e]">💎 Top O'quvchi</span>
            </div>
          </div>
        </div>
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#22c55e] opacity-[0.03] blur-[100px] rounded-full"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 opacity-[0.03] blur-[100px] rounded-full"></div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Daily Bonus Card */}
        <div className="lg:col-span-4">
          <div className="bg-[#111218] border border-white/5 rounded-[32px] p-8 h-full flex flex-col justify-between relative overflow-hidden group">
            <div>
              <div className="flex items-center justify-between mb-8">
                <span className="text-4xl">💰</span>
                <span className="px-3 py-1 bg-yellow-500/10 text-yellow-500 text-[8px] font-black uppercase tracking-widest rounded-lg border border-yellow-500/20">Har kuni</span>
              </div>
              <h3 className="text-2xl font-black text-white mb-2">Kunlik Bonus</h3>
              <p className="text-gray-500 text-xs font-bold leading-relaxed">
                Platformaga har kuni kirib, tekin 5 EduCoin tangasini qo'lga kiriting!
              </p>
            </div>

            <div className="mt-10">
              <button 
                disabled={!canClaim}
                onClick={() => claimBonus(user.id)}
                className={`w-full py-5 rounded-2xl font-black uppercase tracking-widest text-xs transition-all shadow-xl flex items-center justify-center gap-3 ${
                  canClaim 
                  ? 'bg-[#22c55e] text-[#0a0b0e] hover:brightness-110 active:scale-95 neon-glow' 
                  : 'bg-gray-800 text-gray-500 cursor-not-allowed border border-white/5'
                }`}
              >
                {canClaim ? 'Bonusni olish 🎁' : 'Bonus olindi ✅'}
              </button>
              {!canClaim && (
                <p className="text-[9px] text-gray-600 text-center mt-4 font-bold uppercase tracking-widest">Keyingi bonus ertaga</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="bg-[#111218] border border-white/5 rounded-[32px] p-8 flex flex-col justify-between group hover:border-[#22c55e]/30 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-2xl">⚡</div>
              <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Faollik</span>
            </div>
            <div>
              <h4 className="text-gray-400 font-black text-xs uppercase tracking-widest mb-1">Mavjud Vazifalar</h4>
              <p className="text-4xl font-black text-white">{tasks.length}</p>
            </div>
          </div>

          <div className="bg-[#111218] border border-white/5 rounded-[32px] p-8 flex flex-col justify-between group hover:border-[#22c55e]/30 transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 bg-[#22c55e]/10 rounded-2xl flex items-center justify-center text-2xl">📈</div>
              <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Natija</span>
            </div>
            <div>
              <h4 className="text-gray-400 font-black text-xs uppercase tracking-widest mb-1">Balansingiz</h4>
              <p className="text-4xl font-black text-[#22c55e]">{user.coins} <span className="text-lg">Coin</span></p>
            </div>
          </div>

          <div className="bg-[#111218] border border-white/5 rounded-[32px] p-8 sm:col-span-2 flex items-center justify-between group hover:border-[#22c55e]/30 transition-all">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center text-3xl">🛒</div>
              <div>
                <h4 className="text-white font-black text-lg">Sovg'alar Do'koni</h4>
                <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">O'zingizga mos sovg'ani tanlang</p>
              </div>
            </div>
            <Link to="/shop" className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center group hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-lg shadow-blue-500/20">
                <span className="text-xs">➡</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Tasks Notification Area */}
      {tasks.length > 0 && (
        <section className="animate-in slide-in-from-bottom-5">
           <div className="flex items-center gap-3 mb-6">
            <span className="text-xl">🔔</span>
            <h3 className="text-xl font-black text-white tracking-tighter">Yangi Vazifalar</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tasks.slice(0, 3).map(task => (
              <div key={task.id} className="bg-[#111218] border border-white/5 rounded-3xl p-6 relative overflow-hidden group">
                <div className="flex justify-between items-start mb-4">
                   <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[8px] font-black uppercase tracking-widest rounded-lg border border-blue-500/20">{task.category}</span>
                   <span className="text-[#22c55e] font-black text-sm">+{task.coins} 🪙</span>
                </div>
                <h4 className="text-white font-bold text-sm mb-4 line-clamp-1">{task.title}</h4>
                <a 
                  href={task.link || "#/homework"} 
                  target={task.link ? "_blank" : "_self"} 
                  rel="noreferrer"
                  className="text-[10px] font-black text-blue-400 uppercase tracking-widest hover:text-white transition-colors"
                >
                  Vazifaga o'tish →
                </a>
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 blur-2xl rounded-full"></div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default HomeView;
