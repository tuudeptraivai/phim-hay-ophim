import { useState, useEffect } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Movie } from '../types/movie';
import { Play, List, Share2, Flag, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Watch() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  
  const currentEp = searchParams.get('ep') || '1';
  const currentServer = searchParams.get('sv') || '0';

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

  if (loading) return <div className="h-screen flex items-center justify-center font-mono uppercase text-white/20">Preparing Theater...</div>;
  if (!movie) return <div className="h-screen flex items-center justify-center">Movie not found</div>;

  const server = movie.episodes?.[parseInt(currentServer)];
  const episode = server?.server_data?.[parseInt(currentEp) - 1];

  return (
    <div className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-4">
            <Link to={`/phim/${movie.slug}`} className="text-white/40 hover:text-white transition-colors">{movie.title}</Link>
            <span className="text-white/20">/</span>
            <span className="small-caps text-white">Tập {currentEp}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
            {/* Player Container */}
            <div className="aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl border border-white/5 relative group">
                {episode?.link_embed ? (
                    <iframe 
                        src={episode.link_embed} 
                        className="w-full h-full"
                        allowFullScreen
                        title={movie.title}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-6">
                        <AlertTriangle size={48} className="text-white/20" />
                        <p className="small-caps">Link phim đang được cập nhật</p>
                    </div>
                )}
            </div>

            <div className="mt-8 flex flex-wrap justify-between items-center gap-6 p-8 glass-card">
                <div>
                     <h1 className="text-3xl font-light mb-2">{movie.title}</h1>
                     <p className="text-white/40 text-sm">Đang xem Tập {currentEp} • {server?.server_name}</p>
                </div>
                <div className="flex gap-4">
                    <button className="pill-button flex items-center gap-2 text-xs"><Share2 size={14}/> Chia sẻ</button>
                    <button className="pill-button flex items-center gap-2 text-xs text-red-400 hover:text-red-300"><Flag size={14}/> Báo lỗi</button>
                </div>
            </div>
            
            {/* Servers and Episodes */}
            <div className="mt-8 space-y-8">
                {movie.episodes?.map((sv, svIdx) => (
                    <div key={sv.server_name} className="space-y-4">
                        <div className="flex items-center gap-3">
                            <Play size={14} className="text-white/40" />
                            <h3 className="small-caps !text-white/40">Server: {sv.server_name}</h3>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {sv.server_data.map((ep: any, epIdx: number) => (
                                <button
                                    key={ep.slug}
                                    onClick={() => setSearchParams({ ep: (epIdx + 1).toString(), sv: svIdx.toString() })}
                                    className={`
                                        min-w-[48px] h-12 flex items-center justify-center rounded-xl border transition-all text-sm font-mono
                                        ${(currentEp === (epIdx + 1).toString() && currentServer === svIdx.toString()) 
                                            ? 'bg-white text-black border-white' 
                                            : 'bg-white/5 text-white/60 border-white/5 hover:border-white/20 hover:bg-white/10'}
                                    `}
                                >
                                    {epIdx + 1}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
            <h3 className="small-caps flex items-center gap-2"><List size={14} /> Gợi ý cho bạn</h3>
            <div className="space-y-4">
                {/* Mock suggestions or fetch related */}
                {[1,2,3,4,5].map(i => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                        <div className="w-20 aspect-[2/3] rounded-lg overflow-hidden bg-white/5 flex-shrink-0">
                            <img src={`https://picsum.photos/seed/${i+100}/200/300`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all opacity-40 group-hover:opacity-100" />
                        </div>
                        <div className="flex flex-col justify-center">
                            <h4 className="text-sm font-light group-hover:text-white transition-colors text-white/60 line-clamp-2">Phim liên quan {i}</h4>
                            <p className="text-[10px] text-white/20 mt-1 uppercase tracking-widest">2026 • 120m</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
