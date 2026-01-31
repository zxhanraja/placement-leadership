
import React from 'react';
import { MapPin, Target, ShieldCheck, Users, Phone, Mail, Award, CheckCircle2, Globe, Rocket } from 'lucide-react';
import BackToHome from '../components/BackToHome';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      <BackToHome />
      
      {/* Hero */}
      <section className="bg-primary py-32 md:py-48 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-8 animate-fade-in">
            <span className="bg-accent/20 text-accent px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest border border-accent/30">Since 2012</span>
            <h1 className="text-5xl lg:text-8xl font-display font-bold leading-tight">Empowering Ambitions Globally.</h1>
            <p className="text-xl md:text-2xl text-blue-100 font-medium">Placement Leadership is more than a recruitment agency; we are a career catalyst based in the heart of Kolkata, connecting Bengal's brilliance with the world's most innovative companies.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-neutral-50 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Placements Done', val: '12,000+' },
              { label: 'Client Companies', val: '450+' },
              { label: 'Countries Covered', val: '18+' },
              { label: 'Satisfaction Rate', val: '99%' },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <p className="text-4xl font-black text-primary">{stat.val}</p>
                <p className="text-xs font-bold text-neutral-400 uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comprehensive History Section */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold text-primary">A Legacy of Trust in Poddar Court</h2>
            <div className="space-y-6 text-neutral-600 text-lg leading-relaxed font-medium">
              <p>Founded over a decade ago in the iconic Poddar Court of Kolkata, Placement Leadership emerged with a single goal: to solve the bridge gap between local skill sets and international standards. We recognized that West Bengal houses some of the most intellectual minds in the country, often under-represented in the global market.</p>
              <p>Today, our 6th-floor headquarters serves as a hub for international delegates and local job seekers alike. We've pioneered "Zero-Hassle" visa processing and "Bespoke Training" modules that ensure our candidates don't just find jobs, but excel in them from day one.</p>
            </div>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-neutral-100 px-5 py-3 rounded-2xl">
                <Award className="text-accent w-5 h-5" />
                <span className="text-sm font-bold text-primary">ISO Certified</span>
              </div>
              <div className="flex items-center space-x-2 bg-neutral-100 px-5 py-3 rounded-2xl">
                <Globe className="text-accent w-5 h-5" />
                <span className="text-sm font-bold text-primary">Overseas License</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="rounded-[60px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 bg-neutral-100">
              <img 
                // Optimized Story Image URL
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=800&q=85&auto=format&fit=crop" 
                alt="Team meeting" 
                className="w-full h-[600px] object-cover" 
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[40px] shadow-2xl border border-neutral-100 max-w-xs animate-float">
               <p className="text-primary italic font-medium leading-relaxed">"Our vision is to make Kolkata the global talent reservoir for the 21st century."</p>
               <p className="mt-4 font-black text-accent uppercase tracking-widest text-xs">— Director's Note</p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-20">
            <h2 className="text-4xl md:text-6xl font-bold">Our Philosophy</h2>
            <p className="text-neutral-400 text-xl font-medium max-w-2xl mx-auto">The principles that guide every single placement we make.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { icon: <Target className="w-10 h-10 text-accent" />, title: 'Radical Transparency', text: 'No hidden fees, no obscured contract clauses. We believe in complete honesty with both candidates and employers.' },
              { icon: <ShieldCheck className="w-10 h-10 text-accent" />, title: 'Ethical Sourcing', text: 'We adhere strictly to international labor laws and ILO standards, ensuring fair treatment for all overseas placements.' },
              { icon: <Users className="w-10 h-10 text-accent" />, title: 'Human-First Tech', text: 'While we use AI to match roles, our final decision is always human, considering culture and long-term career health.' },
            ].map((item, i) => (
              <div key={i} className="bg-white/5 p-12 rounded-[50px] border border-white/10 hover:bg-white/10 transition-all duration-300">
                <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center mb-8">{item.icon}</div>
                <h3 className="text-2xl font-bold text-accent mb-4">{item.title}</h3>
                <p className="text-neutral-400 leading-relaxed font-medium">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Journey */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-primary mb-20 text-center">Your Journey with Us</h2>
          <div className="relative">
             <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-neutral-100 -translate-y-1/2 -z-10"></div>
             <div className="grid lg:grid-cols-4 gap-12">
                {[
                  { step: '01', title: 'Consultation', desc: 'Detailed assessment of your career goals and profile.', icon: <Users /> },
                  { step: '02', title: 'Selection', desc: 'Matching you with the most exclusive domestic/global roles.', icon: <Rocket /> },
                  { step: '03', title: 'Preparation', desc: 'Mock interviews, CV polishing, and visa guidance.', icon: <Award /> },
                  { step: '04', title: 'Deployment', desc: 'Seamless onboarding at your new workplace anywhere on Earth.', icon: <Globe /> },
                ].map((item, i) => (
                  <div key={i} className="bg-white p-10 rounded-[40px] border border-neutral-100 shadow-lg relative group hover:-translate-y-4 transition-transform duration-500">
                    <span className="absolute -top-6 left-10 text-6xl font-black text-primary/5 group-hover:text-accent/20 transition-colors">{item.step}</span>
                    <div className="bg-primary text-white w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-primary/20">
                      {React.cloneElement(item.icon as React.ReactElement<any>, { className: 'w-6 h-6' })}
                    </div>
                    <h4 className="text-xl font-bold text-primary mb-3">{item.title}</h4>
                    <p className="text-neutral-500 text-sm font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-neutral-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-bold text-primary">Our Kolkata Hub</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4 bg-white p-8 rounded-[35px] shadow-sm border border-neutral-200">
                  <div className="bg-primary/5 p-4 rounded-2xl text-primary"><MapPin className="w-6 h-6" /></div>
                  <div>
                    <h4 className="font-bold text-xl mb-1 text-primary">Poddar Court Headquarters</h4>
                    <p className="text-neutral-500 leading-relaxed font-medium">
                      6th Floor, Room-621A, Gate 2, 18 Rabindra Sarani,<br />
                      Kolkata, West Bengal 700012.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-8 rounded-[35px] shadow-sm border border-neutral-200">
                    <Phone className="text-accent w-6 h-6 mb-4" />
                    <h4 className="font-bold text-primary mb-1">Call Us</h4>
                    <p className="text-neutral-500 text-sm font-medium">+91 33 2234 5678</p>
                  </div>
                  <div className="bg-white p-8 rounded-[35px] shadow-sm border border-neutral-200">
                    <Mail className="text-accent w-6 h-6 mb-4" />
                    <h4 className="font-bold text-primary mb-1">Email Support</h4>
                    <p className="text-neutral-500 text-sm font-medium">hello@pl.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="rounded-[60px] overflow-hidden shadow-2xl h-[550px] border-[12px] border-white ring-1 ring-neutral-200">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.145829672049!2d88.35123457582236!3d22.57367807949315!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0277aec8d4511f%3A0x6335198e348f02f2!2sPoddar%20Court!5e0!3m2!1sen!2sin!4v1711200000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
