import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchTeamProgress, fetchCurrentPuzzle } from '../services/puzzleLoader';
import type { Puzzle, TeamProgress } from '../services/puzzleLoader';

export default function EventHub() {
  const { teamId } = useAuth();

  const [progress, setProgress] = useState<TeamProgress | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);

  // --- Fetch progress + puzzle ---
  useEffect(() => {
    const loadPuzzle = async () => {
      if (!teamId) return;
      try {
        setLoading(true);
        setError(null);

        const prog = await fetchTeamProgress(teamId);
        setProgress(prog);

        const puzzle = await fetchCurrentPuzzle(
          prog.current_round,
          prog.current_question_index
        );
        setCurrentPuzzle(puzzle);
      } catch (err) {
        console.error('Failed to load puzzle:', err);
        setError('Failed to load puzzle. Please refresh.');
      } finally {
        setLoading(false);
      }
    };
    loadPuzzle();
  }, [teamId]);

  // --- Timer ---
  useEffect(() => {
    if (!progress?.event_started_at) return;
    const start = new Date(progress.event_started_at);

    const interval = setInterval(() => {
      const elapsed = Math.floor((new Date().getTime() - start.getTime()) / 1000);
      setTimeElapsed(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [progress]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs
      .toString()
      .padStart(2, '0')}`;
  };

  const getRoundName = (round: number) => {
    switch (round) {
      case 1:
        return 'Spot the Curse';
      case 2:
        return 'Spell Sequence';
      case 3:
        return 'Ghost Path';
      default:
        return 'Unknown Round';
    }
  };

  // --- Loading / Error States ---
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-spooky-bg">
        <p>Loading your challenge...</p>
      </div>
    );
  }

  if (error || !currentPuzzle || !progress) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-spooky-bg">
        <p style={{ color: '#FF7F00' }}>{error || 'Puzzle not found'}</p>
      </div>
    );
  }

  // --- Ready to render puzzle ---
  const roundName = getRoundName(currentPuzzle.round);

  return (
    <div className="min-h-screen flex flex-col bg-spooky-bg">
      {/* Header */}
      <header
        style={{
          backgroundColor: '#000000',
          padding: '0.75rem 1rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.5)',
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem'
        }}
      >
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Team:</span>{' '}
          <span>{teamId}</span>
        </div>
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Round:</span>{' '}
          <span>{roundName}</span>
        </div>
        <div
          style={{
            fontSize: '1.25rem',
            fontWeight: 'bold',
            color: '#FF7F00',
            fontFamily: 'var(--font-sans)',
            minWidth: '80px',
            textAlign: 'center'
          }}
        >
          {formatTime(timeElapsed)}
        </div>
      </header>

      {/* Puzzle Area */}
      <main
        style={{
          flex: 1,
          padding: '1.5rem',
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '800px',
            backgroundColor: '#1A0A0A',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '1.5rem'
          }}
        >
          <h2 className="section-header" style={{ marginBottom: '1.25rem' }}>
            {roundName}
          </h2>

          <div
            style={{
              backgroundColor: '#000',
              padding: '1rem',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '1rem',
              whiteSpace: 'pre',
              overflowX: 'auto',
              color: '#FF7F00'
            }}
          >
            {currentPuzzle.media_url ? (
              <img
                src={currentPuzzle.media_url}
                alt="Puzzle visual"
                style={{ width: '100%', borderRadius: '8px' }}
              />
            ) : (
              currentPuzzle.question_text
            )}
          </div>
        </div>

        {/* Answer Input */}
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <label
            style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#FF7F00'
            }}
          >
            {currentPuzzle.answer_type === 'sequence'
              ? 'Enter function sequence:'
              : 'Your answer:'}
          </label>
          <input
            type="text"
            placeholder={
              currentPuzzle.answer_type === 'sequence'
                ? 'e.g., f1 -> f3 -> f2'
                : 'Type your answer here'
            }
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
            style={{ fontSize: '16px', minHeight: '48px' }}
          />
        </div>
      </main>

      {/* Feedback Area */}
      <div
        style={{
          padding: '0.75rem 1.5rem',
          backgroundColor: 'rgba(0,0,0,0.7)',
          textAlign: 'center',
          color: '#FF7F00',
          minHeight: '2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        Submit your answer to continue...
      </div>

      {/* Submit Button */}
      <div
        style={{
          padding: '1rem',
          backgroundColor: '#000000',
          borderTop: '1px solid #333'
        }}
      >
        <button
          className="btn"
          style={{
            width: '100%',
            padding: '0.9rem',
            fontSize: '1.2rem',
            minHeight: '54px'
          }}
        >
          Submit Answer
        </button>
      </div>
    </div>
  );
}