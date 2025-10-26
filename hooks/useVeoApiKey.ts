import { useState, useEffect, useCallback } from 'react';

// This is a mock of the 'window.aistudio' object for type safety and development.
// In a real environment, this object would be provided by the host.
declare global {
  // Fix for line 8: Defined an `AIStudio` interface to resolve a TypeScript global type declaration conflict.
  // The error indicated that `window.aistudio` must have the type `AIStudio`.
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    aistudio?: AIStudio;
  }
}

export const useVeoApiKey = () => {
  const [isApiKeySelected, setIsApiKeySelected] = useState(false);
  const [needsKeySelection, setNeedsKeySelection] = useState(false);

  const checkApiKey = useCallback(async () => {
    if (window.aistudio) {
      try {
        const hasKey = await window.aistudio.hasSelectedApiKey();
        setIsApiKeySelected(hasKey);
        if (!hasKey) {
          setNeedsKeySelection(true);
        }
        return hasKey;
      } catch (error) {
        console.error("Error checking for API key:", error);
        setIsApiKeySelected(false);
        setNeedsKeySelection(true);
        return false;
      }
    } else {
      console.warn("aistudio object not found on window. Assuming key is available via environment for local dev.");
      // For local development where window.aistudio doesn't exist, assume key is present.
      setIsApiKeySelected(true);
      setNeedsKeySelection(false);
      return true;
    }
  }, []);

  useEffect(() => {
    checkApiKey();
  }, [checkApiKey]);

  const handleSelectKey = useCallback(async () => {
    if (window.aistudio) {
      try {
        await window.aistudio.openSelectKey();
        // Assume success after opening the dialog to avoid race conditions.
        // The next API call will validate the key.
        setIsApiKeySelected(true);
        setNeedsKeySelection(false);
      } catch (error) {
        console.error("Error opening API key selection:", error);
      }
    }
  }, []);
  
  const resetApiKey = useCallback(() => {
      setIsApiKeySelected(false);
      setNeedsKeySelection(true);
  }, []);

  return { isApiKeySelected, needsKeySelection, checkApiKey, handleSelectKey, resetApiKey };
};
