'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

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
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    location: 'San Francisco, CA',
    summary: 'A brief summary about yourself...',
    skills: ['React', 'TypeScript', 'Node.js'],
    education: [
        {
            institution: 'University of California, Berkeley',
            qualification: 'B.S. in Computer Science',
            start_month: 'August',
            start_year: '2018',
            end_month: 'May',
            end_year: '2022',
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
        responsibilities: 'Developed and maintained web applications using React and Node.js.',
      }
    ]
  });
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [accentColor, setAccentColor] = useState(selectedTemplate.color_palette.primary_color);
  const [showBorders, setShowBorders] = useState(false);
  const [font, setFont] = useState('Arial');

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
    if (id === 'skills') {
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
        { institution: '', qualification: '', start_month: 'January', start_year: new Date().getFullYear().toString(), end_month: 'January', end_year: new Date().getFullYear().toString() }
      ]
    }));
  };

  const handleExperienceChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>, index: number) => {
    const { name, value } = e.target;
    const newExperience = [...resumeData.experience];
    (newExperience[index] as any)[name] = value;
    setResumeData(prev => ({ ...prev, experience: newExperience }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { job_title: '', company: '', start_month: 'January', start_year: new Date().getFullYear().toString(), end_month: 'Present', end_year: 'Present', responsibilities: '' }
      ]
    }));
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
                    <Input name="institution" value={edu.institution} onChange={(e) => handleEducationChange(e, index)} placeholder="MIT" />
                  </div>
                  <div>
                    <Label htmlFor={`qualification-${index}`}>Qualification</Label>
                    <Input name="qualification" value={edu.qualification} onChange={(e) => handleEducationChange(e, index)} placeholder="M.Sc. Computer Science" />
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
                    <Label>Job Title</Label>
                    <Input name="job_title" value={exp.job_title} onChange={(e) => handleExperienceChange(e, index)} placeholder="Software Engineer" />
                  </div>
                  <div>
                    <Label>Company</Label>
                    <Input name="company" value={exp.company} onChange={(e) => handleExperienceChange(e, index)} placeholder="Acme Inc." />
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
                    <Label>Responsibilities</Label>
                    <Textarea name="responsibilities" value={exp.responsibilities} onChange={(e) => handleExperienceChange(e, index)} placeholder="Describe your role and achievements." />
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
            <h3 className="text-xl font-bold" style={{ color: 'var(--primary-color)' }}>{resumeData.name}</h3>
            <p className="text-sm text-gray-500" style={{ color: 'var(--secondary-color)' }}>{resumeData.email} | {resumeData.phone} | {resumeData.location}</p>
            <hr className="my-4" />
            
            <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--primary-color)' }}>Summary</h4>
            <p className="text-sm mb-4" style={{ color: 'var(--secondary-color)' }}>{resumeData.summary}</p>
            
            <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--primary-color)' }}>Skills</h4>
            <div className="flex flex-wrap gap-2 mb-4">
                {resumeData.skills.map(skill => (
                    <span key={skill} className="text-sm px-2 py-1 rounded" style={{ backgroundColor: 'var(--primary-color)', color: 'var(--background-color)'}}>
                        {skill}
                    </span>
                ))}
            </div>

            <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--primary-color)' }}>Experience</h4>
            {resumeData.experience.map((exp, i) => (
              <div key={i} className="text-sm mb-4" style={{ color: 'var(--secondary-color)' }}>
                <div className="flex justify-between">
                  <p className="font-semibold">{exp.job_title}</p>
                  <p className="text-gray-500">{exp.start_month.substring(0,3)} {exp.start_year} - {exp.end_month.substring(0,3)} {exp.end_year}</p>
                </div>
                <p className="italic mb-1">{exp.company}</p>
                <p className="whitespace-pre-wrap">{exp.responsibilities}</p>
              </div>
            ))}

            <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--primary-color)' }}>Education</h4>
            {resumeData.education.map((edu, i) => (
              <div key={i} className="text-sm mb-2" style={{ color: 'var(--secondary-color)' }}>
                <div className="flex justify-between">
                   <p className="font-semibold">{edu.qualification}</p>
                   <p className="text-gray-500">{edu.start_month.substring(0,3)} {edu.start_year} - {edu.end_month.substring(0,3)} {edu.end_year}</p>
                </div>
                 <p>{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
