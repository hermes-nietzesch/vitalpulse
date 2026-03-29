import React from 'react';
import { motion } from 'motion/react';
import { 
  Award, Verified, Share2, MessageCircle, Facebook, Instagram, Linkedin, X, Lock, Medal, 
  Flame, Flag, UserPlus, Zap, Target, Trophy, Heart 
} from 'lucide-react';

export const ImpactScreen: React.FC = () => {
  const badgeCategories = [
    {
      title: 'MILESTONE BADGES',
      badges: [
        { id: 1, name: 'BRONZE', status: 'UNLOCKED', color: 'text-secondary', icon: Medal },
        { id: 5, name: 'SILVER', status: 'UNLOCKED', color: 'text-secondary', icon: Medal },
        { id: 'gold', name: 'GOLD', status: 'UNLOCKED', color: 'text-secondary', icon: Medal },
        { id: 'plat', name: 'PLATINUM', status: '25 DONATIONS', color: 'text-neutral-500', locked: true, icon: Lock },
      ]
    },
    {
      title: 'STREAK & CONSISTENCY',
      badges: [
        { id: 'streak3', name: '3-MONTH STREAK', status: 'UNLOCKED', color: 'text-orange-500', icon: Flame },
        { id: 'streak6', name: '6-MONTH STREAK', status: 'LOCKED', color: 'text-neutral-500', locked: true, icon: Lock },
        { id: 'early', name: 'EARLY RESPONDER', status: 'UNLOCKED', color: 'text-blue-500', icon: Zap },
        { id: 'weekend', name: 'WEEKEND WARRIOR', status: 'LOCKED', color: 'text-neutral-500', locked: true, icon: Lock },
      ]
    },
    {
      title: 'CAMPAIGNS & COMMUNITY',
      badges: [
        { id: 'regional', name: 'REGIONAL HERO', status: 'UNLOCKED', color: 'text-red-500', icon: Flag },
        { id: 'refer1', name: 'LIFE SAVER X1', status: 'UNLOCKED', color: 'text-purple-500', icon: UserPlus },
        { id: 'refer5', name: 'LIFE SAVER X5', status: 'LOCKED', color: 'text-neutral-500', locked: true, icon: Lock },
        { id: 'world', name: 'WORLD BLOOD DAY', status: 'LOCKED', color: 'text-neutral-500', locked: true, icon: Lock },
      ]
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-screen-xl mx-auto px-6 pt-8 space-y-10 pb-32"
    >
      {/* Current Status Card */}
      <section className="bg-surface-container-low p-8 rounded-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">CURRENT STATUS</p>
            <div className="flex items-center gap-3">
              <h2 className="text-4xl font-black text-on-surface tracking-tighter">GOLD DONOR</h2>
              <div className="bg-secondary/10 text-secondary px-2 py-1 rounded text-[10px] font-bold flex items-center gap-1">
                <Flame size={12} fill="currentColor" />
                3 MONTH STREAK
              </div>
            </div>
            <p className="text-sm text-on-surface-variant max-w-xs">You have saved up to 30 lives through consistent dedication.</p>
          </div>
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-primary-container flex items-center justify-center rounded-full shadow-lg border-4 border-white">
              <Award className="text-on-primary-container" size={48} fill="currentColor" />
            </div>
          </div>
        </div>
        <div className="mt-8 space-y-3">
          <div className="flex justify-between items-end">
            <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-primary">12 / 25 DONATIONS</p>
            <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">PLATINUM LEVEL</p>
          </div>
          <div className="h-2 w-full bg-surface-container-highest rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[48%] rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Bento */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'LIVES SAVED', value: '30', icon: Heart, color: 'text-red-500' },
          { label: 'DONATIONS', value: '12', icon: Target, color: 'text-blue-500' },
          { label: 'REFERRALS', value: '3', icon: UserPlus, color: 'text-purple-500' },
          { label: 'RANK', value: '#124', icon: Trophy, color: 'text-orange-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
            <div className="flex items-center justify-between mb-2">
              <stat.icon size={16} className={stat.color} />
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-tighter">{stat.label}</span>
            </div>
            <p className="text-2xl font-black text-on-surface">{stat.value}</p>
          </div>
        ))}
      </section>

      {/* Official Recognition */}
      <section className="space-y-4">
        <h3 className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">OFFICIAL RECOGNITION</h3>
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-primary-container rounded-xl blur opacity-10 group-hover:opacity-20 transition duration-1000"></div>
          <div className="relative bg-surface-container-lowest border-l-8 border-primary p-8 rounded-xl shadow-sm">
            <div className="flex justify-between items-start mb-12">
              <div className="space-y-1">
                <p className="text-2xl font-black tracking-tighter text-on-surface">LIFE SAVER CERTIFIED</p>
                <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-primary">OFFICIAL BLOOD DONOR RECORD</p>
              </div>
              <Verified className="text-primary-container opacity-20" size={40} />
            </div>
            <div className="space-y-8">
              <div>
                <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">PRESENTED TO</p>
                <p className="text-3xl font-bold tracking-tight text-on-surface">Chidi Anthony</p>
              </div>
              <div className="flex justify-between items-end border-t border-outline-variant pt-6">
                <div>
                  <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">LAST DONATION</p>
                  <p className="font-bold text-on-surface">OCT 24, 2023</p>
                </div>
                <div className="text-right">
                  <p className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500">CERTIFICATE ID</p>
                  <p className="font-mono text-[10px] text-neutral-400">NG-BD-992-001</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Share Section */}
      <section className="bg-surface-container-low p-6 rounded-xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-wrap justify-center gap-4">
          <button title="WhatsApp" className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/10 transition-colors">
            <MessageCircle size={24} fill="currentColor" />
          </button>
          <button title="Facebook" className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#1877F2] hover:bg-[#1877F2]/10 transition-colors">
            <Facebook size={24} fill="currentColor" />
          </button>
          <button title="X" className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-on-surface hover:bg-surface-container-highest transition-colors">
            <X size={24} />
          </button>
          <button title="Instagram" className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#E4405F] hover:bg-[#E4405F]/10 transition-colors">
            <Instagram size={24} />
          </button>
          <button title="LinkedIn" className="w-12 h-12 rounded-full bg-surface-container-lowest flex items-center justify-center text-[#0A66C2] hover:bg-[#0A66C2]/10 transition-colors">
            <Linkedin size={24} fill="currentColor" />
          </button>
        </div>
        <button className="w-full md:w-auto px-10 py-4 bg-primary text-on-primary font-bold rounded-xl active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
          <Share2 size={18} />
          SHARE CERTIFICATE
        </button>
      </section>

      {/* Badges Categories */}
      <div className="space-y-12 pb-12">
        {badgeCategories.map((category, catIdx) => (
          <section key={catIdx} className="space-y-6">
            <h3 className="font-sans text-[10px] font-bold tracking-widest uppercase text-neutral-500 px-1">{category.title}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {category.badges.map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <div 
                    key={i} 
                    className={`bg-surface-container-lowest p-6 rounded-xl text-center space-y-4 border-b-4 transition-all hover:scale-[1.02] ${badge.locked ? 'border-transparent grayscale opacity-50' : 'border-secondary'}`}
                  >
                    <div className={`mx-auto w-16 h-16 rounded-full flex items-center justify-center ${badge.locked ? 'bg-surface-container-highest text-neutral-400' : 'bg-secondary/5'}`}>
                      <Icon 
                        size={32} 
                        className={badge.locked ? 'text-neutral-400' : badge.color.replace('text-', 'text-')} 
                        fill={badge.locked ? 'none' : 'currentColor'} 
                      />
                    </div>
                    <div>
                      <p className="font-bold text-on-surface text-sm">{badge.name}</p>
                      <p className={`font-sans text-[10px] font-bold uppercase ${badge.color}`}>{badge.status}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </motion.div>
  );
};
