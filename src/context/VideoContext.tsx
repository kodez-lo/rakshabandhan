import React, { createContext, useContext } from 'react';
import { VIDEO_ASSETS } from '../config/videos';

interface VideoState {
  loadingVideo: string;
  heroVideo: string;
  giftVideo: string;
  loadingPoster: string;
  heroPoster: string;
  giftPoster: string;
}

const videoState: VideoState = {
  loadingVideo: VIDEO_ASSETS.loading,
  heroVideo: VIDEO_ASSETS.hero,
  giftVideo: VIDEO_ASSETS.gift,
  loadingPoster: VIDEO_ASSETS.posters.loading,
  heroPoster: VIDEO_ASSETS.posters.hero,
  giftPoster: VIDEO_ASSETS.posters.gift,
};

const VideoContext = createContext<VideoState>(videoState);

export const VideoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <VideoContext.Provider value={videoState}>{children}</VideoContext.Provider>
);

export const useVideos = () => useContext(VideoContext);
