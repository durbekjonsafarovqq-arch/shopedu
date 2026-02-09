
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter as Router, Routes, Route, Link, Navigate, useLocation } from 'react-router-dom';
import { User, Role, Task, Reward, HomeworkSubmission, TelegramSettings } from './types';
import { INITIAL_STUDENTS, TASKS, REWARDS, ADMIN_USER } from './constants';
import TeacherDashboard from './views/TeacherDashboard';
import StudentDashboard from './views/StudentDashboard';
import HomeView from './views/HomeView';
import StudentsView from './views/StudentsView';
import TasksView from './views/TasksView';
import ShopView from './views/ShopView';
import LeaderboardView from './views/LeaderboardView';
import HomeworkView from './views/HomeworkView';
import CartView from './views/CartView';

const NavLink: React.FC<{ to: string; icon: string; children: React.ReactNode }> = ({ to, icon, children }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link to={to} className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group ${isActive ? 'bg-[#22c55e15] text-[#22c55e] border-r-4 border-[#22c55e] neon-glow' : 'text-gray-500 hover:text-gray-300'}`}>
      <span className="text-xl">{icon}</span>
      <span className="font-bold text-[13px] tracking-tight">{children}</span>
    </Link>
  );
};

const Sidebar: React.FC<{ user: User; handleLogout: () => void }> = ({ user, handleLogout }) => {
  return (
    <aside className="w-64 bg-[#0a0b0e] border-r border-white/5 flex flex-col hidden lg:flex">
      <div className="p-8">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 bg-[#22c55e] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.3)] text-xl">🪙</div>
          <h1 className="text-xl font-black text-white tracking-tighter">WebCoin</h1>
        </div>
        
        <nav className="space-y-2">
          <NavLink to="/" icon="🏠">Bosh sahifa</NavLink>
          {user.role === 'STUDENT' && (
            <>
              <NavLink to="/account" icon="👤">Profilim</NavLink>
              <NavLink to="/homework" icon="📝">Vazifalar</NavLink>
              <NavLink to="/shop" icon="🎁">Do'kon</NavLink>
              <NavLink to="/cart" icon="🛒">Savatcha</NavLink>
              <NavLink to="/leaderboard" icon="🏆">Reyting</NavLink>
            </>
          )}
          {user.role === 'ADMIN' && (
            <>
              <NavLink to="/students" icon="👥">O'quvchilar</NavLink>
              <NavLink to="/tasks" icon="✨">Vazifalar</NavLink>
            </>
          )}
        </nav>
      </div>
      
      <div className="mt-auto p-8 border-t border-white/5">
        <button 
          onClick={handleLogout} 
          className="w-full flex items-center gap-3 px-4 py-4 text-red-400 hover:text-red-300 font-black text-xs transition-all group bg-red-500/5 hover:bg-red-500/10 rounded-2xl border border-red-500/10 uppercase tracking-widest"
        >
          <span className="text-xl group-hover:rotate-12 transition-transform">🚪</span>
          <span>Chiqish</span>
        </button>
      </div>
    </aside>
  );
};

interface Notification {
  id: string;
  text: string;
  type: 'info' | 'success' | 'error';
  time: number;
}

const Header: React.FC<{ user: User; notifications: Notification[]; clearNotifs: () => void }> = ({ user, notifications, clearNotifs }) => {
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifs(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="h-20 bg-[#0a0b0e] border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-30">
      <div className="flex items-center gap-4">
        <div className="bg-[#111218] border border-white/10 rounded-xl px-4 py-2 flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-500/20 rounded-lg flex items-center justify-center text-lg">🪙</div>
          <div>
            <p className="text-[9px] font-black text-gray-500 uppercase leading-none mb-1">BALANS</p>
            <p className="text-sm font-black text-white leading-none">{user.coins}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 sm:gap-6">
        {user.role === 'STUDENT' && (
          <div className="relative" ref={notifRef}>
            <button 
              onClick={() => { setShowNotifs(!showNotifs); if(!showNotifs) clearNotifs(); }}
              className="relative cursor-pointer hover:scale-110 transition-transform p-2 bg-white/5 rounded-full outline-none"
            >
              <span className="text-xl">🔔</span>
              {notifications.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-[9px] font-black flex items-center justify-center rounded-full border-2 border-[#0a0b0e] animate-pulse">
                  {notifications.length}
                </span>
              )}
            </button>
            
            {showNotifs && (
              <div className="absolute right-0 mt-3 w-80 bg-[#111218] border border-white/10 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex justify-between items-center mb-3 border-b border-white/5 pb-2">
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bildirishnomalar</h4>
                  {notifications.length > 0 && <button onClick={clearNotifs} className="text-[9px] text-blue-400 font-bold uppercase hover:underline">Tozalash</button>}
                </div>
                <div className="space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
                  {notifications.length === 0 ? (
                    <div className="text-center py-8">
                      <span className="text-2xl opacity-20">📭</span>
                      <p className="text-[10px] text-gray-600 font-bold mt-2 uppercase tracking-widest">Xabarlar yo'q</p>
                    </div>
                  ) : (
                    notifications.map((n) => (
                      <div key={n.id} className={`flex gap-3 p-3 rounded-xl border ${
                        n.type === 'success' ? 'bg-green-500/5 border-green-500/10' : 
                        n.type === 'error' ? 'bg-red-500/5 border-red-500/10' : 
                        'bg-white/5 border-white/5'
                      }`}>
                        <span className="text-lg">
                          {n.type === 'success' ? '✅' : n.type === 'error' ? '❌' : '📢'}
                        </span>
                        <div>
                          <p className="text-[11px] text-gray-200 font-medium leading-tight mb-1">{n.text}</p>
                          <p className="text-[8px] text-gray-500 font-bold uppercase">{new Date(n.time).toLocaleTimeString('uz-UZ', { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        )}
        
        <div className="text-right hidden sm:block">
          <p className="text-sm font-black text-white">{user.name}</p>
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter">Faol foydalanuvchi</p>
        </div>
        <div className="relative group">
          <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-[#22c55e] p-0.5 bg-[#111218]" alt="" />
          <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-[#0a0b0e] rounded-full"></div>
        </div>
      </div>
    </header>
  );
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  const [students, setStudents] = useState<User[]>(() => {
    const saved = localStorage.getItem('edu_students');
    return saved ? JSON.parse(saved) : INITIAL_STUDENTS;
  });

  const [currentTasks, setCurrentTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('edu_tasks');
    return saved ? JSON.parse(saved) : TASKS;
  });

  const [submissions, setSubmissions] = useState<HomeworkSubmission[]>(() => {
    const saved = localStorage.getItem('edu_submissions');
    return saved ? JSON.parse(saved) : [];
  });

  const [tgSettings, setTgSettings] = useState<TelegramSettings>(() => {
    const saved = localStorage.getItem('edu_tg_settings');
    return saved ? JSON.parse(saved) : { 
      botToken: '8342129343:AAFAVTZjikEIwmBdbA8CKAqk2aoIMdXJpyE', 
      chatId: '6314548007', 
      isEnabled: true 
    };
  });

  const [now, setNow] = useState(Date.now());
  const [loginInput, setLoginInput] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  useEffect(() => {
    localStorage.setItem('edu_students', JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem('edu_tasks', JSON.stringify(currentTasks));
  }, [currentTasks]);

  useEffect(() => {
    localStorage.setItem('edu_submissions', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('edu_tg_settings', JSON.stringify(tgSettings));
  }, [tgSettings]);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const savedUser = localStorage.getItem('educoin_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser);
        const latest = parsed.role === 'ADMIN' ? ADMIN_USER : students.find(s => s.id === parsed.id);
        if (latest) setCurrentUser(latest);
      } catch (e) {
        localStorage.removeItem('educoin_user');
      }
    }
  }, [students]);

  const activeTasks = currentTasks.filter(task => task.expiresAt > now);

  const addNotification = (text: string, type: 'info' | 'success' | 'error' = 'info') => {
    const newNotif: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      text,
      type,
      time: Date.now()
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const input = loginInput.trim();

    if (input === 'admin' && loginPassword === ADMIN_USER.password) {
      setCurrentUser(ADMIN_USER);
      localStorage.setItem('educoin_user', JSON.stringify(ADMIN_USER));
      return;
    }

    const student = students.find(s => s.email === input && s.password === loginPassword);

    if (student) {
      setCurrentUser(student);
      localStorage.setItem('educoin_user', JSON.stringify(student));
    } else {
      setLoginError('Xato! O\'quvchi login/parolini kiriting.');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('educoin_user');
  };

  const updateStudentCoins = (studentId: string, amount: number) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const newBalance = Math.max(0, s.coins + amount);
        return { ...s, coins: newBalance };
      }
      return s;
    }));
  };

  const claimDailyBonus = (studentId: string) => {
    const bonus = 5;
    setStudents(prev => prev.map(s => {
      if (s.id === studentId) {
        const now = Date.now();
        const lastClaim = s.lastBonusClaimedAt || 0;
        const oneDay = 24 * 60 * 60 * 1000;
        
        if (now - lastClaim >= oneDay) {
          addNotification("Sizga kunlik 5 coin bonusi berildi! 🎁", 'success');
          return { ...s, coins: s.coins + bonus, lastBonusClaimedAt: now };
        }
      }
      return s;
    }));
  };

  const buyReward = (studentId: string, reward: Reward) => {
    setStudents(prev => prev.map(s => {
      if (s.id === studentId && s.coins >= reward.cost) {
        const updatedPurchases = [...(s.purchasedRewardIds || []), reward.id];
        addNotification(`"${reward.title}" muvaffaqiyatli sotib olindi! 🛒`, 'info');
        return { ...s, coins: s.coins - reward.cost, purchasedRewardIds: updatedPurchases };
      }
      return s;
    }));
  };

  const addStudent = (name: string, email: string, password?: string) => {
    const newStudent: User = {
      id: Math.random().toString(36).substr(2, 9),
      name, email, password: password || 'student777',
      role: 'STUDENT', coins: 0,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      badges: [],
      purchasedRewardIds: [],
      lastBonusClaimedAt: 0
    };
    setStudents(prev => [...prev, newStudent]);
  };

  const updateStudent = (id: string, data: Partial<User>) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };

  const deleteStudent = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  const addTask = (title: string, coins: number, category: string, link?: string) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title, coins, category, link,
      expiresAt: Date.now() + (24 * 60 * 60 * 1000)
    };
    setCurrentTasks(prev => [...prev, newTask]);
    addNotification(`Yangi vazifa: "${title}" (+${coins} 🪙)`, 'info');
  };

  const addHomeworkSubmission = (sub: HomeworkSubmission) => {
    setSubmissions(prev => [sub, ...prev]);
  };

  const approveSubmission = (subId: string) => {
    const sub = submissions.find(s => s.id === subId);
    if (sub && sub.status === 'PENDING') {
      const task = currentTasks.find(t => t.id === sub.taskId);
      if (task) {
        updateStudentCoins(sub.studentId, task.coins);
        // Faqat o'sha o'quvchi login qilgan bo'lsa notification ko'rinsin deb o'ylashimiz mumkin, 
        // lekin soddalik uchun hammaga xabarni qo'shamiz yoki student id bo'yicha filter qilamiz.
        // Hozirgi holatda barcha o'quvchilar o'zlariga tegishli xabarlarni ko'rishadi (agar biz studentId bo'yicha filter qo'shsak)
        if (currentUser?.id === sub.studentId) {
          addNotification(`Sizning "${sub.taskTitle}" vazifangiz tasdiqlandi! +${task.coins} 🪙`, 'success');
        }
      }
      setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, status: 'APPROVED' } : s));
    }
  };

  const rejectSubmission = (subId: string) => {
    const sub = submissions.find(s => s.id === subId);
    if (sub && currentUser?.id === sub.studentId) {
       addNotification(`"${sub.taskTitle}" vazifangiz rad etildi. Qaytadan urinib ko'ring.`, 'error');
    }
    setSubmissions(prev => prev.map(s => s.id === subId ? { ...s, status: 'REJECTED' } : s));
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0a0b0e] p-4 text-white">
        <div className="bg-[#111218] rounded-[32px] p-8 max-w-sm w-full border border-white/5 shadow-2xl">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-[#22c55e] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(34,197,94,0.3)] text-3xl">🪙</div>
            <h1 className="text-2xl font-black tracking-tighter">WebCoin</h1>
            <p className="text-gray-500 font-bold uppercase tracking-[4px] text-[8px] mt-2">Platformaga kirish</p>
          </div>
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <input type="text" required value={loginInput} onChange={(e) => setLoginInput(e.target.value)} placeholder="Login" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 ring-[#22c55e] outline-none font-bold text-white text-sm" />
            <input type="password" required value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} placeholder="Parol" className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 ring-[#22c55e] outline-none font-bold text-white text-sm" />
            {loginError && <p className="text-red-400 text-[10px] font-bold text-center">{loginError}</p>}
            <button type="submit" className="w-full py-4 bg-[#22c55e] text-[#0a0b0e] font-black rounded-2xl transition-all uppercase tracking-widest text-[11px] mt-4 hover:brightness-110 active:scale-95 shadow-[0_0_20px_rgba(34,197,94,0.3)]">Kirish</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex bg-[#0a0b0e]">
        <Sidebar user={currentUser} handleLogout={handleLogout} />
        <div className="flex-1 flex flex-col min-w-0">
          <Header user={currentUser} notifications={notifications} clearNotifs={() => setNotifications([])} />
          <main className="flex-1 overflow-auto p-8 custom-scrollbar">
            <Routes>
              <Route path="/" element={
                currentUser.role === 'ADMIN' 
                ? <TeacherDashboard students={students} updateCoins={updateStudentCoins} tasks={activeTasks} submissions={submissions} approveSubmission={approveSubmission} rejectSubmission={rejectSubmission} tgSettings={tgSettings} setTgSettings={setTgSettings} /> 
                : <HomeView user={currentUser} tasks={activeTasks} claimBonus={claimDailyBonus} />
              } />
              {currentUser.role === 'STUDENT' && (
                <>
                  <Route path="/account" element={<StudentDashboard user={currentUser} students={students} updateCoins={updateStudentCoins} tasks={activeTasks} />} />
                  <Route path="/homework" element={<HomeworkView user={currentUser} tasks={activeTasks} submissions={submissions} addSubmission={addHomeworkSubmission} />} />
                  <Route path="/shop" element={<ShopView user={currentUser} rewards={REWARDS} buyReward={buyReward} />} />
                  <Route path="/cart" element={<CartView user={currentUser} rewards={REWARDS} />} />
                  <Route path="/leaderboard" element={<LeaderboardView students={students} currentUser={currentUser} />} />
                </>
              )}
              {currentUser.role === 'ADMIN' && (
                <>
                  <Route path="/students" element={<StudentsView students={students} addStudent={addStudent} updateStudent={updateStudent} deleteStudent={deleteStudent} />} />
                  <Route path="/tasks" element={<TasksView tasks={activeTasks} addTask={addTask} />} />
                </>
              )}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;
