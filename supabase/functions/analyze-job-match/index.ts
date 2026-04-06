import { createClient } from '@supabase/supabase-js';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface JobMatchRequest {
  resumeId: string;
  jobTitle: string;
  jobCompany: string;
  jobDescription: string;
  userId: string;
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

function calculateMatchScore(
  resumeSkills: string[],
  jobSkills: string[]
): { score: number; matched: string[]; missing: string[] } {
  const resumeSet = new Set(resumeSkills.map(s => s.toLowerCase()));
  const jobSet = new Set(jobSkills.map(s => s.toLowerCase()));

  const matched = jobSkills.filter(skill => resumeSet.has(skill.toLowerCase()));
  const missing = jobSkills.filter(skill => !resumeSet.has(skill.toLowerCase()));

  const score = jobSkills.length > 0
    ? Math.round((matched.length / jobSkills.length) * 100)
    : 0;

  return { score, matched, missing };
}

function generateRecommendations(
  missingSkills: string[],
  matchScore: number
): string[] {
  const recommendations: string[] = [];

  if (matchScore < 50) {
    recommendations.push('Consider gaining experience in the core required skills before applying.');
  } else if (matchScore < 75) {
    recommendations.push('You have a good foundation. Focus on learning the missing skills to strengthen your application.');
  } else {
    recommendations.push('Excellent match! Highlight your relevant skills prominently in your application.');
  }

  if (missingSkills.length > 0) {
    const topMissing = missingSkills.slice(0, 3);
    recommendations.push(`Priority skills to learn: ${topMissing.join(', ')}`);
  }

  if (matchScore >= 60) {
    recommendations.push('Tailor your resume to emphasize the matched skills for this specific role.');
  }

  return recommendations;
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

    const { resumeId, jobTitle, jobCompany, jobDescription, userId }: JobMatchRequest = await req.json();

    if (!resumeId || !jobDescription || !userId) {
      return new Response(
        JSON.stringify({ error: 'Missing required fields' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const { data: resume } = await supabase
      .from('resumes')
      .select('parsed_text')
      .eq('id', resumeId)
      .eq('user_id', userId)
      .maybeSingle();

    if (!resume) {
      return new Response(
        JSON.stringify({ error: 'Resume not found' }),
        {
          status: 404,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const resumeSkillsData = extractSkills(resume.parsed_text);
    const jobSkillsData = extractSkills(jobDescription);

    const resumeSkills = resumeSkillsData.map(s => s.skill);
    const jobSkills = jobSkillsData.map(s => s.skill);

    const { data: jobDesc, error: jobError } = await supabase
      .from('job_descriptions')
      .insert({
        user_id: userId,
        title: jobTitle,
        company: jobCompany,
        description: jobDescription,
        required_skills: jobSkills,
      })
      .select()
      .maybeSingle();

    if (jobError) {
      throw jobError;
    }

    const { score, matched, missing } = calculateMatchScore(resumeSkills, jobSkills);
    const recommendations = generateRecommendations(missing, score);

    const { data: analysis, error: analysisError } = await supabase
      .from('analysis_results')
      .insert({
        user_id: userId,
        resume_id: resumeId,
        job_description_id: jobDesc.id,
        match_score: score,
        matched_skills: matched,
        missing_skills: missing,
        recommendations,
      })
      .select()
      .maybeSingle();

    if (analysisError) {
      throw analysisError;
    }

    return new Response(
      JSON.stringify({
        success: true,
        analysisId: analysis.id,
        matchScore: score,
        matchedSkills: matched,
        missingSkills: missing,
        recommendations,
        resumeSkillsCount: resumeSkills.length,
        jobSkillsCount: jobSkills.length,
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
