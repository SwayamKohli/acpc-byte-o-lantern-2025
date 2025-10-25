import { useState, useEffect } from 'react';

type CountdownProps = {
  targetDate: Date;
  onComplete?: () => void;
};

export default function CountdownTimer({ targetDate, onComplete }: CountdownProps) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const diff = targetDate.getTime() - now;
      
      if (diff <= 0) {
        setIsComplete(true);
        onComplete?.();
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      return { days, hours, minutes, seconds };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onComplete]);

  if (isComplete) {
    return (
      <div style={{ 
        textAlign: 'center',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(0, 255, 0, 0.1) 0%, rgba(57, 255, 20, 0.1) 100%)',
        borderRadius: '12px',
        border: '2px solid rgba(57, 255, 20, 0.5)',
        boxShadow: '0 0 20px rgba(57, 255, 20, 0.3), inset 0 0 20px rgba(57, 255, 20, 0.1)',
        marginBottom: '1.5rem',
        animation: 'pulse 2s ease-in-out infinite'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: '#39FF14',
          textShadow: '0 0 10px rgba(57, 255, 20, 0.8), 0 0 20px rgba(57, 255, 20, 0.5)',
          marginBottom: '0.5rem'
        }}>
          🎃 EVENT HAS STARTED! 🎃
        </div>
        <div style={{
          fontSize: '1rem',
          color: '#88ff88',
          fontStyle: 'italic'
        }}>
          The haunted house doors are now open...
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginBottom: '2rem' }}>
      <h3 style={{
        textAlign: 'center',
        color: '#FF7F00',
        fontSize: '1.3rem',
        marginBottom: '1rem',
        textShadow: '0 0 10px rgba(255, 127, 0, 0.5)',
        fontFamily: 'var(--font-sans)',
        letterSpacing: '1px'
      }}>
        ⏳ Event Begins In ⏳
      </h3>
      
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '1rem',
        flexWrap: 'wrap',
        padding: '1.5rem',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(26, 10, 10, 0.6) 100%)',
        borderRadius: '12px',
        border: '2px solid rgba(255, 127, 0, 0.3)',
        boxShadow: '0 8px 32px rgba(255, 127, 0, 0.2), inset 0 0 20px rgba(255, 127, 0, 0.05)'
      }}>
        {Object.entries(timeLeft).map(([unit, value], index) => (
          <div 
            key={unit} 
            style={{
              textAlign: 'center',
              minWidth: '70px',
              animation: 'fadeInUp 0.6s ease-out forwards',
              animationDelay: `${index * 0.1}s`,
              opacity: 0
            }}
          >
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              color: '#FF7F00',
              background: 'linear-gradient(135deg, rgba(255, 127, 0, 0.2) 0%, rgba(255, 153, 51, 0.2) 100%)',
              padding: '0.5rem 0.75rem',
              borderRadius: '10px',
              border: '2px solid rgba(255, 127, 0, 0.4)',
              boxShadow: '0 4px 15px rgba(255, 127, 0, 0.3), inset 0 0 10px rgba(255, 127, 0, 0.1)',
              marginBottom: '0.5rem',
              fontFamily: 'monospace',
              textShadow: '0 0 10px rgba(255, 127, 0, 0.8), 0 2px 4px rgba(0, 0, 0, 0.8)',
              transition: 'transform 0.3s ease',
              position: 'relative',
              overflow: 'hidden'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1) rotate(2deg)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1) rotate(0deg)';
            }}
            >
              {/* Shimmer effect */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                animation: 'shimmer 3s infinite',
                pointerEvents: 'none'
              }}></div>
              {String(value).padStart(2, '0')}
            </div>
            <div style={{
              fontSize: '0.85rem',
              color: '#bbb',
              textTransform: 'uppercase',
              fontWeight: '600',
              letterSpacing: '1px',
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)'
            }}>
              {unit}
            </div>
          </div>
        ))}
      </div>

      {/* Spooky message */}
      <p style={{
        textAlign: 'center',
        marginTop: '1rem',
        fontSize: '0.9rem',
        color: '#888',
        fontStyle: 'italic'
      }}>
        👻 Prepare yourself for the spooky challenges ahead...
      </p>

      <style>{`
        @keyframes shimmer {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}