import supabase from './supabaseClient';

export type Puzzle = {
  id: number;
  round: number;
  question_text: string;
  media_url: string | null;
  answer_type: string;
  marks: number;
};

export type TeamProgress = {
  current_round: number;
  current_question_index: number;
  event_started_at: string;
  event_completed_at: string | null;
};

export async function fetchTeamProgress(teamId: string): Promise<TeamProgress> {
  const { data, error } = await supabase
    .from('byteo_event_state')
    .select(
      'current_round, current_question_index, event_started_at, event_completed_at'
    )
    .eq('team_id', teamId)
    .single();

  if (error) throw error;
  return data;
}

export async function fetchCurrentPuzzle(round: number, order_index: number): Promise<Puzzle> {
  const { data, error } = await supabase
    .from('byteo_questions')
    .select('id, round, question_text, media_url, answer_type, marks')
    .eq('round', round)
    .eq('order_index', order_index)
    .eq('is_active', true)
    .single();

  if (error) throw error;
  return data;
}