
import React, { useState } from 'react';
import { Send, MapPin, Phone, Mail, Clock, MessageSquare, Shield, HelpCircle, ChevronDown } from 'lucide-react';
import BackToHome from '../components/BackToHome';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = [
    { q: "How long does the overseas placement process take?", a: "Typically, it takes 45-90 days from the initial interview to visa approval, depending on the destination country and role." },
    { q: "Is there a registration fee for candidates?", a: "Initial registration is free. We provide consultation and career path mapping at no cost to all Kolkata-based applicants." },
    { q: "Do you provide relocation assistance?", a: "Yes, many of our global partners offer comprehensive relocation packages including flights, temporary housing, and settlement allowance." },
    { q: "How do I verify the authenticity of a job offer?", a: "All offers through Placement Leadership are verified by our legal desk. You can check offer status via our portal at any time." },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen py-20 lg:py-32">
      <BackToHome />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-24 space-y-6">
          <span className="text-accent font-black tracking-[0.3em] uppercase text-xs">Reach the Specialists</span>
          <h1 className="text-5xl lg:text-7xl font-display font-bold text-primary">We're Here for You</h1>
          <p className="text-neutral-500 text-xl font-medium max-w-2xl mx-auto leading-relaxed">Whether you're a candidate looking for a global shift or an employer seeking elite talent, we're just a message away.</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-12 mb-32">
          <div className="bg-white p-10 rounded-[50px] shadow-sm border border-neutral-200 hover:shadow-2xl transition-all group">
            <div className="bg-blue-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-primary group-hover:scale-110 transition-transform"><Mail className="w-8 h-8" /></div>
            <h3 className="text-2xl font-bold text-primary mb-4">Recruitment Desk</h3>
            <p className="text-neutral-500 mb-6 font-medium">For candidates seeking job updates or application status.</p>
            <p className="text-primary font-bold">careers@placementleadership.com</p>
          </div>
          <div className="bg-white p-10 rounded-[50px] shadow-sm border border-neutral-200 hover:shadow-2xl transition-all group">
            <div className="bg-amber-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-accent group-hover:scale-110 transition-transform"><Shield className="w-8 h-8" /></div>
            <h3 className="text-2xl font-bold text-primary mb-4">Corporate Sales</h3>
            <p className="text-neutral-500 mb-6 font-medium">For employers interested in hiring partnerships.</p>
            <p className="text-primary font-bold">partners@placementleadership.com</p>
          </div>
          <div className="bg-white p-10 rounded-[50px] shadow-sm border border-neutral-200 hover:shadow-2xl transition-all group">
            <div className="bg-green-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-8 text-green-600 group-hover:scale-110 transition-transform"><MessageSquare className="w-8 h-8" /></div>
            <h3 className="text-2xl font-bold text-primary mb-4">General Support</h3>
            <p className="text-neutral-500 mb-6 font-medium">Any other queries regarding our services.</p>
            <p className="text-primary font-bold">support@placementleadership.com</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start mb-32">
          <div className="bg-white p-10 md:p-16 rounded-[60px] shadow-2xl border border-neutral-100">
            {submitted ? (
              <div className="text-center space-y-8 py-20">
                <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto text-green-600 animate-bounce">
                  <Send className="w-12 h-12" />
                </div>
                <h3 className="text-3xl font-bold text-primary">Message Received!</h3>
                <p className="text-neutral-600 text-lg font-medium">A consultant from the relevant department will contact you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="bg-primary text-white px-8 py-4 rounded-2xl font-bold">Send New Inquiry</button>
              </div>
            ) : (
              <form action="https://api.web3forms.com/submit" method="POST" onSubmit={() => setSubmitted(true)} className="space-y-8">
                {/* Replace YOUR_ACCESS_KEY_HERE with your actual Web3Forms Access Key */}
                <input type="hidden" name="access_key" value="YOUR_ACCESS_KEY_HERE" />
                <input type="hidden" name="subject" value="New Contact Inquiry - Placement Leadership" />
                <input type="checkbox" name="botcheck" className="hidden" />

                <h3 className="text-3xl font-bold text-primary">Send a Direct Message</h3>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input name="name" required className="w-full bg-neutral-50 border border-neutral-200 p-5 rounded-3xl outline-none focus:border-primary transition-all font-medium focus:ring-4 focus:ring-primary/5" placeholder="Ex: Rahul Das" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Email Address</label>
                    <input name="email" required type="email" className="w-full bg-neutral-50 border border-neutral-200 p-5 rounded-3xl outline-none focus:border-primary transition-all font-medium focus:ring-4 focus:ring-primary/5" placeholder="rahul@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Interest Category</label>
                  <select name="category" className="w-full bg-neutral-50 border border-neutral-200 p-5 rounded-3xl outline-none focus:border-primary transition-all font-bold text-primary appearance-none cursor-pointer">
                    <option>Seeking Overseas Job</option>
                    <option>Domestic Career Shift</option>
                    <option>Hiring for My Company</option>
                    <option>Documentation/Visa Query</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-neutral-400 uppercase tracking-widest ml-1">Your Detailed Query</label>
                  <textarea name="message" required rows={5} className="w-full bg-neutral-50 border border-neutral-200 p-5 rounded-3xl outline-none focus:border-primary transition-all font-medium resize-none focus:ring-4 focus:ring-primary/5" placeholder="Tell us more about your requirements..."></textarea>
                </div>
                <button type="submit" className="w-full bg-primary text-white py-6 rounded-3xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">Submit Inquiry</button>
              </form>
            )}
          </div>

          <div className="space-y-12">
            <div className="bg-primary p-12 rounded-[60px] text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
               <h3 className="text-3xl font-bold mb-8 relative z-10">Candidate FAQ</h3>
               <div className="space-y-4 relative z-10">
                  {faqs.map((f, i) => (
                    <div key={i} className="bg-white/5 rounded-3xl overflow-hidden border border-white/10">
                       <button 
                        onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 text-left font-bold"
                       >
                          <span>{f.q}</span>
                          <ChevronDown className={`w-5 h-5 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                       </button>
                       <div className={`transition-all duration-300 overflow-hidden ${activeFaq === i ? 'max-h-40 p-6 pt-0 opacity-100' : 'max-h-0 opacity-0'}`}>
                          <p className="text-blue-100/70 text-sm font-medium leading-relaxed">{f.a}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>

            <div className="bg-neutral-900 p-12 rounded-[60px] text-white">
               <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
                 <Clock className="text-accent" /> 
                 Operations Hours
               </h3>
               <ul className="space-y-6">
                  <li className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-neutral-400 font-medium">Monday — Friday</span>
                    <span className="font-bold">10:00 AM — 07:00 PM</span>
                  </li>
                  <li className="flex justify-between border-b border-white/5 pb-4">
                    <span className="text-neutral-400 font-medium">Saturday</span>
                    <span className="font-bold">11:00 AM — 05:00 PM</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-neutral-400 font-medium">Sunday</span>
                    <span className="text-red-400 font-bold uppercase tracking-widest text-xs">Closed</span>
                  </li>
               </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
