/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TopBar, BottomNav } from './components/Navigation';
import { HomeScreen } from './components/HomeScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { LearnScreen } from './components/LearnScreen';
import { ImpactScreen } from './components/ImpactScreen';
import { AlertDetailsScreen, ConfirmationScreen } from './components/AlertScreens';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [alertState, setAlertState] = useState<'none' | 'details' | 'confirmed'>('none');

  const renderScreen = () => {
    if (alertState === 'details') {
      return <AlertDetailsScreen onAccept={() => setAlertState('confirmed')} />;
    }
    if (alertState === 'confirmed') {
      return <ConfirmationScreen />;
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen 
            onGetStarted={() => setActiveTab('profile')} 
            onLearnMore={() => setActiveTab('learn')} 
          />
        );
      case 'profile':
        return <ProfileScreen />;
      case 'learn':
        return <LearnScreen />;
      case 'alerts':
        return <AlertDetailsScreen onAccept={() => setAlertState('confirmed')} />;
      case 'impact':
        return <ImpactScreen />;
      default:
        return (
          <HomeScreen 
            onGetStarted={() => setActiveTab('profile')} 
            onLearnMore={() => setActiveTab('learn')} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      <TopBar />
      
      <main className="flex-grow">
        {renderScreen()}
      </main>

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={(tab) => {
          setActiveTab(tab);
          setAlertState('none');
        }} 
      />

      {/* Quick Access to Alert for Demo */}
      {alertState === 'none' && activeTab === 'home' && (
        <div className="fixed bottom-40 right-6 z-50">
          <button 
            onClick={() => setAlertState('details')}
            className="bg-primary text-white p-4 rounded-full shadow-2xl animate-bounce"
          >
            <span className="material-symbols-outlined">emergency</span>
          </button>
        </div>
      )}
    </div>
  );
}
