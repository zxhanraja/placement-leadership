
import React, { useState } from 'react';
import { User } from '../../types';
import { mockJobs } from '../../services/mockData';
import { LayoutDashboard, Briefcase, FileText, Settings, Sparkles, MapPin, ChevronRight, User as UserIcon, BookOpen, Target } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface CandidateDashboardProps {
  user: User;
}

const CandidateDashboard: React.FC<CandidateDashboardProps> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Mock applied jobs
  const appliedJobs = mockJobs.slice(0, 2);
  
  const applicationStats = [
    { name: 'Pending', value: 2, color: '#F2B900' },
    { name: 'Reviewing', value: 1, color: '#0A2E7B' },
    { name: 'Accepted', value: 0, color: '#10B981' },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-neutral-200 text-center">
              <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=0A2E7B&color=fff`} alt={user.name} className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-accent" />
              <h3 className="text-xl font-bold text-primary">{user.name}</h3>
              <p className="text-sm text-neutral-500 mb-6 capitalize">{user.role.toLowerCase()}</p>
              <div className="pt-6 border-t border-neutral-100 flex justify-around">
                <div className="text-center">
                  <span className="block font-bold text-primary">3</span>
                  <span className="text-[10px] uppercase text-neutral-400 font-bold">Applied</span>
                </div>
                <div className="text-center">
                  <span className="block font-bold text-primary">12</span>
                  <span className="text-[10px] uppercase text-neutral-400 font-bold">Saved</span>
                </div>
              </div>
            </div>

            <nav className="bg-white p-4 rounded-[30px] shadow-sm border border-neutral-200">
              <div className="space-y-2">
                {[
                  { id: 'overview', icon: <LayoutDashboard />, label: 'Overview' },
                  { id: 'applications', icon: <Briefcase />, label: 'My Applications' },
                  { id: 'profile', icon: <UserIcon />, label: 'Edit Profile' },
                  { id: 'settings', icon: <Settings />, label: 'Account' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-standard ${activeTab === item.id ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-neutral-500 hover:bg-neutral-50'}`}
                  >
                    {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
                    <span className="font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-primary">Candidate Dashboard</h1>
                <p className="text-neutral-500">Welcome back, {user.name.split(' ')[0]}!</p>
              </div>
              <button className="bg-primary text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-primary/10 hover:scale-105 transition-standard">
                Update Resume
              </button>
            </header>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 bg-white p-8 rounded-[40px] border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-primary">Recent Applications</h3>
                  <button className="text-sm font-bold text-accent hover:underline">View all</button>
                </div>
                <div className="space-y-4">
                  {appliedJobs.map((job) => (
                    <div key={job.id} className="flex items-center justify-between p-6 rounded-3xl bg-neutral-50 border border-neutral-100 group hover:border-primary/30 transition-standard cursor-pointer">
                      <div className="flex items-center space-x-4">
                        <div className="bg-white p-3 rounded-2xl"><Briefcase className="w-6 h-6 text-primary" /></div>
                        <div>
                          <h4 className="font-bold text-primary group-hover:text-accent transition-standard">{job.title}</h4>
                          <p className="text-xs text-neutral-500">{job.company} • {job.location}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase bg-amber-100 text-amber-700">Reviewing</span>
                        <p className="text-[10px] text-neutral-400 mt-1">2 days ago</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] border border-neutral-200 shadow-sm flex flex-col items-center">
                <h3 className="text-xl font-bold text-primary mb-4 w-full text-left">Status Ratio</h3>
                <div className="w-full h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={applicationStats}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {applicationStats.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-4 justify-center mt-4">
                  {applicationStats.map((s) => (
                    <div key={s.name} className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }}></div>
                      <span className="text-[10px] font-bold text-neutral-500 uppercase">{s.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Career Tips Card (Static Replacement for AI) */}
            <div className="bg-primary rounded-[50px] p-10 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                <Target className="w-20 h-20 text-accent/20" />
              </div>
              <div className="relative z-10">
                <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-full mb-6">
                  <BookOpen className="w-4 h-4 text-accent" />
                  <span className="text-xs font-bold uppercase tracking-widest">PL Career Handbook</span>
                </div>
                <h3 className="text-3xl font-bold mb-6">Maximize Your Success</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-md">
                    <h4 className="font-bold text-accent mb-2">Resume Optimization</h4>
                    <p className="text-sm text-blue-100 leading-relaxed">Ensure your CV highlights international certifications for overseas roles. Use clear headings and quantify your achievements.</p>
                  </div>
                  <div className="bg-white/5 border border-white/10 p-6 rounded-[30px] backdrop-blur-md">
                    <h4 className="font-bold text-accent mb-2">Interview Ready</h4>
                    <p className="text-sm text-blue-100 leading-relaxed">Prepare for behavioral questions by practicing the STAR method. Research your employer's global footprint before the call.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
