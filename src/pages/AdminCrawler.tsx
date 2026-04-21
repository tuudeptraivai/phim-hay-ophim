import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, query, where, getDocs, updateDoc, doc } from 'firebase/firestore';
import { Download, Check, AlertCircle, Loader2, ShieldAlert } from 'lucide-react';
import { Movie } from '../types/movie';
import { useAuth } from '../contexts/AuthContext';

export default function AdminCrawler() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [importing, setImporting] = useState<string | null>(null);
  const [status, setStatus] = useState<Record<string, string>>({});
  const { isAdmin, loading: authLoading } = useAuth();

  const fetchMovies = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/crawl/ophim?page=${page}`);
      const data = await response.json();
      setMovies(data.items || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchMovies();
    }
  }, [page, isAdmin]);

  if (authLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin" /></div>;

  if (!isAdmin) {
    return (
      <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center justify-center h-[60vh]">
        <ShieldAlert size={64} className="text-red-500/50 mb-6" />
        <h1 className="text-4xl uppercase tracking-tighter italic mb-4">Truy cập bị từ chối</h1>
        <p className="text-white/40">Bạn không có quyền quản trị để truy cập trang này.</p>
      </div>
    );
  }

  const importMovie = async (movie: any) => {
    setImporting(movie.slug);
    try {
      // 1. Check if movie already exists
      const q = query(collection(db, 'movies'), where('slug', '==', movie.slug));
      const querySnapshot = await getDocs(q);
      
      // 2. Fetch full detail from OPhim
      const detailRes = await fetch(`/api/crawl/ophim/detail?slug=${movie.slug}`);
      const detailData = await detailRes.json();
      
      if (!detailData.movie) throw new Error("Could not get detail");

      const movieData: Movie = {
        ...detailData.movie,
        episodes: detailData.episodes || [],
        updatedAt: new Date().toISOString(),
        thumb_url: detailData.movie.thumb_url.startsWith('http') ? detailData.movie.thumb_url : `https://img.phim.ng/uploads/movies/${detailData.movie.thumb_url}`,
        poster_url: detailData.movie.poster_url.startsWith('http') ? detailData.movie.poster_url : `https://img.phim.ng/uploads/movies/${detailData.movie.poster_url}`,
      };

      if (!querySnapshot.empty) {
        // Update existing
        const existingDoc = querySnapshot.docs[0];
        await updateDoc(doc(db, 'movies', existingDoc.id), movieData as any);
        setStatus(prev => ({ ...prev, [movie.slug]: 'updated' }));
      } else {
        // Create new
        await addDoc(collection(db, 'movies'), movieData);
        setStatus(prev => ({ ...prev, [movie.slug]: 'imported' }));
      }
    } catch (error) {
      console.error(error);
      setStatus(prev => ({ ...prev, [movie.slug]: 'error' }));
    } finally {
      setImporting(null);
    }
  };

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h1 className="title-text mb-4">Crawl Center</h1>
          <p className="small-caps">Nguồn: OPhim (ophim1.com)</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setPage(p => Math.max(1, p - 1))}
            className="pill-button px-4 py-2"
          >
            Prev
          </button>
          <span className="flex items-center font-mono">Page {page}</span>
          <button 
            onClick={() => setPage(p => p + 1)}
            className="pill-button px-4 py-2"
          >
            Next
          </button>
        </div>
      </div>

      <div className="grid gap-4">
        {loading ? (
          <div className="py-20 flex justify-center"><Loader2 className="animate-spin text-white/40" /></div>
        ) : (
          movies.map((movie) => (
            <div key={movie._id} className="glass-card p-6 flex items-center justify-between group hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-6">
                <img 
                  src={`https://img.phim.ng/uploads/movies/${movie.thumb_url}`} 
                  alt={movie.name} 
                  className="w-16 h-24 object-cover rounded-lg bg-white/5"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h3 className="text-xl font-light">{movie.name}</h3>
                  <p className="text-sm text-white/40">{movie.origin_name} • {movie.year}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                {status[movie.slug] === 'imported' && <Check className="text-green-500" size={20} />}
                {status[movie.slug] === 'updated' && <Check className="text-blue-500" size={20} />}
                {status[movie.slug] === 'error' && <AlertCircle className="text-red-500" size={20} />}
                
                <button
                  onClick={() => importMovie(movie)}
                  disabled={importing === movie.slug}
                  className="pill-button flex items-center gap-2"
                >
                  {importing === movie.slug ? (
                    <Loader2 className="animate-spin" size={16} />
                  ) : (
                    <Download size={16} />
                  )}
                  <span>{status[movie.slug] ? 'Re-import' : 'Import'}</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
