import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, query, limit, getDocs, orderBy } from 'firebase/firestore';
import { Link } from 'react-router-dom';
import { Play, Info, Star } from 'lucide-react';
import { motion } from 'motion/react';
import { Movie } from '../types/movie';

export default function Home() {
  const [featured, setFeatured] = useState<Movie | null>(null);
  const [latestMovies, setLatestMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const q = query(collection(db, 'movies'), orderBy('updatedAt', 'desc'), limit(12));
        const snapshot = await getDocs(q);
        const fetchedMovies = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Movie));
        setLatestMovies(fetchedMovies);
        if (fetchedMovies.length > 0) {
          setFeatured(fetchedMovies[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="h-screen flex items-center justify-center font-mono uppercase tracking-[0.4em] text-white/20">XPhim Loading...</div>;

  return (
    <div className="pb-20">
      {/* Hero Section */}
      {featured && (
        <section className="relative h-[90vh] flex items-center px-6 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={featured.poster_url} 
              alt={featured.title}
              className="w-full h-full object-cover opacity-40 blur-[2px]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
          </div>

          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 max-w-3xl pt-20"
          >
            <span className="small-caps mb-4 block">Phim nổi bật</span>
            <h1 className="title-text mb-6">{featured.title}</h1>
            <p className="text-white/60 text-lg mb-8 line-clamp-3 font-light leading-relaxed">
              {featured.content?.replace(/<[^>]*>?/gm, '')}
            </p>

            <div className="flex flex-wrap gap-4 items-center">
              <Link 
                to={`/xem-phim/${featured.slug}`}
                className="flex items-center gap-3 bg-white text-black px-10 py-4 rounded-full hover:scale-105 transition-transform font-medium"
              >
                <Play fill="black" size={20} />
                Xem ngay
              </Link>
              <Link 
                to={`/phim/${featured.slug}`}
                className="flex items-center gap-3 bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full border border-white/20 hover:bg-white/20 transition-all font-medium"
              >
                <Info size={20} />
                Chi tiết
              </Link>
              <div className="flex items-center gap-2 ml-4">
                <Star className="text-yellow-500 fill-yellow-500" size={16} />
                <span className="font-mono text-sm">8.9</span>
              </div>
            </div>
          </motion.div>
        </section>
      )}

      {/* Latest Movies Section */}
      <section className="max-w-7xl mx-auto px-6 -mt-32 relative z-20">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-3xl font-light tracking-tighter uppercase italic">Mới cập nhật</h2>
            <div className="h-1 w-12 bg-white mt-4" />
          </div>
          <Link to="/phim-moi" className="small-caps hover:text-white transition-colors">Xem tất cả</Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {latestMovies.map((movie, idx) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
            >
              <Link to={`/phim/${movie.slug}`} className="group block">
                <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 mb-3 border border-white/5 group-hover:border-white/20 transition-colors">
                  <img 
                    src={movie.thumb_url} 
                    alt={movie.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
                    <span className="bg-black/80 backdrop-blur-md text-[8px] px-2 py-0.5 rounded-full border border-white/10 uppercase tracking-widest leading-none">
                      {movie.quality || 'HD'}
                    </span>
                    <span className="bg-white/90 text-black text-[8px] px-2 py-0.5 rounded-full uppercase tracking-widest font-bold leading-none">
                      {movie.episode_current || 'Full'}
                    </span>
                  </div>
                </div>
                <h3 className="text-sm font-medium line-clamp-1 group-hover:text-white transition-colors text-white/80">{movie.title}</h3>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">{movie.year} • {movie.lang || 'Vietsub'}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Culture Section */}
      <section className="mt-32 py-32 bg-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
            <div className="relative">
                <div className="aspect-[4/3] rounded-full overflow-hidden border border-white/10">
                    <img 
                        src="https://picsum.photos/seed/cinema/800/600" 
                        alt="Cinema" 
                        className="w-full h-full object-cover blur-[1px]"
                    />
                </div>
                <div className="absolute -bottom-10 -right-10 w-64 aspect-square rounded-full border border-white/20 bg-black p-4 flex items-center justify-center text-center">
                    <p className="small-caps italic text-white leading-relaxed">"Phim ảnh không chỉ là giải trí, đó là sự phản chiếu của tâm hồn."</p>
                </div>
            </div>
            <div>
                <h2 className="title-text !text-6xl mb-8">Trải nghiệm điện ảnh đỉnh cao</h2>
                <p className="text-white/40 leading-relaxed font-light mb-12">
                    Chúng tôi mang đến cho bạn không gian giải trí riêng tư với chất lượng hình ảnh 4K HDR và âm thanh vòm sống động nhất, trực tiếp từ phòng khách của bạn.
                </p>
                <button className="pill-button px-12 py-4">Tìm hiểu thêm</button>
            </div>
        </div>
      </section>
    </div>
  );
}
