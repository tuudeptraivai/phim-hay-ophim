import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { db } from '../lib/firebase';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { Movie } from '../types/movie';
import { Search as SearchIcon, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!queryParam) return;

    const performSearch = async () => {
      setLoading(true);
      try {
        // Simple client-side filtering or prefix query if possible
        // Firestore doesn't support full-text search easily without external tools,
        // but we can query by name or just fetch all and filter for this demo
        const q = query(collection(db, 'movies'), limit(50));
        const snapshot = await getDocs(q);
        const all = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Movie));
        const filtered = all.filter(m => 
            m.title.toLowerCase().includes(queryParam.toLowerCase()) || 
            m.origin_name?.toLowerCase().includes(queryParam.toLowerCase())
        );
        setResults(filtered);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    performSearch();
  }, [queryParam]);

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="max-w-2xl mb-20">
        <h1 className="title-text !text-6xl mb-8">Tìm kiếm</h1>
        <div className="relative">
            <input 
                type="text" 
                defaultValue={queryParam}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') setSearchParams({ q: (e.target as HTMLInputElement).value });
                }}
                placeholder="Nhập tên phim, diễn viên..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-6 px-8 text-xl font-light outline-none focus:border-white/30 transition-all"
            />
            <SearchIcon className="absolute right-8 top-1/2 -translate-y-1/2 text-white/20" size={24} />
        </div>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-white/20" /></div>
      ) : (
        <div>
            {queryParam && <p className="small-caps mb-8">Kết quả cho: {queryParam} ({results.length})</p>}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {results.map((movie) => (
                    <Link key={movie.id} to={`/phim/${movie.slug}`} className="group block">
                        <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-white/5 mb-3">
                            <img 
                                src={movie.thumb_url} 
                                alt={movie.title}
                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                            />
                        </div>
                        <h3 className="text-sm font-medium line-clamp-1">{movie.title}</h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">{movie.year}</p>
                    </Link>
                ))}
            </div>
            {!loading && queryParam && results.length === 0 && (
                <div className="py-20 text-center text-white/20">
                    <p className="small-caps">Không tìm thấy kết quả phù hợp</p>
                </div>
            )}
        </div>
      )}
    </div>
  );
}
