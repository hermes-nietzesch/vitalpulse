import React, { useState } from 'react';
import { Home, Bell, User, BookOpen, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'alerts', label: 'Alerts', icon: Bell },
    { id: 'learn', label: 'Learn', icon: BookOpen },
    { id: 'impact', label: 'Impact', icon: Award },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-3 bg-white/70 backdrop-blur-md shadow-[0_-4px_16px_rgba(0,0,0,0.04)] border-t border-neutral-100">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center px-4 py-1 rounded-xl transition-all duration-200 active:scale-95 ${
              isActive
                ? 'text-primary bg-primary/5'
                : 'text-neutral-500 hover:text-primary'
            }`}
          >
            <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
            <span className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold mt-1">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};

export const TopBar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white sticky top-0 z-50 border-b border-neutral-100">
      <div className="flex justify-between items-center px-6 py-4 w-full max-w-screen-xl mx-auto relative">
        <div className="flex items-center gap-4">
          <div className="relative">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-neutral-900 cursor-pointer p-1 hover:bg-neutral-50 rounded-full transition-colors"
            >
              <motion.div whileTap={{ scale: 0.9 }}>
                <span className="material-symbols-outlined">menu</span>
              </motion.div>
            </button>

            <AnimatePresence>
              {isMenuOpen && (
                <>
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setIsMenuOpen(false)}
                    className="fixed inset-0 z-40"
                  />
                  <motion.div
                    initial={{ opacity: 0, y: -10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10, scale: 0.95 }}
                    className="absolute left-0 mt-2 w-64 bg-white border border-neutral-100 shadow-xl rounded-2xl z-50 overflow-hidden"
                  >
                    <div className="p-6 space-y-4">
                      <div className="space-y-1">
                        <p className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold text-primary">User Profile</p>
                        <h3 className="text-lg font-black tracking-tight text-neutral-900">enryvanie</h3>
                      </div>
                      
                      <div className="space-y-3 pt-2 border-t border-neutral-50">
                        <div className="flex items-center gap-3 text-neutral-600">
                          <span className="material-symbols-outlined text-sm">mail</span>
                          <span className="text-xs font-medium">enryvanie@gmail.com</span>
                        </div>
                        <div className="flex items-center gap-3 text-neutral-600">
                          <span className="material-symbols-outlined text-sm">call</span>
                          <span className="text-xs font-medium">+234 800 VITAL PULSE</span>
                        </div>
                      </div>

                      <button className="w-full py-2 text-xs font-bold uppercase tracking-widest text-neutral-400 hover:text-primary transition-colors text-left">
                        Sign Out
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
          <h1 className="text-xl font-black tracking-tighter text-neutral-900">VitalPulse</h1>
        </div>
        
        <button className="font-sans uppercase tracking-[0.05rem] text-xs font-bold text-primary hover:bg-primary/5 transition-colors px-3 py-2 rounded-lg">
          EMERGENCY
        </button>
      </div>
    </header>
  );
};

