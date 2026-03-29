import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../constants';
import { AlertCircle, Navigation, Phone, Share2, CheckCircle2, X, Calendar } from 'lucide-react';

export const AlertDetailsScreen: React.FC<{ onAccept: () => void }> = ({ onAccept }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-32"
    >
      <section className="bg-primary-container text-on-primary-container px-6 py-12 grid grid-cols-12">
        <div className="col-span-12 md:col-span-8">
          <p className="font-label uppercase tracking-[0.15rem] text-sm font-bold opacity-90 mb-2">LIVE ALERT</p>
          <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter uppercase mb-6">URGENT REQUEST</h1>
          <div className="flex items-center gap-3">
            <AlertCircle size={20} fill="currentColor" />
            <span className="font-label uppercase tracking-widest text-sm font-bold">Priority: Critical</span>
          </div>
        </div>
      </section>

      <div className="px-6 -mt-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-5 bg-surface-container-lowest p-8 shadow-xl rounded-xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>
              <p className="font-label uppercase tracking-widest text-xs text-on-surface-variant font-bold mb-8">Required Type</p>
              <div className="flex items-baseline gap-2">
                <span className="text-9xl font-black text-primary tracking-tighter">O+</span>
                <span className="text-2xl font-bold text-on-surface-variant uppercase">Positive</span>
              </div>
              <p className="mt-6 text-on-surface-variant leading-relaxed max-w-xs">
                High-priority match required for immediate transfusion. Patient stability depends on donor arrival within 45 minutes.
              </p>
            </div>

            <div className="col-span-12 md:col-span-7 space-y-6">
              <div className="bg-surface-container-low p-8 rounded-xl">
                <div className="flex justify-between items-start mb-12">
                  <div>
                    <p className="font-label uppercase tracking-widest text-xs text-on-surface-variant font-bold mb-2">Destination</p>
                    <h2 className="text-3xl font-bold tracking-tight">Lagos University Teaching Hospital</h2>
                    <p className="text-on-surface-variant mt-1">LUTH, Idi-Araba, Lagos</p>
                  </div>
                  <div className="bg-surface-container-lowest px-4 py-2 rounded-lg text-center">
                    <span className="block text-2xl font-black text-primary">2.1</span>
                    <span className="block font-label text-[10px] font-bold opacity-60 uppercase">KM AWAY</span>
                  </div>
                </div>

                <div className="w-full h-48 rounded-lg overflow-hidden relative group">
                  <img 
                    className="w-full h-full object-cover" 
                    src={IMAGES.MAP_ALERT}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-3 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Navigation className="text-primary" size={16} />
                      <span className="text-xs font-bold uppercase tracking-tight">ETA: 12 MINS</span>
                    </div>
                    <button className="text-primary text-xs font-bold uppercase tracking-widest underline">Open Maps</button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-surface-container-low p-6 rounded-xl">
                  <p className="font-label uppercase tracking-widest text-[10px] text-on-surface-variant font-bold mb-4">Case Reference</p>
                  <p className="text-xl font-bold">#VP-99201</p>
                </div>
                <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-secondary">
                  <p className="font-label uppercase tracking-widest text-[10px] text-on-surface-variant font-bold mb-4">Impact</p>
                  <p className="text-xl font-bold text-secondary">SAVE 1 LIFE</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="fixed bottom-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl px-6 py-6 flex flex-col md:flex-row gap-4 items-center justify-center border-t border-neutral-100">
        <div className="w-full max-w-5xl flex gap-4">
          <button className="flex-1 bg-surface-container-highest text-on-surface py-4 px-8 rounded-xl font-label text-xs font-black uppercase tracking-widest hover:bg-surface-container-high transition-all active:scale-95 flex items-center justify-center gap-2">
            <X size={16} />
            Decline
          </button>
          <button 
            onClick={onAccept}
            className="flex-[2] bg-primary-container text-on-primary-container py-4 px-8 rounded-xl font-label text-xs font-black uppercase tracking-widest shadow-[0_8px_24px_rgba(211,47,47,0.2)] hover:opacity-90 transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <CheckCircle2 size={20} />
            Accept Request
          </button>
        </div>
      </footer>
    </motion.div>
  );
};

export const ConfirmationScreen: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto px-6 pt-10 pb-32"
    >
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-12 w-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
            <CheckCircle2 size={24} fill="currentColor" />
          </div>
          <span className="font-label uppercase tracking-[0.05rem] text-xs font-bold text-secondary">Action Confirmed</span>
        </div>
        <h2 className="text-4xl font-black tracking-tight text-on-surface leading-tight">
          Thank you for responding
        </h2>
        <p className="mt-4 text-on-surface-variant leading-relaxed">
          Your acceptance has been logged. The hospital is expecting your arrival. Please proceed with caution.
        </p>
      </div>

      <div className="space-y-6">
        <div className="bg-surface-container-lowest rounded-xl p-6 shadow-xl border-l-4 border-primary">
          <div className="flex justify-between items-start mb-6">
            <div>
              <span className="font-label uppercase tracking-[0.05rem] text-[10px] font-bold text-on-surface-variant block mb-1">Destination</span>
              <h3 className="text-2xl font-bold text-on-surface">Lagos University Teaching Hospital (LUTH)</h3>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <Navigation className="text-primary mt-1" size={20} />
              <p className="text-on-surface-variant text-sm leading-snug">
                Ishaga Road, Idi-Araba, Surulere,<br />Lagos, Nigeria
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="text-primary" size={20} />
              <p className="text-on-surface-variant text-sm">ETA: 14 mins (Current Traffic)</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div className="h-48 w-full rounded-xl overflow-hidden relative group">
            <img 
              className="w-full h-full object-cover" 
              src={IMAGES.MAP_TRACKING}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
              <span className="bg-surface-container-lowest/90 backdrop-blur px-3 py-1 rounded text-[10px] font-bold uppercase tracking-wider text-on-surface">Live Route Tracking</span>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button className="w-full h-16 bg-primary-container text-on-primary-container rounded-xl flex items-center justify-center gap-3 active:scale-95 transition-transform duration-200">
              <Navigation size={24} fill="currentColor" />
              <span className="font-label uppercase tracking-[0.05rem] text-sm font-bold">Navigate</span>
            </button>
            <div className="grid grid-cols-2 gap-3">
              <button className="h-14 bg-surface-container-highest text-primary rounded-xl flex items-center justify-center gap-2 active:opacity-80 transition-all">
                <Phone size={20} />
                <span className="font-label uppercase tracking-[0.05rem] text-[11px] font-bold">Call Hospital</span>
              </button>
              <button className="h-14 bg-surface-container-highest text-on-surface-variant rounded-xl flex items-center justify-center gap-2 active:opacity-80 transition-all">
                <Share2 size={20} />
                <span className="font-label uppercase tracking-[0.05rem] text-[11px] font-bold">Share Location</span>
              </button>
            </div>
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-t border-white/20">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(16,109,32,0.6)] animate-pulse"></div>
            <span className="font-label uppercase tracking-[0.05rem] text-[10px] font-bold text-on-surface">Mission Active</span>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-on-surface-variant opacity-70">Lives Impacted</p>
            <p className="text-sm font-black text-secondary">+1</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
