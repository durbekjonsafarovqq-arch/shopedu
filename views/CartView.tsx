
import React from 'react';
import { User, Reward } from '../types';

interface Props {
  user: User;
  rewards: Reward[];
}

const CartView: React.FC<Props> = ({ user, rewards }) => {
  const purchasedItems = rewards.filter(r => user.purchasedRewardIds?.includes(r.id));

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center gap-3">
        <span className="text-2xl">🛒</span>
        <h2 className="text-2xl font-black text-white tracking-tighter">Mening Savatcham</h2>
      </div>

      <div className="bg-[#111218] border border-white/5 rounded-[32px] overflow-hidden">
        {purchasedItems.length === 0 ? (
          <div className="py-32 text-center">
            <div className="w-20 h-20 bg-[#1a1b23] rounded-full flex items-center justify-center mx-auto mb-6 text-3xl opacity-30 grayscale">🛒</div>
            <h3 className="text-xl font-black text-gray-400">Savatchangiz bo'sh</h3>
            <p className="text-[10px] text-gray-600 uppercase font-bold tracking-[3px] mt-2">DO'KONGA O'TING VA SOVG'ALAR SOTIB OLING</p>
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {purchasedItems.map(item => (
              <div key={item.id} className="p-8 flex items-center justify-between group hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center gap-8">
                  <div className="w-20 h-20 bg-[#1a1b23] border border-white/5 rounded-2xl overflow-hidden relative">
                    <img src={item.icon} className="w-full h-full object-cover opacity-80" alt="" />
                  </div>
                  <div>
                    <h4 className="text-lg font-black text-white group-hover:text-[#22c55e] transition-colors">{item.title}</h4>
                    <p className="text-gray-500 text-xs font-medium max-w-sm mt-1">{item.description}</p>
                    <div className="flex gap-2 mt-4">
                      <span className="px-3 py-1 bg-blue-500/10 text-blue-400 text-[8px] font-black uppercase tracking-widest rounded-md border border-blue-500/20">Sotib olingan ✅</span>
                      <span className="px-3 py-1 bg-[#22c55e]/10 text-[#22c55e] text-[8px] font-black uppercase tracking-widest rounded-md border border-[#22c55e]/20">{item.cost} 🪙</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Status</p>
                  <p className="text-sm font-black text-[#22c55e]">Faollashtirilgan</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CartView;
