
import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, MapPin, DollarSign, Filter, Globe, ChevronRight, X, Sparkles, BookOpen } from 'lucide-react';
import { mockJobs } from '../services/mockData';
import BackToHome from '../components/BackToHome';

const Jobs: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialLoc = searchParams.get('location') || 'All';
  
  const [searchTerm, setSearchTerm] = useState(initialSearch);
  const [filterType, setFilterType] = useState('All');
  const [filterLocation, setFilterLocation] = useState(initialLoc);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (searchParams.get('location')) {
      setFilterLocation(searchParams.get('location') || 'All');
    }
  }, [searchParams]);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            job.category.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'All' || job.type === filterType;
      const matchesLocation = filterLocation === 'All' || 
                              (filterLocation === 'Overseas' ? job.isOverseas : !job.isOverseas);
      return matchesSearch && matchesType && matchesLocation;
    });
  }, [searchTerm, filterType, filterLocation]);

  return (
    <div className="bg-neutral-50 min-h-screen py-12 md:py-32">
      <BackToHome />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-20 text-center lg:text-left space-y-4">
          <span className="text-accent font-black tracking-[0.3em] uppercase text-xs">Career Hub</span>
          <h1 className="text-5xl md:text-7xl font-display font-bold text-primary">Find Your Next Major Step</h1>
          <p className="text-neutral-500 text-xl font-medium max-w-2xl">Access thousands of exclusive roles curated for the elite workforce of West Bengal.</p>
        </header>

        <div className="lg:grid lg:grid-cols-4 lg:gap-12 items-start">
          {/* Filters Sidebar */}
          <aside className={`fixed inset-0 z-[60] lg:static lg:z-0 lg:col-span-1 transition-all duration-300 ${showFilters ? 'opacity-100 visible' : 'opacity-0 invisible lg:opacity-100 lg:visible'}`}>
            <div className="absolute inset-0 bg-primary/40 backdrop-blur-sm lg:hidden" onClick={() => setShowFilters(false)}></div>
            <div className={`absolute left-0 top-0 bottom-0 w-4/5 max-w-sm bg-white p-8 overflow-y-auto lg:p-0 lg:static lg:w-full lg:max-w-none lg:bg-transparent transition-transform duration-300 ${showFilters ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
              <div className="flex items-center justify-between mb-10 lg:hidden">
                <h3 className="text-2xl font-bold text-primary">Refine Search</h3>
                <button onClick={() => setShowFilters(false)} className="p-3 bg-neutral-100 rounded-2xl"><X className="w-6 h-6" /></button>
              </div>

              <div className="bg-white p-10 rounded-[50px] border border-neutral-200 shadow-sm space-y-12">
                <div>
                  <label className="text-xs font-black text-neutral-400 uppercase tracking-widest mb-6 block">Placements Zone</label>
                  <div className="space-y-4">
                    {['All', 'Domestic', 'Overseas'].map((loc) => (
                      <label key={loc} className={`flex items-center space-x-4 p-4 rounded-[24px] cursor-pointer transition-all border-2 ${filterLocation === loc ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' : 'border-transparent bg-neutral-50 hover:bg-neutral-100'}`}>
                        <input type="radio" name="location" checked={filterLocation === loc} onChange={() => setFilterLocation(loc)} className="hidden" />
                        <span className={`text-base font-bold ${filterLocation === loc ? 'text-primary' : 'text-neutral-500'}`}>{loc}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black text-neutral-400 uppercase tracking-widest mb-6 block">Work Model</label>
                  <div className="space-y-4">
                    {['All', 'Full-time', 'Part-time', 'Contract'].map((type) => (
                      <label key={type} className={`flex items-center space-x-4 p-4 rounded-[24px] cursor-pointer transition-all border-2 ${filterType === type ? 'border-primary bg-primary/5 shadow-lg shadow-primary/5' : 'border-transparent bg-neutral-50 hover:bg-neutral-100'}`}>
                        <input type="radio" name="type" checked={filterType === type} onChange={() => setFilterType(type)} className="hidden" />
                        <span className={`text-base font-bold ${filterType === type ? 'text-primary' : 'text-neutral-500'}`}>{type}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-neutral-900 p-10 rounded-[50px] text-white shadow-2xl space-y-8">
                <div className="bg-white/10 w-14 h-14 rounded-2xl flex items-center justify-center text-accent">
                   <Sparkles />
                </div>
                <h4 className="font-bold text-2xl leading-tight">Resume Scoring</h4>
                <p className="text-sm text-neutral-400 leading-relaxed font-medium">Upload your resume to see which roles match your skill DNA instantly.</p>
                <button className="w-full bg-accent text-primary py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 transition-all">
                  Analyze CV
                </button>
              </div>
            </div>
          </aside>

          {/* Job List & Detailed Sections */}
          <div className="lg:col-span-3 space-y-12">
            <div className="flex gap-4">
              <div className="flex-grow bg-white p-3 rounded-full shadow-xl shadow-primary/5 border border-neutral-100 flex items-center px-8 group focus-within:border-primary/30 transition-all">
                <Search className="w-5 h-5 text-neutral-300 mr-4 shrink-0 group-focus-within:text-primary" />
                <input
                  type="text"
                  placeholder="Ex: 'React Developer' or 'Nurse in London'..."
                  className="w-full py-4 outline-none text-neutral-700 bg-transparent text-lg font-medium"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <button onClick={() => setShowFilters(true)} className="lg:hidden bg-primary text-white p-5 rounded-full shadow-xl shadow-primary/20"><Filter /></button>
            </div>

            <div className="flex items-center justify-between px-6">
               <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Showing <span className="text-primary">{filteredJobs.length}</span> Results</p>
            </div>

            {filteredJobs.length > 0 ? (
              <div className="grid gap-8">
                {filteredJobs.map((job) => (
                  <Link
                    key={job.id}
                    to={`/jobs/${job.id}`}
                    className="block bg-white p-10 rounded-[50px] border border-neutral-200 hover:border-primary/50 hover:shadow-2xl hover:-translate-y-1 transition-all duration-500 group"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-10">
                      <div className="flex flex-col sm:flex-row items-start gap-8">
                        <div className="bg-neutral-50 p-6 rounded-[32px] group-hover:bg-primary/5 transition-colors border border-neutral-100">
                          {job.isOverseas ? <Globe className="w-10 h-10 text-primary" /> : <MapPin className="w-10 h-10 text-primary" />}
                        </div>
                        <div className="space-y-3">
                          <h3 className="text-3xl font-bold text-primary group-hover:text-accent transition-colors leading-tight">{job.title}</h3>
                          <p className="text-xl text-neutral-500 font-semibold">{job.company}</p>
                          <div className="flex flex-wrap items-center gap-3 pt-3">
                            <span className="flex items-center text-xs font-black text-neutral-400 bg-neutral-100 px-4 py-2 rounded-xl uppercase tracking-widest"><MapPin className="w-3 h-3 mr-2" /> {job.location}</span>
                            <span className="flex items-center text-xs font-black text-neutral-400 bg-neutral-100 px-4 py-2 rounded-xl uppercase tracking-widest"><DollarSign className="w-3 h-3 mr-2" /> {job.salary}</span>
                            {job.isOverseas && <span className="text-[10px] font-black uppercase tracking-[0.2em] bg-accent text-primary px-4 py-2 rounded-xl">Overseas Role</span>}
                          </div>
                        </div>
                      </div>
                      <div className="shrink-0 flex items-center justify-end">
                        <div className="bg-primary/5 text-primary p-5 rounded-full group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                          <ChevronRight className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-32 bg-white rounded-[60px] border-2 border-dashed border-neutral-200 animate-fade-in">
                <Search className="w-20 h-20 text-neutral-100 mx-auto mb-8" />
                <h3 className="text-3xl font-bold text-primary">No Matching Roles</h3>
                <p className="text-neutral-500 mt-4 text-lg font-medium">Try changing your filters or searching for different keywords.</p>
                <button onClick={() => {setSearchTerm(''); setFilterLocation('All'); setFilterType('All');}} className="mt-10 px-10 py-4 bg-primary text-white rounded-2xl font-bold">Clear All Filters</button>
              </div>
            )}

            {/* Content for Candidates */}
            <div className="mt-20 grid md:grid-cols-2 gap-10">
               <div className="bg-primary rounded-[50px] p-12 text-white">
                  <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-accent">
                     <BookOpen />
                  </div>
                  <h3 className="text-3xl font-bold mb-6">Candidate Handbook</h3>
                  <ul className="space-y-6 text-blue-100 font-medium leading-relaxed">
                     <li className="flex gap-4">
                        <span className="text-accent font-black">01</span>
                        <p>Keep your contact info updated. Many overseas recruiters prefer immediate WhatsApp communication.</p>
                     </li>
                     <li className="flex gap-4">
                        <span className="text-accent font-black">02</span>
                        <p>Customize your CV for every role. AI-based selection in the UK/USA markets looks for specific keywords.</p>
                     </li>
                     <li className="flex gap-4">
                        <span className="text-accent font-black">03</span>
                        <p>Attend our monthly webinars on global work culture to prep for international interviews.</p>
                     </li>
                  </ul>
               </div>
               <div className="bg-accent rounded-[50px] p-12 text-primary">
                  <h3 className="text-3xl font-bold mb-6 leading-tight">Didn't find what you're looking for?</h3>
                  <p className="text-lg font-bold opacity-80 mb-8 leading-relaxed">Our premium network includes hundreds of unlisted roles. Join our private talent pool for direct headhunting.</p>
                  <Link to="/auth?tab=register" className="inline-block bg-primary text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all shadow-xl shadow-primary/10">
                    Register as Talent
                  </Link>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Jobs;
