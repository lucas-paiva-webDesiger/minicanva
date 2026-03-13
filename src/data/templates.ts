import type { ProjectData } from '../types';

export const templates: Record<string, ProjectData> = {
  instagramPost: {
    width: 1080,
    height: 1080,
    zoom: 0.5,
    background: '#ffffff',
    layers: [],
  },
  youtubeThumb: {
    width: 1280,
    height: 720,
    zoom: 0.45,
    background: '#0f172a',
    layers: [],
  },
  instagramStory: {
    width: 1080,
    height: 1920,
    zoom: 0.28,
    background: '#f8fafc',
    layers: [],
  },
  banner: {
    width: 1920,
    height: 1080,
    zoom: 0.3,
    background: '#e2e8f0',
    layers: [],
  },
};
