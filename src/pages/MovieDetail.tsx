import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Play, Star, Calendar, Clock, Globe, User } from 'lucide-react';
import { Movie } from '../types/movie';
import { motion } from 'motion/react';

export default function MovieDetail() {
  const { slug } = useParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'movies'), where('slug', '==', slug), limit(1));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          setMovie({ id: snapshot.docs[0].id, ...snapshot.docs[0].data() } as Movie);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [slug]);

  if (loading) return <div className="h-screen flex items-center justify-center font-mono uppercase text-white/20">Loading Detail...</div>;
  if (!movie) return <div className="h-screen flex items-center justify-center">Movie not found</div>;

  return (
    <div className="pb-32">
      {/* Dynamic Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <img 
          src={movie.poster_url} 
          alt="" 
          className="w-full h-full object-cover opacity-20 blur-3xl scale-150"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <div className="relative z-10 pt-40 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Poster Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="lg:w-1/3 flex-shrink-0"
          >
            <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl glass-card">
              <img 
                src={movie.thumb_url} 
                alt={movie.title} 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="mt-8 flex gap-4">
                <Link 
                    to={`/xem-phim/${movie.slug}`}
                    className="flex-grow flex items-center justify-center gap-3 bg-white text-black py-4 rounded-2xl font-semibold hover:scale-105 transition-transform"
                >
                    <Play fill="black" size={20} />
                    Xem phim
                </Link>
                <button className="flex items-center justify-center w-16 h-16 rounded-2xl bg-white/10 border border-white/10 hover:bg-white/20 transition-all">
                    <Star className="text-yellow-500" />
                </button>
            </div>
          </motion.div>

          {/* Info Column */}
          <div className="lg:w-2/3">
            <div className="flex items-center gap-3 mb-6">
                <span className="small-caps bg-white/10 px-3 py-1 rounded-full border border-white/10">{movie.lang}</span>
                <span className="small-caps bg-white/10 px-3 py-1 rounded-full border border-white/10">{movie.quality}</span>
                <span className="small-caps text-white font-bold">{movie.year}</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-light tracking-tighter mb-4">{movie.title}</h1>
            <h2 className="text-2xl text-white/40 font-light mb-12 italic">{movie.origin_name}</h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12 border-y border-white/10 py-8">
                <div className="space-y-1">
                    <p className="small-caps !text-white/30 flex items-center gap-2"><Calendar size={12}/> Năm</p>
                    <p className="font-light">{movie.year}</p>
                </div>
                <div className="space-y-1">
                    <p className="small-caps !text-white/30 flex items-center gap-2"><Clock size={12}/> Thời lượng</p>
                    <p className="font-light">{movie.time || 'Đang cập nhật'}</p>
                </div>
                <div className="space-y-1">
                    <p className="small-caps !text-white/30 flex items-center gap-2"><Globe size={12}/> Quốc gia</p>
                    <p className="font-light">{movie.country?.map(c => c.name).join(', ')}</p>
                </div>
                <div className="space-y-1">
                    <p className="small-caps !text-white/30 flex items-center gap-2"><Star size={12}/> Đánh giá</p>
                    <p className="font-light">8.9/10</p>
                </div>
            </div>

            <div className="space-y-8">
                <section>
                    <h3 className="small-caps mb-4">Nội dung</h3>
                    <div className="text-white/60 leading-relaxed font-light text-lg space-y-4" dangerouslySetInnerHTML={{ __html: movie.content || '' }} />
                </section>

                <div className="grid md:grid-cols-2 gap-12">
                    <section>
                        <h3 className="small-caps mb-4">Diễn viên</h3>
                        <div className="flex flex-wrap gap-2">
                            {movie.actor?.map(a => (
                                <span key={a} className="px-4 py-2 bg-white/5 rounded-xl text-sm font-light hover:bg-white/10 transition-colors cursor-pointer capitalize">
                                    {a}
                                </span>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h3 className="small-caps mb-4">Thể loại</h3>
                        <div className="flex flex-wrap gap-2">
                            {movie.category?.map(c => (
                                <Link key={c.slug} to={`/the-loai/${c.slug}`} className="px-4 py-2 bg-white/5 rounded-full text-xs uppercase tracking-widest border border-white/5 hover:border-white/20 transition-all">
                                    {c.name}
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
