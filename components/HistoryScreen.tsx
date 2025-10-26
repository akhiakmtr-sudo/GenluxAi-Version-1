
import React from 'react';
import { useGenerationHistory } from '../hooks/useGenerationHistory';
import { ImageHistoryItem, VideoHistoryItem } from '../types';
import { PlayIcon, TrashIcon } from './icons';

export const HistoryScreen: React.FC = () => {
    const { history: imageHistory, clearHistory: clearImageHistory, isLoadingHistory: isLoadingImageHistory } = useGenerationHistory<ImageHistoryItem>('imageHistory');
    const { history: videoHistory, clearHistory: clearVideoHistory, isLoadingHistory: isLoadingVideoHistory } = useGenerationHistory<VideoHistoryItem>('videoHistory');

    const handleClearAll = () => {
        if (window.confirm('Are you sure you want to clear all generation history? This cannot be undone.')) {
            clearImageHistory();
            clearVideoHistory();
        }
    };
    
    const isLoading = isLoadingImageHistory || isLoadingVideoHistory;
    const hasHistory = imageHistory.length > 0 || videoHistory.length > 0;

    return (
        <div className="p-4 md:p-6 max-w-5xl mx-auto">
             <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Generation History</h1>
                {hasHistory && !isLoading && (
                     <button 
                        onClick={handleClearAll}
                        className="flex items-center px-4 py-2 bg-red-600/10 text-red-500 rounded-lg hover:bg-red-600/20 transition-colors font-semibold"
                    >
                        <TrashIcon className="w-5 h-5 mr-2" />
                        Clear All
                    </button>
                )}
            </div>
            
            {isLoading && <p>Loading history...</p>}

            {!isLoading && !hasHistory && (
                 <div className="text-center py-16">
                    <p className="text-gray-500 dark:text-gray-400">You haven't generated anything yet.</p>
                </div>
            )}
            
            {!isLoading && hasHistory && (
                <div className="space-y-8">
                    {imageHistory.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Images</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                                {imageHistory.map(item => (
                                    <div key={item.id} className="group relative rounded-lg overflow-hidden shadow-lg">
                                        <img src={item.imageUrl} alt={item.prompt} className="w-full h-full object-cover aspect-square" />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
                                            <p className="text-white text-xs line-clamp-3">{item.prompt}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}

                    {videoHistory.length > 0 && (
                        <section>
                            <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-gray-200">Videos</h2>
                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {videoHistory.map(item => (
                                    <div key={item.id} className="group relative rounded-lg overflow-hidden shadow-lg bg-gray-800 aspect-video flex items-center justify-center">
                                       {item.inputImageUrl ? (
                                            <img src={`data:image/jpeg;base64,${item.inputImageUrl}`} alt="Input" className="w-full h-full object-cover"/>
                                        ) : (
                                            <PlayIcon className="w-12 h-12 text-brand-purple" />
                                        )}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-2 flex items-end">
                                            <p className="text-white text-xs line-clamp-3">{item.prompt}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    )}
                </div>
            )}
        </div>
    );
};
