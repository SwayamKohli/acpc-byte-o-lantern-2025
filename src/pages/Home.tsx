import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="container">
      <h1 className="spooky-title">BYTE-O-LANTERN</h1>
      <nav style={{ textAlign: 'center', marginTop: '2rem' }}>
        <Link to="/login" className="btn" style={{ display: 'block', marginBottom: '0.5rem' }}>Go to Login</Link>
        <Link to="/dashboard" className="btn" style={{ display: 'block', marginBottom: '0.5rem' }}>Go to Dashboard</Link>
        <Link to="/event" className="btn" style={{ display: 'block', marginBottom: '0.5rem' }}>Go to Event</Link>
      </nav>
    </div>
  );
}