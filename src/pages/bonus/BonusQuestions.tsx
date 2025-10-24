import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';
import EventFooter from '../../components/EventFooter';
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

  // Confetti / sparkle effect on typing — only if not in performance mode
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

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        Loading spooky trivia...
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', position: 'relative' }}>
    <LogoutButton /> 
      <h1 className="spooky-title">Spooky Trivia!</h1>

      {/* Floating Ghosts Background — only if not in performance mode */}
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
                fontSize: '2rem',
                opacity: 0.1,
                left: `${10 + i * 20}%`,
                top: '-50px',
                animation: `floatGhost${i} ${15 + i * 5}s infinite ease-in-out`
              }}
            >
              👻
            </div>
          ))}
        </div>
      )}

      {/* Questions Box */}
      <div style={{
        backgroundColor: '#000000',
        padding: '1.5rem',
        borderRadius: '12px',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        <p style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#FF7F00' }}>
          🕯️ Just for fun! No scoring, no pressure.
        </p>

        {questions.map((q) => (
          <div key={q.id} style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.5rem', color: '#FFD700' }}>
              {q.id}. {q.question_text}
            </h3>
            <input
              type="text"
              placeholder="Your guess..."
              value={answers[q.id] || ''}
              onChange={(e) => handleAnswerChange(q.id, e.target.value)}
              className="w-full p-2 rounded bg-gray-900 border border-gray-700 text-white"
              style={{ fontSize: '16px' }}
            />
          </div>
        ))}

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <button
            className="btn"
            onClick={() => alert('Thanks for playing! 👻')}
            style={{ padding: '0.75rem 2rem' }}
          >
            Submit Answers (Just for Fun!)
          </button>
        </div>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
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
              backgroundColor: '#FF7F00',
              color: '#000',
              padding: '0.6rem 1.5rem',
              fontSize: '1rem'
            }}
          >
            📤 Share Your Spooky Score!
          </button>
        </div>
      </div>

      {/* Floating Ghost Keyframes — only needed if ghosts are rendered */}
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
        `}</style>
      )}

      <EventFooter />
    </div>
  );
}