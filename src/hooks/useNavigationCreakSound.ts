import { useEffect, useRef } from 'react';

export function useNavigationCreakSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if ('ontouchstart' in window) return; // Skip on touch devices

    const audio = new Audio('/audio/door_creak.ogg');
    audio.volume = 0.6;
    audioRef.current = audio;

    const playCreak = () => {
      const isMuted = localStorage.getItem('byteo_muted') === 'true';
      if (!isMuted) {
        audio.currentTime = 0;
        audio.play().catch((err) => console.warn('Creak play failed:', err));
      }
    };

    // Play on click of any link/button
    const clickable = document.querySelectorAll('a, button, [role="button"]');
    clickable.forEach((el) => el.addEventListener('click', playCreak));

    // Play also when leaving page (optional spooky touch)
    window.addEventListener('beforeunload', playCreak);

    return () => {
      clickable.forEach((el) => el.removeEventListener('click', playCreak));
      window.removeEventListener('beforeunload', playCreak);
    };
  }, []);
}