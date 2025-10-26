
import { useState, useCallback, useEffect } from 'react';
import type { HistoryItem } from '../types';

export const useGenerationHistory = <T extends HistoryItem>(storageKey: string) => {
  const [history, setHistory] = useState<T[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  useEffect(() => {
    try {
      const storedHistory = localStorage.getItem(storageKey);
      if (storedHistory) {
        setHistory(JSON.parse(storedHistory));
      }
    } catch (error) {
      console.error('Failed to parse history from localStorage', error);
      setHistory([]);
    } finally {
      setIsLoadingHistory(false);
    }
  }, [storageKey]);

  const saveHistory = useCallback((newHistory: T[]) => {
    try {
      setHistory(newHistory);
      localStorage.setItem(storageKey, JSON.stringify(newHistory));
    } catch (error) {
      console.error('Failed to save history to localStorage', error);
    }
  }, [storageKey]);

  const addToHistory = useCallback((item: Omit<T, 'id' | 'timestamp'>) => {
    // This function is memoized with an old `history` value in its closure.
    // To get the latest history, we read directly from localStorage inside this function.
    let currentHistory: T[] = [];
    try {
      const storedHistory = localStorage.getItem(storageKey);
      if (storedHistory) {
        currentHistory = JSON.parse(storedHistory);
      }
    } catch (error) {
        console.error('Failed to parse history from localStorage', error);
    }

    const newItem = {
      ...item,
      id: self.crypto.randomUUID(),
      timestamp: Date.now(),
    } as T;

    saveHistory([newItem, ...currentHistory]);
  }, [storageKey, saveHistory]);

  const clearHistory = useCallback(() => {
    saveHistory([]);
  }, [saveHistory]);

  return { history, addToHistory, clearHistory, isLoadingHistory };
};
