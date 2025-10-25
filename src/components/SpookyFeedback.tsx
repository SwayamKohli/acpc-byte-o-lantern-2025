import { useState, useEffect, useRef } from 'react';

type SpookyFeedbackProps = {
  isVisible: boolean;
  onHidden: () => void;
  isCorrect?: boolean;
};

export default function SpookyFeedback({ isVisible, onHidden, isCorrect = true }: SpookyFeedbackProps) {
  const [show, setShow] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Enhanced emojis for correct and incorrect feedback
  const correctEmojis = ['👻', '🎃', '🍭', '🍬', '🔮', '🦉', '🦇', '🦄', '✨', '⭐', '🌟', '💫'];
  const incorrectEmojis = ['💀', '🕷️', '🕸️', '⚰️', '🧟', '🧛', '😈', '👹', '🔥', '💥', '⚡', '💢'];
  
  const emojis = isCorrect ? correctEmojis : incorrectEmojis;
  const message = isCorrect ? "🎉 CORRECT! 🎉" : "❌ WRONG! ❌";
  const audioName = isCorrect ? 'witch_laugh' : 'ghost_moan';

  useEffect(() => {
    if (isVisible) {
      setShow(true);
      
      // Play appropriate spooky sound
      const audio = new Audio(`/audio/${audioName}.ogg`);
      audio.volume = 0.4;
      audio.play().catch(e => console.warn('Audio play failed:', e));
      audioRef.current = audio;

      // Auto-hide after 4 seconds
      const timer = setTimeout(() => {
        setShow(false);
        onHidden();
      }, 4000);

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
    const count = 60; // Increased number of emojis

    for (let i = 0; i < count; i++) {
      const size = Math.random() * 40 + 25; // Random size between 25-65px
      const left = Math.random() * 100; // Random horizontal position
      const top = Math.random() * 100; // Random vertical position
      const animationDelay = Math.random() * 2; // Random animation delay
      const animationDuration = Math.random() * 4 + 3; // Random animation duration 3-7s
      const rotation = Math.random() * 360; // Random rotation

      emojiElements.push(
        <div
          key={i}
          style={{
            position: 'absolute',
            left: `${left}%`,
            top: `${top}%`,
            fontSize: `${size}px`,
            color: isCorrect ? '#FF7F00' : '#FF0000',
            textShadow: isCorrect 
              ? `0 0 ${size/3}px rgba(255,127,0,0.9), 0 0 ${size/2}px rgba(255,127,0,0.6)`
              : `0 0 ${size/3}px rgba(255,0,0,0.9), 0 0 ${size/2}px rgba(255,0,0,0.6)`,
            animation: `float ${animationDuration}s ease-in-out ${animationDelay}s infinite, rotate ${animationDuration * 1.5}s linear ${animationDelay}s infinite`,
            zIndex: 1001,
            pointerEvents: 'none',
            transform: `rotate(${rotation}deg)`,
            filter: 'drop-shadow(0 0 10px currentColor)',
            opacity: 0.9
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
          ? 'linear-gradient(135deg, rgba(0, 100, 0, 0.15) 0%, rgba(255, 127, 0, 0.15) 50%, rgba(138, 3, 3, 0.1) 100%)' 
          : 'linear-gradient(135deg, rgba(138, 3, 3, 0.3) 0%, rgba(50, 0, 0, 0.25) 50%, rgba(0, 0, 0, 0.2) 100%)',
        backdropFilter: 'blur(3px)',
        zIndex: 1000,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        animation: 'glitch 0.3s infinite, fadeIn 0.5s ease-in',
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      {/* Center message with enhanced styling */}
      <div style={{
        fontSize: '4.5rem',
        color: isCorrect ? '#4CFF4C' : '#FF4C4C',
        textShadow: isCorrect
          ? `0 0 20px rgba(76,255,76,0.9),
             0 0 40px rgba(76,255,76,0.7),
             0 0 60px rgba(76,255,76,0.5),
             0 5px 10px rgba(0,0,0,0.8)`
          : `0 0 20px rgba(255,76,76,0.9),
             0 0 40px rgba(255,76,76,0.7),
             0 0 60px rgba(255,76,76,0.5),
             0 5px 10px rgba(0,0,0,0.8)`,
        fontFamily: 'var(--font-sans)',
        fontWeight: 'bold',
        zIndex: 1002,
        textAlign: 'center',
        textTransform: 'uppercase',
        letterSpacing: '4px',
        animation: 'pulse 0.4s infinite alternate, shake 0.5s ease-in-out',
        WebkitTextStroke: '2px rgba(0,0,0,0.3)',
        padding: '1rem 2rem',
        background: isCorrect
          ? 'radial-gradient(ellipse at center, rgba(76,255,76,0.2) 0%, transparent 70%)'
          : 'radial-gradient(ellipse at center, rgba(255,76,76,0.2) 0%, transparent 70%)',
        borderRadius: '20px',
        border: `3px solid ${isCorrect ? 'rgba(76,255,76,0.5)' : 'rgba(255,76,76,0.5)'}`,
        boxShadow: isCorrect
          ? '0 0 50px rgba(76,255,76,0.6), inset 0 0 30px rgba(76,255,76,0.2)'
          : '0 0 50px rgba(255,76,76,0.6), inset 0 0 30px rgba(255,76,76,0.2)'
      }}>
        {message}
      </div>

      {/* Background emojis */}
      {renderEmojis()}

      {/* Particle burst effect */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        width: '200px',
        height: '200px',
        transform: 'translate(-50%, -50%)',
        background: isCorrect
          ? 'radial-gradient(circle, rgba(76,255,76,0.3) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(255,76,76,0.3) 0%, transparent 70%)',
        animation: 'burst 3s ease-out',
        zIndex: 999,
        pointerEvents: 'none'
      }} />

      <style>
        {`
          @keyframes glitch {
            0%, 100% { transform: translateX(0); }
            20% { transform: translateX(-3px) translateY(2px); }
            40% { transform: translateX(3px) translateY(-2px); }
            60% { transform: translateX(-2px) translateY(3px); }
            80% { transform: translateX(2px) translateY(-3px); }
          }
          
          @keyframes float {
            0%, 100% { 
              transform: translateY(0) rotate(0deg) scale(1); 
              opacity: 0.9;
            }
            25% {
              transform: translateY(-30px) rotate(90deg) scale(1.1);
              opacity: 1;
            }
            50% { 
              transform: translateY(-60px) rotate(180deg) scale(0.9); 
              opacity: 0.8;
            }
            75% {
              transform: translateY(-30px) rotate(270deg) scale(1.05);
              opacity: 1;
            }
          }
          
          @keyframes rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          @keyframes pulse {
            0% { transform: scale(1); }
            100% { transform: scale(1.08); }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0) rotate(0deg); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px) rotate(-2deg); }
            20%, 40%, 60%, 80% { transform: translateX(5px) rotate(2deg); }
          }
          
          @keyframes fadeIn {
            0% { opacity: 0; }
            100% { opacity: 1; }
          }
          
          @keyframes burst {
            0% { 
              width: 50px; 
              height: 50px; 
              opacity: 1; 
            }
            100% { 
              width: 800px; 
              height: 800px; 
              opacity: 0; 
            }
          }
        `}
      </style>
    </div>
  );
}