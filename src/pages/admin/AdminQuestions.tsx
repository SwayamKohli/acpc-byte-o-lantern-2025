import { useState, useEffect } from 'react';
import supabase from '../../services/supabaseClient';
import EventFooter from '../../components/EventFooter';
import LogoutButton from '../../components/LogoutButton';

type Question = {
  id: number;
  round: number;
  question_text: string;
  media_url: string | null;
  correct_answer: string;
  answer_type: 'text' | 'sequence' | 'path' | 'array';
  marks: number;
  penalty: number;
  order_index: number;
  is_active: boolean;
};

export default function AdminQuestions() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    loadQuestions();
  }, []);

  const loadQuestions = async () => {
    const { data, error } = await supabase
      .from('byteo_questions')
      .select('*')
      .order('round', { ascending: true })
      .order('order_index', { ascending: true });

    if (error) {
      console.error('Error loading questions:', error);
    } else {
      setQuestions(data);
    }
    setLoading(false);
  };

  const handleSave = async (q: Question) => {
    const { error } = await supabase
      .from('byteo_questions')
      .upsert(q, { onConflict: 'id' });

    if (error) {
      alert('Failed to save question');
    } else {
      loadQuestions();
      setEditingQuestion(null);
      setIsAdding(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this question?')) return;
    const { error } = await supabase
      .from('byteo_questions')
      .delete()
      .eq('id', id);

    if (!error) loadQuestions();
  };

  const renderForm = (q: Question, onSave: (q: Question) => void, onCancel: () => void) => (
    <div style={{ 
      background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.9) 0%, rgba(26, 10, 10, 0.9) 100%)',
      padding: '2rem',
      borderRadius: '12px',
      marginBottom: '2rem',
      border: '2px solid rgba(255, 127, 0, 0.4)',
      boxShadow: '0 8px 32px rgba(255, 127, 0, 0.3)'
    }}>
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '1.5rem'
      }}>
        <h3 className="section-header" style={{ margin: 0 }}>
          {q.id ? `✏️ Edit Q${q.id}` : '➕ Add New Question'}
        </h3>
      </div>

      <div style={{ 
        display: 'grid',
        gap: '1rem',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        marginBottom: '1.5rem'
      }}>
        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Question ID
          </label>
          <input
            type="number"
            placeholder="ID"
            value={q.id || ''}
            onChange={(e) => setEditingQuestion({ ...q, id: Number(e.target.value) })}
            required
            min="1"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Round
          </label>
          <select
            value={q.round}
            onChange={(e) => setEditingQuestion({ ...q, round: Number(e.target.value) })}
            style={inputStyle}
          >
            <option value={1}>Round 1: Spot the Curse</option>
            <option value={2}>Round 2: Spell Sequence</option>
            <option value={3}>Round 3: Ghost Path</option>
          </select>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Order Index
          </label>
          <input
            type="number"
            placeholder="Order"
            value={q.order_index}
            onChange={(e) => setEditingQuestion({ ...q, order_index: Number(e.target.value) })}
            min="0"
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Marks
          </label>
          <input
            type="number"
            placeholder="Marks"
            value={q.marks}
            onChange={(e) => setEditingQuestion({ ...q, marks: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Penalty
          </label>
          <input
            type="number"
            placeholder="Penalty"
            value={q.penalty}
            onChange={(e) => setEditingQuestion({ ...q, penalty: Number(e.target.value) })}
            style={inputStyle}
          />
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
            Answer Type
          </label>
          <select
            value={q.answer_type}
            onChange={(e) => setEditingQuestion({ ...q, answer_type: e.target.value as any })}
            style={inputStyle}
          >
            <option value="text">Text</option>
            <option value="sequence">Sequence</option>
            <option value="path">Path</option>
            <option value="array">Array</option>
          </select>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
          Question Text / Code Snippet
        </label>
        <textarea
          placeholder="Enter question text or code..."
          value={q.question_text}
          onChange={(e) => setEditingQuestion({ ...q, question_text: e.target.value })}
          rows={6}
          style={{ ...inputStyle, fontFamily: 'monospace', resize: 'vertical' }}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
          Media URL (for Round 3 images)
        </label>
        <input
          type="text"
          placeholder="https://..."
          value={q.media_url || ''}
          onChange={(e) => setEditingQuestion({ ...q, media_url: e.target.value || null })}
          style={inputStyle}
        />
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FF7F00', fontSize: '0.9rem' }}>
          Correct Answer
        </label>
        <input
          type="text"
          placeholder="Enter correct answer..."
          value={q.correct_answer}
          onChange={(e) => setEditingQuestion({ ...q, correct_answer: e.target.value })}
          style={inputStyle}
        />
      </div>

      <label style={{ 
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        color: '#ddd',
        marginBottom: '1.5rem',
        cursor: 'pointer'
      }}>
        <input
          type="checkbox"
          checked={q.is_active}
          onChange={(e) => setEditingQuestion({ ...q, is_active: e.target.checked })}
          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
        />
        <span>Active (visible to participants)</span>
      </label>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <button className="btn" onClick={() => onSave(q)} style={{ flex: 1 }}>
          ✅ Save Question
        </button>
        <button 
          className="btn" 
          onClick={onCancel}
          style={{ 
            flex: 1,
            background: 'linear-gradient(135deg, #555 0%, #333 100%)'
          }}
        >
          ❌ Cancel
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="container" style={{ textAlign: 'center', paddingTop: '3rem' }}>
        <div className="loading-spinner"></div>
        <p style={{ marginTop: '1rem', color: '#FF7F00' }}>Loading questions...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div style={{ 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '2rem'
      }}>
        <h1 className="spooky-title">📝 Manage Questions</h1>
        <LogoutButton />
      </div>

      {isAdding && renderForm(
        { 
          id: 0,
          round: 1,
          question_text: '',
          correct_answer: '',
          answer_type: 'text',
          marks: 10,
          penalty: 2,
          order_index: 0,
          is_active: true,
          media_url: null
        },
        handleSave,
        () => setIsAdding(false)
      )}

      {!isAdding && !editingQuestion && (
        <button 
          className="btn"
          onClick={() => setIsAdding(true)}
          style={{ marginBottom: '2rem', fontSize: '1.1rem' }}
        >
          ➕ Add New Question
        </button>
      )}

      {editingQuestion && renderForm(
        editingQuestion,
        handleSave,
        () => setEditingQuestion(null)
      )}

      <div>
        {questions.map((q, index) => (
          <div 
            key={q.id}
            style={{ 
              background: 'linear-gradient(135deg, rgba(26, 10, 10, 0.8) 0%, rgba(0, 0, 0, 0.8) 100%)',
              padding: '1.5rem',
              borderRadius: '12px',
              marginBottom: '1rem',
              border: '1px solid rgba(255, 127, 0, 0.3)',
              transition: 'all 0.3s ease',
              animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`,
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
            <div style={{ 
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '0.75rem'
            }}>
              <strong style={{ 
                color: '#FFD700',
                fontSize: '1.1rem',
                textShadow: '0 0 8px rgba(255, 215, 0, 0.5)'
              }}>
                Q{q.id} • Round {q.round} • {q.answer_type}
              </strong>
              <span style={{ 
                color: q.is_active ? '#39FF14' : '#ff6666',
                fontWeight: 'bold',
                fontSize: '0.9rem',
                textShadow: q.is_active ? '0 0 8px rgba(57, 255, 20, 0.5)' : '0 0 8px rgba(255, 102, 102, 0.5)'
              }}>
                {q.is_active ? '✅ Active' : '❌ Inactive'}
              </span>
            </div>
            
            <p style={{ 
              fontSize: '0.95rem',
              color: '#ccc',
              margin: '0.75rem 0',
              fontFamily: 'monospace',
              background: 'rgba(0, 0, 0, 0.5)',
              padding: '0.75rem',
              borderRadius: '6px'
            }}>
              {q.question_text.substring(0, 120)}{q.question_text.length > 120 ? '...' : ''}
            </p>
            
            <div style={{ 
              display: 'flex',
              gap: '0.75rem',
              marginTop: '1rem'
            }}>
              <button 
                className="btn"
                onClick={() => setEditingQuestion(q)}
                style={{ 
                  fontSize: '0.9rem',
                  padding: '0.6rem 1.25rem'
                }}
              >
                ✏️ Edit
              </button>
              <button 
                className="btn"
                onClick={() => handleDelete(q.id)}
                style={{ 
                  fontSize: '0.9rem',
                  padding: '0.6rem 1.25rem',
                  background: 'linear-gradient(135deg, #8B0000 0%, #660000 100%)'
                }}
              >
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <EventFooter />
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  fontSize: '16px',
  borderRadius: '8px',
  background: 'rgba(0, 0, 0, 0.5)',
  border: '2px solid rgba(255, 127, 0, 0.3)',
  color: '#fff',
  transition: 'all 0.3s ease',
  outline: 'none'
};