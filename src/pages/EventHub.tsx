import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function EventHub() {
  const { teamId } = useAuth();
  const [timeElapsed, setTimeElapsed] = useState(0);

  // Placeholder: in Issue #32, we'll fetch real start time from Supabase
  const eventStartTime = new Date(); // Temporary

  useEffect(() => {
    const interval = setInterval(() => {
      const elapsed = Math.floor((new Date().getTime() - eventStartTime.getTime()) / 1000);
      setTimeElapsed(elapsed);
    }, 1000);
    return () => clearInterval(interval);
  }, [eventStartTime]);

  // Format timer as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen flex flex-col bg-spooky-bg">
      {/* Fixed Header */}
      <header style={{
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
      }}>
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Team:</span>{' '}
          <span>{teamId || 'Loading...'}</span>
        </div>
        <div>
          <span style={{ color: '#FF7F00', fontWeight: 'bold' }}>Round:</span>{' '}
          <span>Spot the Curse</span> {/* Will be dynamic in Issue #32 */}
        </div>
        <div style={{ 
          fontSize: '1.25rem', 
          fontWeight: 'bold', 
          color: '#FF7F00',
          fontFamily: 'var(--font-sans)',
          minWidth: '80px',
          textAlign: 'center'
        }}>
          {formatTime(timeElapsed)}
        </div>
      </header>

      {/* Scrollable Puzzle Area */}
      <main style={{
        flex: 1,
        padding: '1.5rem',
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
      }}>
        <div style={{
          width: '100%',
          maxWidth: '800px',
          backgroundColor: '#1A0A0A',
          borderRadius: '12px',
          padding: '1.5rem',
          marginBottom: '1.5rem'
        }}>
          <h2 className="section-header" style={{ marginBottom: '1.25rem' }}>
            Spot the Curse
          </h2>
          <div style={{
            backgroundColor: '#000',
            padding: '1rem',
            borderRadius: '8px',
            fontFamily: 'monospace',
            fontSize: '1rem',
            whiteSpace: 'pre',
            overflowX: 'auto',
            color: '#FF7F00'
          }}>
            {`def binary_search(arr, target):\n  left, right = 0, len(arr)\n  while left < right:\n    mid = (left + right) // 2\n    if arr[mid] == target:\n      return mid\n    elif arr[mid] < target:\n      left = mid  # ← BUG!\n    else:\n      right = mid\n  return -1`}
          </div>
        </div>

        {/* Answer Input */}
        <div style={{ width: '100%', maxWidth: '800px' }}>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00' }}>
            Describe the bug:
          </label>
          <input
            type="text"
            placeholder="e.g., Line 7: should be left = mid + 1"
            className="w-full p-3 rounded bg-gray-900 border border-gray-700 text-white"
            style={{ fontSize: '16px', minHeight: '48px' }}
          />
        </div>
      </main>

      {/* Feedback Area */}
      <div style={{
        padding: '0.75rem 1.5rem',
        backgroundColor: 'rgba(0,0,0,0.7)',
        textAlign: 'center',
        color: '#FF7F00',
        minHeight: '2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Will show feedback in Issue #35 */}
        Submit your answer to continue...
      </div>

      {/* Sticky Submit Button */}
      <div style={{
        padding: '1rem',
        backgroundColor: '#000000',
        borderTop: '1px solid #333'
      }}>
        <button className="btn" style={{
          width: '100%',
          padding: '0.9rem',
          fontSize: '1.2rem',
          minHeight: '54px'
        }}>
          Submit Answer
        </button>
      </div>
    </div>
  );
}