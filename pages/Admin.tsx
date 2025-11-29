import React, { useState } from 'react';
import { Plus, Trash, Save, Sparkles, Film, Tv, Globe, Layout, Image as ImageIcon } from 'lucide-react';
import { Content, Server } from '../types';
import { generateDescription } from '../services/geminiService';

interface AdminProps {
  onAddContent: (content: Content) => void;
}

const Admin: React.FC<AdminProps> = ({ onAddContent }) => {
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [backdropUrl, setBackdropUrl] = useState('');
  const [year, setYear] = useState(new Date().getFullYear());
  const [rating, setRating] = useState(0);
  const [type, setType] = useState<'movie' | 'series'>('movie');
  const [category, setCategory] = useState<'arabic' | 'foreign'>('foreign');
  const [servers, setServers] = useState<Server[]>([
    { id: Date.now().toString(), name: 'سيرفر أساسي', url: '' }
  ]);

  const handleGenerateDescription = async () => {
    if (!title) {
      alert("الرجاء كتابة العنوان أولاً");
      return;
    }
    setAiLoading(true);
    const desc = await generateDescription(title, type);
    setDescription(desc);
    setAiLoading(false);
  };

  const addServerField = () => {
    setServers([...servers, { id: Date.now().toString(), name: `سيرفر ${servers.length + 1}`, url: '' }]);
  };

  const removeServerField = (id: string) => {
    setServers(servers.filter(s => s.id !== id));
  };

  const updateServer = (id: string, field: 'name' | 'url', value: string) => {
    setServers(servers.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const newContent: Content = {
      id: Date.now().toString(),
      title,
      description,
      posterUrl: posterUrl || 'https://picsum.photos/300/450',
      backdropUrl: backdropUrl || 'https://picsum.photos/1200/800',
      year,
      rating,
      type,
      category,
      servers: servers.filter(s => s.url.trim() !== ''),
      addedAt: Date.now()
    };

    onAddContent(newContent);
    
    // Reset Form
    setTitle('');
    setDescription('');
    setPosterUrl('');
    setBackdropUrl('');
    setServers([{ id: Date.now().toString(), name: 'سيرفر أساسي', url: '' }]);
    setLoading(false);
    alert('تمت إضافة المحتوى بنجاح!');
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-slate-900">
      <div className="max-w-4xl mx-auto bg-slate-800 rounded-xl p-8 border border-slate-700 shadow-2xl">
        <div className="flex items-center gap-3 mb-8 pb-4 border-b border-slate-700">
            <div className="p-3 bg-red-600 rounded-lg">
                <Plus className="w-6 h-6 text-white" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-white">إضافة محتوى جديد</h1>
                <p className="text-slate-400 text-sm">أضف أفلام ومسلسلات جديدة إلى المنصة</p>
            </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">عنوان العمل</label>
              <input 
                required
                type="text" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none transition-colors"
                placeholder="مثال: الكثبان الرملية"
              />
            </div>
             <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">السنة</label>
              <input 
                type="number" 
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

           {/* Type & Category */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 mb-1 block">النوع</label>
                <div className="flex gap-4">
                    <button type="button" onClick={() => setType('movie')} className={`flex-1 py-2 rounded flex items-center justify-center gap-2 border ${type === 'movie' ? 'bg-red-600 border-red-600 text-white' : 'border-slate-600 text-slate-400'}`}>
                        <Film className="w-4 h-4" /> فيلم
                    </button>
                    <button type="button" onClick={() => setType('series')} className={`flex-1 py-2 rounded flex items-center justify-center gap-2 border ${type === 'series' ? 'bg-red-600 border-red-600 text-white' : 'border-slate-600 text-slate-400'}`}>
                        <Tv className="w-4 h-4" /> مسلسل
                    </button>
                </div>
            </div>
             <div className="space-y-2">
                <label className="text-sm font-medium text-slate-300 mb-1 block">التصنيف</label>
                <div className="flex gap-4">
                    <button type="button" onClick={() => setCategory('foreign')} className={`flex-1 py-2 rounded flex items-center justify-center gap-2 border ${category === 'foreign' ? 'bg-blue-600 border-blue-600 text-white' : 'border-slate-600 text-slate-400'}`}>
                        <Globe className="w-4 h-4" /> أجنبي
                    </button>
                    <button type="button" onClick={() => setCategory('arabic')} className={`flex-1 py-2 rounded flex items-center justify-center gap-2 border ${category === 'arabic' ? 'bg-green-600 border-green-600 text-white' : 'border-slate-600 text-slate-400'}`}>
                        <Layout className="w-4 h-4" /> عربي
                    </button>
                </div>
            </div>
          </div>

          {/* Description with AI */}
          <div className="space-y-2">
             <div className="flex justify-between items-end">
                <label className="text-sm font-medium text-slate-300">الوصف</label>
                <button 
                    type="button" 
                    onClick={handleGenerateDescription}
                    disabled={aiLoading}
                    className="text-xs flex items-center gap-1 text-purple-400 hover:text-purple-300 transition-colors disabled:opacity-50"
                >
                    <Sparkles className="w-3 h-3" />
                    {aiLoading ? 'جاري التوليد...' : 'توليد بالذكاء الاصطناعي'}
                </button>
             </div>
            <textarea 
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none"
              placeholder="اكتب قصة العمل..."
            ></textarea>
          </div>

          {/* Images */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2"><ImageIcon className="w-4 h-4"/> رابط البوستر (عمودي)</label>
              <input 
                type="url" 
                value={posterUrl}
                onChange={(e) => setPosterUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none"
                placeholder="https://..."
              />
            </div>
             <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2"><ImageIcon className="w-4 h-4"/> رابط الخلفية (أفقي)</label>
              <input 
                type="url" 
                value={backdropUrl}
                onChange={(e) => setBackdropUrl(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none"
                placeholder="https://..."
              />
            </div>
          </div>

           {/* Rating */}
           <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">التقييم (0-10)</label>
              <input 
                type="number" 
                max="10"
                min="0"
                step="0.1"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full bg-slate-900 border border-slate-700 rounded p-3 text-white focus:border-red-500 focus:outline-none"
              />
            </div>

          {/* Servers */}
          <div className="space-y-4 border-t border-slate-700 pt-6">
            <div className="flex justify-between items-center">
                <label className="text-lg font-bold text-white">سيرفرات المشاهدة</label>
                <button type="button" onClick={addServerField} className="text-sm text-red-500 hover:text-red-400 font-bold flex items-center gap-1">
                    <Plus className="w-4 h-4" /> إضافة سيرفر
                </button>
            </div>
            
            {servers.map((server, index) => (
              <div key={server.id} className="flex gap-4 items-start bg-slate-900/50 p-3 rounded border border-slate-700">
                <div className="flex-1 space-y-2">
                    <input 
                        type="text" 
                        placeholder="اسم السيرفر (مثال: 1080p)"
                        value={server.name}
                        onChange={(e) => updateServer(server.id, 'name', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white text-sm"
                    />
                    <input 
                        type="url" 
                        placeholder="رابط التضمين (Embed URL)"
                        value={server.url}
                        onChange={(e) => updateServer(server.id, 'url', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 rounded p-2 text-white text-sm font-mono"
                    />
                </div>
                {servers.length > 1 && (
                    <button type="button" onClick={() => removeServerField(server.id)} className="mt-2 text-slate-500 hover:text-red-500">
                        <Trash className="w-5 h-5" />
                    </button>
                )}
              </div>
            ))}
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white py-4 rounded-lg font-bold text-lg shadow-lg transform active:scale-95 transition-all flex items-center justify-center gap-2"
          >
            {loading ? 'جاري الحفظ...' : (
                <>
                    <Save className="w-5 h-5" />
                    نشر المحتوى
                </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Admin;
