import { useState, useEffect, useRef } from 'react';

type SpookyFeedbackProps = {
  isVisible: boolean;
  onHidden: () => void;
  isCorrect?: boolean; // New prop to determine correct/incorrect
};

export default function SpookyFeedback({ isVisible, onHidden, isCorrect = true }: SpookyFeedbackProps) {
  const [show, setShow] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Emojis for correct and incorrect feedback
  const correctEmojis = ['👻', '🎃', '🍭', '🍬', '🔮', '🦉', '🦇', '🦄'];
  const incorrectEmojis = ['💀', '🕷️', '🕸️', '⚰️', '🧟', '🧛', '😈', '👹'];
  
  const emojis = isCorrect ? correctEmojis : incorrectEmojis;
  const message = isCorrect ? "🎉 Correct! 🎉" : "❌ Wrong! ❌";
  const audioName = isCorrect ? 'witch_laugh' : 'ghost_moan';

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      
      // Play appropriate spooky sound
      const audio = new Audio(`/audio/${audioName}.ogg`);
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
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current = null;
        }
      };
    }
  }, [isVisible, isCorrect]);

  if (!show) return null;

  // Create many emojis for full-screen effect
  const renderEmojis = () => {
    const emojiElements = [];
    const count = 50; // Number of emojis to show

    for (let i = 0; i < count; i++) {
      const size = Math.random() * 30 + 20; // Random size between 20-50px
      const left = Math.random() * 100; // Random horizontal position
      const top = Math.random() * 100; // Random vertical position
      const animationDelay = Math.random() * 5; // Random animation delay
      const animationDuration = Math.random() * 3 + 2; // Random animation duration

      emojiElements.push(
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${left}%`,
            top: `${top}%`,
            fontSize: `${size}px`,
            color: isCorrect ? '#FF7F00' : '#FF0000',
            textShadow: `0 0 ${size/4}px rgba(${isCorrect ? '255,127,0' : '255,0,0'},0.8)`,
            animation: `float ${animationDuration}s ease-in-out ${animationDelay}s infinite`,
            zIndex: 1001,
            pointerEvents: 'none',
          }}
        >
          {emojis[Math.floor(Math.random() * emojis.length)]}
        </div>
      );
    }
    return emojiElements;
  };

  return (
    <div 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        background: isCorrect 
          ? 'linear-gradient(135deg, rgba(138, 3, 3, 0.2), rgba(0, 100, 0, 0.1))' 
          : 'linear-gradient(135deg, rgba(138, 3, 3, 0.3), rgba(50, 0, 0, 0.2))',
        backdropFilter: 'blur(2px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        animation: 'glitch 0.5s infinite',
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      {/* Center message */}
      <div style={{
        fontSize: '4rem',
        color: isCorrect ? '#4CFF4C' : '#FF4C4C',
        textShadow: `0 0 20px rgba(${isCorrect ? '76,255,76' : '255,76,76'},0.8)`,
        fontFamily: 'var(--font-sans)',
        fontWeight: 'bold',
        zIndex: 1002,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '2px',
        animation: 'pulse 0.5s infinite alternate'
      }}>
        {message}
      </div>

      {/* Background emojis */}
      {renderEmojis()}

      <style>
        {`
          @keyframes glitch {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-5px); }
            40% { transform: translateX(5px); }
            60% { transform: translateX(-3px); }
            80% { transform: translateX(3px); }
          }
          
          @keyframes float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-20px) rotate(10deg); }
          }
          
          @keyframes pulse {
            0% { transform: scale(1); }
            100% { transform: scale(1.05); }
          }
        `}
      </style>
    </div>
  );
}