
import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X, User as UserIcon, LogOut, ChevronRight } from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Updated Logo URL
  const LOGO_URL = "https://ik.imagekit.io/ioktbcewp/ChatGPT%20Image%20Jan%2030,%202026,%2004_59_18%20PM.png";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass border-b border-neutral-200/50 py-2' : 'bg-transparent py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3 group">
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden rounded-xl shadow-md group-hover:shadow-lg transition-all duration-300 group-hover:scale-105">
            <img 
              src={LOGO_URL} 
              alt="Placement Leadership Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-xl md:text-2xl font-display font-bold text-primary tracking-tight">
            Placement <span className="text-accent">Leadership</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-standard ${
                isActive(link.path) ? 'text-primary bg-primary/5' : 'text-neutral-600 hover:text-primary hover:bg-neutral-100'
              }`}
            >
              {link.name}
            </Link>
          ))}
          
          {user && (
            <>
              <div className="h-6 w-px bg-neutral-200 mx-4"></div>
              <div className="flex items-center space-x-3">
                <Link
                  to="/dashboard"
                  className="flex items-center space-x-2 bg-primary text-white px-5 py-2.5 rounded-full text-sm font-bold shadow-lg shadow-primary/20 hover:scale-105 transition-standard"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
                <button
                  onClick={onLogout}
                  className="text-neutral-400 hover:text-red-600 p-2 transition-standard"
                  title="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-xl bg-neutral-100 text-neutral-600 hover:text-primary focus:outline-none transition-standard"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden absolute w-full transition-all duration-300 ease-in-out ${isOpen ? 'top-full opacity-100 pointer-events-auto' : '-top-[500px] opacity-0 pointer-events-none'}`}>
        <div className="mx-4 mt-2 p-6 rounded-[32px] glass border border-neutral-200 shadow-2xl space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-5 py-4 rounded-2xl text-base font-bold transition-standard ${isActive(link.path) ? 'bg-primary text-white shadow-lg' : 'text-neutral-700 hover:bg-primary/5'}`}
            >
              <span>{link.name}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          ))}
          {user && (
            <div className="pt-4 border-t border-neutral-100 flex flex-col space-y-3">
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="w-full text-center py-4 rounded-2xl bg-primary text-white font-bold shadow-lg"
              >
                Go to Dashboard
              </Link>
              <button
                onClick={() => { onLogout(); setIsOpen(false); }}
                className="w-full text-center py-4 rounded-2xl bg-red-50 text-red-600 font-bold"
              >
                Log Out
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
