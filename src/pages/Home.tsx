import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Award, BookOpen, GraduationCap, Users, 
  Calendar, CheckCircle2, ChevronRight, PlayCircle, Building2, Trophy
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

const Home = () => {
  const [settings, setSettings] = useState<any>({});
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/settings').then(res => res.json()),
      fetch('/api/news').then(res => res.json())
    ]).then(([settingsData, newsData]) => {
      setSettings(settingsData);
      setNews(newsData.slice(0, 3));
      setLoading(false);
    });
  }, []);

  const stats = settings.school_stats ? JSON.parse(settings.school_stats) : { students: 0, teachers: 0, facilities: 0, alumni: 0 };

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center py-32">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/school/1920/1080" 
            alt="School Campus"
            className="w-full h-full object-cover brightness-[0.4]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/30" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-gold/20 text-gold-light text-xs font-bold uppercase tracking-widest mb-6 border border-gold/30 backdrop-blur-sm">
              Education for the Future
            </span>
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              {settings.hero_title || 'Membangun Karakter, Meraih Prestasi'}
            </h1>
            <p className="text-xl text-white/80 mb-10 leading-relaxed font-light">
              {settings.hero_subtitle || 'SMA Negeri 1 Prambon siap mencetak generasi unggul yang berintegritas dan kompetitif di era global.'}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/ppdb" className="bg-gold hover:bg-gold-light text-primary font-bold py-4 px-8 rounded-lg transition-all flex items-center justify-center group shadow-lg shadow-gold/20">
                Pendaftaran PPDB 2026
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/profil" className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-8 rounded-lg transition-all border border-white/20 flex items-center justify-center">
                Kenali Lebih Dekat
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Board */}
      <section className="relative z-20 -mt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl grid grid-cols-2 md:grid-cols-4 divide-x divide-academic-bg overflow-hidden border border-academic-bg">
          {[
            { label: 'Siswa Aktif', value: stats.students, icon: Users },
            { label: 'Tenaga Pendidik', value: stats.teachers, icon: BookOpen },
            { label: 'Fasilitas Unggulan', value: stats.facilities, icon: Building2 },
            { label: 'Alumni Sukses', value: stats.alumni, icon: GraduationCap }
          ].map((stat, i) => (
            <div key={i} className="p-8 text-center hover:bg-academic-bg/50 transition-colors group">
              <div className="w-12 h-12 bg-primary/5 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}+</div>
              <div className="text-xs text-primary/50 uppercase tracking-widest font-semibold">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Principal Welcome */}
      <section className="py-24 bg-academic-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative"
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={settings.principal_image || "https://picsum.photos/seed/principal/800/1000"} 
                  alt="Kepala Sekolah" 
                  className="w-full h-auto grayscale-[0.2]"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-gold rounded-full opacity-10 blur-3xl z-0" />
              <div className="absolute -top-8 -left-8 w-64 h-64 bg-primary rounded-full opacity-10 blur-3xl z-0" />
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Sambutan</span>
              <h2 className="text-4xl font-serif italic mb-8 text-primary leading-tight">
                "Mewujudkan Generasi Emas yang Berkarakter & Berprestasi"
              </h2>
              <p className="text-lg text-primary/70 mb-8 leading-relaxed italic whitespace-pre-line">
                {settings.principal_message || 'Selamat datang di website resmi SMAN 1 Prambon. Kami berkomitmen memberikan pendidikan terbaik untuk generasi bangsa.'}
              </p>
              <div className="mb-8">
                <h4 className="text-xl font-bold text-primary">{settings.principal_name || 'Drs. H. Imam Mujahid, M.Pd.'}</h4>
                <p className="text-gold font-medium">Kepala Sekolah SMAN 1 Prambon</p>
              </div>
              <Link to="/profil" className="inline-flex items-center text-primary font-bold hover:text-gold transition-colors">
                Selengkapnya tentang profil sekolah <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* News Highlight */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Pusat Informasi</span>
              <h2 className="text-5xl font-bold text-primary">Berita Terbaru</h2>
            </div>
            <Link to="/berita" className="hidden md:flex items-center text-primary/60 hover:text-primary transition-colors font-medium">
              Lihat Semua Berita <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {news.map((item: any, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-64 rounded-2xl overflow-hidden mb-6 shadow-md shadow-black/5">
                  <img 
                    src={item.image || `https://picsum.photos/seed/news${i}/600/400`} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-primary/95 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full backdrop-blur-sm">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="flex items-center text-xs text-primary/40 mb-3 font-medium tracking-wider">
                  <Calendar className="w-3.5 h-3.5 mr-2" />
                  {new Date(item.created_at).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-gold transition-colors leading-snug">
                  {item.title}
                </h3>
                <p className="text-primary/60 text-sm line-clamp-2 leading-relaxed">
                  {item.content.replace(/<[^>]*>?/gm, '').substring(0, 120)}...
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 md:hidden">
            <Link to="/berita" className="flex items-center justify-center w-full py-4 border-2 border-primary/10 rounded-xl text-primary font-bold">
              Lihat Semua Berita
            </Link>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <section className="py-24 school-gradient text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
          <svg viewBox="0 0 100 100" className="w-full h-full text-white fill-current">
            <circle cx="100" cy="0" r="80" />
            <circle cx="100" cy="0" r="60" />
            <circle cx="100" cy="0" r="40" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="text-gold-light font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Program Unggulan</span>
            <h2 className="text-5xl font-bold mb-6">Mencapai Puncak Karakter & Prestasi</h2>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Kami menawarkan berbagai program pengembangan bakat dan minat yang terintegrasi dengan kurikulum nasional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { title: 'Digital Learning', desc: 'Pembelajaran berbasis teknologi dan digitalisasi kurikulum.', icon: Building2 },
              { title: 'Character Building', desc: 'Pengembangan akhlak mulia dan kedisiplinan siswa.', icon: Award },
              { title: 'Extra Activities', desc: '20+ pilihan ekstrakurikuler untuk bakat dan minat.', icon: Trophy },
              { title: 'Scholarship Focus', desc: 'Bimbingan intensif untuk seleksi masuk PTN.', icon: GraduationCap }
            ].map((program, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -10 }}
                className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm"
              >
                <div className="w-14 h-14 bg-gold rounded-full flex items-center justify-center mb-6 shadow-lg shadow-gold/20">
                  <program.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{program.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{program.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
