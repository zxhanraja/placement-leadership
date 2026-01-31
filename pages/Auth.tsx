
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, UserRole } from '../types';
import { Mail, Lock, ShieldCheck, LockIcon, Server } from 'lucide-react';
import BackToHome from '../components/BackToHome';

interface AuthProps {
  onLogin: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulated Administrative Authentication
    setTimeout(() => {
      const mockAdmin: User = {
        id: 'admin-001',
        name: 'System Administrator',
        email: formData.email,
        role: UserRole.ADMIN,
        avatar: `https://ui-avatars.com/api/?name=Admin&background=0A2E7B&color=fff`
      };
      
      localStorage.setItem('pl_user', JSON.stringify(mockAdmin));
      onLogin(mockAdmin);
      setLoading(false);
      navigate('/dashboard');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-neutral-900 flex items-center justify-center py-32 px-4 relative overflow-hidden">
      <BackToHome />
      
      {/* Background Decorative elements for Admin feel */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] -z-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-md w-full">
        <div className="bg-white rounded-[40px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden animate-fade-in">
          <div className="bg-primary p-10 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(242,185,0,0.15),transparent)]"></div>
            <div className="relative z-10 space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-6 backdrop-blur-md border border-white/20">
                <ShieldCheck className="text-accent w-8 h-8" />
              </div>
              <h2 className="text-2xl font-display font-bold text-white tracking-tight">Staff Portal</h2>
              <p className="text-blue-100/60 text-xs font-black uppercase tracking-[0.3em]">Placement Leadership Admin</p>
            </div>
          </div>

          <div className="p-10 md:p-12 bg-white">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em] ml-2">Authorized Email</label>
                <div className="relative">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                  <input 
                    required 
                    type="email" 
                    placeholder="admin@placementleadership.com" 
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary transition-all font-medium text-sm" 
                    value={formData.email} 
                    onChange={(e) => setFormData({...formData, email: e.target.value})} 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-neutral-400 uppercase tracking-[0.2em] ml-2">Access Key</label>
                <div className="relative">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-neutral-300 w-4 h-4" />
                  <input 
                    required 
                    type="password" 
                    placeholder="••••••••" 
                    className="w-full pl-12 pr-6 py-4 rounded-2xl bg-neutral-50 border border-neutral-100 outline-none focus:border-primary transition-all font-medium text-sm" 
                    value={formData.password} 
                    onChange={(e) => setFormData({...formData, password: e.target.value})} 
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-[11px] shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <LockIcon className="w-3.5 h-3.5" />
                      <span>Request Entry</span>
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mt-10 pt-8 border-t border-neutral-50 space-y-4">
               <div className="flex items-center gap-3 text-neutral-400">
                  <Server className="w-4 h-4" />
                  <p className="text-[10px] font-bold uppercase tracking-widest">Server: WB-KOL-MAIN-01</p>
               </div>
               <p className="text-[9px] text-neutral-300 font-medium leading-relaxed">
                Unauthorized access attempts are logged and reported to the security operations center.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
