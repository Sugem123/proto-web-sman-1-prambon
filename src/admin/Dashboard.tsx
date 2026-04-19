import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  BarChart3, Newspaper, Users, Image as ImageIcon, Settings, 
  LogOut, Plus, Trash2, Save, Upload, MessageSquare, Phone,
  Feather, Check, X as XIcon, AlertCircle
} from 'lucide-react';
import { cn } from '../lib/utils';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState<any>({ news: 0, staff: 0, submissions: 0, literacy: 0, pendingLiteracy: 0 });
  const [news, setNews] = useState([]);
  const [staff, setStaff] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [literacy, setLiteracy] = useState([]);
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);
  
  const navigate = useNavigate();
  const token = localStorage.getItem('admin_token');

  useEffect(() => {
    if (!token) {
      navigate('/admin');
      return;
    }
    fetchData();
  }, [token]);

  const fetchData = async () => {
    setLoading(true);
    const headers = { 'Authorization': `Bearer ${token}` };
    
    try {
      const [statsRes, newsRes, staffRes, gallRes, subRes, settRes, litRes] = await Promise.all([
        fetch('/api/stats', { headers }).then(r => r.json()),
        fetch('/api/news').then(r => r.json()),
        fetch('/api/staff').then(r => r.json()),
        fetch('/api/gallery').then(r => r.json()),
        fetch('/api/contact-submissions', { headers }).then(r => r.json()),
        fetch('/api/settings').then(r => r.json()),
        fetch('/api/literacy/admin', { headers }).then(r => r.json()),
      ]);

      setStats(statsRes);
      setNews(newsRes);
      setStaff(staffRes);
      setGallery(gallRes);
      setSubmissions(subRes);
      setSettings(settRes);
      setLiteracy(litRes);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin');
  };

  const tabs = [
    { id: 'overview', name: 'Ringkasan', icon: BarChart3 },
    { id: 'news', name: 'Berita', icon: Newspaper },
    { id: 'staff', name: 'Guru & Staff', icon: Users },
    { id: 'gallery', name: 'Galeri', icon: ImageIcon },
    { id: 'submissions', name: 'Pesan Masuk', icon: MessageSquare },
    { id: 'literacy', name: 'Pojok Literasi', icon: Feather },
    { id: 'settings', name: 'Pengaturan', icon: Settings },
  ];

  const handleReviewLiteracy = async (id: number, status: string) => {
    const headers = { 
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    };
    await fetch('/api/literacy/review', {
      method: 'POST',
      headers,
      body: JSON.stringify({ id, status })
    });
    fetchData();
  };

  const handleDeleteLiteracy = async (id: number) => {
    if (!confirm('Hapus karya ini?')) return;
    const headers = { 'Authorization': `Bearer ${token}` };
    await fetch(`/api/literacy/${id}`, { method: 'DELETE', headers });
    fetchData();
  };

  const handleSaveSettings = async () => {
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(settings)
      });
      if (res.ok) alert('Pengaturan berhasil disimpan');
    } catch (err) {
      console.error(err);
    }
  };

  const handlePrincipalImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` },
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setSettings({ ...settings, principal_image: data.url });
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return (
    <div className="min-h-screen bg-academic-bg flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-gold"></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-academic-bg flex">
      {/* Sidebar */}
      <aside className="w-80 bg-primary text-white flex flex-col p-8 fixed h-full">
        <div className="flex items-center space-x-3 mb-16">
          <div className="w-10 h-10 bg-gold rounded-xl flex items-center justify-center">
            <Settings className="text-primary w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold tracking-tight">Admin Console</h2>
        </div>

        <nav className="flex-grow space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "w-full flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all text-sm font-bold",
                activeTab === tab.id 
                  ? "bg-gold text-primary shadow-xl shadow-gold/10" 
                  : "text-white/40 hover:text-white hover:bg-white/5"
              )}
            >
              <tab.icon className="w-5 h-5 font-bold" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>

        <button 
          onClick={handleLogout}
          className="mt-auto flex items-center space-x-4 px-6 py-4 rounded-2xl text-white/40 hover:text-red-400 hover:bg-red-400/10 transition-all text-sm font-bold"
        >
          <LogOut className="w-5 h-5" />
          <span>Keluar Sesi</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="ml-80 flex-grow p-12">
        <header className="flex justify-between items-center mb-12">
           <div>
             <h1 className="text-3xl font-bold text-primary mb-2">
               {tabs.find(t => t.id === activeTab)?.name}
             </h1>
             <p className="text-primary/40 text-sm font-medium">Pengelolaan konten website SMAN 1 Prambon</p>
           </div>
           <div className="flex items-center space-x-4">
              <span className="text-xs font-bold text-primary/40 bg-white px-4 py-2 rounded-full border border-primary/5 uppercase tracking-widest">
                Administrator Mode
              </span>
           </div>
        </header>

        {activeTab === 'overview' && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-primary/5">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                      <Newspaper className="text-primary w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Total Info</span>
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stats.news}</div>
                  <div className="text-sm text-primary/30 font-medium">Berita & Pengumuman</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-primary/5">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                      <Users className="text-primary w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Database</span>
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stats.staff}</div>
                  <div className="text-sm text-primary/30 font-medium">Guru & Staff Sekolah</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-primary/5">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                      <MessageSquare className="text-primary w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Kontak</span>
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stats.submissions}</div>
                  <div className="text-sm text-primary/30 font-medium">Feedback & Aspirasi</div>
               </div>
               <div className="bg-white p-8 rounded-[2rem] shadow-xl border border-primary/5">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center">
                      <Feather className="text-primary w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gold uppercase tracking-widest">Karya Sastra</span>
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stats.literacy}</div>
                  <div className="text-sm text-primary/30 font-medium">{stats.pendingLiteracy} Menunggu Review</div>
               </div>
            </div>

            <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-primary/5">
               <h3 className="text-lg font-bold text-primary mb-8 underline decoration-gold decoration-4 underline-offset-8">Aktivitas Terakhir</h3>
               <div className="space-y-6">
                  {submissions.slice(0, 5).map((sub: any, i) => (
                    <div key={i} className="flex items-center justify-between py-4 border-b border-primary/5 last:border-0">
                       <div className="flex items-center space-x-6">
                          <div className="w-10 h-10 bg-academic-bg rounded-xl flex items-center justify-center text-primary font-bold">
                             {sub.name.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-primary text-sm">{sub.name}</h4>
                            <p className="text-xs text-primary/40">{sub.email}</p>
                          </div>
                       </div>
                       <div className="text-[10px] font-bold text-primary/20 uppercase tracking-widest">
                          Contact Form • {new Date(sub.created_at).toLocaleDateString()}
                       </div>
                    </div>
                  ))}
               </div>
            </div>
          </div>
        )}

        {activeTab === 'news' && (
          <div className="space-y-8">
            <div className="flex justify-end">
              <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold text-sm flex items-center transition-all hover:bg-gold hover:text-primary shadow-xl shadow-primary/10">
                <Plus className="w-5 h-5 mr-3" /> Buat Berita Baru
              </button>
            </div>
            <div className="bg-white rounded-[2rem] shadow-xl border border-primary/5 overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-academic-bg text-primary/40 uppercase text-[10px] font-bold tracking-widest">
                    <tr>
                      <th className="px-8 py-6">Judul Berita</th>
                      <th className="px-8 py-6">Kategori</th>
                      <th className="px-8 py-6">Tanggal</th>
                      <th className="px-8 py-6">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/5">
                    {news.map((item: any, i) => (
                      <tr key={i} className="hover:bg-academic-bg/50 transition-colors">
                        <td className="px-8 py-6 font-bold text-primary">{item.title}</td>
                        <td className="px-8 py-6">
                           <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">{item.category}</span>
                        </td>
                        <td className="px-8 py-6 text-sm text-primary/40">{new Date(item.created_at).toLocaleDateString()}</td>
                        <td className="px-8 py-6">
                          <div className="flex space-x-4">
                            <button className="p-2 text-primary/20 hover:text-gold transition-colors"><Settings className="w-5 h-5" /></button>
                            <button className="p-2 text-primary/20 hover:text-red-500 transition-colors"><Trash2 className="w-5 h-5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
          </div>
        )}

        {activeTab === 'literacy' && (
          <div className="space-y-8">
            <div className="bg-white rounded-[2rem] shadow-xl border border-primary/5 overflow-hidden">
               <table className="w-full text-left">
                  <thead className="bg-academic-bg text-primary/40 uppercase text-[10px] font-bold tracking-widest">
                    <tr>
                      <th className="px-8 py-6">Karya & Penulis</th>
                      <th className="px-8 py-6">Kategori</th>
                      <th className="px-8 py-6">Status</th>
                      <th className="px-8 py-6">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary/5">
                    {literacy.map((item: any, i) => (
                      <tr key={i} className="hover:bg-academic-bg/50 transition-colors">
                        <td className="px-8 py-6">
                           <h4 className="font-bold text-primary text-sm">{item.title}</h4>
                           <p className="text-xs text-primary/40">Oleh: {item.author}</p>
                        </td>
                        <td className="px-8 py-6">
                           <span className="px-3 py-1 bg-primary/5 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">{item.category}</span>
                        </td>
                        <td className="px-8 py-6">
                           <span className={cn(
                             "px-3 py-1 text-[10px] font-bold rounded-full uppercase tracking-widest",
                             item.status === 'approved' ? "bg-green-100 text-green-700" : 
                             item.status === 'pending' ? "bg-amber-100 text-amber-700" : "bg-red-100 text-red-700"
                           )}>
                             {item.status}
                           </span>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex space-x-2">
                            {item.status !== 'approved' && (
                              <button 
                                onClick={() => handleReviewLiteracy(item.id, 'approved')}
                                className="p-2 bg-green-50 text-green-700 rounded-xl hover:bg-green-100 transition-colors"
                                title="Approve"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            {item.status !== 'rejected' && (
                              <button 
                                onClick={() => handleReviewLiteracy(item.id, 'rejected')}
                                className="p-2 bg-red-50 text-red-700 rounded-xl hover:bg-red-100 transition-colors"
                                title="Reject"
                              >
                                <XIcon className="w-4 h-4" />
                              </button>
                            )}
                            <button 
                              onClick={() => handleDeleteLiteracy(item.id)}
                              className="p-2 text-primary/20 hover:text-red-500 transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
               </table>
               {literacy.length === 0 && (
                 <div className="p-12 text-center text-primary/40 font-medium">Belum ada kiriman karya sastra.</div>
               )}
            </div>
          </div>
        )}

        {/* Other tabs follow similar premium patterns... focusing on core for now */}
        {activeTab === 'settings' && (
          <div className="max-w-2xl bg-white p-12 rounded-[2rem] shadow-xl border border-primary/5">
             <h3 className="text-xl font-bold text-primary mb-10">Konfigurasi Konten Sekolah</h3>
             <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handleSaveSettings(); }}>
                <div className="space-y-4">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Foto Kepala Sekolah</label>
                   <div className="flex items-center space-x-6">
                      <div className="w-32 h-40 bg-academic-bg rounded-2xl overflow-hidden border border-primary/5">
                         {settings.principal_image ? (
                           <img src={settings.principal_image} alt="Principal" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                         ) : (
                           <div className="w-full h-full flex items-center justify-center text-primary/20 italic text-[10px] text-center px-4">Belum ada foto</div>
                         )}
                      </div>
                      <label className="bg-primary/5 text-primary px-6 py-3 rounded-xl text-xs font-bold cursor-pointer hover:bg-gold hover:text-primary transition-all flex items-center">
                         <Upload className="w-4 h-4 mr-2" /> Ganti Foto
                         <input type="file" className="hidden" accept="image/*" onChange={handlePrincipalImage} />
                      </label>
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Nama Kepala Sekolah</label>
                   <input 
                    type="text" 
                    className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all font-medium" 
                    value={settings.principal_name || ''}
                    onChange={(e) => setSettings({...settings, principal_name: e.target.value})}
                   />
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Hero Title</label>
                   <input 
                    type="text" 
                    className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all font-medium" 
                    value={settings.hero_title || ''}
                    onChange={(e) => setSettings({...settings, hero_title: e.target.value})}
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Sambutan Kepala Sekolah</label>
                   <textarea 
                    rows={8}
                    className="w-full bg-academic-bg border-none rounded-2xl p-5 focus:ring-2 focus:ring-gold transition-all resize-none font-medium text-sm leading-relaxed" 
                    value={settings.principal_message || ''}
                    onChange={(e) => setSettings({...settings, principal_message: e.target.value})}
                   />
                </div>
                <button 
                  type="submit"
                  className="w-full bg-primary hover:bg-gold hover:text-primary text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/10 transition-all flex items-center justify-center group"
                >
                  Simpan Semua Perubahan <Save className="ml-3 w-5 h-5" />
                </button>
             </form>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
