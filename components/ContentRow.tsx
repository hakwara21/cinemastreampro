import React from 'react';
import { Play, Star } from 'lucide-react';
import { Content } from '../types';

interface ContentRowProps {
  title: string;
  items: Content[];
}

const ContentRow: React.FC<ContentRowProps> = ({ title, items }) => {
  if (items.length === 0) return null;

  return (
    <div className="mb-8 px-4 md:px-12">
      <h2 className="text-2xl font-bold text-white mb-4 border-r-4 border-red-600 pr-3">{title}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {items.map((item) => (
          <a href={`#/watch/${item.id}`} key={item.id} className="group relative block bg-slate-800 rounded-lg overflow-hidden transition-transform duration-300 hover:scale-105 hover:z-10 shadow-lg">
            {/* Image Container */}
            <div className="aspect-[2/3] w-full relative">
              <img 
                src={item.posterUrl} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:opacity-40 transition-opacity"
                loading="lazy"
              />
              {/* Type Badge */}
              <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded font-bold uppercase shadow-sm">
                {item.type === 'movie' ? 'فيلم' : 'مسلسل'}
              </div>
               {/* Quality Badge (Mock) */}
               <div className="absolute top-2 left-2 bg-slate-900/80 text-white text-xs px-2 py-1 rounded border border-slate-700">
                HD
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-red-600 rounded-full p-3 mb-2 shadow-lg scale-0 group-hover:scale-100 transition-transform delay-100">
                  <Play fill="white" className="w-6 h-6 text-white" />
                </div>
                <span className="text-white font-bold text-sm">شاهد الآن</span>
              </div>
            </div>

            {/* Info */}
            <div className="p-3">
              <h3 className="text-white text-sm font-bold truncate mb-1" title={item.title}>{item.title}</h3>
              <div className="flex items-center justify-between text-slate-400 text-xs">
                <span>{item.year}</span>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-3 h-3 mr-1 fill-current" />
                  <span>{item.rating}</span>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ContentRow;