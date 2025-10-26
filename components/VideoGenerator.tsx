import React, { useState, useCallback, ChangeEvent } from 'react';
import { generateVideo } from '../services/geminiService';
import { Spinner } from './Spinner';
import { SendIcon, UploadIcon, AspectRatioIcon, PlayIcon, SettingsIcon, DownloadIcon } from './icons';
import { AspectRatio, VideoHistoryItem, VideoResolution } from '../types';
import { useGenerationHistory } from '../hooks/useGenerationHistory';
import { HistorySection } from './HistorySection';
import { ActiveView } from './MainApp';

const VEO_LOADING_MESSAGES = [
  "Warming up the digital director's chair...",
  "Choreographing pixels into motion...",
  "Rendering your cinematic vision...",
  "This can take a few minutes, good things come to those who wait!",
  "Finalizing the special effects...",
  "Adjusting the lighting on set...",
  "The digital actors are getting into character...",
];

type VideoGeneratorView = 'input' | 'generating' | 'result';

interface VideoGeneratorProps {
  setActiveView: (view: ActiveView) => void;
}

const USAGE_KEY = 'genlux_usage';
const VIDEO_LIMIT = 1;

const getUsage = () => {
    try {
        const stored = localStorage.getItem(USAGE_KEY);
        return stored ? JSON.parse(stored) : { image: 0, video: 0 };
    } catch {
        return { image: 0, video: 0 };
    }
};

const recordVideoUsage = () => {
    const usage = getUsage();
    usage.video = (usage.video || 0) + 1;
    localStorage.setItem(USAGE_KEY, JSON.stringify(usage));
};


export const VideoGenerator: React.FC<VideoGeneratorProps> = ({ setActiveView }) => {
  const [prompt, setPrompt] = useState('');
  const [image, setImage] = useState<{ file: File; base64: string } | null>(null);
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>('16:9');
  const [resolution, setResolution] = useState<VideoResolution>('720p');
  const [loadingMessage, setLoadingMessage] = useState(VEO_LOADING_MESSAGES[0]);
  const [error, setError] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoBlob, setVideoBlob] = useState<Blob | null>(null);
  const [isFromHistory, setIsFromHistory] = useState(false);
  const [view, setView] = useState<VideoGeneratorView>('input');

  const { history, addToHistory, clearHistory, isLoadingHistory } = useGenerationHistory<VideoHistoryItem>('videoHistory');
  
  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64 = (event.target?.result as string).split(',')[1];
        setImage({ file, base64 });
        setError(null); // Clear error on new image
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt.trim() && !image) {
      setError('Please enter a prompt or upload an image.');
      return;
    }
    
    const usage = getUsage();
    if ((usage.video || 0) >= VIDEO_LIMIT) {
        setError('You have reached your free video generation limit. Please upgrade for more.');
        return;
    }
    
    setView('generating');
    setIsFromHistory(false);
    setError(null);

    const interval = setInterval(() => {
      setLoadingMessage(VEO_LOADING_MESSAGES[Math.floor(Math.random() * VEO_LOADING_MESSAGES.length)]);
    }, 4000);

    try {
      const { blobUrl, blob } = await generateVideo(prompt, image?.base64, aspectRatio, resolution);
      setVideoUrl(blobUrl);
      setVideoBlob(blob);
      addToHistory({
        prompt: prompt || 'Video from image',
        videoUrl: blobUrl, // Note: This blob URL is temporary and only valid for the session
        aspectRatio,
        resolution,
        inputImageUrl: image?.base64,
      });
      recordVideoUsage();
      setView('result');
    } catch (err) {
       const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
       setError(errorMessage);
       setView('input');
    } finally {
      clearInterval(interval);
    }
  }, [prompt, image, aspectRatio, resolution, addToHistory]);

  const handleHistoryClick = (item: VideoHistoryItem) => {
    setPrompt(item.prompt === 'Video from image' ? '' : item.prompt);
    setVideoUrl(item.videoUrl);
    setVideoBlob(null); // Blobs are not stored in history
    setAspectRatio(item.aspectRatio);
    setResolution(item.resolution ?? '720p');
    setImage(null); 
    setError(null);
    setIsFromHistory(true);
    setView('result');
  };

  const handleCreateNew = () => {
    setVideoUrl(null);
    setVideoBlob(null);
    setError(null);
    setView('input');
  };
  
  const handleDownloadVideo = () => {
    if (!videoBlob) return;
    const url = window.URL.createObjectURL(videoBlob);
    const a = document.createElement('a');
    a.style.display = 'none';
    a.href = url;
    a.download = `genlux-ai-video-${Date.now()}.mp4`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    a.remove();
  };


  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      <div className="flex-1 flex items-center justify-center">
        <div className="w-full max-w-4xl text-center">
          {view === 'generating' && <Spinner message={loadingMessage} />}
          
          {view === 'result' && videoUrl && (
            <div>
              <video src={videoUrl} controls autoPlay loop className="rounded-lg shadow-2xl mx-auto max-h-[60vh] object-contain mb-6"></video>
              <div className="flex justify-center space-x-4">
                {!isFromHistory && videoBlob && (
                  <button 
                    onClick={handleDownloadVideo} 
                    className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-brand-purple hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple focus:ring-offset-gray-50 dark:focus:ring-offset-gray-900"
                  >
                    <DownloadIcon className="w-5 h-5 mr-2" />
                    Download
                  </button>
                )}
                <button 
                  onClick={handleCreateNew} 
                  className="inline-flex items-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-base font-medium rounded-md shadow-sm text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-purple"
                >
                  Create New
                </button>
              </div>
            </div>
          )}

          {view === 'input' && !error && (
             <div className="text-gray-600 dark:text-gray-500">
              <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-300">Video Generation</h2>
              <p className="mt-2">Describe the video you want to create, or upload a starting image.</p>
            </div>
          )}
        </div>
      </div>

      <HistorySection<VideoHistoryItem>
        title="Video Generation History"
        history={history}
        isLoading={isLoadingHistory}
        onClear={clearHistory}
        renderItem={(item) => (
          <div key={item.id} className="flex items-center p-2 bg-gray-100 dark:bg-gray-900 rounded-md hover:bg-gray-200/50 dark:hover:bg-gray-700/50 cursor-pointer transition-colors" onClick={() => handleHistoryClick(item)}>
            <div className="w-16 h-16 rounded mr-4 bg-gray-200 dark:bg-gray-700 flex items-center justify-center flex-shrink-0">
                {item.inputImageUrl ? (
                    <img src={`data:image/jpeg;base64,${item.inputImageUrl}`} alt="Input" className="w-full h-full object-cover rounded"/>
                ) : (
                    <PlayIcon className="w-8 h-8 text-brand-purple" />
                )}
            </div>
            <p className="text-sm text-gray-700 dark:text-gray-300 flex-1 truncate" title={item.prompt}>{item.prompt}</p>
          </div>
        )}
      />
      
      {view === 'input' && (
        <div className="w-full max-w-3xl mx-auto pt-4 space-y-4">
          {error && (
            <div className="text-center">
              <p className="text-red-500 p-3 bg-red-500/10 rounded-md">{error}</p>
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
            {/* Image Upload Area */}
            <div className="md:col-span-1">
                <label htmlFor="image-upload" className="cursor-pointer block">
                    <div className="aspect-square border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex flex-col items-center justify-center text-center text-gray-500 dark:text-gray-400 hover:border-brand-purple hover:text-brand-purple transition-colors">
                       {image ? (
                           <img src={URL.createObjectURL(image.file)} alt="Preview" className="w-full h-full object-cover rounded-xl"/>
                       ) : (
                           <>
                            <UploadIcon className="w-8 h-8 mb-2" />
                            <span className="font-semibold">Upload Image</span>
                            <span className="text-xs mt-1">(Optional)</span>
                           </>
                       )}
                    </div>
                </label>
                <input id="image-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                 {image && (
                    <button onClick={() => setImage(null)} className="w-full mt-2 text-sm text-red-500 hover:text-red-400 font-semibold p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20">
                        Remove Image
                    </button>
                )}
            </div>

            {/* Prompt and Controls */}
            <div className="md:col-span-2 flex flex-col h-full">
                <div className="relative flex-1">
                    <textarea
                    value={prompt}
                    onChange={(e) => {
                        setPrompt(e.target.value);
                        setError(null);
                    }}
                    placeholder={image ? "Describe what should happen to the image..." : "A majestic dragon flying over a mountain range..."}
                    className="w-full h-full p-4 pr-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl resize-none focus:ring-2 focus:ring-brand-purple focus:outline-none min-h-[140px]"
                    />
                </div>
                 <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center space-x-1 sm:space-x-2">
                        <button
                            onClick={() => setAspectRatio(aspectRatio === '16:9' ? '9:16' : '16:9')}
                            className="flex items-center space-x-2 p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            title={`Aspect Ratio: ${aspectRatio}`}
                        >
                            <AspectRatioIcon className="w-5 h-5" />
                            <span className="text-sm font-medium hidden sm:inline">{aspectRatio}</span>
                        </button>
                        <div className="h-6 border-l border-gray-300 dark:border-gray-600"></div>
                        <button
                            onClick={() => setResolution(resolution === '720p' ? '1080p' : '720p')}
                            className="flex items-center space-x-2 p-2 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                            title={`Resolution: ${resolution}`}
                        >
                            <SettingsIcon className="w-5 h-5" />
                            <span className="text-sm font-medium hidden sm:inline">{resolution}</span>
                        </button>
                    </div>
                    <button
                        onClick={handleGenerate}
                        disabled={!prompt.trim() && !image}
                        className="flex items-center justify-center px-5 py-3 rounded-xl bg-brand-purple text-white disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-opacity-90 transition-colors font-semibold"
                    >
                        <SendIcon className="w-5 h-5 mr-2" />
                        Generate
                    </button>
                </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};