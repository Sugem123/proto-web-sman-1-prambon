import { motion } from 'motion/react';
import { 
  FileText, CheckCircle, Info, ArrowRight,
  Download, Calendar, HelpCircle
} from 'lucide-react';

const PPDBPage = () => {
  return (
    <div>
      {/* Hero Header */}
      <section className="bg-primary py-16 text-white relative overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            <span className="inline-block px-4 py-1 rounded-full bg-gold/20 text-gold-light text-[10px] font-bold uppercase tracking-widest mb-6 border border-gold/30">
              Penerimaan Peserta Didik Baru 2026/2027
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Mulai Masa Depanmu Di Sini</h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg leading-relaxed">
              Bergabunglah bersama keluarga besar SMAN 1 Prambon. Sekolah juara dengan fasilitas lengkap dan ekosistem belajar yang modern.
            </p>
         </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2">
                 <h2 className="text-3xl font-bold text-primary mb-8 border-l-4 border-gold pl-6">Informasi Pendaftaran</h2>
                 
                 <div className="space-y-12">
                    <div>
                       <h3 className="text-xl font-bold mb-6 flex items-center">
                          <Calendar className="w-6 h-6 text-gold mr-3" /> Jadwal Kegiatan
                       </h3>
                       <div className="space-y-4">
                          {[
                            { step: 'Tahap 1 (Prestasi & Perpindahan)', date: 'Juli 2026 - Pekan Pertama' },
                            { step: 'Tahap 2 (Afirmasi)', date: 'Juli 2026 - Pekan Kedua' },
                            { step: 'Tahap 3 (Zonasi)', date: 'Juli 2026 - Pekan Terakhir' },
                          ].map((item, i) => (
                            <div key={i} className="flex justify-between items-center bg-academic-bg p-6 rounded-2xl border border-primary/5">
                               <span className="font-bold text-primary">{item.step}</span>
                               <span className="text-gold font-bold">{item.date}</span>
                            </div>
                          ))}
                       </div>
                    </div>

                    <div>
                       <h3 className="text-xl font-bold mb-6 flex items-center">
                          <FileText className="w-6 h-6 text-gold mr-3" /> Persyaratan Dokumen
                       </h3>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {[
                            "Ijazah SMP / Surat Keterangan Lulus",
                            "Akta Kelahiran (Asli & Fotocopy)",
                            "Kartu Keluarga (Diterbitkan min. 1 tahun)",
                            "Pas Foto 3x4 (4 lembar)",
                            "Rapor Semester 1-5",
                            "Sertifikat Prestasi (Opsional)"
                          ].map((req, i) => (
                            <div key={i} className="flex items-center space-x-3 p-4 bg-white border rounded-xl shadow-sm">
                               <CheckCircle className="w-5 h-5 text-gold shrink-0" />
                               <span className="text-sm font-medium text-primary/70">{req}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                 </div>
              </div>

              <div className="space-y-8">
                 <div className="bg-primary rounded-3xl p-8 text-white shadow-2xl">
                    <h4 className="text-xl font-bold mb-4">Butuh Bantuan?</h4>
                    <p className="text-white/70 text-sm mb-8 leading-relaxed">
                       Tim PPDB kami siap membantu proses pendaftaran Anda.
                    </p>
                    <div className="space-y-4 mb-8">
                       <button className="w-full bg-gold hover:bg-gold-light text-primary font-bold py-4 rounded-xl transition-all">
                          Daftar Online Sekarang
                       </button>
                       <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center">
                          <Download className="w-5 h-5 mr-3" /> Unduh Panduan
                       </button>
                    </div>
                    <div className="border-t border-white/10 pt-6">
                       <span className="text-white/40 text-[10px] uppercase font-bold tracking-widest block mb-1">WhatsApp CS</span>
                       <span className="text-gold text-lg font-bold">0812-3456-7890</span>
                    </div>
                 </div>

                 <div className="bg-academic-bg rounded-3xl p-8 border border-primary/5">
                    <div className="flex items-center mb-6">
                       <HelpCircle className="w-6 h-6 text-primary mr-3" />
                       <h4 className="text-lg font-bold text-primary">FAQ PPDB</h4>
                    </div>
                    <div className="space-y-4">
                       {[
                         "Apa itu jalur zonasi?",
                         "Bagaimana cara verifikasi rapor?",
                         "Apakah ada biaya pendaftaran?"
                       ].map((q, i) => (
                         <div key={i} className="group border-b border-primary/5 pb-4 cursor-pointer">
                            <div className="flex justify-between items-center text-sm font-bold text-primary group-hover:text-gold">
                               {q} <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                            </div>
                         </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default PPDBPage;
