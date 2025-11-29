import React, { useState, useEffect } from 'react';
import { Play, Info, ChevronLeft, ChevronRight } from 'lucide-react';
import { Content } from '../types';

interface HeroSliderProps {
  featured: Content[];
}

const HeroSlider: React.FC<HeroSliderProps> = ({ featured }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % featured.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const nextSlide = () => setCurrentIndex((prev) => (prev + 1) % featured.length);
  const prevSlide = () => setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);

  if (!featured.length) return null;

  const currentItem = featured[currentIndex];

  return (
    <div className="relative w-full h-[60vh] md:h-[80vh] overflow-hidden group">
      {/* Background Image with Gradient */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-all duration-700 ease-in-out transform scale-105"
        style={{ backgroundImage: `url(${currentItem.backdropUrl})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center px-4 md:px-12">
        <div className="max-w-2xl space-y-4 animate-fade-in-up">
            <span className="inline-block px-3 py-1 bg-red-600/90 text-white text-sm font-bold rounded mb-2">
                {currentItem.type === 'movie' ? 'فيلم مميز' : 'مسلسل مميز'}
            </span>
          <h1 className="text-4xl md:text-6xl font-black text-white leading-tight drop-shadow-lg">
            {currentItem.title}
          </h1>
          <div className="flex items-center space-x-4 space-x-reverse text-slate-300 text-sm md:text-base">
            <span className="text-green-400 font-bold">{currentItem.rating} تقييم</span>
            <span>|</span>
            <span>{currentItem.year}</span>
            <span>|</span>
            <span>{currentItem.category === 'arabic' ? 'عربي' : 'أجنبي'}</span>
          </div>
          <p className="text-slate-200 text-sm md:text-lg line-clamp-3 md:line-clamp-4 leading-relaxed max-w-xl drop-shadow-md">
            {currentItem.description}
          </p>
          
          <div className="flex space-x-4 space-x-reverse pt-4">
            <a 
              href={`#/watch/${currentItem.id}`}
              className="flex items-center bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded font-bold transition-colors shadow-lg shadow-red-900/20"
            >
              <Play className="w-5 h-5 ml-2 fill-current" />
              شاهد الآن
            </a>
            <button className="flex items-center bg-slate-700/50 hover:bg-slate-700/80 backdrop-blur-sm text-white px-6 py-3 rounded font-bold transition-colors border border-slate-500">
              <Info className="w-5 h-5 ml-2" />
              المزيد
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <button 
        onClick={nextSlide} 
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-slate-900/50 p-2 rounded-full text-white hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
      >
        <ChevronLeft className="w-8 h-8" />
      </button>
      <button 
        onClick={prevSlide} 
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-slate-900/50 p-2 rounded-full text-white hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
      >
        <ChevronRight className="w-8 h-8" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 space-x-reverse">
        {featured.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-red-600 w-8' : 'bg-slate-500 hover:bg-slate-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;