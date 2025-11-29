import React from 'react';
import HeroSlider from '../components/HeroSlider';
import ContentRow from '../components/ContentRow';
import { Content } from '../types';

interface HomeProps {
  content: Content[];
}

const Home: React.FC<HomeProps> = ({ content }) => {
  // Logic to segregate content
  const featured = content.slice(0, 5); // Just take the first 5 as featured for demo
  const arabicMovies = content.filter(c => c.category === 'arabic' && c.type === 'movie');
  const foreignMovies = content.filter(c => c.category === 'foreign' && c.type === 'movie');
  const series = content.filter(c => c.type === 'series');

  return (
    <div className="min-h-screen pb-20">
      <HeroSlider featured={featured} />
      
      <div className="mt-8 relative z-10 space-y-12">
        <ContentRow title="أحدث الأفلام العربية" items={arabicMovies} />
        <ContentRow title="أفلام أجنبية مختارة" items={foreignMovies} />
        <ContentRow title="مسلسلات ودراما" items={series} />
        
        {content.length === 0 && (
            <div className="text-center py-20 text-slate-500">
                <p>لا يوجد محتوى حالياً. قم بإضافة أفلام من لوحة التحكم.</p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Home;
