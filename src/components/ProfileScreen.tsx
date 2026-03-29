import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../constants';
import { Verified, ChevronDown, Calendar, Heart } from 'lucide-react';

export const ProfileScreen: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-screen-xl mx-auto px-6 pt-12 pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <section className="lg:col-span-5 space-y-6">
          <label className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold text-primary block">
            STEP 04 — MEDICAL PROFILE
          </label>
          <h2 className="text-5xl font-black tracking-tighter leading-none text-on-surface">
            Your Blood <br />Is Your <span className="text-primary-container">Identity.</span>
          </h2>
          <p className="text-lg text-on-surface-variant max-w-md leading-relaxed">
            Accurate blood details ensure that during critical emergencies, no time is lost. This information is encrypted and accessible only to certified medical personnel.
          </p>
          <div className="bg-surface-container-low p-4 rounded-xl border-l-4 border-primary flex items-start gap-4">
            <Verified className="text-primary" size={24} />
            <div>
              <p className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold">Privacy Protocol</p>
              <p className="text-xs text-on-surface-variant">Data handled under Nigeria Data Protection Regulation (NDPR).</p>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 lg:pl-12">
          <div className="bg-surface-container-lowest p-8 rounded-2xl shadow-[0_12px_32px_rgba(26,28,28,0.04)] space-y-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold text-on-surface-variant block">Blood Type</label>
                <div className="relative">
                  <select defaultValue="" className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary py-3 text-lg font-bold appearance-none cursor-pointer">
                    <option disabled value="">Select Type</option>
                    <option>A</option>
                    <option>B</option>
                    <option>AB</option>
                    <option>O</option>
                  </select>
                  <ChevronDown className="absolute right-0 top-3 pointer-events-none text-outline" size={20} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold text-on-surface-variant block">Rhesus Factor</label>
                <div className="flex gap-4">
                  <button className="flex-1 py-3 border-b-2 border-primary text-primary font-black text-center transition-all bg-primary/5">
                    + POSITIVE
                  </button>
                  <button className="flex-1 py-3 border-b-2 border-outline-variant text-on-surface-variant font-bold text-center hover:bg-surface-container transition-all">
                    - NEGATIVE
                  </button>
                </div>
              </div>

              <div className="md:col-span-2 space-y-2">
                <label className="font-sans uppercase tracking-[0.05rem] text-[10px] font-bold text-on-surface-variant block">Last Donation Date</label>
                <div className="relative">
                  <input 
                    className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:ring-0 focus:border-primary py-3 text-lg font-medium appearance-none" 
                    type="date" 
                  />
                  <Calendar className="absolute right-0 top-3 pointer-events-none text-outline" size={20} />
                </div>
              </div>

              <div className="md:col-span-2 flex items-center gap-3 py-4">
                <input 
                  className="w-5 h-5 rounded-sm border-2 border-outline-variant text-primary focus:ring-primary transition-all" 
                  id="unknown" 
                  type="checkbox" 
                />
                <label className="font-sans uppercase tracking-[0.05rem] text-xs font-bold text-on-surface cursor-pointer select-none" htmlFor="unknown">
                  I don't know my blood type
                </label>
              </div>
            </div>

            <div className="pt-6 space-y-4">
              <button className="w-full bg-primary-container text-on-primary-container py-5 rounded-xl font-black text-lg tracking-tight shadow-lg active:scale-[0.98] transition-all hover:bg-primary">
                CONTINUE TO VERIFICATION
              </button>
              <p className="text-center text-[10px] font-bold font-sans uppercase tracking-[0.1rem] text-outline">
                Secure 256-bit Encryption Active
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4">
            <div className="bg-secondary/5 p-6 rounded-2xl flex flex-col justify-between h-40">
              <Heart className="text-secondary" size={40} fill="currentColor" />
              <p className="text-xs font-bold leading-tight uppercase tracking-wider">Universal Donor Insights</p>
            </div>
            <div className="relative overflow-hidden rounded-2xl h-40">
              <img 
                alt="Clinical environment" 
                className="absolute inset-0 w-full h-full object-cover grayscale opacity-40" 
                src={IMAGES.MEDICAL_EQUIPMENT}
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent p-6 flex items-end">
                <p className="text-[10px] font-bold uppercase tracking-widest">Medical Grade</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};
