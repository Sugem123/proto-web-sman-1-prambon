import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, Feather, PenTool, FileText, Send, 
  Plus, CheckCircle2, Search, Filter, History, User, Calendar
} from 'lucide-react';
import { cn, formatDate } from '../lib/utils';

const CATEGORIES = ['Puisi', 'Cerpen', 'Esai', 'Karya Ilmiah', 'Pantun', 'Artikel'];

const LiteracyCorner = () => {
  const [works, setWorks] = useState([]);
  const [activeTab, setActiveTab] = useState('All');
  const [search, setSearch] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Puisi',
    content: '',
    image: ''
  });

  useEffect(() => {
    fetchWorks();
  }, []);

  const fetchWorks = async () => {
    try {
      const res = await fetch('/api/literacy');
      const data = await res.json();
      setWorks(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormLoading(true);
    try {
      const res = await fetch('/api/literacy/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormSuccess(true);
        setFormData({ title: '', author: '', category: 'Puisi', content: '', image: '' });
        setTimeout(() => {
          setFormSuccess(false);
          setShowSubmitModal(false);
        }, 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  const filteredWorks = works.filter((work: any) => {
    const matchesSearch = work.title.toLowerCase().includes(search.toLowerCase()) || 
                          work.author.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeTab === 'All' || work.category === activeTab;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-10 mb-24">
      {/* Hero Header */}
      <section className="bg-primary pt-24 pb-32 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <svg viewBox="0 0 100 100" className="w-full h-full fill-current text-white">
             <text x="5" y="15" fontSize="2" opacity="0.3">Literacy</text>
             <text x="50" y="45" fontSize="2" opacity="0.3">Expression</text>
             <text x="20" y="80" fontSize="2" opacity="0.3">Inspiration</text>
           </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block"
          >
            Pojok Literasi
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold mb-8 italic font-serif"
          >
            Goresan Pena Warga Sekolah
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 max-w-2xl mx-auto text-lg mb-12"
          >
            Wadah ekspresi, kreativitas, dan imajinasi bagi seluruh siswa, guru, dan staff SMAN 1 Prambon.
          </motion.p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <div className="relative w-full max-w-md group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-white/30 group-focus-within:text-gold transition-colors" />
                <input 
                  type="text" 
                  placeholder="Cari karya atau penulis..."
                  className="w-full bg-white/10 border border-white/20 rounded-2xl py-5 pl-16 pr-8 text-white placeholder-white/30 focus:outline-none focus:bg-white/15 focus:border-gold transition-all backdrop-blur-md"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
             </div>
             <button 
                onClick={() => setShowSubmitModal(true)}
                className="bg-gold hover:bg-gold-light text-primary font-bold px-8 py-5 rounded-2xl transition-all flex items-center shadow-xl shadow-gold/20"
             >
                <Plus className="w-5 h-5 mr-3" /> Publikasikan Karya Anda
             </button>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
         <div className="bg-white rounded-2xl shadow-xl p-2 flex overflow-x-auto no-scrollbar scroll-smooth">
            <button 
              onClick={() => setActiveTab('All')}
              className={cn(
                "px-8 py-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                activeTab === 'All' ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-primary/40 hover:text-primary"
              )}
            >
              Semua Karya
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={cn(
                  "px-8 py-4 rounded-xl text-sm font-bold transition-all whitespace-nowrap",
                  activeTab === cat ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-primary/40 hover:text-primary"
                )}
              >
                {cat}
              </button>
            ))}
         </div>
      </div>

      {/* Content Grid */}
      <section className="py-24">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {filteredWorks.map((work: any, i) => (
                 <motion.div 
                   key={work.id}
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.05 }}
                   className="bg-white rounded-3xl overflow-hidden shadow-xl border border-primary/5 hover:border-gold transition-all group flex flex-col h-full"
                 >
                    <div className="p-8 flex flex-col h-full">
                       <span className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4 bg-gold/10 px-3 py-1 rounded-full w-fit">
                          {work.category}
                       </span>
                       <h3 className="text-2xl font-serif italic font-bold text-primary mb-4 group-hover:text-gold transition-colors leading-tight">
                          {work.title}
                       </h3>
                       <p className="text-primary/60 text-sm italic mb-8 flex-grow leading-relaxed">
                          "{work.content.substring(0, 150)}..."
                       </p>
                       <div className="flex items-center justify-between border-t border-primary/5 pt-6 mt-auto">
                          <div className="flex items-center">
                             <div className="w-10 h-10 bg-academic-bg rounded-lg flex items-center justify-center mr-4">
                                <User className="w-5 h-5 text-primary/30" />
                             </div>
                             <div>
                                <h4 className="text-sm font-bold text-primary">{work.author}</h4>
                                <p className="text-[10px] text-primary/40 uppercase tracking-widest leading-none mt-1">Penulis</p>
                             </div>
                          </div>
                          <div className="text-[10px] text-primary/30 flex items-center font-bold uppercase tracking-widest">
                             <Calendar className="w-3 h-3 mr-1" />
                             {formatDate(work.created_at)}
                          </div>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </div>

            {filteredWorks.length === 0 && (
               <div className="text-center py-32 bg-academic-bg rounded-[3rem] border border-primary/5">
                 <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary/5">
                    <Feather className="w-10 h-10 text-primary/20" />
                 </div>
                 <h3 className="text-2xl font-bold text-primary mb-2">Belum ada karya ditemukan</h3>
                 <p className="text-primary/40 max-w-sm mx-auto">Mungkin karya dalam kategori ini belum dipublikasikan atau sedang dalam proses review.</p>
               </div>
            )}
         </div>
      </section>

      {/* Submission Modal */}
      <AnimatePresence>
        {showSubmitModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-primary/95 backdrop-blur-xl"
              onClick={() => setShowSubmitModal(false)}
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl relative z-10 overflow-hidden"
            >
              <div className="p-8 sm:p-12">
                {formSuccess ? (
                  <div className="text-center py-12">
                    <CheckCircle2 className="w-20 h-20 text-gold mx-auto mb-8 animate-bounce" />
                    <h3 className="text-3xl font-bold text-primary mb-4">Karya Terkirim!</h3>
                    <p className="text-primary/60 max-w-sm mx-auto">Karya Anda telah masuk ke antrean kurasi admin. Jika disetujui, karya Anda akan muncul di pojok literasi.</p>
                  </div>
                ) : (
                  <>
                    <h3 className="text-3xl font-bold text-primary mb-2">Kirim Karya Sastra</h3>
                    <p className="text-primary/40 text-sm mb-10 font-medium">Bagi inspirasi dan kreativitas Anda kepada seluruh warga sekolah.</p>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Judul Karya</label>
                             <input 
                              required
                              type="text" 
                              className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all"
                              value={formData.title}
                              onChange={(e) => setFormData({...formData, title: e.target.value})}
                             />
                          </div>
                          <div className="space-y-2">
                             <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Nama Penulis</label>
                             <input 
                              required
                              type="text" 
                              className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all"
                              placeholder="Contoh: Budi Santoso (X MIPA 1)"
                              value={formData.author}
                              onChange={(e) => setFormData({...formData, author: e.target.value})}
                             />
                          </div>
                       </div>
                       
                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Kategori Karya</label>
                          <select 
                            className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all"
                            value={formData.category}
                            onChange={(e) => setFormData({...formData, category: e.target.value})}
                          >
                             {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                          </select>
                       </div>

                       <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Isi Karya (Teks)</label>
                          <textarea 
                            required
                            rows={6}
                            className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all resize-none"
                            placeholder="Tuliskan isi karya Anda di sini..."
                            value={formData.content}
                            onChange={(e) => setFormData({...formData, content: e.target.value})}
                          />
                       </div>

                       <button 
                        disabled={formLoading}
                        type="submit" 
                        className="w-full bg-primary hover:bg-gold hover:text-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/10 transition-all flex items-center justify-center group"
                       >
                         {formLoading ? 'Mengirim...' : 'Kirim Karya Sekarang'}
                         {!formLoading && <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                       </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LiteracyCorner;
