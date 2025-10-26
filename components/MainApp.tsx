
import React, { useState } from 'react';
import { ImageGenerator } from './ImageGenerator';
import { VideoGenerator } from './VideoGenerator';
import { Header } from './Header';
import { Dashboard } from './Dashboard';
import { PricingScreen } from './PricingScreen';
import { HistoryScreen } from './HistoryScreen';

export type ActiveView = 'dashboard' | 'image' | 'video' | 'pricing' | 'history';

interface MainAppProps {
  onLogout: () => void;
  theme: string;
  toggleTheme: () => void;
}

export const MainApp: React.FC<MainAppProps> = ({ onLogout, theme, toggleTheme }) => {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');

  const handleSetView = (view: ActiveView) => {
    setActiveView(view);
  };
  
  const goBackToDashboard = () => setActiveView('dashboard');

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <Header 
        activeView={activeView} 
        setActiveView={setActiveView} 
        onLogout={onLogout}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <main className="flex-1 overflow-y-auto">
        {activeView === 'dashboard' && <Dashboard setActiveView={handleSetView} />}
        {activeView === 'image' && <ImageGenerator setActiveView={handleSetView} />}
        {activeView === 'video' && <VideoGenerator setActiveView={handleSetView} />}
        {activeView === 'pricing' && <PricingScreen setActiveView={goBackToDashboard} />}
        {activeView === 'history' && <HistoryScreen />}
      </main>
    </div>
  );
};
