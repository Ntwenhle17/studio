'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from '@/components/ui/progress';
import { analyzeResume, type MatchAnalysis } from '@/ai/flows/analyze-resume';
import { CheckCircle, XCircle } from 'lucide-react';

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    location: 'San Francisco, CA',
    summary: 'A brief summary about yourself...',
    skills: ['React', 'TypeScript', 'Node.js'],
    experience: [],
    education: [],
  });

  const [jobDescription, setJobDescription] = useState('');
  const [analysis, setAnalysis] = useState<MatchAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setResumeData(prev => ({ ...prev, [id]: value }));
  };
  
  const handleAnalyze = async () => {
    setIsLoading(true);
    setAnalysis(null);
    try {
      const result = await analyzeResume({ resume: resumeData, jobDescription });
      setAnalysis(result);
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid md:grid-cols-2 min-h-screen">
      <div className="bg-gray-50 dark:bg-gray-900 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Resume Builder</h1>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={resumeData.name} onChange={handleInputChange} placeholder="John Doe" />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" value={resumeData.email} onChange={handleInputChange} placeholder="john.doe@example.com" />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={resumeData.phone} onChange={handleInputChange} placeholder="(123) 456-7890" />
              </div>
               <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" value={resumeData.location} onChange={handleInputChange} placeholder="San Francisco, CA" />
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Textarea id="summary" value={resumeData.summary} onChange={handleInputChange} placeholder="A brief summary about yourself..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Job Description Analysis</CardTitle>
              <CardDescription>Paste the job description below to analyze your resume against it.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea 
                id="jobDescription" 
                value={jobDescription} 
                onChange={(e) => setJobDescription(e.target.value)} 
                placeholder="Paste the job description here..." 
                rows={10}
              />
              <Button onClick={handleAnalyze} disabled={isLoading || !jobDescription.trim()}>
                {isLoading ? 'Analyzing...' : 'Analyze'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="p-8 bg-white dark:bg-black overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-6">Preview & Analysis</h2>
          <div className="bg-white dark:bg-gray-950 shadow-lg rounded-lg p-8 mb-8">
            <h3 className="text-xl font-bold">{resumeData.name}</h3>
            <p className="text-sm text-gray-500">{resumeData.email} | {resumeData.phone} | {resumeData.location}</p>
            <hr className="my-4" />
            <h4 className="font-bold text-lg mb-2">Summary</h4>
            <p className="text-sm">{resumeData.summary}</p>
          </div>

          {isLoading && (
            <div className="text-center">
              <p>Analyzing your resume against the job description...</p>
              <p className="text-sm text-muted-foreground">This may take a moment.</p>
            </div>
          )}

          {analysis && (
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Overall Match Score</CardTitle>
                  <CardDescription>{analysis.summary_message}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Progress value={analysis.overall_score_percent} className="w-full" />
                   <p className="text-2xl font-bold text-center mt-2">{analysis.overall_score_percent}%</p>
                </CardContent>
              </Card>

              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-600">Strengths</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="list-disc list-inside space-y-2">
                      {analysis.strengths.map((item, i) => <li key={i}>{item.description}</li>)}
                    </ul>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600">Weaknesses</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <ul className="list-disc list-inside space-y-2">
                      {analysis.weaknesses.map((item, i) => <li key={i}>{item.description}</li>)}
                    </ul>
                  </CardContent>
                </Card>
              </div>

               <Card>
                <CardHeader>
                  <CardTitle>Improvement Suggestions</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="list-disc list-inside space-y-2">
                    {analysis.improvement_suggestions.map((item, i) => <li key={i}>{item.suggestion}</li>)}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Skills Match Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {analysis.skills_match_detail.map((item, i) => (
                      <li key={i} className="flex items-start">
                        {item.is_matched ? 
                          <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" /> : 
                          <XCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                        }
                        <div>
                          <p className="font-semibold">{item.skill_or_requirement}</p>
                          <p className="text-sm text-muted-foreground">{item.evidence}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
