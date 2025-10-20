import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [teamId, setTeamId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    const success = await login(teamId.trim(), password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid Team ID or Password');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="container" style={{ paddingTop: '3rem' }}>
      <h2 className="section-header">Team Login</h2>
      <form onSubmit={handleSubmit} style={{ maxWidth: '400px', margin: '0 auto' }}>
        <div style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            placeholder="Team ID (e.g., BL-2025-001)"
            value={teamId}
            onChange={(e) => setTeamId(e.target.value)}
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 text-white"
            required
          />
        </div>
        <div style={{ marginBottom: '1.5rem' }}>
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded bg-gray-800 border border-gray-700 text-white"
            required
          />
        </div>
        {error && <p style={{ color: '#FF7F00', textAlign: 'center', marginBottom: '1rem' }}>{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn w-full"
          style={{ padding: '0.75rem', fontSize: '1.1rem' }}
        >
          {isSubmitting ? 'Logging in...' : 'Enter the Haunted House'}
        </button>
      </form>
    </div>
  );
}