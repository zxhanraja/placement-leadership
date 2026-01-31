
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram, ShieldCheck } from 'lucide-react';

const Footer: React.FC = () => {
  // Updated Logo URL
  const LOGO_URL = "https://ik.imagekit.io/ioktbcewp/ChatGPT%20Image%20Jan%2030,%202026,%2004_59_18%20PM.png";

  return (
    <footer className="bg-neutral-900 text-neutral-300 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 overflow-hidden rounded-xl border border-white/10 group-hover:scale-110 transition-transform shadow-lg">
                <img 
                  src={LOGO_URL} 
                  alt="Placement Leadership Logo" 
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-xl font-display font-bold text-white tracking-tight">
                Placement <span className="text-accent">Leadership</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              Kolkata's leading recruitment bridge. We connect India's finest professionals with world-class employers through expert domestic and overseas placement services.
            </p>
            <div className="flex space-x-4">
              {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-accent hover:text-primary transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-lg border-l-4 border-accent pl-4">Discover</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><Link to="/jobs" className="hover:text-accent transition-standard">Search All Jobs</Link></li>
              <li><Link to="/jobs?location=Overseas" className="hover:text-accent transition-standard">Global Vacancies</Link></li>
              <li><Link to="/about" className="hover:text-accent transition-standard">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-accent transition-standard">Talk to a Consultant</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8 text-lg border-l-4 border-accent pl-4">Management</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li>
                <Link to="/auth" className="flex items-center space-x-2 text-neutral-400 hover:text-accent transition-standard">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Admin Access Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-white font-bold mb-8 text-lg border-l-4 border-accent pl-4">Office Info</h4>
            <ul className="space-y-5 text-sm font-medium">
              <li className="flex items-start space-x-3 group">
                <MapPin className="w-5 h-5 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-neutral-400">Poddar Court, Gate 2, 6th Floor, Room-621A, Kolkata, WB 700012</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone className="w-5 h-5 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-neutral-400">+91 98300 12345</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail className="w-5 h-5 text-accent shrink-0 group-hover:scale-110 transition-transform" />
                <span className="text-neutral-400">careers@placementleadership.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-neutral-500 font-bold uppercase tracking-widest">
            © {new Date().getFullYear()} Placement Leadership Pvt. Ltd.
          </p>
          <div className="flex space-x-8 text-xs font-bold text-neutral-500 uppercase tracking-tighter">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
            <Link to="/cookies" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
