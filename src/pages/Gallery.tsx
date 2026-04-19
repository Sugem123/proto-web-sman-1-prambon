import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Maximize2, X, Filter } from 'lucide-react';
import { cn } from '../lib/utils';

const GalleryPage = () => {
  const [items, setItems] = useState([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/gallery')
      .then(res => res.json())
      .then(data => setItems(data));
  }, []);

  return (
    <div className="mb-24">
      <header className="bg-primary py-16 text-white text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-5xl font-bold mb-6">Galeri Kegiatan</h1>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">Dokumentasi momen berharga dan aktivitas pembelajaran di SMAN 1 Prambon.</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {items.map((item: any, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="relative group aspect-square rounded-2xl overflow-hidden shadow-xl border border-white cursor-pointer"
              onClick={() => setSelectedImage(item.image)}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-primary/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                 <Maximize2 className="text-gold w-8 h-8 mb-3" />
                 <span className="text-white font-bold text-sm tracking-widest uppercase">{item.title}</span>
              </div>
            </motion.div>
          ))}
          
          {items.length === 0 && (
            <div className="col-span-full py-24 text-center text-primary/30">
              <ImageIcon className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="font-medium italic">Belum ada foto yang diunggah ke galeri.</p>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-primary/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-gold transition-colors">
              <X className="w-10 h-10" />
            </button>
            <motion.img 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              src={selectedImage} 
              className="max-w-full max-h-full rounded-2xl shadow-2xl border-4 border-white/10"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default GalleryPage;
