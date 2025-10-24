import { useState, useEffect, useRef } from 'react';

type SpookyFeedbackProps = {
  isVisible: boolean;
  onHidden: () => void;
};

export default function SpookyFeedback({ isVisible, onHidden }: SpookyFeedbackProps) {
  const [show, setShow] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      
      // Play random spooky sound
      const sounds = ['ghost_moan', 'witch_laugh']; // removed 'door_creak' sound
      const sound = sounds[Math.floor(Math.random() * sounds.length)];
      const audio = new Audio(`/audio/${sound}.ogg`);
      audio.volume = 0.4;
      audio.play().catch(e => console.warn('Audio play failed:', e));
      audioRef.current = audio;

      // Auto-hide after 3 seconds
      const timer = setTimeout(() => {
        setShow(false);
        onHidden();
      }, 3000);

      return () => {
        clearTimeout(timer);
        audio?.pause();
      };
    }
  }, [isVisible]);

  if (!show) return null;

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: 'rgba(138, 3, 3, 0.2)', // blood-red tint
        backdropFilter: 'blur(2px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        animation: 'glitch 0.5s infinite',
        pointerEvents: 'none'
      }}
    >
      <div style={{
        fontSize: '5rem',
        color: '#FF7F00',
        textShadow: '0 0 20px rgba(255,127,0,0.8)',
        fontFamily: 'var(--font-sans)',
        animation: 'float 3s ease-in-out infinite'
      }}>
        👻
      </div>

      <style>
    {`
        @keyframes glitch {
        0%, 100% { transform: translateX(0); }
        20% { transform: translateX(-5px); }
        40% { transform: translateX(5px); }
        60% { transform: translateX(-3px); }
        80% { transform: translateX(3px); }
        }
    `}
    </style>

    </div>
  );
}