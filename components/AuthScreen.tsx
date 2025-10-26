
import React, { useState } from 'react';
import { LogoIcon } from './icons';

interface AuthScreenProps {
  onLogin: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin();
  };

  const handleDemoLogin = () => {
    setEmail('demo@genlux.ai');
    setPassword('password123');
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-lg">
        <div className="flex flex-col items-center">
          <LogoIcon className="w-16 h-16 text-brand-purple" />
          <h1 className="mt-4 text-4xl font-extrabold text-gray-900">Genlux AI</h1>
          <p className="mt-2 text-gray-500">Welcome to the future of creation</p>
        </div>
        
        <div className="flex justify-center border-b border-gray-200">
          <button 
            onClick={() => setIsLogin(true)} 
            className={`px-6 py-2 text-lg font-medium transition-colors duration-300 ${isLogin ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500'}`}>
            Login
          </button>
          <button 
            onClick={() => setIsLogin(false)} 
            className={`px-6 py-2 text-lg font-medium transition-colors duration-300 ${!isLogin ? 'text-brand-purple border-b-2 border-brand-purple' : 'text-gray-500'}`}>
            Sign Up
          </button>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">Email address</label>
              <input 
                id="email-address" 
                name="email" 
                type="email" 
                autoComplete="email" 
                required 
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-brand-purple focus:border-brand-purple focus:z-10 sm:text-sm rounded-t-md" 
                placeholder="Email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">Password</label>
              <input 
                id="password" 
                name="password" 
                type="password" 
                autoComplete="current-password" 
                required 
                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 bg-gray-100 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-brand-purple focus:border-brand-purple focus:z-10 sm:text-sm rounded-b-md" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <div>
            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-brand-purple hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple focus:ring-offset-white transition-colors duration-300">
              {isLogin ? 'Sign in' : 'Create Account'}
            </button>
          </div>
          <div className="text-center !mt-4">
            <button 
              type="button"
              onClick={handleDemoLogin} 
              className="text-sm font-medium text-brand-purple hover:text-opacity-80 transition-colors"
            >
                Use demo credentials
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
