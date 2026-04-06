import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface ResumeAnalysisRequest {
  resumeText: string;
  userId: string;
  fileName: string;
}

declare const Deno: any;
const COMMON_SKILLS = {
  programming: ['javascript', 'python', 'java', 'c++', 'typescript', 'react', 'angular', 'vue', 'node.js', 'django', 'flask', 'spring', 'dotnet', 'ruby', 'php', 'go', 'rust', 'swift', 'kotlin'],
  databases: ['sql', 'postgresql', 'mysql', 'mongodb', 'redis', 'cassandra', 'dynamodb', 'oracle', 'sqlite'],
  cloud: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'jenkins', 'github actions', 'gitlab ci'],
  data: ['machine learning', 'deep learning', 'nlp', 'data analysis', 'pandas', 'numpy', 'tensorflow', 'pytorch', 'scikit-learn', 'tableau', 'power bi'],
  soft: ['leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking', 'project management', 'agile', 'scrum'],
  tools: ['git', 'jira', 'confluence', 'slack', 'figma', 'adobe xd', 'photoshop', 'excel', 'powerpoint'],
  web: ['html', 'css', 'rest api', 'graphql', 'websockets', 'responsive design', 'ui/ux', 'accessibility']
};

function extractSkills(text: string): { skill: string; category: string }[] {
  const lowerText = text.toLowerCase();
  const extractedSkills: { skill: string; category: string }[] = [];
  const foundSkills = new Set<string>();

  for (const [category, skills] of Object.entries(COMMON_SKILLS)) {
    for (const skill of skills) {
      const regex = new RegExp(`\\b${skill.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      if (regex.test(lowerText) && !foundSkills.has(skill)) {
        extractedSkills.push({ skill, category });
        foundSkills.add(skill);
      }
    }
  }

  return extractedSkills;
}

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    );

    const { resumeText, userId, fileName }: ResumeAnalysisRequest = await req.json();

    if (!resumeText || !userId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const extractedSkills = extractSkills(resumeText);

    const { data: resume, error: resumeError } = await supabase
      .from('resumes')
      .insert({
        user_id: userId,
        file_name: fileName,
        file_content: resumeText,
        parsed_text: resumeText,
      })
      .select()
      .maybeSingle();

    if (resumeError) {
      throw resumeError;
    }

    for (const { skill, category } of extractedSkills) {
      await supabase
        .from('skills')
        .upsert(
          { name: skill, category, demand_score: 1 },
          { onConflict: 'name', ignoreDuplicates: false }
        );
    }

    return new Response(
      JSON.stringify({
        success: true,
        resumeId: resume?.id,
        skills: extractedSkills,
        totalSkills: extractedSkills.length,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    const message =
    error instanceof Error ? error.message : String(error);
    
    return new Response(
      JSON.stringify({ error: message }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
