
import React, { useState } from 'react';
import { User, Task, HomeworkSubmission } from '../types';

interface Props {
  user: User;
  tasks: Task[];
  submissions: HomeworkSubmission[];
  addSubmission: (submission: HomeworkSubmission) => void;
}

const HomeworkView: React.FC<Props> = ({ user, tasks, submissions, addSubmission }) => {
  const [selectedTask, setSelectedTask] = useState('');
  const [link, setLink] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const mySubmissions = submissions.filter(s => s.studentId === user.id);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTask || !link) {
      alert("Iltimos, vazifani tanlang va havolani kiriting!");
      return;
    }

    const task = tasks.find(t => t.id === selectedTask);
    
    const newSubmission: HomeworkSubmission = {
      id: Math.random().toString(36).substr(2, 9),
      studentId: user.id,
      studentName: user.name,
      taskId: selectedTask,
      taskTitle: task?.title || 'Noma`lum vazifa',
      link: link,
      image: image || undefined,
      status: 'PENDING',
      submittedAt: Date.now()
    };

    addSubmission(newSubmission);
    setStatus('success');
    
    setTimeout(() => {
      setStatus('idle');
      setLink('');
      setSelectedTask('');
      setImage(null);
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Card: Submission Form */}
        <section className="bg-white p-8 rounded-[32px] shadow-sm flex flex-col min-h-[500px]">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tighter flex items-center gap-2">Vazifa Topshirish 📝</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[2px] mt-1">VAZIFA NATIJASINI SHU YERGA YUBORING</p>
          </div>

          {status === 'success' ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center animate-in zoom-in duration-300">
              <div className="w-20 h-20 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✅</div>
              <h3 className="text-xl font-black text-slate-800">Yuborildi!</h3>
              <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-2">Ustoz tekshirishini kuting</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 flex-1 flex flex-col">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">QAYSI VAZIFA?</label>
                <select 
                  value={selectedTask}
                  onChange={(e) => setSelectedTask(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700 outline-none focus:ring-2 ring-blue-500 transition-all appearance-none"
                >
                  <option value="">-- Tanlang --</option>
                  {tasks.map(t => (
                    <option key={t.id} value={t.id}>{t.title} (+{t.coins} 🪙)</option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">ISH HAVOLASI (GITHUB/DRIVE/FIGMA)</label>
                <input 
                  type="url" 
                  placeholder="https://..."
                  value={link}
                  onChange={(e) => setLink(e.target.value)}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-700 outline-none focus:ring-2 ring-blue-500"
                />
              </div>

              <div className="space-y-2 flex-1 flex flex-col">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">NATIJA RASMI (SCREENSHOT)</label>
                <div className="relative group flex-1 min-h-[140px]">
                  <input type="file" accept="image/*" onChange={handleImageChange} className="hidden" id="hw-img" />
                  <label htmlFor="hw-img" className="w-full h-full flex flex-col items-center justify-center border-2 border-dashed border-slate-200 bg-slate-50 rounded-2xl cursor-pointer hover:bg-slate-100 hover:border-blue-400 transition-all overflow-hidden p-4">
                    {image ? (
                      <img src={image} className="max-h-full object-contain" alt="Preview" />
                    ) : (
                      <>
                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-xl mb-3">🖼️</div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">RASM TANLASH</span>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 bg-[#3b82f6] text-white font-black text-[12px] uppercase tracking-[3px] rounded-2xl shadow-xl shadow-blue-200 hover:bg-blue-600 active:scale-95 transition-all mt-4"
              >
                TOPSHIRISH 🚀
              </button>
            </form>
          )}
        </section>

        {/* Right Card: History Section */}
        <section className="bg-white p-8 rounded-[32px] shadow-sm flex flex-col min-h-[500px]">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-slate-800 tracking-tighter flex items-center gap-2">Mening Tarixim 🕒</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[2px] mt-1">YUBORILGAN VAZIFALAR HOLATI</p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {mySubmissions.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center text-3xl mb-4 grayscale opacity-50">🏜️</div>
                <p className="text-[10px] font-black text-slate-300 uppercase tracking-[3px]">HALI VAZIFA TOPSHIRILMAGAN</p>
              </div>
            ) : (
              mySubmissions.map(sub => (
                <div key={sub.id} className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between group hover:border-blue-300 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white rounded-xl flex items-center justify-center text-xl border border-slate-100 shadow-sm overflow-hidden">
                      {sub.image ? <img src={sub.image} className="w-full h-full object-cover" alt="" /> : '📄'}
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-800">{sub.taskTitle}</p>
                      <p className="text-[9px] text-slate-400 font-bold mt-1 uppercase tracking-wider">{new Date(sub.submittedAt).toLocaleDateString('uz-UZ')}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className={`px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest ${
                      sub.status === 'APPROVED' ? 'bg-emerald-100 text-emerald-600' : 
                      sub.status === 'REJECTED' ? 'bg-red-100 text-red-600' : 
                      'bg-amber-100 text-amber-600'
                    }`}>
                      {sub.status === 'APPROVED' ? 'Tasdiqlandi' : sub.status === 'REJECTED' ? 'Rad etildi' : 'Kutilmoqda'}
                    </span>
                    <a href={sub.link} target="_blank" rel="noreferrer" className="text-[8px] font-black text-blue-500 uppercase hover:underline tracking-widest">Ko'rish 🔗</a>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

      </div>
    </div>
  );
};

export default HomeworkView;
