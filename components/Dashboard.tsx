
import React from 'react';
import { ImageIcon, VideoIcon } from './icons';
import { ActiveView } from './MainApp';

interface DashboardProps {
  setActiveView: (view: 'image' | 'video') => void;
}

const FeatureCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
}> = ({ icon, title, description, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-center text-center w-full p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl hover:border-brand-purple dark:hover:border-brand-purple transition-all duration-300 transform hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-brand-purple"
  >
    <div className="p-4 bg-brand-purple/10 rounded-full mb-4">
      {icon}
    </div>
    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
    <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{description}</p>
  </button>
);


export const Dashboard: React.FC<DashboardProps> = ({ setActiveView }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-4 md:p-6">
      <div className="w-full max-w-2xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">Hello!</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">What would you like to create today?</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FeatureCard 
            icon={<ImageIcon className="w-8 h-8 text-brand-purple" />}
            title="Create an Image"
            description="Turn your ideas into stunning visuals with AI."
            onClick={() => setActiveView('image')}
          />
           <FeatureCard 
            icon={<VideoIcon className="w-8 h-8 text-brand-purple" />}
            title="Generate a Video"
            description="Bring your stories to life from text or images."
            onClick={() => setActiveView('video')}
          />
        </div>
      </div>
    </div>
  );
};
