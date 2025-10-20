import CountdownTimer from '../components/CountdownTimer';

export default function Dashboard() {
  const eventStartTime = new Date('2025-10-30T14:30:00+05:30');

  return (
    <div className="container" style={{ paddingTop: '3rem', textAlign: 'center' }}>
      <h2 className="section-header">Welcome, Team!</h2>
      <p style={{ marginBottom: '1.5rem' }}>Get ready for the challenge. The event will start shortly.</p>
      
      <CountdownTimer targetDate={eventStartTime} />

      <button 
        className="btn"
        style={{ 
          padding: '0.8rem 2rem', 
          fontSize: '1.2rem',
          marginTop: '1rem'
        }}
        disabled={true} // Will be enabled via Supabase later
      >
        Enter the Haunted House
      </button>
    </div>
  );
}