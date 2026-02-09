
import React from 'react';
import { User, Reward } from '../types';

interface Props {
  user: User;
  rewards: Reward[];
  buyReward: (studentId: string, reward: Reward) => void;
}

const ShopView: React.FC<Props> = ({ user, rewards, buyReward }) => {
  const categories = [
    { id: 'TECH', name: 'IT Gadjetlar', icon: '💻' },
    { id: 'EDU', name: 'Bonuslar', icon: '📚' }
  ];

  const isPurchased = (rewardId: string) => {
    return user.purchasedRewardIds?.includes(rewardId);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-white tracking-tighter">Sovg'alar Do'koni 🎁</h2>
          <p className="text-gray-500 font-bold text-[10px] uppercase tracking-widest mt-1">Yig'ilgan tangalarni foydali narsalarga almashtiring</p>
        </div>
      </div>

      <div className="grid gap-12">
        {categories.map(cat => (
          <div key={cat.id} className="space-y-6">
            <div className="flex items-center gap-4">
              <span className="text-2xl">{cat.icon}</span>
              <h3 className="text-lg font-black text-white uppercase tracking-tight">{cat.name}</h3>
              <div className="flex-1 h-px bg-white/5"></div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {rewards.filter(r => r.category === cat.id).map(r => (
                <div key={r.id} className="bg-[#111218] rounded-[24px] border border-white/5 p-5 hover:border-[#22c55e]/30 transition-all group overflow-hidden relative">
                  <div className="aspect-[4/3] bg-[#1a1b23] rounded-2xl mb-5 overflow-hidden border border-white/5 relative">
                    <img src={r.icon} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100" alt="" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111218] to-transparent opacity-60"></div>
                  </div>
                  
                  <div className="space-y-2 mb-6">
                    <h4 className="font-black text-white text-md group-hover:text-[#22c55e] transition-colors">{r.title}</h4>
                    <p className="text-gray-500 text-xs leading-relaxed line-clamp-2">{r.description}</p>
                  </div>

                  <button 
                    disabled={isPurchased(r.id)}
                    onClick={() => buyReward(user.id, r)}
                    className={`w-full py-4 rounded-xl font-black uppercase tracking-widest text-[11px] transition-all flex items-center justify-center gap-2 ${
                      isPurchased(r.id) 
                      ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                      : 'bg-[#22c55e]/10 text-[#22c55e] border border-[#22c55e]/20 hover:bg-[#22c55e] hover:text-[#0a0b0e] neon-glow shadow-[0_0_15px_rgba(34,197,94,0.1)] active:scale-95'
                    }`}
                  >
                    {isPurchased(r.id) ? 'Sotib olindi! ✅' : `${r.cost} Coin 🪙`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ShopView;
