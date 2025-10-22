import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';

type BonusQuestion = {
  id: number;
  question_text: string;
};

export default function BonusQuestions() {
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

  const handleAnswerChange = (id: number, value: string) => {
    setAnswers(prev => ({ ...prev, [id]: value }));
  };

  if (loading) {
    return <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>Loading spooky trivia...</div>;
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <h1 className="spooky-title">Spooky Trivia!</h1>
      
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
      </div>
    </div>
  );
}