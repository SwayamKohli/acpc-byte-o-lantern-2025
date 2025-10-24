import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchTeamProgress, fetchCurrentPuzzle, getSolvedCountInRound, fetchTeamSubmissions } from '../services/puzzleLoader';
import supabase from '../services/supabaseClient';
import type { Puzzle, TeamProgress } from '../services/puzzleLoader';
import SpookyFeedback from '../components/SpookyFeedback';
import { usePerformanceMode } from '../hooks/usePerformanceMode';
import EventFooter from '../components/EventFooter';
import VideoBackground from '../components/VideoBackground';

export default function EventHub() {
  const { teamId } = useAuth();
  const navigate = useNavigate();

  const { isLowPerformance, togglePerformance } = usePerformanceMode();

  const [progress, setProgress] = useState<TeamProgress | null>(null);
  const [currentPuzzle, setCurrentPuzzle] = useState<Puzzle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [answer, setAnswer] = useState('');

  // --- Feedback + Submission State ---
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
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

  // --- Question status tracking ---
  const [questionStatus, setQuestionStatus] = useState<Map<number, boolean>>(new Map());

  // Helper to unescape newlines
  const unescapeNewlines = (str: string) => {
    return str.replace(/\\n/g, '\n');
  };

  // --- Load puzzle (reusable) ---
  const loadPuzzle = useCallback(async () => {
    if (!teamId) return;
    try {
      setLoading(true);
      setError(null);

      const prog = await fetchTeamProgress(teamId);
      setProgress(prog);

      // Redirect if event completed
      if (prog.event_completed_at) {
        navigate('/results');
        return;
      }

      const puzzle = await fetchCurrentPuzzle(
        prog.current_round,
        prog.current_question_index
      );
      setCurrentPuzzle(puzzle);

      // Fetch submission history to update question status
      const submissions = await fetchTeamSubmissions(teamId);
      const submissionMap = new Map<number, boolean>();
      submissions.forEach(sub => {
        // Keep first correct attempt (ignore retries)
        if (!submissionMap.has(sub.question_id)) {
          submissionMap.set(sub.question_id, sub.is_correct);
        }
      });
      setQuestionStatus(submissionMap);

      setAnswer('');
      setFeedbackMessage(null);
    } catch (err) {
      console.error('Failed to load puzzle:', err);
      setError('Failed to load next puzzle. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, [teamId, navigate]);

  // --- Initial Load ---
  useEffect(() => {
    loadPuzzle();
  }, [loadPuzzle]);

  // --- Enforce Lock: Check completion on mount
  useEffect(() => {
    const checkCompletion = async () => {
      if (!teamId) return;
      const { data } = await supabase
        .from('byteo_event_state')
        .select('event_completed_at')
        .eq('team_id', teamId)
        .single();

      if (data?.event_completed_at) {
        navigate('/results');
      }
    };

    checkCompletion();
  }, [teamId, navigate]);

  // --- Timer ---
  useEffect(() => {
    if (!progress?.event_started_at) return;

    // Use server time as source of truth
    const serverStartTime = new Date(progress.event_started_at);
    const now = new Date();
    const initialElapsed = Math.floor((now.getTime() - serverStartTime.getTime()) / 1000);
    setTimeElapsed(initialElapsed);

    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - serverStartTime.getTime()) / 1000);
      setTimeElapsed(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [progress?.event_started_at]);

  // Auto-redirect on timeout with duplicate prevention
  useEffect(() => {
    if (timeElapsed >= 3600 && progress && !progress.event_completed_at && teamId) {
      // Prevent multiple calls
      if ((window as any).hasForcedCompletion) return;
      (window as any).hasForcedCompletion = true;

      // Use async/await to handle the promise properly
      const forceComplete = async () => {
        try {
          await supabase.rpc('force_complete_event', { input_team_id: teamId });
          navigate('/results');
        } catch (err) {
          console.error('Force complete failed:', err);
          navigate('/results'); // Redirect anyway
        }
      };

      forceComplete();
    }
  }, [timeElapsed, progress, teamId, navigate]);

  const formatTime = (seconds: number) => {
    const displayTime = Math.min(seconds, 3600); // Cap at 60 mins
    const mins = Math.floor(displayTime / 60);
    const secs = displayTime % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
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

  // Get max questions per round
  const getMaxQuestionsInRound = (round: number) => {
    switch (round) {
      case 1: return 5; // Spot the Curse
      case 2: return 3; // Spell Sequence
      case 3: return 3; // Ghost Path
      default: return 0;
    }
  };

  // Helper to get question ID by round and index
  const getQuestionIdByRoundIndex = (round: number, index: number) => {
    // Assuming questions are ordered sequentially: R1 Q1-5 (ids 1-5), R2 Q1-3 (ids 6-8), R3 Q1-3 (ids 9-11)
    if (round === 1) return index + 1;
    if (round === 2) return 5 + index + 1;
    if (round === 3) return 8 + index + 1;
    return 0;
  };

  // Check if question is solvable
  const isQuestionLocked = (index: number) => {
    // Can attempt any question in current round
    return false;
  };

  // Load a specific question in the round
  const selectQuestionInRound = async (index: number) => {
    if (!progress || !teamId) return;
    const puzzle = await fetchCurrentPuzzle(progress.current_round, index);
    setCurrentPuzzle(puzzle);
    setProgress({ ...progress, current_question_index: index });
    setAnswer('');
    setFeedbackMessage(null);
  };

  // --- Dynamic Answer Input with Keyboard Shortcut ---
  const renderAnswerInput = (type: string) => {
    const commonProps = {
      value: answer,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) =>
        setAnswer(e.target.value),
      onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          handleSubmit(e as any);
        }
      },
      className: 'w-full p-3 rounded bg-gray-900 border border-gray-700 text-white',
      style: { fontSize: '16px', minHeight: '48px' } as React.CSSProperties,
      required: true,
    };

    switch (type) {
      case 'text':
        return (
          <>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}>
              Describe the bug or issue:
            </label>
            <input {...commonProps} placeholder="Describe the bug location and expected fix" />
            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.25rem' }}>
              💡 Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to submit
            </p>
          </>
        );

      case 'sequence':
        return (
          <>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}>
              Compose your spooky function sequence:
            </label>
            <input {...commonProps} placeholder="e.g., summonGhost(2); curse([1,2,3]);" />
            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.25rem' }}>
              💡 Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to submit
            </p>
            <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '0.5rem' }}>
              Use provided functions like: summonGhost(n), curse(arr), hauntTree(root)
            </p>
          </>
        );

      case 'path':
      case 'array':
        return (
          <>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}>
              {type === 'path'
                ? 'Enter path as directions (e.g., RRDLL):'
                : 'Enter final array (e.g., [1,3,4]):'}
            </label>
            <input {...commonProps} placeholder={type === 'path' ? "e.g., RRDLLU" : "e.g., [1,3,4]"} />
            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.25rem' }}>
              💡 Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to submit
            </p>
          </>
        );

      default:
        return (
          <>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}>
              Your answer:
            </label>
            <input {...commonProps} placeholder="Type your answer..." />
            <p style={{ fontSize: '0.8rem', color: '#888', marginTop: '0.25rem' }}>
              💡 Press <kbd>Ctrl</kbd>+<kbd>Enter</kbd> to submit
            </p>
          </>
        );
    }
  };

  // --- Submission Handler with Auto-Advance ---
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || !currentPuzzle || !teamId || !progress) return; // Added progress check

    // Disable submit if event already completed
    if (progress.event_completed_at) {
      setFeedbackMessage('Event already completed.');
      return;
    }

    // Prevent re-submission if already correct
    const existingStatus = questionStatus.get(currentPuzzle.id);
    if (existingStatus === true) {
      setFeedbackMessage('✅ Already solved! Try another question.');
      return;
    }

    setIsSubmitting(true);
    setFeedbackMessage(null);

    try {
      // Call Supabase function to check answer
      const { data, error: checkError } = await supabase.rpc('validate_and_log_submission', {
        input_team_id: teamId,
        input_question_id: currentPuzzle.id,
        input_answer: answer.trim(),
      });     

      if (checkError) {
      console.error('Validation failed:', checkError);
      setFeedbackMessage('👻 Server error. Please try again.');
      return;
    }

      // RPC returns table row → data is array
      const result = data[0];
      const is_correct = result.is_correct;

      if (is_correct) {
        setFeedbackMessage('Correct! Advancing...');
        if (!isLowPerformance) {
          setShowSpookyEffect(true);
        }

        // Update question status to correct
        setQuestionStatus(prev => {
          const newMap = new Map(prev);
          newMap.set(currentPuzzle.id, true);
          return newMap;
        });

        // Check if all questions in round are solved
        const solvedCount = await getSolvedCountInRound(teamId, progress.current_round);
        const totalInRound = getMaxQuestionsInRound(progress.current_round);

        if (solvedCount >= totalInRound) {
          // All questions in round solved → advance
          const { error: advanceError } = await supabase.rpc('advance_team_progress', {
            input_team_id: teamId,
          });
          if (advanceError) {
            console.error('Advance failed:', advanceError);
            setFeedbackMessage('Correct! But failed to advance. Please refresh.');
            return;
          }
        }

        // 👇 Refetch progress AFTER advancing to ensure state is updated
        const freshProgress = await fetchTeamProgress(teamId);
        setProgress(freshProgress);

        // Then load puzzle based on the fresh progress
        const puzzle = await fetchCurrentPuzzle(
          freshProgress.current_round,
          freshProgress.current_question_index
        );
        setCurrentPuzzle(puzzle);
        setAnswer('');
        setFeedbackMessage(null);
      } else {
        setFeedbackMessage('😱 Not quite... Try again!');

        // Update question status to incorrect if not already correct
          if (!existingStatus) {
          setQuestionStatus(prev => {
            const newMap = new Map(prev);
            newMap.set(currentPuzzle.id, false);
            return newMap;
          });
        }
      }
    } catch (err) {
      console.error('Submit failed:', err);
      setFeedbackMessage('👻 Something went wrong. Try again.');
    } finally {
      setIsSubmitting(false);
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

  const roundName = getRoundName(currentPuzzle.round);

  return (
    <div className="min-h-screen flex flex-col bg-spooky-bg">
    <VideoBackground />
      {/* Spooky Effect */}
      {!isMuted && !isLowPerformance && (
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
          gap: '0.5rem',
        }}
      >
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Team:</span> {teamId}
        </div>
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Round:</span> {roundName}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div
            style={{
              fontSize: '1.25rem',
              fontWeight: 'bold',
              color: '#FF7F00',
              minWidth: '80px',
              textAlign: 'center',
            }}
          >
            {formatTime(timeElapsed)}
          </div>
          <button
            onClick={toggleMute}
            style={{
              background: 'none',
              border: 'none',
              color: isMuted ? '#888' : '#FF7F00',
              fontSize: '1.2rem',
              cursor: 'pointer',
            }}
            aria-label={isMuted ? 'Unmute spooky sounds' : 'Mute spooky sounds'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          <button
            onClick={togglePerformance}
            style={{
              background: 'none',
              border: 'none',
              color: isLowPerformance ? '#FF7F00' : '#888',
              fontSize: '1.2rem',
              cursor: 'pointer',
            }}
            aria-label={isLowPerformance ? 'Switch to normal mode' : 'Enable performance mode'}
          >
            {isLowPerformance ? '🐢' : '⚡'}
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
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: '800px',
            backgroundColor: '#1A0A0A',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '1.5rem',
          }}
        >
          <h2 className="section-header" style={{ marginBottom: '1.25rem' }}>
            {roundName} • {currentPuzzle.marks} pts • -{currentPuzzle.penalty} per wrong
          </h2>

          {/* Round Navigation */}
          {progress && currentPuzzle && (
            <div style={{ 
              backgroundColor: '#000', 
              padding: '1rem', 
              borderRadius: '8px',
              marginBottom: '1.5rem'
            }}>
              {/* Round Selector */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {[...Array(getMaxQuestionsInRound(progress.current_round))].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => selectQuestionInRound(i)}
                    disabled={isQuestionLocked(i)}
                    style={{
                      padding: '0.4rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: progress.current_question_index === i ? '#FF7F00' : '#333',
                      color: progress.current_question_index === i ? '#000' : '#fff',
                      border: '1px solid #555',
                      cursor: isQuestionLocked(i) ? 'not-allowed' : 'pointer',
                      opacity: isQuestionLocked(i) ? 0.5 : 1
                    }}
                  >
                    Q{i + 1}
                  </button>
                ))}
              </div>
              
              {/* Question Status Indicators */}
              <div style={{ 
                display: 'flex', 
                gap: '0.5rem', 
                flexWrap: 'wrap', 
                justifyContent: 'center',
                marginTop: '0.75rem'
              }}>
                {[...Array(getMaxQuestionsInRound(progress.current_round))].map((_, i) => {
                  const qId = getQuestionIdByRoundIndex(progress.current_round, i);
                  const status = questionStatus.get(qId);
                  let color = '#555'; // not visited
                  if (status === true) color = '#0f0'; // green = correct
                  else if (status === false) color = '#f00'; // red = incorrect
                  else if (progress.current_question_index === i) color = '#ff0'; // yellow = current

                  return (
                    <div key={i} style={{
                      width: '20px',
                      height: '20px',
                      borderRadius: '50%',
                      backgroundColor: color,
                      border: '1px solid #333'
                    }} />
                  );
                })}
              </div>
            </div>
          )}

          <div
            style={{
              backgroundColor: '#000',
              padding: '1rem',
              borderRadius: '8px',
              fontFamily: 'monospace',
              fontSize: '1rem',
              whiteSpace: 'pre-wrap',
              overflowX: 'auto',
              color: '#FF7F00',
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
                    border: '1px solid #333',
                  }}
                />
              </div>
            ) : (
              <pre style={{
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                fontFamily: 'inherit',
                fontSize: 'inherit',
                color: 'inherit'
              }}>
                {unescapeNewlines(currentPuzzle.question_text)}
              </pre>
            )}
          </div>
        </div>

        {/* Dynamic Answer Input */}
        {currentPuzzle && (
          <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '800px' }}>
            {renderAnswerInput(currentPuzzle.answer_type)}

            <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'center' }}>
              <button
                type="submit"
                disabled={isSubmitting || questionStatus.get(currentPuzzle.id) === true}
                className="btn"
                style={{
                  width: '100%',
                  padding: '0.9rem',
                  fontSize: '1.2rem',
                  minHeight: '54px',
                }}
              >
                {questionStatus.get(currentPuzzle.id) === true ? '✅ Solved' : isSubmitting ? 'Checking...' : 'Submit Answer'}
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
          justifyContent: 'center',
        }}
      >
        {feedbackMessage || 'Submit your answer to continue...'}
      </div>
    <EventFooter />
    </div>
  );
}