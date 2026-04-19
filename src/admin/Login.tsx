import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, Building2 } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('admin@sman1prambon.sch.id');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('admin_token', data.token);
        navigate('/admin/dashboard');
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-academic-bg flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-primary rounded-3xl mx-auto flex items-center justify-center mb-6 shadow-xl shadow-primary/10">
             <Building2 className="text-gold w-8 h-8" />
          </div>
          <h1 className="text-3xl font-bold text-primary mb-2">CMS Admin</h1>
          <p className="text-primary/40 font-medium">SMAN 1 Prambon Website Management</p>
        </div>

        <div className="bg-white rounded-[2rem] p-10 shadow-2xl border border-primary/5">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Email Principal</label>
              <div className="relative group">
                <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/20 group-focus-within:text-gold transition-colors" />
                <input 
                  type="email" 
                  autoFocus
                  className="w-full bg-academic-bg rounded-2xl py-5 pl-14 pr-6 border-none focus:ring-2 focus:ring-gold transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-primary/40 block ml-1">Kata Sandi</label>
              <div className="relative group">
                <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-primary/20 group-focus-within:text-gold transition-colors" />
                <input 
                  type="password" 
                  className="w-full bg-academic-bg rounded-2xl py-5 pl-14 pr-6 border-none focus:ring-2 focus:ring-gold transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {error && <p className="text-red-500 text-xs font-bold text-center">{error}</p>}

            <button 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-light text-white font-bold py-5 rounded-2xl shadow-xl shadow-primary/20 transition-all flex items-center justify-center group"
            >
              {loading ? 'Mengautentikasi...' : 'Masuk ke Dashboard'}
              {!loading && <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>
        </div>

        <div className="mt-10 text-center">
           <p className="text-primary/30 text-xs font-medium uppercase tracking-[0.2em]">Crafted for SMAN 1 Prambon</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
