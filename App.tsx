import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Watch from './pages/Watch';
import Admin from './pages/Admin';
import { Content } from './types';
import { INITIAL_CONTENT } from './constants';

const App: React.FC = () => {
  const [content, setContent] = useState<Content[]>([]);
  const [currentPath, setCurrentPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleHashChange = () => setCurrentPath(window.location.hash.slice(1) || '/');
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Load content from localStorage or fall back to constants
  useEffect(() => {
    const saved = localStorage.getItem('cima-stream-content');
    if (saved) {
      try {
        setContent(JSON.parse(saved));
      } catch (e) {
        setContent(INITIAL_CONTENT);
      }
    } else {
      setContent(INITIAL_CONTENT);
    }
  }, []);

  // Save content when updated
  useEffect(() => {
    if (content.length > 0) {
      localStorage.setItem('cima-stream-content', JSON.stringify(content));
    }
  }, [content]);

  const handleAddContent = (newContent: Content) => {
    setContent(prev => [newContent, ...prev]);
  };

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '') return <Home content={content} />;
    if (currentPath === '/movies') return <Home content={content.filter(c => c.type === 'movie')} />;
    if (currentPath === '/series') return <Home content={content.filter(c => c.type === 'series')} />;
    if (currentPath === '/admin') return <Admin onAddContent={handleAddContent} />;
    if (currentPath.startsWith('/watch/')) return <Watch content={content} />;
    return <Home content={content} />;
  };

  return (
    <div className="bg-slate-900 min-h-screen text-slate-50 font-sans selection:bg-red-600 selection:text-white">
      <Navbar />
      {renderPage()}
      
      {/* Simple Footer */}
      <footer className="bg-slate-950 text-slate-500 py-8 text-center border-t border-slate-800">
        <div className="container mx-auto">
          <p>© 2024 CimaStream Pro. جميع الحقوق محفوظة.</p>
          <p className="text-xs mt-2">تصميم وتطوير بواسطة الذكاء الاصطناعي</p>
        </div>
      </footer>
    </div>
  );
};

export default App;