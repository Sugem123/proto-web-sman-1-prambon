import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, CheckCircle2 } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    setSending(false);
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="mb-24">
      <header className="bg-primary py-16 text-white text-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-6">Hubungi Kami</h1>
          <p className="text-white/60 max-w-xl mx-auto">Ada pertanyaan atau butuh bantuan lebih lanjut? Kami siap mendengarkan aspirasi Anda.</p>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-primary/5 border border-primary/5 flex items-start space-x-6">
               <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                  <MapPin className="text-primary w-6 h-6" />
               </div>
               <div>
                  <h4 className="font-bold text-primary mb-2">Alamat Sekolah</h4>
                  <p className="text-sm text-primary/60 leading-relaxed">Jl. Raya Prambon No. 1, Kec. Prambon, Kab. Nganjuk, Jawa Timur</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-primary/5 border border-primary/5 flex items-start space-x-6">
               <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Phone className="text-primary w-6 h-6" />
               </div>
               <div>
                  <h4 className="font-bold text-primary mb-2">Telepon</h4>
                  <p className="text-sm text-primary/60">(0358) 123456</p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl shadow-primary/5 border border-primary/5 flex items-start space-x-6">
               <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center shrink-0">
                  <Mail className="text-primary w-6 h-6" />
               </div>
               <div>
                  <h4 className="font-bold text-primary mb-2">Email Resmi</h4>
                  <p className="text-sm text-primary/60">info@sman1prambon.sch.id</p>
               </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl shadow-2xl p-10 md:p-16 relative overflow-hidden">
               {sent ? (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }} 
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center py-20"
                 >
                    <CheckCircle2 className="w-20 h-20 text-gold mx-auto mb-8" />
                    <h3 className="text-3xl font-bold text-primary mb-4">Pesan Terkirim!</h3>
                    <p className="text-primary/60 max-w-sm mx-auto mb-8">Terima kasih telah menghubungi kami. Tim kami akan segera menindaklanjuti pesan Anda.</p>
                    <button 
                      onClick={() => setSent(false)}
                      className="text-primary font-bold hover:text-gold underline underline-offset-8"
                    >
                      Kirim pesan lagi
                    </button>
                 </motion.div>
               ) : (
                 <>
                   <h2 className="text-3xl font-bold text-primary mb-8">Kirim Aspirasi</h2>
                   <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block">Nama Lengkap</label>
                          <input 
                            required
                            type="text" 
                            className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block">Alamat Email</label>
                          <input 
                            required
                            type="email" 
                            className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                         <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block">Pesan atau Pertanyaan</label>
                         <textarea 
                           required
                           rows={6}
                           className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all resize-none"
                           value={formData.message}
                           onChange={(e) => setFormData({...formData, message: e.target.value})}
                         />
                      </div>
                      <button 
                        disabled={sending}
                        type="submit" 
                        className="w-full bg-primary hover:bg-primary-light text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center group"
                      >
                        {sending ? 'Mengirim...' : 'Kirim Pesan Sekarang'}
                        {!sending && <Send className="ml-3 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                      </button>
                   </form>
                 </>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
