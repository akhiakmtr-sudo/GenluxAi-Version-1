
import React from 'react';
import { KeyIcon } from './icons';

interface ApiKeySelectorProps {
  onSelectKey: () => void;
}

export const ApiKeySelector: React.FC<ApiKeySelectorProps> = ({ onSelectKey }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8">
      <div className="max-w-md">
        <KeyIcon className="w-16 h-16 mx-auto text-brand-purple" />
        <h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">API Key Required for Video Generation</h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          The Veo video generation model requires you to select your own API key. This is a mandatory step to proceed. Your key will be used for all video generation requests.
        </p>
        <button
          onClick={onSelectKey}
          className="mt-6 inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-purple hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900"
        >
          Select API Key
        </button>
         <p className="mt-4 text-sm text-gray-500">
          By proceeding, you acknowledge that charges may apply. For more information, please see the{' '}
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" rel="noopener noreferrer" className="text-brand-purple hover:underline">
            billing documentation
          </a>.
        </p>
      </div>
    </div>
  );
};
