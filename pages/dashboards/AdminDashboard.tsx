
import React from 'react';
import { User } from '../../types';
import { LayoutDashboard, Users, FileText, Settings, Shield, TrendingUp, DollarSign } from 'lucide-react';

const AdminDashboard: React.FC<{ user: User }> = ({ user }) => {
  return (
    <div className="bg-neutral-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <div className="flex items-center space-x-4 mb-2">
            <div className="bg-accent/20 p-2 rounded-lg"><Shield className="text-primary w-6 h-6" /></div>
            <h1 className="text-3xl font-bold text-primary">System Administration</h1>
          </div>
          <p className="text-neutral-500 ml-12">Global control panel for Placement Leadership platform.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {[
            { label: 'Total Users', value: '2,450', icon: <Users />, color: 'bg-blue-500' },
            { label: 'Live Jobs', value: '412', icon: <FileText />, color: 'bg-emerald-500' },
            { label: 'Placements', value: '1,120', icon: <TrendingUp />, color: 'bg-accent' },
            { label: 'Revenue (MTD)', value: '₹12.4L', icon: <DollarSign />, color: 'bg-primary' },
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-[40px] shadow-sm border border-neutral-200 relative overflow-hidden group">
              <div className="relative z-10 flex items-center space-x-4">
                <div className={`${item.color} p-3 rounded-2xl text-white shadow-lg`}>
                  {/* Fixed: cast icon element to React.ReactElement<any> to resolve TypeScript className error */}
                  {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-6 h-6' })}
                </div>
                <div>
                  <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">{item.label}</p>
                  <p className="text-2xl font-bold text-primary">{item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-[40px] border border-neutral-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-neutral-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-primary">System Health</h3>
              <span className="flex items-center text-green-500 text-sm font-bold">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse mr-2"></span>
                All Systems Operational
              </span>
            </div>
            <div className="p-8 space-y-6">
              {[
                { label: 'API Gateway', status: 'Online', latency: '24ms' },
                { label: 'Job Search Engine', status: 'Online', latency: '112ms' },
                { label: 'AI Career Coach Service', status: 'Online', latency: '450ms' },
                { label: 'Document Verification System', status: 'Maintenance', latency: 'N/A' },
              ].map((sys, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 border border-neutral-100">
                  <div className="flex items-center space-x-3">
                    <div className={`w-2 h-2 rounded-full ${sys.status === 'Online' ? 'bg-green-500' : 'bg-amber-500'}`}></div>
                    <span className="font-bold text-primary">{sys.label}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-xs">
                    <span className="text-neutral-400">Latency: {sys.latency}</span>
                    <span className={`px-3 py-1 rounded-full font-bold uppercase ${sys.status === 'Online' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>{sys.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[40px] border border-neutral-200 shadow-sm p-8">
            <h3 className="text-xl font-bold text-primary mb-8">Admin Quick Actions</h3>
            <div className="grid gap-4">
              <button className="w-full py-4 px-6 bg-primary/5 text-primary text-left font-bold rounded-2xl hover:bg-primary/10 transition-standard flex items-center justify-between">
                <span>Manage Permissions</span>
                <Shield className="w-5 h-5" />
              </button>
              <button className="w-full py-4 px-6 bg-primary/5 text-primary text-left font-bold rounded-2xl hover:bg-primary/10 transition-standard flex items-center justify-between">
                <span>Generate Reports</span>
                <FileText className="w-5 h-5" />
              </button>
              <button className="w-full py-4 px-6 bg-primary/5 text-primary text-left font-bold rounded-2xl hover:bg-primary/10 transition-standard flex items-center justify-between">
                <span>User Audit Log</span>
                <Users className="w-5 h-5" />
              </button>
              <button className="w-full py-4 px-6 bg-red-50 text-red-600 text-left font-bold rounded-2xl hover:bg-red-100 transition-standard flex items-center justify-between mt-4">
                <span>Maintenance Mode</span>
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
