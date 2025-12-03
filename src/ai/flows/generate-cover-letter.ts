'use server';
/**
 * @fileoverview A flow that generates a cover letter based on a resume and job description.
 */

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const GenerateCoverLetterInputSchema = z.object({
  resume: z.any().describe("The user's resume data as a JSON object."),
  jobDescription: z.string().describe("The job description the user is applying for."),
});

const GenerateCoverLetterOutputSchema = z.object({
  coverLetter: z.string().describe("The full text of the generated, personalized cover letter."),
});

export type GenerateCoverLetterOutput = z.infer<typeof GenerateCoverLetterOutputSchema>;

export async function generateCoverLetter(input: z.infer<typeof GenerateCoverLetterInputSchema>): Promise<GenerateCoverLetterOutput> {
  const resumeAsText = `
    Candidate Name: ${input.resume.name}
    Contact: ${input.resume.contact?.email}, ${input.resume.contact?.phone}, ${input.resume.contact?.location}
    
    Professional Summary:
    ${input.resume.summary}

    Core Skills:
    ${(input.resume.skills || []).join(', ')}

    Work Experience:
    ${(input.resume.experience || []).map((exp: any) => `
      - Company: ${exp.company}
        Job Title: ${exp.job_title}
        Duration: ${exp.start_month} ${exp.start_year} - ${exp.end_month} ${exp.end_year}
        Key Responsibilities: ${(exp.responsibilities || []).join('; ')}
    `).join('')}

    Education:
    ${(input.resume.education || []).map((edu: any) => `
      - Institution: ${edu.institution}
        Qualification: ${edu.qualification}
        Duration: ${edu.start_month} ${edu.start_year} - ${edu.end_month} ${edu.end_year}
    `).join('')}
  `;

  return generateCoverLetterFlow({
    resume: resumeAsText,
    jobDescription: input.jobDescription,
  });
}


const prompt = ai.definePrompt({
  name: 'generateCoverLetterPrompt',
  input: { schema: z.object({ resume: z.string(), jobDescription: z.string() }) },
  output: { schema: GenerateCoverLetterOutputSchema },
  prompt: `
    You are an expert career coach and professional cover letter writer. Your task is to write a compelling, personalized cover letter for the candidate based on their resume and the provided job description.

    **Instructions:**
    1.  **Analyze Both Documents:** Thoroughly analyze the candidate's resume to understand their skills, experience, and achievements. Cross-reference this with the key requirements and responsibilities listed in the job description.
    2.  **Structure the Letter:** Create a standard, professional cover letter with the following sections:
        -   Candidate's Contact Information (if available, otherwise use placeholders).
        -   Date.
        -   Hiring Manager's Name/Title and Company Address (if not available, use a generic greeting like "Dear Hiring Manager,").
        -   **Introduction:** State the position they are applying for and where they saw it advertised. Express strong enthusiasm for the role and company.
        -   **Body Paragraphs (2-3):** This is the most critical part. Do NOT just list skills. Instead, create a narrative. Select 2-3 key requirements from the job description and connect them directly to specific experiences or achievements from the candidate's resume. Use the STAR method (Situation, Task, Action, Result) implicitly. For example, "In my role at [Company from Resume], I was tasked with [Task related to JD requirement]. I successfully [Action from Resume], which resulted in [Quantifiable achievement from Resume]."
        -   **Closing Paragraph:** Reiterate their strong interest in the role and the company. Mention their enthusiasm for the opportunity to discuss how their skills can benefit the team.
        -   **Closing:** Use a professional closing like "Sincerely," followed by the candidate's name.
    3.  **Maintain a Professional Tone:** The tone should be confident, professional, and enthusiastic. It should be tailored to the company culture if it can be inferred from the job description.
    4.  **Output:** Return only the full text of the cover letter.

    **Job Description:**
    ---
    {{{jobDescription}}}
    ---

    **Candidate's Resume:**
    ---
    {{{resume}}}
    ---
  `,
});


const generateCoverLetterFlow = ai.defineFlow(
  {
    name: 'generateCoverLetterFlow',
    inputSchema: z.object({ resume: z.string(), jobDescription: z.string() }),
    outputSchema: GenerateCoverLetterOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid cover letter.");
    }
    return output;
  }
);
