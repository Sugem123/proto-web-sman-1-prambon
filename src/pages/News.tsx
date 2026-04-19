import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Calendar, User, Tag, ArrowRight, Newspaper } from 'lucide-react';
import { cn } from '../lib/utils';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedNews, setSelectedNews] = useState<any>(null);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => setNews(data));
  }, []);

  const filteredNews = news.filter((item: any) => 
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="mb-24">
      <header className="bg-primary pt-12 pb-32 text-white text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-gold rounded-full opacity-10 -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-light rounded-full opacity-20 translate-x-1/3 translate-y-1/3 blur-3xl" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold mb-6">Berita & Informasi</h1>
          <p className="text-white/60 mb-12 max-w-xl mx-auto">Update terbaru mengenai kegiatan, prestasi, dan pengumuman resmi SMAN 1 Prambon.</p>
          
          <div className="max-w-2xl mx-auto relative group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Cari berita atau kategori..."
              className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-8 text-white placeholder-white/30 focus:outline-none focus:bg-white/15 focus:border-gold transition-all backdrop-blur-md"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!selectedNews ? (
          <div className="-mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-20">
            {filteredNews.map((item: any, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-2xl overflow-hidden shadow-xl border border-primary/5 hover:border-gold transition-all group flex flex-col"
                onClick={() => setSelectedNews(item)}
              >
                <div className="h-56 relative overflow-hidden">
                   <img 
                    src={item.image || `https://picsum.photos/seed/news${i}/800/600`} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                   />
                   <div className="absolute top-4 left-4">
                     <span className="bg-primary/95 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-full backdrop-blur-sm">
                       {item.category}
                     </span>
                   </div>
                </div>
                <div className="p-8 flex-grow flex flex-col">
                  <div className="flex items-center text-xs text-primary/40 mb-4 font-semibold tracking-wider">
                    <Calendar className="w-3.5 h-3.5 mr-2" />
                    {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-4 leading-snug group-hover:text-gold transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-primary/60 text-sm line-clamp-3 mb-6 leading-relaxed flex-grow">
                    {item.content.replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                  </div>
                  <button className="text-primary font-bold text-sm inline-flex items-center group-hover:translate-x-1 transition-transform">
                    Baca Selengkapnya <ArrowRight className="ml-2 w-4 h-4 text-gold" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="-mt-16 bg-white rounded-3xl overflow-hidden shadow-2xl border border-primary/5 relative z-20"
          >
            <div className="p-4 bg-academic-bg border-b">
              <button 
                onClick={() => setSelectedNews(null)}
                className="text-primary/40 hover:text-primary flex items-center text-sm font-bold transition-colors"
              >
                <ArrowRight className="w-4 h-4 rotate-180 mr-2" /> Kembali ke Daftar Berita
              </button>
            </div>
            
            <div className="max-w-4xl mx-auto py-16 px-8">
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">{selectedNews.category}</span>
              <h1 className="text-4xl md:text-5xl font-bold text-primary mb-8 leading-tight">{selectedNews.title}</h1>
              
              <div className="flex items-center space-x-8 mb-12 text-sm text-primary/40 font-medium">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(selectedNews.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <div className="flex items-center">
                   <User className="w-4 h-4 mr-2" /> Administrator
                </div>
              </div>

              <img 
                src={selectedNews.image || 'https://picsum.photos/seed/news/1200/600'} 
                alt={selectedNews.title}
                className="w-full rounded-2xl mb-12 shadow-lg"
                referrerPolicy="no-referrer"
              />

              <div className="prose prose-lg max-w-none text-primary/70 leading-[1.8] italic font-light text-xl mb-12">
                Konten berita yang telah dipublikasikan untuk komunitas SMAN 1 Prambon.
              </div>

              <div className="text-primary/80 leading-[1.8] whitespace-pre-wrap">
                {selectedNews.content}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default NewsPage;
