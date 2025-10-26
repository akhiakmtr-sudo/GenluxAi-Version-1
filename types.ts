
export enum AppMode {
  Image = 'image',
  Video = 'video',
}

export type AspectRatio = '16:9' | '9:16';
export type VideoResolution = '720p' | '1080p';

export interface HistoryItem {
  id: string;
  prompt: string;
  timestamp: number;
}

export interface ImageHistoryItem extends HistoryItem {
  imageUrl: string;
}

export interface VideoHistoryItem extends HistoryItem {
  videoUrl: string;
  aspectRatio: AspectRatio;
  resolution: VideoResolution;
  inputImageUrl?: string;
}