import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const isSupabaseConfigured = Boolean(supabaseUrl?.trim() && supabaseAnonKey?.trim());

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

const safeQuery = async (runQuery) => {
  try {
    if (!supabase) {
      throw new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.');
    }

    const result = await runQuery(supabase);
    return result;
  } catch (error) {
    console.error('Supabase query failed:', error);
    return { error, data: null };
  }
};

// Convert camelCase keys to snake_case
const camelToSnake = (str) => str.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);

const convertKeysToSnakeCase = (obj) => {
  const result = {};
  for (const [key, value] of Object.entries(obj)) {
    result[camelToSnake(key)] = value;
  }
  return result;
};

const saveRecord = async (table, payload) => safeQuery((client) => (
  client.from(table).insert([{ ...payload, created_at: new Date().toISOString() }])
));

export async function saveSurveyResponse(payload) {
  const snakeCasePayload = convertKeysToSnakeCase(payload);
  return saveRecord('survey_responses', snakeCasePayload);
}

export async function saveContactMessage(payload) {
  return saveRecord('contact_messages', payload);
}

export async function saveTestimonial(payload) {
  return saveRecord('parent_testimonials', payload);
}

export async function publishTestimonial(id) {
  return safeQuery((client) => (
    client.from('parent_testimonials').update({ is_published: true }).eq('id', id).select().single()
  ));
}

export async function fetchSurveyResponses() {
  return safeQuery((client) => (
    client.from('survey_responses').select('*').order('created_at', { ascending: false }).limit(100)
  ));
}

export async function deleteSurveyResponse(id) {
  return safeQuery((client) => client.from('survey_responses').delete().eq('id', id).single());
}

export async function deleteSurveyResponses(ids) {
  return safeQuery((client) => client.from('survey_responses').delete().in('id', ids));
}

export async function deleteContactMessage(id) {
  return safeQuery((client) => client.from('contact_messages').delete().eq('id', id).single());
}

export async function deleteContactMessages(ids) {
  return safeQuery((client) => client.from('contact_messages').delete().in('id', ids));
}

export async function deleteTestimonial(id) {
  return safeQuery((client) => client.from('parent_testimonials').delete().eq('id', id).single());
}

export async function deleteTestimonials(ids) {
  return safeQuery((client) => client.from('parent_testimonials').delete().in('id', ids));
}

export async function fetchContactMessages() {
  return safeQuery((client) => (
    client.from('contact_messages').select('*').order('created_at', { ascending: false }).limit(100)
  ));
}

export async function fetchTestimonials() {
  return safeQuery((client) => (
    client.from('parent_testimonials').select('*').order('created_at', { ascending: false }).limit(100)
  ));
}

export function adminSignIn(email, password) {
  if (!supabase) {
    return Promise.resolve({
      data: { user: null, session: null },
      error: new Error('Admin sign-in is unavailable. Configure Supabase for this deployment.'),
    });
  }

  return supabase.auth.signInWithPassword({ email, password });
}

export function adminSignOut() {
  if (!supabase) {
    return Promise.resolve({ error: new Error('Supabase is not configured.') });
  }

  return supabase.auth.signOut();
}

export function getCurrentSession() {
  if (!supabase) {
    return Promise.resolve({
      data: { session: null },
      error: new Error('Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.'),
    });
  }

  return supabase.auth.getSession();
}
