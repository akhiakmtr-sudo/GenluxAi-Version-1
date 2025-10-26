
import React, { useState } from 'react';
import { HistoryIcon, TrashIcon, ChevronDownIcon } from './icons';

interface HistorySectionProps<T> {
  title: string;
  history: T[];
  onClear: () => void;
  renderItem: (item: T) => React.ReactNode;
  isLoading: boolean;
}

export const HistorySection = <T extends { id: string }>({ title, history, onClear, renderItem, isLoading }: HistorySectionProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);

  if (history.length === 0 && !isLoading) {
    return null;
  }

  const SkeletonItem = () => (
    <div className="flex items-center p-2 bg-gray-100 dark:bg-gray-900 rounded-md animate-pulse">
      <div className="w-16 h-16 rounded bg-gray-300 dark:bg-gray-700 mr-4 flex-shrink-0"></div>
      <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
    </div>
  );

  return (
    <div className="w-full max-w-3xl mx-auto pt-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex justify-between items-center p-4 text-left"
          aria-expanded={isOpen}
          aria-controls="history-content"
          disabled={isLoading}
        >
          <div className="flex items-center">
            <HistoryIcon className="w-6 h-6 mr-3 text-gray-500 dark:text-gray-400" />
            <h3 className="font-semibold text-gray-800 dark:text-white">{title} {isLoading ? '' : `(${history.length})`}</h3>
          </div>
          <div className="flex items-center">
            {isOpen && !isLoading && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClear();
                }}
                className="text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 mr-4 transition-colors"
                aria-label="Clear history"
              >
                <TrashIcon className="w-5 h-5" />
              </button>
            )}
            <ChevronDownIcon className={`w-6 h-6 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </div>
        </button>
        {isOpen && (
          <div id="history-content" className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="max-h-60 overflow-y-auto space-y-4 pr-2">
              {isLoading ? (
                <>
                  <SkeletonItem />
                  <SkeletonItem />
                  <SkeletonItem />
                </>
              ) : (
                history.map(renderItem)
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
