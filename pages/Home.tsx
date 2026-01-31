
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, Building2, MapPin, ArrowRight, CheckCircle2, Star, Target, ShieldCheck, Trophy, Briefcase, Quote, Laptop, HeartPulse, HardHat, Plane, Utensils, Zap } from 'lucide-react';
import { mockJobs, mockTestimonials } from '../services/mockData';

const Home: React.FC = () => {
  const navigate = useNavigate();

  // ULTRA OPTIMIZED ImageKit transformation
  const IMG_QUERY = "?tr=w-300,q-60,f-auto";

  const globalDestinations = [
    { country: 'United Kingdom', image: `https://ik.imagekit.io/ioktbcewp/Untitled%20design%20(2).png${IMG_QUERY}` },
    { country: 'United Arab Emirates', image: `https://ik.imagekit.io/ioktbcewp/Untitled%20design%20(3).png${IMG_QUERY}` },
    { country: 'Saudi Arabia', image: `https://ik.imagekit.io/ioktbcewp/Untitled%20design%20(4).png${IMG_QUERY}` },
    { country: 'Singapore', image: `https://ik.imagekit.io/ioktbcewp/Untitled%20design%20(5).png${IMG_QUERY}` },
    { country: 'Canada', image: `https://ik.imagekit.io/ioktbcewp/Untitled%20design%20(6).png${IMG_QUERY}` },
    { country: 'Qatar', image: `https://ik.imagekit.io/ioktbcewp/ChatGPT%20Image%20Jan%2030,%202026,%2001_02_40%20PM.png${IMG_QUERY}` },
    { country: 'Kuwait', image: `https://ik.imagekit.io/ioktbcewp/ChatGPT%20Image%20Jan%2030,%202026,%2001_05_31%20PM.png${IMG_QUERY}` },
    { country: 'USA', image: `https://ik.imagekit.io/ioktbcewp/ChatGPT%20Image%20Jan%2030,%202026,%2001_07_21%20PM.png${IMG_QUERY}` },
  ];

  const industries = [
    { name: 'IT & Software', icon: <Laptop />, count: '240+ Roles' },
    { name: 'Healthcare', icon: <HeartPulse />, count: '180+ Roles' },
    { name: 'Construction', icon: <HardHat />, count: '150+ Roles' },
    { name: 'Aviation', icon: <Plane />, count: '90+ Roles' },
    { name: 'Hospitality', icon: <Utensils />, count: '120+ Roles' },
    { name: 'Engineering', icon: <Zap />, count: '110+ Roles' },
  ];

  return (
    <div className="space-y-12 md:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] md:min-h-[80vh] flex items-center pt-24 md:pt-16 overflow-hidden px-4 sm:px-6 lg:px-8 bg-white">
        <div className="absolute top-0 right-0 w-full lg:w-1/2 h-full bg-neutral-100/50 -z-10 lg:rounded-l-[200px] hidden lg:block animate-fade-in"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="space-y-10 md:space-y-8 text-center lg:text-left animate-slide-in-left relative z-10 py-4 lg:py-10">
            <div className="space-y-6">
              <span className="inline-block bg-primary/5 text-primary px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/10 hover:bg-primary/10 transition-colors cursor-default">
                Authorized Global Recruitment Agency
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold text-primary leading-[1.1] tracking-tight">
                Your Bridge to <span className="text-accent underline decoration-4 decoration-accent/30 underline-offset-8">Global</span> Careers.
              </h1>
              <p className="text-lg md:text-lg lg:text-xl text-neutral-600 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium">
                Connecting India's top talent with prestigious domestic and international employers. Elevate your professional journey with elite guidance from Kolkata's finest hub.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
              <button
                onClick={() => navigate('/jobs')}
                className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full font-bold text-lg hover:bg-primary/90 transition-all active:scale-95 shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group hover:shadow-2xl hover:-translate-y-1"
              >
                <span>Explore Careers</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/about')}
                className="w-full sm:w-auto bg-white text-primary border-2 border-primary/10 px-10 py-5 rounded-full font-bold text-lg hover:bg-neutral-50 hover:border-primary/30 transition-all active:scale-95 shadow-sm hover:shadow-md"
              >
                Our Expertise
              </button>
            </div>
          </div>

          <div className="relative hidden lg:block animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <div className="relative z-10 rounded-[60px] xl:rounded-[80px] overflow-hidden shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border-[12px] border-white max-w-[550px] ml-auto group bg-neutral-100 img-placeholder">
              <img 
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80&auto=format&fit=crop" 
                alt="Professional Leadership" 
                className="w-full h-[500px] xl:h-[650px] object-cover transition-transform duration-1000 group-hover:scale-105"
                // @ts-ignore
                fetchpriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-neutral-900 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(10,46,123,0.1),transparent)]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-0">
              <div className="text-center md:border-r border-white/10 px-8 space-y-2">
                <h4 className="text-5xl md:text-6xl font-black text-accent">500+</h4>
                <p className="text-[10px] text-neutral-400 font-black uppercase tracking-[0.4em]">Overseas Success</p>
              </div>
              <div className="text-center md:border-r border-white/10 px-8 space-y-2">
                <h4 className="text-5xl md:text-6xl font-black text-white">1.2k+</h4>
                <p className="text-[10px] text-neutral-400 font-black uppercase tracking-[0.4em]">Domestic Roles</p>
              </div>
              <div className="text-center px-8 space-y-2">
                <h4 className="text-5xl md:text-6xl font-black text-accent">50+</h4>
                <p className="text-[10px] text-neutral-400 font-black uppercase tracking-[0.4em]">Global Partners</p>
              </div>
           </div>
        </div>
      </section>

      {/* Industry Verticals Section - Utilization of Space */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[60px] p-10 md:p-16 shadow-sm border border-neutral-100">
           <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div className="space-y-4">
                <span className="text-accent font-black tracking-[0.3em] uppercase text-xs">Specializations</span>
                <h2 className="text-4xl font-bold text-primary">Key Industry Expertise</h2>
              </div>
              <p className="text-neutral-500 max-w-md font-medium">We've built deep networks within specialized sectors to provide targeted career opportunities.</p>
           </div>
           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {industries.map((ind, i) => (
                <div key={i} className="group p-8 rounded-[40px] border border-neutral-100 hover:border-primary/20 hover:bg-primary/5 transition-all text-center space-y-4 cursor-default">
                   <div className="w-12 h-12 bg-neutral-50 rounded-2xl flex items-center justify-center mx-auto text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all">
                      {/* Fixed: cast icon element to React.ReactElement<any> to resolve TypeScript className error */}
                      {React.cloneElement(ind.icon as React.ReactElement<any>, { className: 'w-6 h-6' })}
                   </div>
                   <div>
                      <h4 className="font-bold text-sm text-primary">{ind.name}</h4>
                      <p className="text-[9px] text-neutral-400 font-black uppercase tracking-widest mt-1">{ind.count}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Global Reach Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16 md:mb-20">
          <span className="text-accent font-black tracking-[0.3em] uppercase text-xs">International Footprint</span>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">Explore Global Horizons</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {globalDestinations.map((dest, i) => (
            <div key={i} className="group bg-white rounded-[40px] border border-neutral-200 hover:border-accent hover:shadow-2xl transition-all duration-700 cursor-pointer overflow-hidden flex flex-col hover:-translate-y-3">
              <div className="h-40 md:h-48 w-full overflow-hidden relative bg-neutral-100 img-placeholder">
                <img src={dest.image} alt={dest.country} loading="lazy" decoding="async" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-60"></div>
              </div>
              <div className="p-6 text-center bg-white">
                <h3 className="font-bold text-lg text-primary transition-colors group-hover:text-accent truncate w-full">{dest.country}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Expanded Testimonials Wall of Love */}
      <section className="bg-neutral-50 py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <span className="text-accent font-black tracking-[0.4em] uppercase text-xs">Success Stories</span>
            <h2 className="text-4xl md:text-5xl font-bold text-primary leading-tight">Hear from our placed <br/><span className="text-neutral-400">Indian Professionals</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mockTestimonials.map((t) => (
              <div 
                key={t.id} 
                className="bg-white p-8 rounded-[40px] shadow-sm border border-neutral-100 flex flex-col gap-6 transition-all duration-500 hover:shadow-xl group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-2xl object-cover ring-4 ring-neutral-50 shadow-md grayscale group-hover:grayscale-0 transition-all duration-500" />
                    <div>
                      <h4 className="font-bold text-primary text-base leading-none">{t.name}</h4>
                      <p className="text-[9px] text-neutral-400 font-black uppercase tracking-widest mt-2">{t.role}</p>
                    </div>
                  </div>
                  <div className="bg-green-50 text-green-600 p-2 rounded-xl">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="relative">
                  <Quote className="absolute -top-4 -left-2 w-8 h-8 text-neutral-100 -z-10" />
                  <p className="text-neutral-600 italic leading-relaxed text-sm font-medium relative z-10">"{t.content}"</p>
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-neutral-50">
                   <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (<Star key={s} className="w-3 h-3 text-accent fill-accent" />))}
                   </div>
                   <span className="text-[8px] font-black text-neutral-300 uppercase tracking-widest">Verified Placement</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button 
              onClick={() => navigate('/jobs')}
              className="bg-primary text-white px-12 py-5 rounded-full font-black uppercase tracking-[0.2em] text-xs hover:scale-105 transition-all shadow-2xl shadow-primary/20"
            >
              Explore Open Opportunities
            </button>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-primary rounded-[60px] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl">
           <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
           <div className="relative z-10 max-w-3xl space-y-8">
              <h3 className="text-4xl md:text-5xl font-bold leading-tight">Join the Elite <span className="text-accent">Talent Pool</span> of West Bengal</h3>
              <p className="text-lg text-blue-100 font-medium leading-relaxed">Whether you are looking for your first job or a senior leadership role abroad, our consultants at Poddar Court are ready to guide you.</p>
              <div className="flex flex-wrap gap-4">
                 <button onClick={() => navigate('/jobs')} className="bg-accent text-primary px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-105 transition-all">Browse Openings</button>
                 <button onClick={() => navigate('/contact')} className="border-2 border-white/20 hover:border-white px-8 py-4 rounded-2xl font-black uppercase tracking-widest text-xs transition-all">Contact Us</button>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
