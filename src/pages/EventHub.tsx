import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { fetchTeamProgress, fetchCurrentPuzzle } from '../services/puzzleLoader';
import type { Puzzle, TeamProgress } from '../services/puzzleLoader';
import SpookyFeedback from '../components/SpookyFeedback';

export default function EventHub() {
  const { teamId } = useAuth();

  const [progress, setProgress] = useState<TeamProgress | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [answer, setAnswer] = useState('');
  const [showSpookyEffect, setShowSpookyEffect] = useState(false);

  // --- Mute state ---
  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('byteo_muted') === 'true';
  });

  const toggleMute = () => {
    const newMuted = !isMuted;
    setIsMuted(newMuted);
    localStorage.setItem('byteo_muted', String(newMuted));
  };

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

  // --- Dynamic Answer Input Renderer ---
  const renderAnswerInput = (type: string) => {
    const commonProps = {
      value: answer,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setAnswer(e.target.value),
      className:
        'w-full p-3 rounded bg-gray-900 border border-gray-700 text-white',
      style: { fontSize: '16px', minHeight: '48px' } as React.CSSProperties,
      required: true
    };

    switch (type) {
      case 'text':
        return (
          <>
            <label
              style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#FF7F00'
              }}
            >
              Describe the bug or issue:
            </label>
            <input
              {...commonProps}
              placeholder="e.g., Line 7: should be left = mid + 1"
            />
          </>
        );

      case 'sequence':
        return (
          <>
            <label
              style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#FF7F00'
              }}
            >
              Compose your spooky function sequence:
            </label>
            <input
              {...commonProps}
              placeholder="e.g., summonGhost(2); curse([1,2,3]);"
            />
            <p
              style={{
                fontSize: '0.85rem',
                color: '#aaa',
                marginTop: '0.5rem'
              }}
            >
              Use provided functions like: summonGhost(n), curse(arr),
              hauntTree(root)
            </p>
          </>
        );

      case 'path':
      case 'array':
        return (
          <>
            <label
              style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#FF7F00'
              }}
            >
              {type === 'path'
                ? 'Enter path as directions (e.g., RRDLL):'
                : 'Enter final array (e.g., [1,3,4]):'}
            </label>
            <input
              {...commonProps}
              placeholder={type === 'path' ? 'RRDLLU' : '[1,3,4]'}
            />
          </>
        );

      default:
        return (
          <>
            <label
              style={{
                display: 'block',
                marginBottom: '0.5rem',
                color: '#FF7F00'
              }}
            >
              Your answer:
            </label>
            <input {...commonProps} placeholder="Type your answer..." />
          </>
        );
    }
  };

  // --- Submission Handler (Preview for Issue #35) ---
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim()) return;
    // For preview, just trigger spooky effect
    setShowSpookyEffect(true);
    // Here you'd normally validate and send to backend
    setAnswer('');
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

  const roundName = getRoundName(currentPuzzle.round);

  return (
    <div className="min-h-screen flex flex-col bg-spooky-bg">
      {/* Spooky Overlay */}
      {!isMuted && (
        <SpookyFeedback
          isVisible={showSpookyEffect}
          onHidden={() => setShowSpookyEffect(false)}
        />
      )}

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
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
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

          {/* 🔇 Mute Toggle */}
          <button
            onClick={toggleMute}
            style={{
              background: 'none',
              border: 'none',
              color: isMuted ? '#888' : '#FF7F00',
              fontSize: '1.2rem',
              cursor: 'pointer'
            }}
            aria-label={isMuted ? 'Unmute spooky sounds' : 'Mute spooky sounds'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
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
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <img
                  src={currentPuzzle.media_url}
                  alt="Ghost Path puzzle"
                  style={{
                    maxWidth: '100%',
                    borderRadius: '8px',
                    border: '1px solid #333'
                  }}
                />
              </div>
            ) : (
              currentPuzzle.question_text
            )}
          </div>
        </div>

        {/* Dynamic Answer Input */}
        {currentPuzzle && (
          <form
            onSubmit={handleSubmit}
            style={{ width: '100%', maxWidth: '800px', marginTop: '1.5rem' }}
          >
            {renderAnswerInput(currentPuzzle.answer_type)}

            <div
              style={{
                marginTop: '1.25rem',
                display: 'flex',
                justifyContent: 'center'
              }}
            >
              <button
                type="submit"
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
          </form>
        )}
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
    </div>
  );
}