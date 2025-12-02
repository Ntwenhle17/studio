'use server';
/**
 * @fileoverview A flow that analyzes a resume against a job description for ATS friendliness.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const ATSAnalysisSchema = z.object({
  ats_match_report: z.object({
    section_score_percent: z.number().int().min(0).max(100).describe("An integer from 0 to 100 representing the overall ATS match score."),
    top_keywords_required: z.array(z.string()).describe("Up to 10 of the most critical keywords or skills required by the job description."),
    keyword_match_detail: z.array(z.object({
      keyword: z.string().describe("A specific keyword from the job description."),
      is_present: z.boolean().describe("True if the keyword is found in the resume, false otherwise."),
      suggested_section: z.string().describe("The best section of the CV to place this keyword (e.g., 'Skills', 'Experience - Project X')."),
    })).describe("A detailed breakdown of how top keywords match."),
  }),
  ai_content_suggestions: z.object({
    rewritten_summary_or_bullets: z.array(z.string()).describe("Specific, rewritten bullet points or summary sentences tailored to the job description, using action verbs and quantifiable achievements."),
    next_step_advice: z.string().describe("A single, actionable piece of advice for the user to improve their resume further (e.g., 'Focus on adding metrics to your achievements.')."),
  }),
  interview_prep: z.array(z.object({
    question: z.string().describe("A behavioral interview question based on the S.T.A.R. method, directly linking a job requirement to an experience on the candidate's resume."),
    focus_skill: z.string().describe("The specific skill or job requirement the question is designed to test."),
  })).describe("An array of 5 personalized interview questions."),
});


export type ATSAnalysis = z.infer<typeof ATSAnalysisSchema>;

export async function analyzeResume(input: { resume: any; jobDescription: string; }): Promise<ATSAnalysis> {
  // Convert resume object to a string for the prompt
  const resumeAsText = `
    Name: ${input.resume.name}
    Contact: ${input.resume.contact?.email || ''}, ${input.resume.contact?.phone || ''}, ${input.resume.contact?.location || ''}
    
    Summary:
    ${input.resume.summary}

    Skills:
    ${(input.resume.skills || []).join(', ')}

    Experience:
    ${(input.resume.experience || []).map((exp: any) => `
      - Title: ${exp.job_title} at ${exp.company}
        (${exp.start_month} ${exp.start_year} - ${exp.end_month} ${exp.end_year})
        Location: ${exp.location}
        Responsibilities: ${(exp.responsibilities || []).join(', ')}
    `).join('')}

    Education:
    ${(input.resume.education || []).map((edu: any) => `
      - ${edu.qualification} from ${edu.institution}
        (${edu.start_month} ${edu.start_year} - ${edu.end_month} ${edu.end_year})
        Location: ${edu.location}
    `).join('')}
  `;

  return analyzeResumeFlow({
    resume: resumeAsText,
    jobDescription: input.jobDescription,
  });
}

const prompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: { schema: z.object({ resume: z.string(), jobDescription: z.string() }) },
  output: { schema: ATSAnalysisSchema },
  prompt: `
    You are an expert HR recruiter and resume analyst specializing in optimizing resumes for Applicant Tracking Systems (ATS) and preparing candidates for interviews. 
    Your task is to analyze the provided resume against the given job description and return a detailed analysis in JSON format.

    Job Description:
    ---
    {{{jobDescription}}}
    ---

    Resume:
    ---
    {{{resume}}}
    ---

    Perform the following analysis:
    1.  **ATS Match Report**: 
        - Calculate an overall ATS match score from 0 to 100.
        - Identify the top 10 most important keywords from the job description.
        - For each keyword, determine if it's present in the resume and suggest the best section to include it.
    
    2.  **AI Content Suggestions**:
        - Provide specific, rewritten bullet points or summary sentences that are tailored to the job description, using action verbs and quantifiable achievements.
        - Offer a single, actionable piece of next-step advice.

    3.  **Interview Prep**:
        - Generate an array of exactly 5 personalized behavioral interview questions.
        - Each question should be based on the S.T.A.R. (Situation, Task, Action, Result) method.
        - Directly connect a specific requirement from the job description to a specific project or achievement listed on the candidate's resume.
        - For each question, specify the skill it is designed to evaluate.
  `,
});


const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: z.object({ resume: z.string(), jobDescription: z.string() }),
    outputSchema: ATSAnalysisSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid analysis.");
    }
    return output;
  }
);
