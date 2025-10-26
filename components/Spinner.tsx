
import React from 'react';

interface SpinnerProps {
  message?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 border-4 border-gray-300 dark:border-gray-600 border-t-brand-purple rounded-full animate-spin"></div>
      {message && <p className="text-gray-600 dark:text-gray-400 text-lg">{message}</p>}
    </div>
  );
};
