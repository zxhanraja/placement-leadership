
import React, { useState } from 'react';
import { User } from '../../types';
import { LayoutDashboard, Users, PlusCircle, Settings, Briefcase, ChevronRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const EmployerDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Active Jobs', value: '4' },
    { label: 'Total Applicants', value: '128' },
    { label: 'New This Week', value: '+12' },
  ];

  const chartData = [
    { name: 'Mon', apps: 12 },
    { name: 'Tue', apps: 19 },
    { name: 'Wed', apps: 15 },
    { name: 'Thu', apps: 22 },
    { name: 'Fri', apps: 30 },
    { name: 'Sat', apps: 10 },
    { name: 'Sun', apps: 8 },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[40px] shadow-sm border border-neutral-200 text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
                <Briefcase className="w-10 h-10 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-primary">{user.name}</h3>
              <p className="text-sm text-neutral-500 capitalize">Recruiter Portal</p>
            </div>

            <nav className="bg-white p-4 rounded-[30px] border border-neutral-200">
              <div className="space-y-2">
                {[
                  { id: 'overview', icon: <LayoutDashboard />, label: 'Dashboard' },
                  { id: 'jobs', icon: <PlusCircle />, label: 'Post New Job' },
                  { id: 'applicants', icon: <Users />, label: 'Manage Applicants' },
                  { id: 'settings', icon: <Settings />, label: 'Settings' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-2xl transition-standard ${activeTab === item.id ? 'bg-primary text-white shadow-lg' : 'text-neutral-500 hover:bg-neutral-50'}`}
                  >
                    {/* Fixed: cast icon element to React.ReactElement<any> to resolve TypeScript className error */}
                    {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
                    <span className="font-semibold">{item.label}</span>
                  </button>
                ))}
              </div>
            </nav>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3 space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-primary">Recruiter Workspace</h1>
                <p className="text-neutral-500">Managing talent acquisition for your company.</p>
              </div>
              <button className="bg-accent text-primary px-8 py-4 rounded-2xl font-bold shadow-lg shadow-accent/20 hover:scale-105 transition-standard flex items-center space-x-2">
                <PlusCircle className="w-5 h-5" />
                <span>Post New Job</span>
              </button>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stats.map((stat, i) => (
                <div key={i} className="bg-white p-8 rounded-[35px] border border-neutral-200 shadow-sm">
                  <p className="text-sm text-neutral-400 font-bold uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                </div>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-[40px] border border-neutral-200 shadow-sm">
                <h3 className="text-xl font-bold text-primary mb-8">Application Volume</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} />
                      <YAxis axisLine={false} tickLine={false} />
                      <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '15px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Bar dataKey="apps" fill="#0A2E7B" radius={[10, 10, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-8 rounded-[40px] border border-neutral-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-primary">Recent Candidates</h3>
                  <button className="text-sm font-bold text-accent">View Pipeline</button>
                </div>
                <div className="space-y-4">
                  {[
                    { name: 'Ankita Das', role: 'UI Designer', time: '1h ago' },
                    { name: 'Somnath Roy', role: 'Full Stack Dev', time: '4h ago' },
                    { name: 'Priya Mehta', role: 'HR Executive', time: '8h ago' },
                  ].map((cand, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-neutral-50 transition-standard cursor-pointer border border-transparent hover:border-neutral-100">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-neutral-200"></div>
                        <div>
                          <p className="font-bold text-primary text-sm">{cand.name}</p>
                          <p className="text-[10px] text-neutral-500 uppercase font-bold">{cand.role}</p>
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-neutral-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
