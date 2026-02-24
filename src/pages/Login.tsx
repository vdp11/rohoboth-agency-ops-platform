import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      setError('Invalid credentials. Try admin@agency.com / admin123');
    } finally {
      setIsLoading(false);
    }
  };

  const demoLogin = (role: string) => {
    if (role === 'admin') {
      setEmail('admin@agency.com');
      setPassword('admin123');
    } else if (role === 'client') {
      setEmail('client@techcorp.com');
      setPassword('client123');
    } else {
      setEmail('john.doe@applicant.com');
      setPassword('applicant123');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-gold-400/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-gold-400/5 rounded-full blur-[120px]"></div>

      <div className="bg-zinc-950 rounded-[2.5rem] shadow-2xl w-full max-w-md overflow-hidden border border-gold-900/20 relative z-10">
        <div className="bg-zinc-900 p-10 text-center border-b border-gold-900/20">
          <div className="mx-auto h-20 w-20 rounded-full border-2 border-gold-400 flex items-center justify-center bg-black shadow-[0_0_20px_rgba(212,175,55,0.15)] mb-6">
            <span className="text-gold-400 font-bold text-3xl">RR</span>
          </div>
          <h1 className="text-3xl font-black text-gold-400 tracking-tighter">RENEW REHOBOTH</h1>
          <p className="text-gold-600/60 mt-2 uppercase tracking-[0.2em] text-[10px] font-bold">Secure Access Portal</p>
        </div>

        <div className="p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-400/10 border border-red-400/20 text-red-400 p-4 rounded-2xl text-xs text-center font-bold">
                {error}
              </div>
            )}

            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-gold-600 uppercase tracking-widest mb-2 ml-1">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-12 pr-5 py-4 bg-zinc-900 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 outline-none transition-all duration-300 placeholder-zinc-700"
                    placeholder="name@company.com"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gold-600 uppercase tracking-widest mb-2 ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-600" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-12 pr-5 py-4 bg-zinc-900 border border-gold-900/20 rounded-2xl text-zinc-100 focus:ring-2 focus:ring-gold-400/50 focus:border-gold-400 outline-none transition-all duration-300 placeholder-zinc-700"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gold-400 text-black py-4 rounded-2xl font-black text-sm tracking-widest hover:bg-gold-300 transition-all duration-300 shadow-[0_10px_20px_rgba(212,175,55,0.2)] hover:shadow-[0_15px_30px_rgba(212,175,55,0.3)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'SIGN IN TO PORTAL'
              )}
            </button>
          </form>

          <div className="mt-10 pt-8 border-t border-gold-900/10">
            <p className="text-[10px] text-zinc-600 text-center mb-6 uppercase tracking-[0.2em] font-bold">Quick Demo Access</p>
            <div className="grid grid-cols-3 gap-3">
              <button onClick={() => demoLogin('admin')} className="text-[10px] font-bold bg-zinc-900 hover:bg-gold-400/10 text-zinc-400 hover:text-gold-400 py-3 px-1 rounded-xl border border-gold-900/20 hover:border-gold-400/40 transition-all duration-300">
                ADMIN
              </button>
              <button onClick={() => demoLogin('client')} className="text-[10px] font-bold bg-zinc-900 hover:bg-gold-400/10 text-zinc-400 hover:text-gold-400 py-3 px-1 rounded-xl border border-gold-900/20 hover:border-gold-400/40 transition-all duration-300">
                CLIENT
              </button>
              <button onClick={() => demoLogin('applicant')} className="text-[10px] font-bold bg-zinc-900 hover:bg-gold-400/10 text-zinc-400 hover:text-gold-400 py-3 px-1 rounded-xl border border-gold-900/20 hover:border-gold-400/40 transition-all duration-300">
                APPLICANT
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
