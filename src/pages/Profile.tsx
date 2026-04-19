import { motion } from 'motion/react';
import { Target, Shield, Users, Clock, History, Award } from 'lucide-react';

const Profile = () => {
  return (
    <div>
      {/* Hero Header */}
      <section className="bg-primary py-16 text-white relative">
         <div className="absolute inset-0 opacity-10 overflow-hidden">
            <div className="w-full h-full bg-[radial-gradient(circle_at_2px_2px,_#fff_1px,_transparent_0)] bg-[size:40px_40px]" />
         </div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Profil Sekolah</h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg">Mengenal lebih dekat sejarah, visi, misi, dan nilai-nilai luhur SMAN 1 Prambon.</p>
         </div>
      </section>

      {/* History */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-gold font-bold uppercase tracking-[0.3em] text-xs mb-4 block">Sejak 1980</span>
                <h2 className="text-4xl font-bold text-primary mb-8">Sejarah Singkat</h2>
                <div className="space-y-6 text-primary/70 leading-relaxed">
                  <p>
                    SMA Negeri 1 Prambon didirikan pada tahun 1980 sebagai jawaban atas kebutuhan masyarakat Kabupaten Nganjuk, khususnya wilayah Prambon dan sekitarnya, akan pendidikan menengah atas yang berkualitas.
                  </p>
                  <p>
                    Seiring berjalannya waktu, sekolah ini terus berkembang baik dari segi infrastruktur maupun kualitas akademik. Dengan ribuan alumni yang tersebar di berbagai instansi pemerintah maupun swasta, SMAN 1 Prambon telah membuktikan diri sebagai salah satu sekolah unggulan.
                  </p>
                </div>
              </div>
              <div className="relative">
                 <img 
                    src="https://picsum.photos/seed/history/800/600" 
                    alt="School History" 
                    className="rounded-2xl shadow-2xl grayscale"
                    referrerPolicy="no-referrer"
                 />
                 <div className="absolute -bottom-6 -left-6 bg-gold p-8 rounded-2xl shadow-xl">
                    <History className="text-primary w-12 h-12" />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-24 bg-academic-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-primary mb-4">Visi & Misi</h2>
              <div className="w-24 h-1 bg-gold mx-auto" />
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="bg-white p-12 rounded-3xl shadow-xl border border-primary/5 shadow-primary/5"
              >
                <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mb-8">
                  <Target className="text-gold w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold italic mb-6">Visi Sekolah</h3>
                <p className="text-xl text-primary/70 leading-relaxed font-light italic">
                  "Terwujudnya sekolah berprestasi, berkarakter, berbudaya lingkungan berdasarkan Imtaq dan Iptek."
                </p>
              </motion.div>

              <div className="space-y-6">
                {[
                  "Meningkatkan mutu pendidikan yang berorientasi pada prestasi akademik dan non-akademik.",
                  "Membentuk karakter siswa yang religius, jujur, disiplin, dan bertanggung jawab.",
                  "Menumbuhkan kesadaran dan kepedulian terhadap kelestarian lingkungan hidup.",
                  "Mengembangkan penguasaan ilmu pengetahuan dan teknologi informasi.",
                  "Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan."
                ].map((misi, i) => (
                  <div key={i} className="flex items-start bg-white/50 p-6 rounded-2xl border border-white group hover:bg-white transition-all shadow-sm">
                    <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center text-gold font-bold mr-4 shrink-0 group-hover:bg-gold group-hover:text-primary transition-colors">
                      {i + 1}
                    </div>
                    <p className="text-primary/80 font-medium">{misi}</p>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h2 className="text-4xl font-bold mb-16">Nilai Dasar Sekolah</h2>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { label: 'Religius', icon: Shield },
                { label: 'Integritas', icon: Award },
                { label: 'Kolaboratif', icon: Users },
                { label: 'Inovatif', icon: Clock }
              ].map((val, i) => (
                <div key={i}>
                  <div className="w-20 h-20 bg-white/10 rounded-3xl flex items-center justify-center mx-auto mb-6 hover:bg-gold transition-colors group">
                    <val.icon className="w-8 h-8 text-gold group-hover:text-primary transition-colors" />
                  </div>
                  <h4 className="text-xl font-bold">{val.label}</h4>
                </div>
              ))}
           </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
