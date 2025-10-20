import { useAuth } from '../contexts/AuthContext';
import CountdownTimer from '../components/CountdownTimer';

// Placeholder event start time (will be replaced with Supabase in Issue #24)
const EVENT_START_TIME = new Date('2025-10-30T14:30:00+05:30');

export default function Dashboard() {
  const { teamId } = useAuth();

  return (
    <div className="container" style={{ 
      paddingTop: '2.5rem', 
      paddingBottom: '2.5rem',
      textAlign: 'center'
    }}>
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      
      <div style={{ 
        backgroundColor: '#000000', 
        padding: '1.75rem', 
        borderRadius: '12px',
        maxWidth: '600px',
        margin: '0 auto'
      }}>
        <h2 className="section-header">Welcome, Team {teamId}!</h2>
        
        <p style={{ marginBottom: '1.5rem', lineHeight: 1.6, color: '#ddd' }}>
          Get ready for the challenge. The event will begin shortly.  
          Please ensure you are logged in and ready with your teammate.
        </p>

        <div style={{ marginBottom: '1.75rem' }}>
          <CountdownTimer targetDate={EVENT_START_TIME} />
        </div>

        <button 
          className="btn"
          style={{ 
            width: '100%',
            padding: '0.9rem',
            fontSize: '1.2rem',
            minHeight: '54px',
            opacity: 0.6,
            cursor: 'not-allowed'
          }}
          disabled={true}
        >
          Enter the Haunted House
        </button>

        <p style={{ 
          marginTop: '1.25rem', 
          fontSize: '0.9rem', 
          color: '#aaa',
          fontStyle: 'italic'
        }}>
          The button will activate automatically when the event begins.
        </p>
      </div>
    </div>
  );
}