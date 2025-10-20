import supabase from './supabaseClient';

export type EventConfig = {
  event_start_time: string; // ISO string
  is_active: boolean;
};

let cachedConfig: EventConfig | null = null;

export async function fetchEventConfig(): Promise<EventConfig> {
  if (cachedConfig) return cachedConfig;

  const { data, error } = await supabase
    .from('byteo_event_config')
    .select('event_start_time, is_active')
    .eq('id', 1)
    .single();

  if (error) {
    console.error('Failed to fetch event config:', error);
    // Fallback to hardcoded time (last resort)
    throw new Error('Event config unavailable');
  }

  cachedConfig = data;
  return data;
}