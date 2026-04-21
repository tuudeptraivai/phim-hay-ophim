import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-xl font-light tracking-tighter uppercase italic">XPhim</h3>
          <p className="text-sm text-white/40 leading-relaxed">
            Nền tảng xem phim trực tuyến hàng đầu với kho phim đa dạng, cập nhật liên tục từ các nguồn uy tín.
          </p>
        </div>
        
        <div>
          <h4 className="small-caps mb-6">Liên kết</h4>
          <ul className="space-y-3 text-sm text-white/40">
            <li><Link to="/" className="hover:text-white transition-colors">Trang chủ</Link></li>
            <li><Link to="/phim-le" className="hover:text-white transition-colors">Phim lẻ</Link></li>
            <li><Link to="/phim-bo" className="hover:text-white transition-colors">Phim bộ</Link></li>
            <li><Link to="/phim-hoat-hinh" className="hover:text-white transition-colors">Hoạt hình</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="small-caps mb-6">Hỗ trợ</h4>
          <ul className="space-y-3 text-sm text-white/40">
            <li><button className="hover:text-white transition-colors">Điều khoản dịch vụ</button></li>
            <li><button className="hover:text-white transition-colors">Chính sách bảo mật</button></li>
            <li><button className="hover:text-white transition-colors">Liên hệ</button></li>
          </ul>
        </div>

        <div>
          <h4 className="small-caps mb-6">Download App</h4>
          <div className="flex flex-col gap-3">
            <button className="pill-button text-xs py-3">App Store</button>
            <button className="pill-button text-xs py-3">Google Play</button>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] text-white/20 uppercase tracking-widest">
          © 2026 XPhim Media. All rights reserved.
        </p>
        <div className="flex gap-6 text-[10px] text-white/20 uppercase tracking-widest">
          <span>Vietnam</span>
          <span>English</span>
        </div>
      </div>
    </footer>
  );
}
