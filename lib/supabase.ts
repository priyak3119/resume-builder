import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Resume {
  id: string;
  user_id: string;
  file_name: string;
  file_content: string;
  parsed_text: string;
  uploaded_at: string;
}

export interface JobDescription {
  id: string;
  user_id: string;
  title: string;
  company: string;
  description: string;
  required_skills: string[];
  created_at: string;
}

export interface AnalysisResult {
  id: string;
  user_id: string;
  resume_id: string;
  job_description_id: string;
  match_score: number;
  matched_skills: string[];
  missing_skills: string[];
  recommendations: string[];
  analyzed_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: string;
  demand_score: number;
  updated_at: string;
}
