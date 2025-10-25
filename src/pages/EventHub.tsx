import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { fetchTeamProgress, fetchCurrentPuzzle, fetchTeamSubmissions } from '../services/puzzleLoader';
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
  const [submissionsLoaded, setSubmissionsLoaded] = useState(false);

  // --- Feedback + Submission State ---
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSpookyEffect, setShowSpookyEffect] = useState(false);
  const [isCorrectFeedback, setIsCorrectFeedback] = useState(true);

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

      if (prog.event_completed_at) {
        navigate('/results');
        return;
      }

      const puzzle = await fetchCurrentPuzzle(
        prog.current_round,
        prog.current_question_index
      );
      setCurrentPuzzle(puzzle);

      const submissions = await fetchTeamSubmissions(teamId);
      const submissionMap = new Map<number, boolean>();
      submissions.forEach(sub => {
        if (!submissionMap.has(sub.question_id)) {
          submissionMap.set(sub.question_id, sub.is_correct);
        }
      });
      setQuestionStatus(submissionMap);
      setSubmissionsLoaded(true);

      setAnswer('');
      setFeedbackMessage(null);
    } catch (err) {
      console.error('Failed to load puzzle:', err);
      setError('Failed to load next puzzle. Please refresh.');
    } finally {
      setLoading(false);
    }
  }, [teamId, navigate]);

  useEffect(() => {
    loadPuzzle();
  }, [loadPuzzle]);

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

  useEffect(() => {
    if (!progress?.event_started_at) return;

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

  useEffect(() => {
    if (timeElapsed >= 3600 && progress && !progress.event_completed_at && teamId) {
      if ((window as any).hasForcedCompletion) return;
      (window as any).hasForcedCompletion = true;

      const forceComplete = async () => {
        try {
          await supabase.rpc('force_complete_event', { input_team_id: teamId });
          navigate('/results');
        } catch (err) {
          console.error('Force complete failed:', err);
          navigate('/results');
        }
      };

      forceComplete();
    }
  }, [timeElapsed, progress, teamId, navigate]);

  const formatTime = (seconds: number) => {
    const displayTime = Math.min(seconds, 3600);
    const mins = Math.floor(displayTime / 60);
    const secs = displayTime % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getRoundName = (round: number) => {
    switch (round) {
      case 1: return 'Spot the Curse';
      case 2: return 'Spell Sequence';
      case 3: return 'Ghost Path';
      default: return 'Unknown Round';
    }
  };

  const getMaxQuestionsInRound = (round: number) => {
    switch (round) {
      case 1: return 5;
      case 2: return 3;
      case 3: return 3;
      default: return 0;
    }
  };

  const getQuestionIdByRoundIndex = (round: number, index: number) => {
    if (round === 1) return index + 1;
    if (round === 2) return 5 + index + 1;
    if (round === 3) return 8 + index + 1;
    return 0;
  };

  const renderAnswerInput = (type: string) => {
    const commonProps = {
      value: answer,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setAnswer(e.target.value),
      onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
          e.preventDefault();
          handleSubmit(e as any);
        }
      },
      style: { 
        width: '100%',
        padding: '0.85rem 1rem',
        fontSize: '16px',
        minHeight: '50px',
        borderRadius: '8px',
        background: 'rgba(0, 0, 0, 0.5)',
        border: '2px solid rgba(255, 127, 0, 0.3)',
        color: '#fff',
        transition: 'all 0.3s ease',
        outline: 'none',
        fontFamily: 'monospace'
      } as React.CSSProperties,
      onFocus: (e: React.FocusEvent<HTMLInputElement>) => {
        e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
        e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 127, 0, 0.4)';
        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.7)';
      },
      onBlur: (e: React.FocusEvent<HTMLInputElement>) => {
        e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.background = 'rgba(0, 0, 0, 0.5)';
      },
      required: true,
    };

    const labelStyle = { 
      display: 'block', 
      marginBottom: '0.6rem', 
      color: '#FF7F00',
      fontWeight: '600',
      fontSize: '0.95rem'
    };

    const hintStyle = { 
      fontSize: '0.8rem', 
      color: '#888', 
      marginTop: '0.5rem',
      fontStyle: 'italic'
    };

    const kbdStyle = { 
      background: 'rgba(255,127,0,0.2)', 
      padding: '2px 6px', 
      borderRadius: '3px',
      fontFamily: 'monospace',
      fontSize: '0.85rem'
    };

    switch (type) {
      case 'text':
        return (
          <>
            <label style={labelStyle}>🐛 Describe the bug or issue:</label>
            <input {...commonProps} placeholder="Describe the bug location and expected fix" />
            <p style={hintStyle}>
              💡 Press <kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Enter</kbd> to submit
            </p>
          </>
        );

      case 'sequence':
        return (
          <>
            <label style={labelStyle}>✨ Compose your spooky function sequence:</label>
            <input {...commonProps} placeholder="e.g., summonGhost(2); curse([1,2,3]);" />
            <p style={hintStyle}>
              💡 Press <kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Enter</kbd> to submit
            </p>
            <p style={{ ...hintStyle, color: '#aaa', marginTop: '0.75rem' }}>
              Use provided functions like: summonGhost(n), curse(arr), hauntTree(root)
            </p>
          </>
        );

      case 'path':
      case 'array':
        return (
          <>
            <label style={labelStyle}>
              {type === 'path' ? '👻 Enter path as directions (e.g., RRDLL):' : '🔮 Enter final array (e.g., [1,3,4]):'}
            </label>
            <input {...commonProps} placeholder={type === 'path' ? "e.g., RRDLLU" : "e.g., [1,3,4]"} />
            <p style={hintStyle}>
              💡 Press <kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Enter</kbd> to submit
            </p>
          </>
        );

      default:
        return (
          <>
            <label style={labelStyle}>📝 Your answer:</label>
            <input {...commonProps} placeholder="Type your answer..." />
            <p style={hintStyle}>
              💡 Press <kbd style={kbdStyle}>Ctrl</kbd>+<kbd style={kbdStyle}>Enter</kbd> to submit
            </p>
          </>
        );
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!answer.trim() || !currentPuzzle || !teamId || !progress) return;

    // Prevent multiple submissions
    if (isSubmitting) return;

    if (progress.event_completed_at) {
      setFeedbackMessage('Event already completed.');
      return;
    }

    const existingStatus = questionStatus.get(currentPuzzle.id);
    if (existingStatus === true) {
      setFeedbackMessage("✅ Correct! You've already solved this.");
      return;
    }

    setIsSubmitting(true);
    setFeedbackMessage(null);

    try {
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

      const result = data[0];
      const is_correct = result.is_correct;

      if (is_correct) {
        setFeedbackMessage('✅ Correct! Well done!');
        setIsCorrectFeedback(true);
        if (!isLowPerformance) {
          setShowSpookyEffect(true);
        }

        setQuestionStatus(prev => {
          const newMap = new Map(prev);
          newMap.set(currentPuzzle.id, true);
          return newMap;
        });

        const { data, error: advanceError } = await supabase.rpc('advance_to_next_question', {
          input_team_id: teamId,
        });

        if (advanceError) {
          console.error('Advance failed:', advanceError);
          setFeedbackMessage('Correct! But failed to advance. Please refresh.');
          return;
        }

        const [newState] = data;
        if (newState.event_completed) {
          navigate('/results');
          return;
        }

        setProgress({
          current_round: newState.current_round,
          current_question_index: newState.current_question_index,
          event_started_at: progress.event_started_at,
          event_completed_at: null,
        });

        const puzzle = await fetchCurrentPuzzle(
          newState.current_round,
          newState.current_question_index
        );
        setCurrentPuzzle(puzzle);
        setAnswer('');
        setFeedbackMessage(null);
      } else {
        setFeedbackMessage('❌ Not quite! Revisit the logic and try again.');
        setIsCorrectFeedback(false);
        if (!isLowPerformance) {
          setShowSpookyEffect(true);
        }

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

  if (loading || !submissionsLoaded) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div className="loading-spinner"></div>
        <p style={{ color: '#FF7F00', fontSize: '1.1rem' }}>Loading your challenge...</p>
      </div>
    );
  }

  if (error || !currentPuzzle || !progress) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center'
      }}>
        <p style={{ 
          color: '#ff6666',
          fontSize: '1.2rem',
          padding: '1.5rem',
          background: 'rgba(139, 0, 0, 0.2)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 0, 0, 0.3)'
        }}>
          ⚠️ {error || 'Puzzle not found'}
        </p>
      </div>
    );
  }

  const roundName = getRoundName(currentPuzzle.round);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <VideoBackground />
      
      {!isMuted && !isLowPerformance && (
        <SpookyFeedback
          isVisible={showSpookyEffect}
          onHidden={() => setShowSpookyEffect(false)}
          isCorrect={isCorrectFeedback}
        />
      )}

      {/* Enhanced Header */}
      <header style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '1rem 1.5rem',
        boxShadow: '0 4px 20px rgba(255, 127, 0, 0.3), 0 0 30px rgba(0, 0, 0, 0.8)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem',
        borderBottom: '2px solid rgba(255, 127, 0, 0.3)'
      }}>
        <div style={{ 
          fontSize: '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>👥 Team:</span> 
          <span style={{ 
            color: '#39FF14',
            fontWeight: 'bold',
            textShadow: '0 0 10px rgba(57, 255, 20, 0.5)'
          }}>{teamId}</span>
        </div>
        
        <div style={{ 
          fontSize: '0.95rem',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>🎯 Round:</span> 
          <span style={{ color: '#FFD700' }}>{roundName}</span>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{
            fontSize: '1.4rem',
            fontWeight: 'bold',
            color: '#FF7F00',
            minWidth: '90px',
            textAlign: 'center',
            padding: '0.25rem 0.75rem',
            background: 'rgba(255, 127, 0, 0.1)',
            borderRadius: '8px',
            border: '2px solid rgba(255, 127, 0, 0.3)',
            fontFamily: 'monospace',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.6)'
          }}>
            ⏱️ {formatTime(timeElapsed)}
          </div>
          
          <button
            onClick={toggleMute}
            style={{
              background: isMuted ? 'rgba(136, 136, 136, 0.2)' : 'rgba(255, 127, 0, 0.2)',
              border: `2px solid ${isMuted ? 'rgba(136, 136, 136, 0.3)' : 'rgba(255, 127, 0, 0.3)'}`,
              color: isMuted ? '#888' : '#FF7F00',
              fontSize: '1.3rem',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 127, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            aria-label={isMuted ? 'Unmute spooky sounds' : 'Mute spooky sounds'}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>
          
          <button
            onClick={togglePerformance}
            style={{
              background: isLowPerformance ? 'rgba(255, 127, 0, 0.2)' : 'rgba(136, 136, 136, 0.2)',
              border: `2px solid ${isLowPerformance ? 'rgba(255, 127, 0, 0.3)' : 'rgba(136, 136, 136, 0.3)'}`,
              color: isLowPerformance ? '#FF7F00' : '#888',
              fontSize: '1.3rem',
              cursor: 'pointer',
              padding: '0.5rem',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.1)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(255, 127, 0, 0.4)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
            aria-label={isLowPerformance ? 'Switch to normal mode' : 'Enable performance mode'}
          >
            {isLowPerformance ? '🐢' : '⚡'}
          </button>
        </div>
      </header>

      {/* Main Puzzle Area */}
      <main style={{
        flex: 1,
        padding: '2rem 1.5rem',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        {/* Puzzle Card */}
        <div style={{
          width: '100%',
          maxWidth: '850px',
          background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.95) 0%, rgba(0, 0, 0, 0.95) 100%)',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem',
          border: '2px solid rgba(255, 127, 0, 0.4)',
          boxShadow: '0 8px 32px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 className="section-header" style={{ marginBottom: '1.5rem', fontSize: '1.6rem' }}>
            {roundName} • <span style={{ color: '#39FF14' }}>{currentPuzzle.marks} pts</span> • <span style={{ color: '#ff6666' }}>-{currentPuzzle.penalty} per wrong</span>
          </h2>

          <div style={{
            background: 'rgba(0, 0, 0, 0.7)',
            padding: '1.5rem',
            borderRadius: '12px',
            fontFamily: 'monospace',
            fontSize: '1rem',
            whiteSpace: 'pre-wrap',
            overflowX: 'auto',
            color: '#FF7F00',
            border: '1px solid rgba(255, 127, 0, 0.3)',
            boxShadow: 'inset 0 0 20px rgba(0, 0, 0, 0.5)'
          }}>
            {currentPuzzle.media_url ? (
              <div style={{ textAlign: 'center' }}>
                <img
                  src={currentPuzzle.media_url}
                  alt="Ghost Path puzzle"
                  style={{
                    maxWidth: '100%',
                    borderRadius: '8px',
                    border: '2px solid rgba(255, 127, 0, 0.3)',
                    boxShadow: '0 4px 16px rgba(255, 127, 0, 0.2)'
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

        {/* Answer Form */}
        {currentPuzzle && (
          <form onSubmit={handleSubmit} style={{ width: '100%', maxWidth: '850px', position: 'relative', zIndex: 1 }}>
            <div style={{
              background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.8) 0%, rgba(26, 10, 10, 0.8) 100%)',
              padding: '1.75rem',
              borderRadius: '12px',
              border: '2px solid rgba(255, 127, 0, 0.3)',
              marginBottom: '1.5rem'
            }}>
              {renderAnswerInput(currentPuzzle.answer_type)}
            </div>

            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <button
                type="submit"
                disabled={isSubmitting || questionStatus.get(currentPuzzle.id) === true}
                className="btn"
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  padding: '1rem',
                  fontSize: '1.25rem',
                  minHeight: '56px',
                  opacity: (isSubmitting || questionStatus.get(currentPuzzle.id) === true) ? 0.6 : 1,
                  cursor: (isSubmitting || questionStatus.get(currentPuzzle.id) === true) ? 'not-allowed' : 'pointer'
                }}
              >
                {questionStatus.get(currentPuzzle.id) === true ? '✅ Solved' : isSubmitting ? '🔮 Checking...' : '🎃 Submit Answer'}
              </button>
            </div>
          </form>
        )}

        {/* Status Dots */}
        {progress && currentPuzzle && (
          <div style={{ 
            display: 'flex', 
            gap: '0.75rem', 
            justifyContent: 'center',
            marginTop: '2rem',
            flexWrap: 'wrap',
            padding: '1rem',
            background: 'rgba(0, 0, 0, 0.5)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 127, 0, 0.2)'
          }}>
            {[...Array(getMaxQuestionsInRound(progress.current_round))].map((_, i) => {
              const qId = getQuestionIdByRoundIndex(progress.current_round, i);
              const status = questionStatus.get(qId);
              let color = '#555';
              let borderColor = '#333';
              let boxShadow = 'none';
              
              if (status === true) {
                color = '#0f0';
                borderColor = '#0f0';
                boxShadow = '0 0 10px rgba(0, 255, 0, 0.6)';
              } else if (status === false) {
                color = '#f00';
                borderColor = '#f00';
                boxShadow = '0 0 10px rgba(255, 0, 0, 0.6)';
              } else if (i === progress.current_question_index) {
                color = '#ff0';
                borderColor = '#ff0';
                boxShadow = '0 0 15px rgba(255, 255, 0, 0.8)';
              }

              return (
                <div key={i} style={{
                  width: '20px',
                  height: '20px',
                  borderRadius: '50%',
                  backgroundColor: color,
                  border: `2px solid ${borderColor}`,
                  boxShadow: boxShadow,
                  transition: 'all 0.3s ease',
                  animation: i === progress.current_question_index ? 'pulse 1.5s infinite' : 'none'
                }} />
              );
            })}
          </div>
        )}
      </main>

      {/* Feedback Bar */}
      <div style={{
        padding: '1rem 1.5rem',
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
        textAlign: 'center',
        color: feedbackMessage?.includes('✅') ? '#39FF14' : feedbackMessage?.includes('❌') ? '#ff6666' : '#FF7F00',
        minHeight: '3rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.1rem',
        fontWeight: 'bold',
        borderTop: '2px solid rgba(255, 127, 0, 0.3)',
        boxShadow: '0 -4px 20px rgba(0, 0, 0, 0.5)',
        textShadow: feedbackMessage ? '0 0 10px currentColor' : 'none'
      }}>
        {feedbackMessage || '👻 Submit your answer to continue your spooky journey...'}
      </div>
      
      <EventFooter />
    </div>
  );
}