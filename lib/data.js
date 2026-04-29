import { publicClient } from './supabase';

async function safe(fn) {
  try {
    return await fn();
  } catch (e) {
    console.error('[data] Error:', e?.message || e);
    return [];
  }
}

async function safeOne(fn) {
  try {
    return await fn();
  } catch (e) {
    console.error('[data] Error:', e?.message || e);
    return null;
  }
}

export async function getMembersAdmin() {
  return safe(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from('members')
      .select('id, name, letter, position')
      .order('position', { ascending: true });
    if (error) throw new Error(error.message);
    return data || [];
  });
}

export async function getMembersPublic() {
  return safe(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from('members')
      .select('id, letter, position')
      .order('position', { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map((m) => ({ ...m, name: `Crítico ${m.letter}` }));
  });
}

export async function getPlaces() {
  return safe(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from('places')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return data || [];
  });
}

export async function getPlace(id) {
  return safeOne(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from('places')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data;
  });
}

export async function getVotes() {
  return safe(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase.from('votes').select('*');
    if (error) throw new Error(error.message);
    return data || [];
  });
}

export async function getVotesForPlace(placeId) {
  return safe(async () => {
    const supabase = publicClient();
    const { data, error } = await supabase
      .from('votes')
      .select('*')
      .eq('place_id', placeId);
    if (error) throw new Error(error.message);
    return data || [];
  });
}
