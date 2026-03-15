import { useEffect } from 'react';
import websiteAudio from '../../assests/audio/web.mp3';

const SESSION_KEY = 'technexus-audio-played';

export function BackgroundAudio() {
  useEffect(() => {
    if (typeof window !== 'undefined' && window.sessionStorage.getItem(SESSION_KEY) === 'true') {
      return;
    }

    const audio = new Audio(websiteAudio);
    audio.loop = false;
    audio.volume = 0.35;

    let disposed = false;

    const cleanupInteractionListeners = () => {
      window.removeEventListener('click', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
      window.removeEventListener('touchstart', handleFirstInteraction);
    };

    const attemptPlay = async () => {
      try {
        await audio.play();
        window.sessionStorage.setItem(SESSION_KEY, 'true');
        cleanupInteractionListeners();
      } catch {
        if (!disposed) {
          window.addEventListener('click', handleFirstInteraction, { once: true });
          window.addEventListener('keydown', handleFirstInteraction, { once: true });
          window.addEventListener('touchstart', handleFirstInteraction, { once: true });
        }
      }
    };

    const handleFirstInteraction = () => {
      void attemptPlay();
    };

    void attemptPlay();

    return () => {
      disposed = true;
      cleanupInteractionListeners();
      audio.pause();
      audio.currentTime = 0;
    };
  }, []);

  return null;
}
