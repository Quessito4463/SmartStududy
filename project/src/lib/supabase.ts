import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Profile {
  id: string;
  full_name: string;
  phone?: string;
  avatar_url?: string;
  bio?: string;
  study_goal?: string;
  theme: string;
  language: string;
  total_study_time: number;
  created_at: string;
  updated_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  duration_minutes: number;
  audio_url?: string;
  image_url?: string;
  order_index: number;
  created_at: string;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  content: string;
  audio_url?: string;
  order_index: number;
  created_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  course_id: string;
  lesson_id?: string;
  completed: boolean;
  score?: number;
  time_spent: number;
  completed_at?: string;
  created_at: string;
}

export interface Note {
  id: string;
  user_id: string;
  title: string;
  content: string;
  attachments: any[];
  created_at: string;
  updated_at: string;
}

export interface LibraryItem {
  id: string;
  user_id: string;
  title: string;
  type: string;
  file_url: string;
  file_size: number;
  created_at: string;
}

export interface Project {
  id: string;
  user_id: string;
  title: string;
  description: string;
  status: string;
  due_date?: string;
  created_at: string;
  updated_at: string;
}

export interface Game {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  created_at: string;
}

export interface GameScore {
  id: string;
  user_id: string;
  game_id: string;
  score: number;
  completed_at: string;
}
