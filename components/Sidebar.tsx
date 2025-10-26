
import React from 'react';
import { AppMode } from '../types';
import { LogoIcon, ImageIcon, VideoIcon } from './icons';

interface SidebarProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full p-3 rounded-lg text-left transition-colors duration-200 ${
      isActive ? 'bg-gray-700 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="ml-3 font-medium">{label}</span>
  </button>
);

export const Sidebar: React.FC<SidebarProps> = ({ mode, setMode }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 bg-gray-800 p-4 border-r border-gray-700">
      <div className="flex items-center mb-8">
        <LogoIcon className="w-10 h-10 text-brand-purple" />
        <h1 className="ml-2 text-2xl font-bold text-white">Genlux AI</h1>
      </div>
      <nav className="flex-1 space-y-2">
        <NavItem
          icon={<ImageIcon className="w-6 h-6" />}
          label="Image Generation"
          isActive={mode === AppMode.Image}
          onClick={() => setMode(AppMode.Image)}
        />
        <NavItem
          icon={<VideoIcon className="w-6 h-6" />}
          label="Video Generation"
          isActive={mode === AppMode.Video}
          onClick={() => setMode(AppMode.Video)}
        />
      </nav>
      <div className="mt-auto text-center text-xs text-gray-500">
        <p>&copy; 2024 Genlux AI</p>
      </div>
    </aside>
  );
};
