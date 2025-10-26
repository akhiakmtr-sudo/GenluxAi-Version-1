import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { Spinner } from './Spinner';
import { SendIcon, DownloadIcon } from './icons';
import { useGenerationHistory } from '../hooks/useGenerationHistory';
import { ImageHistoryItem } from '../types';
import { HistorySection } from './HistorySection';
import { ActiveView } from './MainApp';

interface ImageGeneratorProps {
  setActiveView: (view: ActiveView) => void;
}

const USAGE_KEY = 'genlux_usage';
const IMAGE_LIMIT = 2;

const getUsage = () => {
    try {
        const stored = localStorage.getItem(USAGE_KEY);
        return stored ? JSON.parse(stored) : { image: 0, video: 0 };
    } catch {
        return { image: 0, video: 0 };
    }
};

const recordImageUsage = () => {
    const usage = getUsage();
    usage.image = (usage.image || 0) + 1;
    localStorage.setItem(USAGE_KEY, JSON.stringify(usage));
};

export const ImageGenerator: React.FC<ImageGeneratorProps> = ({ setActiveView }) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const { history, addToHistory, clearHistory, isLoadingHistory } = useGenerationHistory<ImageHistoryItem>('imageHistory');

  const handleGenerate = async () => {
    const usage = getUsage();
    if ((usage.image || 0) >= IMAGE_LIMIT) {
        setError('You have reached your free image generation limit. Please upgrade for more.');
        return;
    }

    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const generatedImageUrl = await generateImage(prompt);
      setImageUrl(generatedImageUrl);
      addToHistory({ prompt, imageUrl: generatedImageUrl });
      recordImageUsage();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleHistoryClick = (item: ImageHistoryItem) => {
    setPrompt(item.prompt);
    setImageUrl(item.imageUrl);
    setError(null);
  };
  
  const handleCreateNew = () => {
    setImageUrl(null);
    setError(null);
  }

  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-2xl text-center">
          {isLoading && <Spinner message="Generating your masterpiece..." />}
          {error && (
            <div className="text-red-500 bg-red-500/10 p-4 rounded-md">
                <p>{error}</p>
                {error.includes('limit') && (
                    <button 
                        onClick={() => setActiveView('pricing')}
                        className="mt-3 px-4 py-2 bg-brand-purple text-white rounded-md font-semibold hover:bg-opacity-90 transition-colors"
                    >
                        Upgrade Plan
                    </button>
                )}
            </div>
          )}
          {imageUrl && !isLoading && (
            <div>
              <img src={imageUrl} alt={prompt} className="rounded-lg shadow-2xl mx-auto max-h-[60vh] object-contain mb-6" />
               <div className="flex justify-center space-x-4">
                <a
                  href={imageUrl}
                  download={`genlux-ai-image-${Date.now()}.jpeg`}
                  className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-purple hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900"
                >
                  <DownloadIcon className="w-5 h-5 mr-2" />
                  Download
                </a>
                <button 
                  onClick={handleCreateNew} 
                  className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple"
                >
                  Create New
                </button>
              </div>
            </div>
          )}
          {!imageUrl && !isLoading && !error && (
            <div className="text-gray-600 dark:text-gray-500">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-300">Image Generation</h2>
              <p className="mt-2">Describe the image you want to create.</p>
            </div>
          )}
        </div>
      </div>
      
      <HistorySection<ImageHistoryItem>
        title="Image Generation History"
        history={history}
        isLoading={isLoadingHistory}
        onClear={clearHistory}
        renderItem={(item) => (
          <div key={item.id} className="flex items-center p-2 bg-gray-100 dark:bg-gray-900 rounded-md hover:bg-gray-200/50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors" onClick={() => handleHistoryClick(item)}>
            <img src={item.imageUrl} alt={item.prompt} className="w-16 h-16 rounded object-cover mr-4 flex-shrink-0" />
            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 truncate" title={item.prompt}>{item.prompt}</p>
          </div>
        )}
      />

      <div className="w-full max-w-3xl mx-auto pt-4">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleGenerate();
              }
            }}
            placeholder="A futuristic city skyline at sunset, with flying cars..."
            className="w-full p-4 pr-16 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl resize-none focus:ring-2 focus:ring-brand-purple focus:outline-none"
            rows={1}
            disabled={isLoading}
          />
          <button
            onClick={handleGenerate}
            disabled={isLoading || !prompt.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-brand-purple text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-opacity-90 transition-colors"
          >
            <SendIcon className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};