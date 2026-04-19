import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, Facebook, Instagram, Twitter, 
  ChevronRight, Users, GraduationCap, Building2, Trophy, ArrowRight
} from 'lucide-react';
import { cn } from './lib/utils';
import Home from './pages/Home';
import Profile from './pages/Profile';
import NewsPage from './pages/News';
import GalleryPage from './pages/Gallery';
import ContactPage from './pages/Contact';
import PPDBPage from './pages/PPDB';
import LiteracyCorner from './pages/LiteracyCorner';
import AdminDashboard from './admin/Dashboard';
import Login from './admin/Login';

const VisitorCounter = () => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    window.fetch('/api/visitor-count')
      .then(res => res.json())
      .then(data => setCount(data.count))
      .catch(() => {});
  }, []);
  return <span>{count.toLocaleString()} Pengunjung</span>;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/admin');

  if (isAdminPath) return null;

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Profil', path: '/profil' },
    { name: 'Berita', path: '/berita' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'Pojok Literasi', path: '/literasi' },
    { name: 'PPDB', path: '/ppdb' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <nav className="fixed w-full z-50 transition-all duration-300 glass border-none shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center p-1">
                 <Building2 className="text-gold w-6 h-6" />
              </div>
              <div>
                <span className="text-primary font-bold text-xl block leading-none">SMAN 1 PRAMBON</span>
                <span className="text-gold font-medium text-[10px] tracking-widest uppercase">Academic Excellence</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-gold",
                  location.pathname === link.path ? "text-gold" : "text-primary/70"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/admin" className="text-primary/30 hover:text-primary transition-colors">
              <Users className="w-4 h-4" />
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-primary p-2">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-primary hover:bg-academic-bg"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  const location = useLocation();
  if (location.pathname.startsWith('/admin')) return null;

  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center p-1">
                 <Building2 className="text-gold w-6 h-6" />
              </div>
              <span className="text-white font-bold text-xl block leading-none">SMAN 1 PRAMBON</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Mewujudkan insan yang bertaqwa, cerdas, terampil, dan mandiri berwawasan lingkungan.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-5 h-5 cursor-pointer hover:text-gold transition-colors" />
              <Instagram className="w-5 h-5 cursor-pointer hover:text-gold transition-colors" />
              <Twitter className="w-5 h-5 cursor-pointer hover:text-gold transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-6 text-sm uppercase tracking-widest">Tautan Cepat</h4>
            <ul className="space-y-3 text-white/70 text-sm">
              <li><Link to="/profil" className="hover:text-white transition-colors">Profil Sekolah</Link></li>
              <li><Link to="/berita" className="hover:text-white transition-colors">Berita & Informasi</Link></li>
              <li><Link to="/galeri" className="hover:text-white transition-colors">Galeri Kegiatan</Link></li>
              <li><Link to="/kontak" className="hover:text-white transition-colors">Hubungi Kami</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-6 text-sm uppercase tracking-widest">Kontak Kami</h4>
            <ul className="space-y-4 text-white/70 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-gold mr-3 shrink-0" />
                <span>Jl. Raya Prambon No. 1, Kec. Prambon, Kab. Nganjuk</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 text-gold mr-4" />
                <span>(0358) 123456</span>
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 text-gold mr-4" />
                <span>info@sman1prambon.sch.id</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-gold font-bold mb-6 text-sm uppercase tracking-widest">Peta Lokasi</h4>
            <div className="w-full h-40 bg-white/5 rounded-lg overflow-hidden border border-white/10">
               {/* Embed Placeholder */}
               <div className="w-full h-full flex items-center justify-center text-xs text-white/30 italic px-4 text-center">
                 Google Maps API Integration
               </div>
            </div>
          </div>
        </div>

            <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-white/40">
          <p>© 2026 SMAN 1 Prambon. All rights reserved.</p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0 uppercase tracking-widest">
            <div className="flex items-center bg-white/5 px-3 py-1 rounded-full">
               <Users className="w-3 h-3 mr-2 text-gold" />
               <VisitorCounter />
            </div>
            <span>Kebijakan Privasi</span>
            <span>Syarat & Ketentuan</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans">
        <Navbar />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/profil" element={<Profile />} />
            <Route path="/berita" element={<NewsPage />} />
            <Route path="/galeri" element={<GalleryPage />} />
            <Route path="/ppdb" element={<PPDBPage />} />
            <Route path="/literasi" element={<LiteracyCorner />} />
            <Route path="/kontak" element={<ContactPage />} />
            <Route path="/admin" element={<Login />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
