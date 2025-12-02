'use server';
/**
 * @fileoverview A flow that analyzes a resume against a job description.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const MatchAnalysisSchema = z.object({
  overall_score_percent: z.number().int().min(0).max(100).describe("An integer from 0 to 100 representing the overall match quality."),
  summary_message: z.string().describe("A brief, one-sentence summary of the overall match quality."),
  strengths: z.array(z.object({ description: z.string().describe("Specific CV strength relative to the job description.") })),
  weaknesses: z.array(z.object({ description: z.string().describe("Critical weakness or missing skill from the CV relative to the job description.") })),
  improvement_suggestions: z.array(z.object({ suggestion: z.string().describe("Actionable suggestion to improve the CV for this job.") })),
  skills_match_detail: z.array(z.object({
    skill_or_requirement: z.string().describe("Specific skill or requirement from the job description (e.g., 'SQL proficiency')."),
    is_matched: z.boolean().describe("True if the skill is present in the resume, false otherwise."),
    evidence: z.string().describe("Brief justification or location in the CV where the skill is mentioned. If not matched, explain why."),
  })),
});

export type MatchAnalysis = z.infer<typeof MatchAnalysisSchema>;

export async function analyzeResume(input: { resume: any; jobDescription: string; }): Promise<MatchAnalysis> {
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
  output: { schema: MatchAnalysisSchema },
  prompt: `
    You are an expert HR recruiter and resume analyst. Your task is to analyze the provided resume against the given job description and return a detailed analysis in JSON format.

    Job Description:
    ---
    {{{jobDescription}}}
    ---

    Resume:
    ---
    {{{resume}}}
    ---

    Carefully compare the resume to the job description and evaluate the candidate's suitability. 
    - Calculate an overall match score from 0 to 100.
    - Identify key strengths that align with the job requirements.
    - Pinpoint critical weaknesses or missing qualifications.
    - Provide actionable suggestions for how the candidate could improve their resume to better fit this specific role.
    - Create a detailed breakdown of up to 10 key skills or requirements from the job description, indicating whether the resume demonstrates that skill and providing evidence.
  `,
});


const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: z.object({ resume: z.string(), jobDescription: z.string() }),
    outputSchema: MatchAnalysisSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid analysis.");
    }
    return output;
  }
);
