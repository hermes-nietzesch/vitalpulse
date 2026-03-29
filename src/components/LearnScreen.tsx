import React from 'react';
import { motion } from 'motion/react';
import { Droplet, Users, ShieldCheck, CheckCircle2, BookOpen, Bolt } from 'lucide-react';

export const LearnScreen: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto px-6 py-8 space-y-12 pb-32"
    >
      <section className="relative overflow-hidden rounded-xl bg-primary-container text-on-primary-container p-8 shadow-sm">
        <div className="relative z-10 space-y-4">
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-[10px] font-bold tracking-widest uppercase">Safety First</span>
          <h2 className="text-4xl md:text-5xl font-black leading-tight tracking-tighter">1 DONATION.<br/>3 LIVES SAVED.</h2>
          <p className="text-lg opacity-90 max-w-md font-medium">Your data is secured under NDPR protection standards. We prioritize your privacy as much as your impact.</p>
          <div className="pt-4">
            <button className="bg-white text-primary px-6 py-3 rounded-xl font-bold uppercase tracking-wider text-sm hover:bg-surface-container-lowest transition-colors">Find a Center</button>
          </div>
        </div>
        <div className="absolute -right-16 -bottom-16 opacity-10">
          <Droplet size={320} fill="currentColor" />
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-2xl font-black tracking-tighter">WHO CAN YOU SAVE?</h3>
          <p className="text-neutral-500 text-sm uppercase tracking-widest font-bold">Blood Type Matching Chart</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2 bg-surface-container-low p-6 rounded-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Droplet className="text-primary" size={32} fill="currentColor" />
                <span className="font-black text-4xl">O-</span>
              </div>
              <h4 className="text-xl font-bold mb-2">The Universal Hero</h4>
              <p className="text-on-surface-variant leading-relaxed">As an O- donor, your blood can be given to patients of <strong>any blood type</strong>. You are the most critical resource in emergencies.</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-surface-container-highest rounded-lg text-xs font-bold">GIVES TO ALL</span>
              <span className="px-3 py-1 bg-surface-container-highest rounded-lg text-xs font-bold">EMERGENCY FIRST-RESPONDER</span>
            </div>
          </div>
          <div className="space-y-4">
            <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-primary">
              <div className="flex justify-between items-start">
                <span className="font-black text-2xl">A+</span>
                <Users className="text-primary" size={24} />
              </div>
              <p className="text-xs font-bold text-neutral-400 mt-2 uppercase tracking-widest">Can give to</p>
              <p className="text-lg font-bold">A+, AB+</p>
            </div>
            <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-primary">
              <div className="flex justify-between items-start">
                <span className="font-black text-2xl">B+</span>
                <Users className="text-primary" size={24} />
              </div>
              <p className="text-xs font-bold text-neutral-400 mt-2 uppercase tracking-widest">Can give to</p>
              <p className="text-lg font-bold">B+, AB+</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="space-y-1">
          <h3 className="text-2xl font-black tracking-tighter text-right md:text-left">MYTHS VS FACTS</h3>
          <p className="text-neutral-500 text-sm uppercase tracking-widest font-bold text-right md:text-left">Debunking common fears</p>
        </div>
        <div className="space-y-4">
          {[
            { myth: "Donating makes you weak for a long time.", fact: "Your body replaces blood fluids within 48 hours. Most donors return to light activity almost immediately after resting for 15 minutes." },
            { myth: "I can catch diseases from donating blood.", fact: "We use 100% sterile, single-use disposable kits for every donor. There is absolutely zero risk of contracting infections through the process." }
          ].map((item, i) => (
            <div key={i} className="group bg-surface-container-lowest overflow-hidden rounded-xl transition-all hover:bg-neutral-50">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-1/3 bg-neutral-900 text-white p-6 flex items-center justify-center text-center italic font-medium">
                  "{item.myth}"
                </div>
                <div className="p-6 md:w-2/3 flex items-start gap-4">
                  <CheckCircle2 className="text-secondary" size={32} />
                  <div>
                    <h4 className="font-bold text-secondary uppercase text-xs tracking-widest mb-1">The Reality</h4>
                    <p className="text-on-surface-variant">{item.fact}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-8 bg-surface-container-low p-8 rounded-2xl">
        <div className="text-center space-y-1">
          <h3 className="text-2xl font-black tracking-tighter">THE 15-MINUTE JOURNEY</h3>
          <p className="text-neutral-500 text-sm uppercase tracking-widest font-bold">Simple, fast, and heroic</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {[
            { step: 1, title: "REGISTER", desc: "Basic details and a quick health history check on the app." },
            { step: 2, title: "QUICK CHECK", desc: "A mini-physical check (HB level, BP, Pulse) at the center." },
            { step: 3, title: "DONATE", desc: "The actual donation takes only 8-10 minutes. Relax and refresh!" }
          ].map((item) => (
            <div key={item.step} className="relative z-10 text-center space-y-4">
              <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto text-xl font-black">{item.step}</div>
              <div className="space-y-2">
                <h4 className="font-bold text-lg">{item.title}</h4>
                <p className="text-sm text-on-surface-variant">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="text-center py-10">
        <p className="text-neutral-400 font-bold uppercase tracking-[0.2rem] text-[10px] mb-4">READY TO SAVE A LIFE?</p>
        <button className="bg-primary text-white font-black px-10 py-5 rounded-xl uppercase tracking-widest active:scale-95 transition-all shadow-lg shadow-primary/20">
          Schedule Your First Donation
        </button>
      </section>
    </motion.div>
  );
};
