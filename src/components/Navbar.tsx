import { Link } from 'react-router-dom';
import { Search, User, Menu, Play, History, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';

export default function Navbar() {
  const { user, isAdmin } = useAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
            <Play className="text-black fill-black ml-1" size={20} />
          </div>
          <span className="text-2xl font-light tracking-tighter uppercase italic">XPhim</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="small-caps hover:text-white transition-colors">Trang chủ</Link>
          <Link to="/search" className="small-caps hover:text-white transition-colors">Tìm kiếm</Link>
          {isAdmin && (
            <Link to="/admin/crawler" className="small-caps text-white/40 hover:text-white transition-colors border-l border-white/10 pl-8">Admin</Link>
          )}
        </div>

        <div className="flex items-center gap-6">
          <Link to="/search" className="text-white/60 hover:text-white transition-colors">
            <Search size={22} strokeWidth={1.5} />
          </Link>
          <Link to="/profile" className="flex items-center gap-2 group">
            {user ? (
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10 group-hover:border-white/30 transition-all">
                <img 
                  src={user.photoURL || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.displayName || '')}`} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
            ) : (
              <div className="text-white/60 hover:text-white transition-colors">
                <User size={22} strokeWidth={1.5} />
              </div>
            )}
          </Link>
          <button className="md:hidden text-white/60 hover:text-white transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </nav>
  );
}
