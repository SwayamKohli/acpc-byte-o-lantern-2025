import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import supabase from '../services/supabaseClient';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';
import LogoutButton from '../components/LogoutButton';

export default function BonusFun() {
  const { teamId } = useAuth();
  const navigate = useNavigate();
  const [isEligible, setIsEligible] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkEligibility = async () => {
      if (!teamId) {
        navigate('/login');
        return;
      }

      try {
        const { data, error } = await supabase
          .from('byteo_event_state')
          .select('event_completed_at')
          .eq('team_id', teamId)
          .single();

        if (error || !data?.event_completed_at) {
          navigate('/event');
        } else {
          setIsEligible(true);
        }
      } catch (err) {
        navigate('/event');
      } finally {
        setLoading(false);
      }
    };

    checkEligibility();
  }, [teamId, navigate]);

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>
          Checking your eligibility for bonus fun...
        </p>
      </div>
    );
  }

  if (!isEligible) return null;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
      <VideoBackground />
      
      {/* Navigation */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <BackToHome />
        <LogoutButton />
      </div>

      <h1 className="spooky-title" style={{ marginBottom: '2rem' }}>
        🎉 Bonus Fun! 🎉
      </h1>

      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '3rem 2rem',
        borderRadius: '16px',
        maxWidth: '650px',
        margin: '0 auto',
        textAlign: 'center',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)',
        position: 'relative'
      }}>
        {/* Animated Pumpkin */}
        <div style={{
          fontSize: '6rem',
          marginBottom: '1.5rem',
          animation: 'float 3s ease-in-out infinite, pulse 2s ease-in-out infinite',
          filter: 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.6))'
        }}>
          🎃
        </div>

        {/* Success Message */}
        <h2 className="section-header" style={{ 
          marginBottom: '1.5rem',
          fontSize: '2rem',
          color: '#39FF14',
          textShadow: '0 0 15px rgba(57, 255, 20, 0.6)'
        }}>
          🏆 You Survived Byte-o-Lantern! 🏆
        </h2>

        {/* Description */}
        <div style={{
          background: 'rgba(255, 127, 0, 0.1)',
          padding: '1.5rem',
          borderRadius: '12px',
          border: '2px solid rgba(255, 127, 0, 0.3)',
          marginBottom: '2rem'
        }}>
          <p style={{ 
            fontSize: '1.15rem',
            marginBottom: '1rem',
            lineHeight: 1.8,
            color: '#ddd'
          }}>
            While we prepare the final results, enjoy some <span style={{ 
              color: '#FF7F00',
              fontWeight: 'bold',
              textShadow: '0 0 10px rgba(255, 127, 0, 0.5)'
            }}>spooky trivia!</span>
          </p>

          <div style={{
            width: '80px',
            height: '2px',
            background: 'linear-gradient(90deg, transparent, #FF7F00, transparent)',
            margin: '1rem auto'
          }}></div>

          <p style={{ 
            color: '#FF7F00',
            fontSize: '1.1rem',
            fontWeight: 'bold',
            margin: 0
          }}>
            🕯️ No scoring. No pressure. Just fun!
          </p>
        </div>

        {/* CTA Button */}
        <button
          className="btn"
          onClick={() => navigate('/bonus/questions')}
          style={{
            padding: '1.1rem 2.5rem',
            fontSize: '1.3rem',
            width: '100%',
            maxWidth: '400px',
            margin: '0 auto',
            display: 'block',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          🎮 Continue to Bonus Fun
        </button>

        {/* Rewards Info */}
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          background: 'rgba(0, 0, 0, 0.5)',
          borderRadius: '10px',
          border: '1px solid rgba(255, 127, 0, 0.2)'
        }}>
          <p style={{
            fontSize: '1rem',
            color: '#FFD700',
            margin: '0 0 0.75rem 0',
            fontWeight: 'bold',
            textShadow: '0 0 10px rgba(255, 215, 0, 0.5)'
          }}>
            🎓 Participation certificates will be awarded to all!
          </p>
          <p style={{
            fontSize: '1rem',
            color: '#FF7F00',
            margin: 0,
            fontWeight: '600'
          }}>
            🏆 Winners get trophies & exciting goodies!
          </p>
        </div>

        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          top: '20px',
          left: '20px',
          fontSize: '2rem',
          opacity: '0.3',
          animation: 'float 4s ease-in-out infinite'
        }}>
          👻
        </div>
        <div style={{
          position: 'absolute',
          top: '20px',
          right: '20px',
          fontSize: '2rem',
          opacity: '0.3',
          animation: 'float 5s ease-in-out infinite'
        }}>
          🦇
        </div>
        <div style={{
          position: 'absolute',
          bottom: '20px',
          left: '30px',
          fontSize: '1.5rem',
          opacity: '0.3',
          animation: 'float 3.5s ease-in-out infinite'
        }}>
          🕷️
        </div>
        <div style={{
          position: 'absolute',
          bottom: '20px',
          right: '30px',
          fontSize: '1.5rem',
          opacity: '0.3',
          animation: 'float 4.5s ease-in-out infinite'
        }}>
          🍬
        </div>
      </div>

      <EventFooter />
    </div>
  );
}