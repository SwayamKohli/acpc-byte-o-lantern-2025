import { usePerformanceMode } from '../hooks/usePerformanceMode';

export default function VideoBackground() {
  const { isLowPerformance } = usePerformanceMode();

  // Skip video on low-end or reduced motion
  if (isLowPerformance) return null;

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        overflow: 'hidden',
      }}
    >
      {/* Bats Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          minWidth: '100%',
          minHeight: '100%',
          objectFit: 'cover',
          opacity: 0.15, // Very subtle
          pointerEvents: 'none',
        }}
      >
        <source src="/videos/halloween-bat.mp4" type="video/mp4" />
      </video>

      {/* CSS Smoke Overlay */}
      <div
        className="smoke-overlay"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 20% 30%, rgba(138, 3, 3, 0.03) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(255, 127, 0, 0.02) 0%, transparent 50%)
          `,
          animation: 'pulseSmoke 8s infinite alternate',
          pointerEvents: 'none',
        }}
      />

      <style>
        {`
          @keyframes pulseSmoke {
            0% { opacity: 0.6; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </div>
  );
}