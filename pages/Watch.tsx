import React, { useState, useEffect } from 'react';
import { Play, Star, Server, ArrowLeft } from 'lucide-react';
import { Content } from '../types';

interface WatchProps {
  content: Content[];
}

const Watch: React.FC<WatchProps> = ({ content }) => {
  const [movie, setMovie] = useState<Content | null>(null);
  const [currentServer, setCurrentServer] = useState<string>('');
  
  // Custom param parsing replacing useParams
  const getParams = () => {
    const hash = window.location.hash.slice(1);
    const parts = hash.split('/');
    // Expected format: /watch/:id
    return { id: parts[2] };
  };
  
  const { id } = getParams();

  useEffect(() => {
    const found = content.find(c => c.id === id);
    if (found) {
      setMovie(found);
      if (found.servers.length > 0) {
        setCurrentServer(found.servers[0].url);
      }
    }
  }, [id, content]);

  if (!movie) {
    return (
        <div className="min-h-screen flex items-center justify-center text-white">
            <div className="text-center">
                <h2 className="text-2xl font-bold mb-4">المحتوى غير موجود</h2>
                <a href="#/" className="text-red-500 hover:underline">العودة للرئيسية</a>
            </div>
        </div>
    );
  }

  const activeServerObj = movie.servers.find(s => s.url === currentServer);

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 md:px-12 bg-slate-900">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Player Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Breadcrumb */}
          <div className="flex items-center text-sm text-slate-400 mb-2">
            <a href="#/" className="hover:text-white">الرئيسية</a>
            <span className="mx-2">/</span>
            <span className="text-white font-bold">{movie.title}</span>
          </div>

          {/* Player Container */}
          <div className="bg-black rounded-xl overflow-hidden shadow-2xl aspect-video relative group border border-slate-800">
            {currentServer ? (
                <iframe 
                    src={currentServer} 
                    title={movie.title}
                    className="w-full h-full"
                    allowFullScreen
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                ></iframe>
            ) : (
                <div className="w-full h-full flex items-center justify-center bg-slate-800 text-slate-400">
                    <p>لا يوجد سيرفرات متاحة حالياً</p>
                </div>
            )}
          </div>

          {/* Server Selectors */}
          <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50">
            <div className="flex items-center gap-2 mb-4 text-slate-200">
                <Server className="w-5 h-5 text-red-500" />
                <h3 className="font-bold">سيرفرات المشاهدة</h3>
            </div>
            <div className="flex flex-wrap gap-3">
              {movie.servers.map((server) => (
                <button
                  key={server.id}
                  onClick={() => setCurrentServer(server.url)}
                  className={`px-4 py-2 rounded font-medium text-sm transition-all duration-200 flex items-center gap-2 ${
                    currentServer === server.url 
                      ? 'bg-red-600 text-white shadow-lg scale-105' 
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  <Play className="w-3 h-3 fill-current" />
                  {server.name}
                </button>
              ))}
              {movie.servers.length === 0 && <span className="text-slate-500 text-sm">لا يوجد سيرفرات مضافة</span>}
            </div>
          </div>

          {/* Description Mobile (shown here for flow) */}
          <div className="lg:hidden">
            <h1 className="text-2xl font-bold text-white mb-2">{movie.title}</h1>
             <p className="text-slate-300 leading-relaxed text-sm">{movie.description}</p>
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
           <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700/50 backdrop-blur-sm sticky top-24">
              <div className="flex gap-4 mb-6">
                <img src={movie.posterUrl} alt={movie.title} className="w-24 h-36 object-cover rounded-lg shadow-md" />
                <div>
                    <h1 className="text-xl font-bold text-white mb-2 leading-tight">{movie.title}</h1>
                    <div className="flex flex-wrap gap-2 text-xs mb-3">
                        <span className="bg-slate-700 text-slate-200 px-2 py-1 rounded">{movie.year}</span>
                        <span className="bg-slate-700 text-slate-200 px-2 py-1 rounded">{movie.type === 'movie' ? 'فيلم' : 'مسلسل'}</span>
                        <span className="bg-slate-700 text-slate-200 px-2 py-1 rounded">{movie.category === 'arabic' ? 'عربي' : 'أجنبي'}</span>
                    </div>
                    <div className="flex items-center text-yellow-500 font-bold">
                        <Star className="w-4 h-4 fill-current mr-1" />
                        <span>{movie.rating} / 10</span>
                    </div>
                </div>
              </div>
              
              <div className="border-t border-slate-700 pt-4 mb-4">
                <h3 className="text-slate-400 text-sm font-bold mb-2">القصة</h3>
                <p className="text-slate-300 text-sm leading-relaxed opacity-90">{movie.description}</p>
              </div>

              <div className="border-t border-slate-700 pt-4">
                  <button className="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white rounded font-bold transition-colors flex items-center justify-center gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    العودة للقائمة
                  </button>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Watch;