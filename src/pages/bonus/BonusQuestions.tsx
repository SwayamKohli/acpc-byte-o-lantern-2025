import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';
import EventFooter from '../../components/EventFooter';
import VideoBackground from '../../components/VideoBackground';
import { usePerformanceMode } from '../../hooks/usePerformanceMode';
import LogoutButton from '../../components/LogoutButton';

type BonusQuestion = {
  id: number;
  question_text: string;
};

export default function BonusQuestions() {
  const { isLowPerformance } = usePerformanceMode();

  const [questions, setQuestions] = useState<BonusQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const loadQuestions = async () => {
      const { data } = await supabase
        .from('byteo_bonus_questions')
        .select('id, question_text')
        .eq('is_active', true)
        .order('id', { ascending: true });

      setQuestions(data || []);
      setLoading(false);
    };
    loadQuestions();
  }, []);

  // Confetti / sparkle effect on typing
  const handleAnswerChange = (id: number, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));

    if (!isLowPerformance && value.length === 1) {
      const sparkle = document.createElement('div');
      sparkle.innerText = '✨';
      sparkle.style.position = 'fixed';
      sparkle.style.fontSize = '24px';
      sparkle.style.pointerEvents = 'none';
      sparkle.style.zIndex = '1000';
      sparkle.style.left = `${Math.random() * 80 + 10}%`;
      sparkle.style.top = `${Math.random() * 60 + 20}%`;
      sparkle.style.opacity = '0';
      sparkle.style.transition = 'opacity 1s, transform 1s';
      sparkle.style.transform = 'translateY(-100px)';
      document.body.appendChild(sparkle);

      setTimeout(() => {
        sparkle.style.opacity = '1';
        sparkle.style.transform = 'translateY(-200px)';
      }, 10);

      setTimeout(() => sparkle.remove(), 2000);
    }
  };

  const handleSubmit = () => {
    setSubmitted(true);
    
    // Create celebration effect
    if (!isLowPerformance) {
      for (let i = 0; i < 30; i++) {
        setTimeout(() => {
          const emojis = ['🎉', '🎊', '✨', '🎃', '👻', '🍬', '🍭'];
          const emoji = emojis[Math.floor(Math.random() * emojis.length)];
          const confetti = document.createElement('div');
          confetti.innerText = emoji;
          confetti.style.position = 'fixed';
          confetti.style.fontSize = `${Math.random() * 20 + 20}px`;
          confetti.style.pointerEvents = 'none';
          confetti.style.zIndex = '1001';
          confetti.style.left = `${Math.random() * 100}%`;
          confetti.style.top = '-50px';
          confetti.style.animation = 'fall 3s linear';
          document.body.appendChild(confetti);

          setTimeout(() => confetti.remove(), 3000);
        }, i * 100);
      }
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>Loading spooky trivia...</p>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', position: 'relative' }}>
      <VideoBackground />
      
      {/* Logout Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
        <LogoutButton />
      </div>

      <h1 className="spooky-title" style={{ marginBottom: '2rem' }}>
        🎃 Spooky Trivia! 🎃
      </h1>

      {/* Floating Ghosts Background */}
      {!isLowPerformance && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: -1,
          overflow: 'hidden'
        }}>
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                fontSize: '2.5rem',
                opacity: 0.15,
                left: `${10 + i * 20}%`,
                top: '-50px',
                animation: `floatGhost${i} ${15 + i * 5}s infinite ease-in-out`,
                filter: 'drop-shadow(0 0 10px rgba(255, 127, 0, 0.3))'
              }}
            >
              👻
            </div>
          ))}
        </div>
      )}

      {/* Questions Box */}
      <div className="fade-in-up" style={{
        background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.95) 0%, rgba(26, 10, 10, 0.95) 100%)',
        padding: '2.5rem',
        borderRadius: '16px',
        maxWidth: '800px',
        margin: '0 auto',
        border: '2px solid rgba(255, 127, 0, 0.4)',
        boxShadow: '0 12px 40px rgba(255, 127, 0, 0.3), inset 0 0 30px rgba(255, 127, 0, 0.05)'
      }}>
        {/* Info Banner */}
        <div style={{
          textAlign: 'center',
          marginBottom: '2rem',
          padding: '1.25rem',
          background: 'rgba(255, 127, 0, 0.1)',
          borderRadius: '10px',
          border: '2px solid rgba(255, 127, 0, 0.3)'
        }}>
          <p style={{ 
            color: '#FF7F00',
            fontSize: '1.15rem',
            margin: 0,
            fontWeight: 'bold',
            textShadow: '0 0 10px rgba(255, 127, 0, 0.5)'
          }}>
            🕯️ Just for fun! No scoring, no pressure.
          </p>
        </div>

        {/* Questions */}
        {questions.map((q, index) => (
          <div 
            key={q.id}
            style={{ 
              marginBottom: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.5) 0%, rgba(0, 0, 0, 0.5) 100%)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 127, 0, 0.3)',
              transition: 'all 0.3s ease',
              animation: `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`,
              opacity: 0
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 4px 16px rgba(255, 127, 0, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <h3 style={{ 
              marginBottom: '1rem',
              color: '#FFD700',
              fontSize: '1.2rem',
              textShadow: '0 0 10px rgba(255, 215, 0, 0.5)'
            }}>
              <span style={{ 
                display: 'inline-block',
                width: '30px',
                height: '30px',
                background: 'rgba(255, 215, 0, 0.2)',
                borderRadius: '50%',
                textAlign: 'center',
                lineHeight: '30px',
                marginRight: '0.75rem',
                border: '2px solid rgba(255, 215, 0, 0.4)'
              }}>
                {q.id}
              </span>
              {q.question_text}
            </h3>
            <input
              type="text"
              placeholder="Your guess..."
              value={answers[q.id] || ''}
              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
              disabled={submitted}
              style={{ 
                width: '100%',
                padding: '0.85rem 1rem',
                fontSize: '16px',
                minHeight: '50px',
                borderRadius: '8px',
                background: submitted ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.5)',
                border: '2px solid rgba(255, 127, 0, 0.3)',
                color: '#fff',
                transition: 'all 0.3s ease',
                outline: 'none',
                fontFamily: 'inherit',
                cursor: submitted ? 'not-allowed' : 'text'
              }}
              onFocus={(e) => {
                if (!submitted) {
                  e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.6)';
                  e.currentTarget.style.boxShadow = '0 0 15px rgba(255, 127, 0, 0.4)';
                  e.currentTarget.style.background = 'rgba(0, 0, 0, 0.7)';
                }
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = 'rgba(255, 127, 0, 0.3)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = submitted ? 'rgba(0, 0, 0, 0.3)' : 'rgba(0, 0, 0, 0.5)';
              }}
            />
          </div>
        ))}

        {/* Submit Button */}
        {!submitted && (
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button
              className="btn"
              onClick={handleSubmit}
              style={{ 
                padding: '1rem 3rem',
                fontSize: '1.2rem',
                minWidth: '250px'
              }}
            >
              🎃 Submit Answers (Just for Fun!)
            </button>
          </div>
        )}

        {/* Thank You Message */}
        {submitted && (
          <div style={{
            textAlign: 'center',
            marginTop: '2rem',
            padding: '2rem',
            background: 'linear-gradient(135deg, rgba(57, 255, 20, 0.1) 0%, rgba(255, 127, 0, 0.1) 100%)',
            borderRadius: '12px',
            border: '2px solid rgba(57, 255, 20, 0.4)',
            boxShadow: '0 0 30px rgba(57, 255, 20, 0.3)',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ 
              color: '#39FF14',
              fontSize: '1.8rem',
              marginBottom: '1rem',
              textShadow: '0 0 15px rgba(57, 255, 20, 0.6)'
            }}>
              Thanks for Playing! 👻
            </h3>
            <p style={{ color: '#ddd', fontSize: '1.1rem' }}>
              Your spooky spirit is appreciated!
            </p>
          </div>
        )}

        {/* Share Button */}
        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <button
            className="btn"
            onClick={() => {
              const msg = "I survived Byte-o-Lantern! 👻 Can you solve the haunted puzzles? #ACPC #ByteOLantern";
              if (navigator.share) {
                navigator.share({ text: msg });
              } else {
                navigator.clipboard.writeText(msg).then(() => {
                  alert('Share message copied to clipboard!');
                });
              }
            }}
            style={{
              background: 'linear-gradient(135deg, #FF7F00 0%, #FF9933 100%)',
              color: '#000',
              padding: '0.85rem 2rem',
              fontSize: '1.1rem',
              border: 'none',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(255, 127, 0, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
              e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 127, 0, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
              e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 127, 0, 0.4)';
            }}
          >
            📤 Share Your Spooky Score!
          </button>
        </div>
      </div>

      {/* Floating Ghost Keyframes */}
      {!isLowPerformance && (
        <style>{`
          ${[...Array(5)].map((_, i) => `
            @keyframes floatGhost${i} {
              0%, 100% { transform: translateY(0) translateX(0); }
              25% { transform: translateY(${80 + i * 20}px) translateX(${i % 2 === 0 ? '-' : ''}30px); }
              50% { transform: translateY(${120 + i * 10}px) translateX(${i % 2 === 0 ? '' : '-'}20px); }
              75% { transform: translateY(${60 + i * 30}px) translateX(${i % 2 === 0 ? '-' : ''}40px); }
            }
          `).join('')}
          
          @keyframes fall {
            to {
              transform: translateY(100vh) rotate(360deg);
              opacity: 0;
            }
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      )}

      <EventFooter />
    </div>
  );
}