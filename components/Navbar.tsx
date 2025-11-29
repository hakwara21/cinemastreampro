import React, { useState, useEffect } from 'react';
import { Menu, X, Search, User, Film, Tv, Home, PlusCircle } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [pathname, setPathname] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleHashChange = () => setPathname(window.location.hash.slice(1) || '/');
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('hashchange', handleHashChange);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const navLinks = [
    { name: 'الرئيسية', path: '/', icon: <Home className="w-4 h-4" /> },
    { name: 'أفلام', path: '/movies', icon: <Film className="w-4 h-4" /> },
    { name: 'مسلسلات', path: '/series', icon: <Tv className="w-4 h-4" /> },
    { name: 'لوحة التحكم', path: '/admin', icon: <PlusCircle className="w-4 h-4" /> },
  ];

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/95 shadow-xl backdrop-blur-md py-2' : 'bg-gradient-to-b from-slate-900/90 to-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <a href="#/" className="text-2xl md:text-3xl font-black text-red-600 tracking-tighter flex items-center gap-1">
          <span>Cima</span><span className="text-white">Stream</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 space-x-reverse">
          {navLinks.map((link) => (
            <a 
              key={link.path}
              href={`#${link.path}`}
              className={`flex items-center gap-2 text-sm font-bold transition-colors ${
                pathname === link.path ? 'text-red-500' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.icon}
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          <button className="text-slate-300 hover:text-white transition-colors">
            <Search className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-slate-300 border border-slate-600">
            <User className="w-4 h-4" />
          </div>
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <a 
                key={link.path}
                href={`#${link.path}`}
                className="flex items-center gap-3 text-slate-300 hover:text-red-500 transition-colors py-2 border-b border-slate-800 last:border-0"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.icon}
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;