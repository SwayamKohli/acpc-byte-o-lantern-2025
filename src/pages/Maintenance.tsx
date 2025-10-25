import { useEffect, useState } from 'react';
import supabase from '../services/supabaseClient';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';

export default function Maintenance() {
  const [message, setMessage] = useState('Event is temporarily paused.');

  useEffect(() => {
    const loadMessage = async () => {
      const { data } = await supabase
        .from('byteo_maintenance')
        .select('message')
        .eq('id', 1)
        .single();
      if (data) setMessage(data.message);
    };
    loadMessage();
  }, []);

  return (
    <div className="container" style={{ textAlign: 'center', paddingTop: '4rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      
      {/* Animated warning icon */}
      <div style={{
        fontSize: '6rem',
        marginBottom: '2rem',
        animation: 'pulse 2s ease-in-out infinite',
        filter: 'drop-shadow(0 0 20px rgba(255, 127, 0, 0.6))'
      }}>
        ⚠️
      </div>

      <h1 className="spooky-title" style={{ marginBottom: '2rem', color: '#FF7F00' }}>
        🔧 Maintenance Mode 🔧
      </h1>

      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '3rem 2rem',
        borderRadius: '16px',
        maxWidth: '650px',
        margin: '0 auto',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)',
        position: 'relative'
      }}>
        {/* Decorative top element */}
        <div style={{
          position: 'absolute',
          top: '-20px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '3rem',
          animation: 'float 3s ease-in-out infinite'
        }}>
          🕷️
        </div>

        {/* Message Box */}
        <div style={{
          background: 'rgba(255, 127, 0, 0.1)',
          padding: '2rem',
          borderRadius: '12px',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          marginBottom: '2rem',
          boxShadow: 'inset 0 0 20px rgba(255, 127, 0, 0.05)'
        }}>
          <p style={{ 
            fontSize: '1.3rem',
            color: '#FF7F00',
            fontWeight: 'bold',
            margin: 0,
            lineHeight: '1.8',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.5)'
          }}>
            {message}
          </p>
        </div>

        {/* Info Section */}
        <div style={{
          background: 'rgba(0, 0, 0, 0.5)',
          padding: '1.5rem',
          borderRadius: '10px',
          border: '1px solid rgba(255, 127, 0, 0.2)'
        }}>
          <p style={{ 
            fontSize: '1.05rem',
            color: '#ddd',
            margin: '0 0 1rem 0',
            lineHeight: '1.6'
          }}>
            Please check back soon or contact ACPC organizers.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <a
              href="https://chat.whatsapp.com/Bl5ImRHTyPR945bWfizvEL?mode=wwc"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem 1.5rem',
                background: 'linear-gradient(135deg, #25D366 0%, #20BA5A 100%)',
                color: '#000',
                fontWeight: 'bold',
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.4)';
              }}
            >
              💬 WhatsApp Group
            </a>

            <a
              href="https://instagram.com/acpc_amity"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                padding: '0.75rem 1.5rem',
                background: 'linear-gradient(135deg, #E1306C 0%, #C13584 100%)',
                color: '#fff',
                fontWeight: 'bold',
                borderRadius: '8px',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: '0 4px 15px rgba(225, 48, 108, 0.4)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(225, 48, 108, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(225, 48, 108, 0.4)';
              }}
            >
              📸 Instagram
            </a>
          </div>
        </div>

        {/* Loading animation */}
        <div style={{
          marginTop: '2rem',
          display: 'flex',
          justifyContent: 'center',
          gap: '0.5rem'
        }}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                background: '#FF7F00',
                animation: `bounce 1.4s ease-in-out ${i * 0.16}s infinite`,
                boxShadow: '0 0 10px rgba(255, 127, 0, 0.6)'
              }}
            />
          ))}
        </div>

        {/* Decorative bottom element */}
        <div style={{
          position: 'absolute',
          bottom: '-15px',
          left: '50%',
          transform: 'translateX(-50%)',
          fontSize: '2rem',
          opacity: '0.5'
        }}>
          🕸️
        </div>
      </div>

      <EventFooter />

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}