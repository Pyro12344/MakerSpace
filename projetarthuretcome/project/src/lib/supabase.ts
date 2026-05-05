import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  category: string;
  likes_count: number;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  event_date: string;
  location: string;
  image_url: string | null;
  category: string;
  created_at: string;
};

export type Competition = {
  id: string;
  title: string;
  description: string;
  date_start: string | null;
  date_end: string | null;
  result: string;
  award: string;
  image_url: string | null;
  created_at: string;
};

export type Sponsor = {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string;
  tier: string;
  created_at: string;
};

export type MakerwallMember = {
  id: string;
  full_name: string;
  role: string;
  year_joined: number;
  avatar_color: string;
  created_at: string;
};

export type Stat = {
  id: string;
  label: string;
  value: string;
  icon: string;
  sort_order: number;
};

export function getSessionId(): string {
  let sessionId = localStorage.getItem('makerspace_session_id');
  if (!sessionId) {
    sessionId = crypto.randomUUID();
    localStorage.setItem('makerspace_session_id', sessionId);
  }
  return sessionId;
}
