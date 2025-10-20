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
    return <div className="text-center" style={{ color: '#FF7F00', fontSize: '1.2rem' }}>Event has started!</div>;
  }

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      gap: '0.75rem', 
      marginBottom: '1.5rem',
      flexWrap: 'wrap'
    }}>
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} style={{ 
          textAlign: 'center',
          minWidth: '60px'
        }}>
          <div style={{ 
            fontSize: '1.8rem', 
            fontWeight: 'bold', 
            color: '#FF7F00',
            backgroundColor: 'rgba(0,0,0,0.3)',
            padding: '0.25rem 0.5rem',
            borderRadius: '6px'
          }}>
            {String(value).padStart(2, '0')}
          </div>
          <div style={{ fontSize: '0.75rem', color: '#aaa', textTransform: 'uppercase' }}>
            {unit}
          </div>
        </div>
      ))}
    </div>
  );
}