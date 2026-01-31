
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

const BackToHome: React.FC = () => {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/')}
      className="group fixed top-24 left-4 md:left-8 z-40 flex items-center space-x-2 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full shadow-lg border border-neutral-200 text-primary font-bold transition-all hover:scale-105 hover:bg-white active:scale-95 animate-slide-in-left"
    >
      <div className="bg-primary/5 p-1.5 rounded-full group-hover:bg-primary/10 transition-colors">
        <ArrowLeft className="w-4 h-4" />
      </div>
      <span className="text-sm">Back to Home</span>
    </button>
  );
};

export default BackToHome;
