import supabase from './supabaseClient';

export type Puzzle = {
  id: number;
  round: number;
  question_text: string;
  media_url: string | null;
  answer_type: string;
  marks: number;
  penalty: number; // Add penalty field
};

export type TeamProgress = {
  current_round: number;
  current_question_index: number;
  event_started_at: string | null;
  event_completed_at: string | null;
};

/**
 * Fetch a team's progress.
 * If no state exists yet, create an initial row.
 */
export async function fetchTeamProgress(teamId: string): Promise<TeamProgress> {
  const { data, error } = await supabase
    .from('byteo_event_state')
    .select(
      'current_round, current_question_index, event_started_at, event_completed_at'
    )
    .eq('team_id', teamId);

  if (error) throw error;

  if (!data || data.length === 0) {
    // No state exists yet → create initial state
    const { error: rpcError } = await supabase.rpc('initialize_team_state', {
    input_team_id: teamId
  });
    if (rpcError) throw rpcError;
    return {
    current_round: 1,
    current_question_index: 0,
    event_started_at: new Date().toISOString(),
    event_completed_at: null,
  };
  }

  return data[0];
}

/**
 * Fetch the current puzzle for a given round and question index.
 */
export async function fetchCurrentPuzzle(round: number, order_index: number): Promise<Puzzle> {
  const { data, error } = await supabase
    .from('byteo_questions')
    .select('id, round, question_text, media_url, answer_type, marks, penalty') // Include penalty
    .eq('round', round)
    .eq('order_index', order_index)
    .eq('is_active', true)
    .single();

  if (error) throw error;
  return data;
}

/**
 * Get the number of questions solved in a round for a team.
 */
export async function getSolvedCountInRound(teamId: string, round: number): Promise<number> {
  const { data, error } = await supabase.rpc('get_solved_count_in_round', {
    input_team_id: teamId,
    input_round: round,
  });

  if (error) {
    console.error('Failed to get solved count:', error);
    return 0;
  }

  return data ?? 0;
}

/**
 * Get all submissions for a team to track question status.
 */
export async function fetchTeamSubmissions(teamId: string) {
  const { data, error } = await supabase
    .from('byteo_submissions')
    .select('question_id, is_correct')
    .eq('team_id', teamId);

  if (error) {
    console.error('Failed to fetch submissions:', error);
    return [];
  }

  return data;
}