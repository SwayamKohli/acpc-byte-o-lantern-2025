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

  // Fetch questions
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
    <div style={{ backgroundColor: '#000', padding: '1.5rem', borderRadius: '12px', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 className="section-header">{q.id ? `Edit Q${q.id}` : 'Add New Question'}</h3>
        <LogoutButton />
      </div>
      <div style={{ display: 'grid', gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginBottom: '1rem' }}>
        <input
          type="number"
          placeholder="ID"
          value={q.id || ''}
          onChange={(e) => setEditingQuestion({ ...q, id: Number(e.target.value) })}
          required
          min="1"
        />
        <select
          value={q.round}
          onChange={(e) => setEditingQuestion({ ...q, round: Number(e.target.value) })}
        >
          <option value={1}>Round 1: Spot the Curse</option>
          <option value={2}>Round 2: Spell Sequence</option>
          <option value={3}>Round 3: Ghost Path</option>
        </select>
        <input
          type="number"
          placeholder="Order Index"
          value={q.order_index}
          onChange={(e) => setEditingQuestion({ ...q, order_index: Number(e.target.value) })}
          min="0"
        />
        <input
          type="number"
          placeholder="Marks"
          value={q.marks}
          onChange={(e) => setEditingQuestion({ ...q, marks: Number(e.target.value) })}
        />
        <input
          type="number"
          placeholder="Penalty"
          value={q.penalty}
          onChange={(e) => setEditingQuestion({ ...q, penalty: Number(e.target.value) })}
        />
        <select
          value={q.answer_type}
          onChange={(e) => setEditingQuestion({ ...q, answer_type: e.target.value as any })}
        >
          <option value="text">Text</option>
          <option value="sequence">Sequence</option>
          <option value="path">Path</option>
          <option value="array">Array</option>
        </select>
      </div>
      <textarea
        placeholder="Question Text (or code snippet)"
        value={q.question_text}
        onChange={(e) => setEditingQuestion({ ...q, question_text: e.target.value })}
        rows={4}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <input
        type="text"
        placeholder="Media URL (for Round 3)"
        value={q.media_url || ''}
        onChange={(e) => setEditingQuestion({ ...q, media_url: e.target.value || null })}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <input
        type="text"
        placeholder="Correct Answer"
        value={q.correct_answer}
        onChange={(e) => setEditingQuestion({ ...q, correct_answer: e.target.value })}
        style={{ width: '100%', marginBottom: '1rem' }}
      />
      <label>
        <input
          type="checkbox"
          checked={q.is_active}
          onChange={(e) => setEditingQuestion({ ...q, is_active: e.target.checked })}
        /> Active
      </label>
      <div style={{ marginTop: '1rem' }}>
        <button className="btn" onClick={() => onSave(q)} style={{ marginRight: '0.5rem' }}>
          Save
        </button>
        <button className="btn" onClick={onCancel} style={{ backgroundColor: '#555' }}>
          Cancel
        </button>
      </div>
    </div>
  );

  if (loading) return <div className="container">Loading questions...</div>;

  return (
    <div className="container">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h1 className="spooky-title">Manage Questions</h1>
        <LogoutButton />
      </div>

      {isAdding && renderForm(
        { id: 0, round: 1, question_text: '', correct_answer: '', answer_type: 'text', marks: 10, penalty: 2, order_index: 0, is_active: true, media_url: null },
        handleSave,
        () => setIsAdding(false)
      )}

      {!isAdding && !editingQuestion && (
        <button className="btn" onClick={() => setIsAdding(true)} style={{ marginBottom: '1.5rem' }}>
          + Add New Question
        </button>
      )}

      {editingQuestion && renderForm(
        editingQuestion,
        handleSave,
        () => setEditingQuestion(null)
      )}

      <div>
        {questions.map((q) => (
          <div key={q.id} style={{ backgroundColor: '#1A0A0A', padding: '1rem', borderRadius: '8px', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <strong>Q{q.id} • R{q.round} • {q.answer_type}</strong>
              <span style={{ color: q.is_active ? '#0f0' : '#f00' }}>
                {q.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p style={{ fontSize: '0.9rem', color: '#ccc', margin: '0.5rem 0' }}>{q.question_text.substring(0, 100)}...</p>
            <div>
              <button className="btn" onClick={() => setEditingQuestion(q)} style={{ fontSize: '0.85rem', padding: '0.4rem 0.75rem', marginRight: '0.5rem' }}>
                Edit
              </button>
              <button className="btn" onClick={() => handleDelete(q.id)} style={{ fontSize: '0.85rem', padding: '0.4rem 0.75rem', backgroundColor: '#800' }}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    <EventFooter />
    </div>
  );
}