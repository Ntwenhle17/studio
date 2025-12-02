'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { analyzeResume, type MatchAnalysis } from '@/ai/flows/analyze-resume';
import { CircleCheck, CircleX, Lightbulb } from 'lucide-react';

const years = Array.from({ length: 50 }, (_, i) => (new Date().getFullYear() - i).toString());
const months = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

const templates = [
    {
      "template_id": "classic_1",
      "style_category": "Classic",
      "description": "Traditional, highly readable single-column layout with serif fonts.",
      "color_palette": {
        "primary_color": "#005691",
        "secondary_color": "#333333",
        "background_color": "#FFFFFF"
      }
    },
    {
      "template_id": "classic_2",
      "style_category": "Classic",
      "description": "A refined two-column classic layout, professional and space-efficient.",
      "color_palette": {
        "primary_color": "#5A5A5A",
        "secondary_color": "#000000",
        "background_color": "#F0F0F0"
      }
    },
    {
      "template_id": "modern_1",
      "style_category": "Modern",
      "description": "Bold design with a vibrant accent color and strong visual hierarchy.",
      "color_palette": {
        "primary_color": "#FF6F00",
        "secondary_color": "#333333",
        "background_color": "#FFFFFF"
      }
    },
    {
      "template_id": "modern_2",
      "style_category": "Modern",
      "description": "Minimalist, utilizing negative space and highly readable sans-serif fonts.",
      "color_palette": {
        "primary_color": "#1A237E",
        "secondary_color": "#000000",
        "background_color": "#F7F7F7"
      }
    },
    {
      "template_id": "formal_1",
      "style_category": "Formal",
      "description": "Structured and conservative, optimized for long-form, corporate content.",
      "color_palette": {
        "primary_color": "#4A4A4A",
        "secondary_color": "#111111",
        "background_color": "#FFFFFF"
      }
    },
    {
      "template_id": "formal_2",
      "style_category": "Formal",
      "description": "Highly organized, utilizing light borders for data segmentation.",
      "color_palette": {
        "primary_color": "#004D40",
        "secondary_color": "#212121",
        "background_color": "#FFFFFB"
      }
    }
];

const serifFonts = [ "Times New Roman", "Georgia", "Garamond", "Palatino Linotype", "Cambria" ];
const sansSerifFonts = [ "Arial", "Calibri", "Lato", "Open Sans", "Roboto" ];

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState({
    name: 'John Doe',
    summary: 'A brief summary about yourself...',
    skills: ['React', 'TypeScript', 'Node.js'],
    contact: {
      email: 'john.doe@example.com',
      phone: '(123) 456-7890',
      location: 'San Francisco, CA',
    },
    education: [
        {
            institution: 'University of California, Berkeley',
            qualification: 'B.S. in Computer Science',
            start_month: 'August',
            start_year: '2018',
            end_month: 'May',
            end_year: '2022',
            location: 'Berkeley, CA',
        }
    ],
    experience: [
      {
        job_title: 'Software Engineer',
        company: 'Tech Company Inc.',
        start_month: 'June',
        start_year: '2022',
        end_month: 'Present',
        end_year: 'Present',
        responsibilities: ['Developed and maintained web applications using React and Node.js.'],
        location: 'San Francisco, CA',
      }
    ]
  });
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [accentColor, setAccentColor] = useState(selectedTemplate.color_palette.primary_color);
  const [showBorders, setShowBorders] = useState(false);
  const [font, setFont] = useState('Arial');
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState<MatchAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    setAccentColor(selectedTemplate.color_palette.primary_color);
  }, [selectedTemplate]);


  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const template = templates.find(t => t.template_id === e.target.value);
    if (template) {
      setSelectedTemplate(template);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    const keys = id.split('.');
    if (keys.length > 1) {
        setResumeData(prev => ({
            ...prev,
            [keys[0]]: {
                ...(prev as any)[keys[0]],
                [keys[1]]: value
            }
        }));
    } else if (id === 'skills') {
      setResumeData(prev => ({ ...prev, skills: value.split(',').map(skill => skill.trim()) }));
    } else {
      setResumeData(prev => ({ ...prev, [id]: value }));
    }
  };

  const handleEducationChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>, index: number) => {
    const { name, value } = e.target;
    const newEducation = [...resumeData.education];
    (newEducation[index] as any)[name] = value;
    setResumeData(prev => ({ ...prev, education: newEducation }));
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { institution: '', qualification: '', start_month: 'January', start_year: new Date().getFullYear().toString(), end_month: 'January', end_year: new Date().getFullYear().toString(), location: '' }
      ]
    }));
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, index: number) => {
    const { name, value } = e.target;
    const newExperience = [...resumeData.experience];
    if (name === 'responsibilities') {
        (newExperience[index] as any)[name] = value.split('\n');
    } else {
        (newExperience[index] as any)[name] = value;
    }
    setResumeData(prev => ({ ...prev, experience: newExperience }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { job_title: '', company: '', start_month: 'January', start_year: new Date().getFullYear().toString(), end_month: 'Present', end_year: 'Present', responsibilities: [], location: '' }
      ]
    }));
  };

  const handleAnalyzeClick = async () => {
    if (!jobDescription) {
        alert('Please paste a job description first.');
        return;
    }
    setIsAnalyzing(true);
    setAnalysisResult(null);
    try {
        const result = await analyzeResume({ resume: resumeData, jobDescription });
        setAnalysisResult(result);
    } catch (error) {
        console.error("Error analyzing resume:", error);
        alert('Failed to analyze resume. Please check the console for details.');
    } finally {
        setIsAnalyzing(false);
    }
  };


  return (
    <div className="grid md:grid-cols-2 min-h-screen">
      <div className="bg-gray-50 dark:bg-gray-900 p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold mb-6">Resume Builder</h1>

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Style</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="template-select">Template</Label>
                <select 
                  id="template-select"
                  value={selectedTemplate.template_id} 
                  onChange={handleTemplateChange}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  {templates.map(t => <option key={t.template_id} value={t.template_id}>{t.style_category} - {t.description}</option>)}
                </select>
              </div>
              <div>
                <Label htmlFor="font-select">Font</Label>
                <select
                  id="font-select"
                  value={font}
                  onChange={(e) => setFont(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                >
                  <optgroup label="Serif">
                    {serifFonts.map(f => <option key={f} value={f}>{f}</option>)}
                  </optgroup>
                  <optgroup label="Sans-Serif">
                    {sansSerifFonts.map(f => <option key={f} value={f}>{f}</option>)}
                  </optgroup>
                </select>
              </div>
              <div>
                <Label htmlFor="accent-color">Accent Color</Label>
                <Input 
                  id="accent-color"
                  type="color" 
                  value={accentColor} 
                  onChange={(e) => setAccentColor(e.target.value)} 
                  className="w-full h-10 p-1"
                />
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="show-borders"
                  checked={showBorders}
                  onChange={(e) => setShowBorders(e.target.checked)}
                  className="h-4 w-4"
                />
                <Label htmlFor="show-borders">Show Borders</Label>
              </div>
            </CardContent>
          </Card>

          <Card className="mb-6">
            <CardHeader>
                <CardTitle>AI-Powered Analysis</CardTitle>
                <CardDescription>Paste a job description below to get an ATS match report and content suggestions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea 
                    id="job-description"
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste job description here..."
                    rows={6}
                />
                <Button onClick={handleAnalyzeClick} disabled={isAnalyzing}>
                    {isAnalyzing ? 'Analyzing...' : 'Analyze My Resume'}
                </Button>
                {isAnalyzing && <Progress value={undefined} className="w-full" />}
                 {analysisResult && (
                    <div className="space-y-6 pt-4">
                        <Card>
                            <CardHeader>
                                <CardTitle>ATS Match Report</CardTitle>
                                <CardDescription>{analysisResult.summary_message}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <Label>Overall Score: {analysisResult.overall_score_percent}%</Label>
                                    <Progress value={analysisResult.overall_score_percent} className="w-full" />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Strengths</h4>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                      {analysisResult.strengths.map((s, i) => <li key={`strength-${i}`}>{s.description}</li>)}
                                    </ul>
                                  </div>
                                  <div>
                                    <h4 className="font-semibold mb-2">Weaknesses</h4>
                                    <ul className="list-disc list-inside text-sm space-y-1">
                                      {analysisResult.weaknesses.map((w, i) => <li key={`weakness-${i}`}>{w.description}</li>)}
                                    </ul>
                                  </div>
                                </div>
                            </CardContent>
                        </Card>
                        <Card>
                          <CardHeader><CardTitle>Keyword Match Details</CardTitle></CardHeader>
                          <CardContent>
                            <ul className="space-y-2">
                              {analysisResult.skills_match_detail.map((skill, i) => (
                                <li key={`skill-match-${i}`} className="flex items-start text-sm">
                                  {skill.is_matched ? <CircleCheck className="h-4 w-4 text-green-500 mr-2 mt-0.5 shrink-0" /> : <CircleX className="h-4 w-4 text-red-500 mr-2 mt-0.5 shrink-0" />}
                                  <div>
                                    <span className="font-semibold">{skill.skill_or_requirement}: </span>
                                    <span>{skill.evidence}</span>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </CardContent>
                        </Card>
                         <Card>
                            <CardHeader><CardTitle>AI Improvement Suggestions</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <h4 className="font-semibold mb-2 flex items-center"><Lightbulb className="h-4 w-4 mr-2" />Content Suggestions</h4>
                                    <ul className="list-disc list-inside text-sm space-y-1 bg-blue-50 p-3 rounded-md">
                                        {analysisResult.improvement_suggestions.map((s, i) => <li key={`suggestion-${i}`}>{s.suggestion}</li>)}
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </CardContent>
          </Card>
          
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
                <Label htmlFor="contact.email">Email</Label>
                <Input id="contact.email" type="email" value={resumeData.contact.email} onChange={handleInputChange} placeholder="john.doe@example.com" />
              </div>
              <div>
                <Label htmlFor="contact.phone">Phone</Label>
                <Input id="contact.phone" value={resumeData.contact.phone} onChange={handleInputChange} placeholder="(123) 456-7890" />
              </div>
               <div>
                <Label htmlFor="contact.location">Location</Label>
                <Input id="contact.location" value={resumeData.contact.location} onChange={handleInputChange} placeholder="San Francisco, CA" />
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

          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Skills</CardTitle>
            </CardHeader>
            <CardContent>
                <Textarea id="skills" value={resumeData.skills.join(', ')} onChange={handleInputChange} placeholder="Enter skills separated by commas" />
            </CardContent>
          </Card>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {resumeData.education.map((edu, index) => (
                <div key={index} className="space-y-2 border p-4 rounded-md">
                   <div>
                    <Label htmlFor={`institution-${index}`}>Institution</Label>
                    <Input id={`institution-${index}`} name="institution" value={edu.institution} onChange={(e) => handleEducationChange(e, index)} placeholder="MIT" />
                  </div>
                  <div>
                    <Label htmlFor={`qualification-${index}`}>Qualification</Label>
                    <Input id={`qualification-${index}`} name="qualification" value={edu.qualification} onChange={(e) => handleEducationChange(e, index)} placeholder="M.Sc. Computer Science" />
                  </div>
                  <div>
                    <Label htmlFor={`location-${index}`}>Location</Label>
                    <Input id={`location-${index}`} name="location" value={edu.location} onChange={(e) => handleEducationChange(e, index)} placeholder="Cambridge, MA" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>Start Date</Label>
                        <div className='flex gap-2'>
                          <select name="start_month" value={edu.start_month} onChange={(e) => handleEducationChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {months.map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                          <select name="start_year" value={edu.start_year} onChange={(e) => handleEducationChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                          </select>
                        </div>
                    </div>
                    <div>
                        <Label>End Date</Label>
                        <div className='flex gap-2'>
                          <select name="end_month" value={edu.end_month} onChange={(e) => handleEducationChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {months.map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                          <select name="end_year" value={edu.end_year} onChange={(e) => handleEducationChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="Present">Present</option>
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                          </select>
                        </div>
                    </div>
                  </div>
                </div>
              ))}
              <Button onClick={addEducation} variant="outline">Add Education</Button>
            </CardContent>
          </Card>
          
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {resumeData.experience.map((exp, index) => (
                <div key={index} className="space-y-2 border p-4 rounded-md">
                   <div>
                    <Label htmlFor={`job_title-${index}`}>Job Title</Label>
                    <Input id={`job_title-${index}`} name="job_title" value={exp.job_title} onChange={(e) => handleExperienceChange(e, index)} placeholder="Software Engineer" />
                  </div>
                  <div>
                    <Label htmlFor={`company-${index}`}>Company</Label>
                    <Input id={`company-${index}`} name="company" value={exp.company} onChange={(e) => handleExperienceChange(e, index)} placeholder="Acme Inc." />
                  </div>
                  <div>
                    <Label htmlFor={`location-${index}`}>Location</Label>
                    <Input id={`location-${index}`} name="location" value={exp.location} onChange={(e) => handleExperienceChange(e, index)} placeholder="San Francisco, CA" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                        <Label>Start Date</Label>
                        <div className='flex gap-2'>
                          <select name="start_month" value={exp.start_month} onChange={(e) => handleExperienceChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {months.map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                          <select name="start_year" value={exp.start_year} onChange={(e) => handleExperienceChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                          </select>
                        </div>
                    </div>
                    <div>
                        <Label>End Date</Label>
                        <div className='flex gap-2'>
                          <select name="end_month" value={exp.end_month} onChange={(e) => handleExperienceChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="Present">Present</option>
                            {months.map(m => <option key={m} value={m}>{m}</option>)}
                          </select>
                          <select name="end_year" value={exp.end_year} onChange={(e) => handleExperienceChange(e, index)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            <option value="Present">Present</option>
                            {years.map(y => <option key={y} value={y}>{y}</option>)}
                          </select>
                        </div>
                    </div>
                  </div>
                   <div>
                    <Label htmlFor={`responsibilities-${index}`}>Responsibilities</Label>
                    <Textarea id={`responsibilities-${index}`} name="responsibilities" value={(exp.responsibilities || []).join('\n')} onChange={(e) => handleExperienceChange(e, index)} placeholder="Describe your role and achievements, one per line." />
                  </div>
                </div>
              ))}
              <Button onClick={addExperience} variant="outline">Add Experience</Button>
            </CardContent>
          </Card>

        </div>
      </div>
      
      <div className="p-8 bg-white dark:bg-black overflow-y-auto">
        <div 
          className="max-w-4xl mx-auto"
          style={{ 
            '--primary-color': accentColor,
            '--secondary-color': selectedTemplate.color_palette.secondary_color,
            '--background-color': selectedTemplate.color_palette.background_color,
            fontFamily: font,
          } as React.CSSProperties}
        >
          <div 
            className={`bg-white dark:bg-gray-950 shadow-lg rounded-lg p-8 mb-8 ${showBorders ? 'border' : ''}`}
            style={{ backgroundColor: 'var(--background-color)' }}
          >
            <header className='text-center mb-6'>
                <h2 className="text-3xl font-bold" style={{ color: 'var(--primary-color)' }}>{resumeData.name}</h2>
                <p className="text-sm" style={{ color: 'var(--secondary-color)' }}>
                    {resumeData.contact.email} | {resumeData.contact.phone} | {resumeData.contact.location}
                </p>
            </header>
            
            <section className='mb-6'>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>Summary</h3>
                <p className="text-sm" style={{ color: 'var(--secondary-color)' }}>{resumeData.summary}</p>
            </section>
            
            <section className='mb-6'>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>Skills</h3>
                <div className="flex flex-wrap gap-2">
                    {resumeData.skills.map(skill => (
                        <span key={skill} className="text-sm px-3 py-1 rounded-full" style={{ backgroundColor: 'var(--primary-color)', color: 'white'}}>
                            {skill}
                        </span>
                    ))}
                </div>
            </section>

            <section className='mb-6'>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>Experience</h3>
                {resumeData.experience.map((exp, i) => (
                <div key={`exp-${i}`} className="text-sm mb-4" style={{ color: 'var(--secondary-color)' }}>
                    <div className="flex justify-between">
                    <p className="font-semibold">{exp.job_title}</p>
                    <p className="text-gray-500">{exp.start_month.substring(0,3)} {exp.start_year} - {exp.end_month.substring(0,3)} {exp.end_year}</p>
                    </div>
                    <p className="italic mb-1">{exp.company} | {exp.location}</p>
                    <ul className="list-disc list-inside space-y-1">
                        {(exp.responsibilities || []).map((resp, j) => <li key={`resp-${j}`}>{resp}</li>)}
                    </ul>
                </div>
                ))}
            </section>
            
            <section>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)' }}>Education</h3>
                {resumeData.education.map((edu, i) => (
                <div key={`edu-${i}`} className="text-sm mb-2" style={{ color: 'var(--secondary-color)' }}>
                    <div className="flex justify-between">
                    <p className="font-semibold">{edu.qualification}</p>
                    <p className="text-gray-500">{edu.start_month.substring(0,3)} {edu.start_year} - {edu.end_month.substring(0,3)} {edu.end_year}</p>
                    </div>
                    <p>{edu.institution} | {edu.location}</p>
                </div>
                ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
