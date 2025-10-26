
import React, { useState, useEffect, useRef } from 'react';
import { MenuIcon, BackArrowIcon, HistoryIconV2, DiamondIcon, MoonIcon, SunIcon, LogoutIcon } from './icons';
import { ActiveView } from './MainApp';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onLogout: () => void;
  theme: string;
  toggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeView, setActiveView, onLogout, theme, toggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMenuLink = (view: ActiveView) => {
    setActiveView(view);
    setIsMenuOpen(false);
  };

  const handleLogoutClick = () => {
    onLogout();
    setIsMenuOpen(false);
  }

  return (
    <header className="flex items-center justify-between p-2 md:p-4 bg-gray-50 dark:bg-gray-900 sticky top-0 z-20 h-16 shrink-0 border-b border-gray-200 dark:border-gray-800">
      <div className="w-12">
        {activeView !== 'dashboard' ? (
          <button 
            onClick={() => setActiveView('dashboard')} 
            className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
            aria-label="Go back to dashboard"
          >
            <BackArrowIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
          </button>
        ) : (
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors" 
              aria-label="Open menu"
            >
              <MenuIcon className="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </button>
            {isMenuOpen && (
              <div className="absolute left-0 mt-2 w-56 origin-top-left bg-white dark:bg-gray-800 rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none py-2">
                <button
                  onClick={() => handleMenuLink('history')}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                >
                  <HistoryIconV2 className="w-5 h-5 mr-3" />
                  History
                </button>
                <button
                  onClick={handleLogoutClick}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <LogoutIcon className="w-5 h-5 mr-3" />
                  Logout
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 flex justify-center">
        {activeView === 'dashboard' && (
             <button onClick={() => setActiveView('pricing')} className="px-5 py-2 text-sm font-semibold text-gray-900 dark:text-white bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 rounded-full transition-colors flex items-center space-x-2">
                <DiamondIcon className="w-4 h-4 text-brand-purple" />
                <span>Upgrade</span>
            </button>
        )}
        {activeView === 'image' && <h2 className="text-xl font-bold text-gray-900 dark:text-white">Image Generation</h2>}
        {activeView === 'video' && <h2 className="text-xl font-bold text-gray-900 dark:text-white">Video Generation</h2>}
        {activeView === 'pricing' && <h2 className="text-xl font-bold text-gray-900 dark:text-white">Subscription Plans</h2>}
        {activeView === 'history' && <h2 className="text-xl font-bold text-gray-900 dark:text-white">History</h2>}
      </div>

      <div className="w-12 flex justify-end">
        <button 
          onClick={toggleTheme} 
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors" 
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <SunIcon className="w-6 h-6 text-yellow-400" />
          ) : (
            <MoonIcon className="w-6 h-6 text-gray-700" />
          )}
        </button>
      </div>
    </header>
  );
};
