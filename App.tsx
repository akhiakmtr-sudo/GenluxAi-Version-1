
import React, { useState } from 'react';
import { AuthScreen } from './components/AuthScreen';
import { MainApp } from './components/MainApp';
import { useTheme } from './hooks/useTheme';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, toggleTheme] = useTheme();

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="min-h-screen font-sans bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-300">
      {isAuthenticated ? (
        <MainApp onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />
      ) : (
        <AuthScreen onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;
