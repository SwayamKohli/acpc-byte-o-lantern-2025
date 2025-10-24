import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import supabase from '../services/supabaseClient';
import BackToHome from '../components/BackToHome';
import EventFooter from '../components/EventFooter';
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
          // Not completed → redirect to event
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
        <p>Checking your eligibility for bonus fun...</p>
      </div>
    );
  }

  if (!isEligible) return null;

  return (
    <div className="container" style={{ paddingTop: '2.5rem', paddingBottom: '3rem' }}>
    <BackToHome />
    <LogoutButton /> 
      <h1 className="spooky-title">Bonus Fun!</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '2rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{ 
          fontSize: '4rem', 
          color: '#FFD700', 
          marginBottom: '1rem',
          fontFamily: 'var(--font-sans)'
        }}>
          🎃
        </div>
        
        <h2 className="section-header">You Survived Byte-o-Lantern!</h2>
        
        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', lineHeight: 1.6 }}>
          While we prepare the final results, enjoy some spooky trivia!
        </p>

        <p style={{ color: '#FF7F00', marginBottom: '1.5rem' }}>
          🕯️ No scoring. No pressure. Just fun!
        </p>

        <button 
          className="btn"
          onClick={() => navigate('/bonus/questions')}
          style={{ 
            padding: '0.85rem 2rem',
            fontSize: '1.2rem'
          }}
        >
          Continue to Bonus Fun
        </button>

        <p style={{ 
          marginTop: '1.5rem', 
          fontSize: '0.95rem', 
          color: '#aaa'
        }}>
          Participation certificates will be awarded to all!<br/>
          Winners get trophies & goodies! 🏆
        </p>
      </div>
    <EventFooter />
    </div>
  );
}