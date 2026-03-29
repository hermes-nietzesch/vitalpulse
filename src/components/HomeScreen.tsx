import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../constants';
import { ShieldCheck, Heart, ArrowRight } from 'lucide-react';

interface HomeScreenProps {
  onGetStarted: () => void;
  onLearnMore: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onGetStarted, onLearnMore }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-screen-xl mx-auto px-6 pt-12 pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
        <div className="lg:col-span-7 flex flex-col space-y-6">
          <h2 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-on-surface">
            Save Lives <br />Near You
          </h2>
          <p className="text-lg md:text-xl text-on-surface-variant max-w-md font-light leading-relaxed">
            Get notified when your blood type is needed. Join a network of responders dedicated to rapid life-saving interventions.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row gap-4">
            <button 
              onClick={onGetStarted}
              className="bg-primary-container text-on-primary-container py-5 px-10 rounded-xl font-bold uppercase tracking-widest text-sm hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-primary/20"
            >
              Get Started
            </button>
            <button 
              onClick={onLearnMore}
              className="bg-surface-container-highest text-primary py-5 px-10 rounded-xl font-bold uppercase tracking-widest text-sm hover:bg-surface-container-high transition-all"
            >
              Learn More
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-container/10 rounded-full blur-3xl"></div>
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
            <img 
              alt="Medical professional" 
              className="w-full h-full object-cover" 
              src={IMAGES.MEDICAL_PROFESSIONAL}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-6">
              <span className="text-white text-xs font-bold tracking-widest uppercase mb-1">Impact Report</span>
              <p className="text-white font-medium">1,204 Successful matches this month in Nigeria.</p>
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 bg-surface-container-lowest p-6 rounded-xl shadow-xl border border-outline-variant/10 hidden md:block">
            <div className="flex flex-col">
              <span className="text-3xl font-black text-primary leading-none">O+</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter text-on-surface-variant">High Demand</span>
            </div>
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col space-y-4">
          <Heart className="text-primary" size={32} />
          <h3 className="text-lg font-bold uppercase tracking-tight">Rapid Response</h3>
          <p className="text-sm text-on-surface-variant">Instant push notifications when a match is verified within 5km of your location.</p>
        </div>
        <div className="bg-surface-container-lowest p-8 rounded-xl flex flex-col space-y-4 shadow-sm border border-outline-variant/5">
          <ShieldCheck className="text-primary" size={32} />
          <h3 className="text-lg font-bold uppercase tracking-tight">Secure & Private</h3>
          <p className="text-sm text-on-surface-variant">Your medical data is encrypted. We only share your contact details during active emergencies.</p>
        </div>
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col space-y-4">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <ArrowRight className="text-white" size={20} />
          </div>
          <h3 className="text-lg font-bold uppercase tracking-tight">Direct Impact</h3>
          <p className="text-sm text-on-surface-variant">See exactly how your donation saved lives through our real-time impact tracker.</p>
        </div>
      </section>
    </motion.div>
  );
};
