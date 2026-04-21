import { useState } from 'react';
import { User, Heart, Clock, Settings, LogIn, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const [activeTab, setActiveTab] = useState('favorite');
  const { user, loading, login, logout } = useAuth();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-white/40" size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-8">
          <User size={48} className="text-white/20" />
        </div>
        <h1 className="text-4xl font-light tracking-tighter mb-4 uppercase">Dàn xem phim</h1>
        <p className="text-white/40 mb-12 max-w-md mx-auto">Đăng nhập để theo dõi lịch sử xem và lưu lại những bộ phim yêu thích của bạn.</p>
        <button onClick={login} className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded-full font-medium active:scale-95 transition-all">
          <LogIn size={20} />
          Đăng nhập với Google
        </button>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
        <div className="relative group">
          <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-white/5 group-hover:border-white/20 transition-all p-1">
            <img 
              src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || '')}&background=random`} 
              className="w-full h-full object-cover rounded-full" 
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="absolute bottom-2 right-2 bg-white text-black p-2 rounded-full shadow-xl">
            <Settings size={20} />
          </button>
        </div>
        
        <div className="text-center md:text-left">
          <h1 className="text-5xl font-light tracking-tighter mb-2 italic uppercase">{user.displayName}</h1>
          <p className="small-caps !text-white/40">{user.email}</p>
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-4">
            <button className="pill-button text-xs">Sửa hồ sơ</button>
            <button onClick={logout} className="pill-button text-xs text-red-400 border-red-400/20">Đăng xuất</button>
          </div>
        </div>
      </div>

      <div className="flex gap-12 border-b border-white/5 mb-12">
        <button 
          onClick={() => setActiveTab('favorite')}
          className={`pb-4 small-caps relative transition-all ${activeTab === 'favorite' ? 'text-white' : 'text-white/20'}`}
        >
          Phim yêu thích
          {activeTab === 'favorite' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-white" />}
        </button>
        <button 
          onClick={() => setActiveTab('history')}
          className={`pb-4 small-caps relative transition-all ${activeTab === 'history' ? 'text-white' : 'text-white/20'}`}
        >
          Lịch sử xem
          {activeTab === 'history' && <motion.div layoutId="tab" className="absolute bottom-0 left-0 right-0 h-1 bg-white" />}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {activeTab === 'favorite' ? (
          <div className="col-span-full py-20 flex flex-col items-center justify-center gap-6 text-white/20">
            <Heart size={48} />
            <p className="small-caps">Không có phim yêu thích</p>
          </div>
        ) : (
          <div className="col-span-full py-20 flex flex-col items-center justify-center gap-6 text-white/20">
            <Clock size={48} />
            <p className="small-caps">Lịch sử trống</p>
          </div>
        )}
      </div>
    </div>
  );
}
