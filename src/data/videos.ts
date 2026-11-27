// Videos are being updated by the client. Swap files, titles and durations
// here; every player and playlist reads from this list.
//
// To use YouTube: paste the video id (the part after "v=" or "youtu.be/")
// into `youtube`. Players then load a lightweight YouTube embed on tap.
// Without an id, the self-hosted MP4 in /public/media/video/ is used.

export type Video = {
  id: string;
  brother: 'justin' | 'nick';
  title: string;
  duration: string; // m:ss
  seconds: number;
  file: string; // under /public/media/video/
  poster: string;
  youtube?: string;
  transcript?: string;
};

export const videos: Video[] = [
  { id: 'justin-1', brother: 'justin', title: 'Who are you, and what’s your connection to Central Florida real estate?', duration: '0:13', seconds: 13, file: 'justin-1.mp4', poster: 'justin-1.jpg' },
  { id: 'justin-2', brother: 'justin', title: 'How did you get into real estate?', duration: '0:48', seconds: 48, file: 'justin-2.mp4', poster: 'justin-2.jpg' },
  { id: 'justin-3', brother: 'justin', title: 'What do people say it’s like to work with you?', duration: '0:32', seconds: 32, file: 'justin-3.mp4', poster: 'justin-3.jpg' },
  { id: 'justin-4', brother: 'justin', title: 'What do you do when you’re not working?', duration: '0:40', seconds: 40, file: 'justin-4.mp4', poster: 'justin-4.jpg' },
  { id: 'justin-5', brother: 'justin', title: 'What would you say to someone on the fence about reaching out?', duration: '0:33', seconds: 33, file: 'justin-5.mp4', poster: 'justin-5.jpg' },
  { id: 'nick-1', brother: 'nick', title: 'Who are you, and what’s your connection to Central Florida real estate?', duration: '0:23', seconds: 23, file: 'nick-1.mp4', poster: 'nick-1.jpg' },
  { id: 'nick-2', brother: 'nick', title: 'How did you get into real estate?', duration: '0:32', seconds: 32, file: 'nick-2.mp4', poster: 'nick-2.jpg' },
  { id: 'nick-3', brother: 'nick', title: 'What do people say it’s like to work with you?', duration: '0:40', seconds: 40, file: 'nick-3.mp4', poster: 'nick-3.jpg' },
  { id: 'nick-4', brother: 'nick', title: 'What do you do when you’re not working?', duration: '0:37', seconds: 37, file: 'nick-4.mp4', poster: 'nick-4.jpg' },
  { id: 'nick-5', brother: 'nick', title: 'What would you say to someone on the fence about reaching out?', duration: '0:46', seconds: 46, file: 'nick-5.mp4', poster: 'nick-5.jpg' },
];

export const byBrother = (b: 'justin' | 'nick') => videos.filter((v) => v.brother === b);
export const total = (b: 'justin' | 'nick') => {
  const s = byBrother(b).reduce((a, v) => a + v.seconds, 0);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};
