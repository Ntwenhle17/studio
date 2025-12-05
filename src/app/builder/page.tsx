'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { analyzeResume, type ATSAnalysis } from '@/ai/flows/analyze-resume';
import { generateCoverLetter } from '@/ai/flows/generate-cover-letter';
import { CircleCheck, CircleX, Lightbulb, Upload, HelpCircle, Star, Trash2, X, Download } from 'lucide-react';
import { cn } from '@/lib/utils';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

const years = Array.from({ length: 50 }, (_, i) => (new Date().getFullYear() - i).toString());
const months = [
  'January', 'February', 'March', 'April', 'May', 'June', 
  'July', 'August', 'September', 'October', 'November', 'December'
];

const templates = [
    {
      template_id: "classic_1",
      style_category: "Classic",
      description: "Timeless, clean layout focusing on readability and structure.",
      photo_required: false,
      color_palette: {
        primary_color: "#005691", // Navy Blue
        secondary_color: "#333333", // Dark Gray text
        background_color: "#FFFFFF" // White
      },
      font_suggestions: {
        header_font: "Georgia", // Classic Serif
        body_font: "Times New Roman"
      }
    },
    {
      template_id: "classic_2",
      style_category: "Classic",
      description: "A refined, two-column layout with ample white space.",
      photo_required: false,
      color_palette: {
        primary_color: "#5A5A5A", // Medium Gray
        secondary_color: "#000000", // Black text
        background_color: "#F9F9F9" // Off-White
      },
      font_suggestions: {
        header_font: "Garamond",
        body_font: "Arial"
      }
    },
    {
      template_id: "modern_1",
      style_category: "Modern",
      description: "Bold, clean lines with a striking accent color and asymmetric design.",
      photo_required: true,
      color_palette: {
        primary_color: "#FF6F00", // Vibrant Orange
        secondary_color: "#333333", // Dark Gray
        background_color: "#FFFFFF"
      },
      font_suggestions: {
        header_font: "Open Sans", // Modern Sans-serif
        body_font: "Lato"
      }
    },
    {
      template_id: "modern_2",
      style_category: "Modern",
      description: "Minimalist, utilizing negative space and highly readable sans-serif fonts.",
      photo_required: true,
      color_palette: {
        primary_color: "#2c3e50", // Deep, dark blue
        secondary_color: "#34495e", // Slightly lighter dark blue
        background_color: "#F7F7F7"
      },
      font_suggestions: {
        header_font: "Roboto",
        body_font: "Lato"
      }
    },
    {
      template_id: "formal_1",
      style_category: "Formal",
      description: "Structured and conservative, optimized for long-form, corporate content.",
      photo_required: true,
      color_palette: {
        primary_color: "#333333", 
        secondary_color: "#000000", 
        background_color: "#FFFFFF"
      },
      font_suggestions: {
        header_font: "Times New Roman", 
        body_font: "Times New Roman"
      }
    },
    {
      template_id: "formal_2",
      style_category: "Formal",
      description: "Highly organized, utilizing light borders for data segmentation.",
      photo_required: true,
      color_palette: {
        primary_color: "#004d40", // Dark Teal
        secondary_color: "#333333", 
        background_color: "#FFFFFB" // Very subtle tint
      },
      font_suggestions: {
        header_font: "Calibri",
        body_font: "Calibri"
      }
    }
  ];

const fonts = {
    "Serif": ["Times New Roman", "Georgia", "Garamond", "Palatino Linotype", "Cambria"],
    "Sans-Serif": ["Arial", "Calibri", "Lato", "Open Sans", "Roboto"]
};

const availableLanguages = [
  "English", "Spanish", "French", "German", "Mandarin Chinese", 
  "Arabic", "Afrikaans", "Russian", "IsiZulu", "IsiXhosa", "Italian"
];

const proficiencyScale = [
  { level_name: "Basic Proficiency", star_rating: 1 },
  { level_name: "Limited Working Proficiency", star_rating: 2 },
  { level_name: "Professional Working Proficiency", star_rating: 3 },
  { level_name: "Full Professional Proficiency", star_rating: 4 },
  { level_name: "Native or Bilingual Proficiency", star_rating: 5 }
];

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState({
    name: 'John Doe',
    summary: 'A brief summary about yourself...',
    skills: ['React', 'TypeScript', 'Node.js'],
    profile_picture: '',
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
    ],
    languages: [
      { language: 'English', proficiency_level_name: 'Native or Bilingual Proficiency', star_rating: 5 },
      { language: 'Spanish', proficiency_level_name: 'Professional Working Proficiency', star_rating: 3 }
    ]
  });
  const [jobDescription, setJobDescription] = useState('');
  const [analysisResult, setAnalysisResult] = useState<ATSAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(templates[0]);
  const [accentColor, setAccentColor] = useState(templates[0].color_palette.primary_color);
  const [fontFamily, setFontFamily] = useState(templates[0].font_suggestions.body_font);
  const [showBorders, setShowBorders] = useState(false);
  const [showCoverLetterModal, setShowCoverLetterModal] = useState(false);
  const [coverLetterContent, setCoverLetterContent] = useState('');
  const [isGeneratingCoverLetter, setIsGeneratingCoverLetter] = useState(false);
  const resumePreviewRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState('customize');


  useEffect(() => {
    setAccentColor(selectedTemplate.color_palette.primary_color);
    setFontFamily(selectedTemplate.font_suggestions.body_font);
  }, [selectedTemplate]);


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

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const reader = new FileReader();
        reader.onload = (event) => {
            setResumeData(prev => ({...prev, profile_picture: event.target?.result as string}));
        };
        reader.readAsDataURL(e.target.files[0]);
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
  
  const removeEducation = (index: number) => {
    const newEducation = resumeData.education.filter((_, i) => i !== index);
    setResumeData(prev => ({ ...prev, education: newEducation }));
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
  
  const removeExperience = (index: number) => {
    const newExperience = resumeData.experience.filter((_, i) => i !== index);
    setResumeData(prev => ({ ...prev, experience: newExperience }));
  };

  const handleLanguageChange = (index: number, field: 'language' | 'proficiency_level_name', value: string) => {
    const newLanguages = [...resumeData.languages];
    const proficiency = proficiencyScale.find(p => p.level_name === value);
    (newLanguages[index] as any)[field] = value;
    if (field === 'proficiency_level_name' && proficiency) {
      newLanguages[index].star_rating = proficiency.star_rating;
    }
    setResumeData(prev => ({ ...prev, languages: newLanguages }));
  };

  const addLanguage = () => {
    setResumeData(prev => ({
      ...prev,
      languages: [
        ...prev.languages,
        { language: 'English', proficiency_level_name: 'Basic Proficiency', star_rating: 1 }
      ]
    }));
  };

  const removeLanguage = (index: number) => {
    const newLanguages = resumeData.languages.filter((_, i) => i !== index);
    setResumeData(prev => ({ ...prev, languages: newLanguages }));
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
  
  const handleGenerateCoverLetter = async () => {
    setShowCoverLetterModal(true);
    setIsGeneratingCoverLetter(true);
    setCoverLetterContent('');
    try {
        const result = await generateCoverLetter({ resume: resumeData, jobDescription });
        setCoverLetterContent(result.coverLetter);
    } catch (error) {
        console.error("Error generating cover letter:", error);
        setCoverLetterContent('Failed to generate cover letter. Please try again.');
    } finally {
        setIsGeneratingCoverLetter(false);
    }
  };


  const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const template = templates.find(t => t.template_id === e.target.value);
    if (template) {
        setSelectedTemplate(template);
    }
  };

  const handleDownloadPdf = async () => {
    const input = resumePreviewRef.current;
    if (input) {
      const canvas = await html2canvas(input, { scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;
      pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${resumeData.name.replace(' ', '_')}_Resume.pdf`);
    }
  };

  const handleDownloadDoc = async () => {
    const input = resumePreviewRef.current;
    if (input) {
      try {
        const content = `
          <!DOCTYPE html>
          <html>
          <head>
          <meta charset="UTF-8">
          <title>Resume</title>
          </head>
          <body>
          ${input.innerHTML}
          </body>
          </html>
        `;
        const blob = new Blob([content], { type: 'application/msword' });
        saveAs(blob, `${resumeData.name.replace(' ', '_')}_Resume.doc`);
      } catch (error) {
        console.error("Error converting to DOC:", error);
        alert('Failed to generate DOC file.');
      }
    }
  };

  const renderDefaultPreview = () => (
    <div 
        className={cn(
            "bg-white dark:bg-gray-950 shadow-lg rounded-lg p-8",
            { 'border-2': showBorders }
        )}
        style={{ borderColor: showBorders ? accentColor : 'transparent' }}
    >
        <header className='text-center mb-6'>
            <h2 className="text-3xl font-bold" style={{ color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>{resumeData.name}</h2>
            <p className="text-sm text-gray-600">
                {resumeData.contact.email} | {resumeData.contact.phone} | {resumeData.contact.location}
            </p>
        </header>
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Summary</h3>
            <p className="text-sm text-gray-700">{resumeData.summary}</p>
        </section>
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Skills</h3>
            <div className="flex flex-wrap gap-2">
                {resumeData.skills.map(skill => (
                    <span key={skill} className="text-sm px-3 py-1 rounded-full text-white" style={{ backgroundColor: accentColor }}>
                        {skill}
                    </span>
                ))}
            </div>
        </section>

        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Experience</h3>
            {resumeData.experience.map((exp, i) => (
            <div key={`exp-${i}`} className="text-sm mb-4 text-gray-700">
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
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Education</h3>
            {resumeData.education.map((edu, i) => (
            <div key={`edu-${i}`} className="text-sm mb-2 text-gray-700">
                <div className="flex justify-between">
                <p className="font-semibold">{edu.qualification}</p>
                <p className="text-gray-500">{edu.start_month.substring(0,3)} {edu.start_year} - {edu.end_month.substring(0,3)} {edu.end_year}</p>
                </div>
                <p>{edu.institution} | {edu.location}</p>
            </div>
            ))}
        </section>

        <section>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Languages</h3>
            {resumeData.languages.map((lang, i) => (
                <div key={`lang-${i}`} className="text-sm mb-2 text-gray-700">
                    <span className="font-semibold">{lang.language}: </span>
                    <span>{lang.proficiency_level_name}</span>
                </div>
            ))}
        </section>
    </div>
  );
  
  const renderModernPreview = () => (
     <div 
        className={cn(
            "bg-white dark:bg-gray-950 shadow-lg rounded-lg flex",
            { 'border-2': showBorders }
        )}
        style={{ borderColor: showBorders ? accentColor : 'transparent' }}
    >
        {/* Left Sidebar */}
        <aside className="w-1/3 p-6 text-white" style={{ backgroundColor: accentColor }}>
            {selectedTemplate.photo_required && resumeData.profile_picture && (
                <img src={resumeData.profile_picture} alt="Profile" className="h-32 w-32 rounded-full object-cover mx-auto mb-6 border-4 border-white" />
            )}
            <div className="text-center mb-8">
                 <h2 className="text-3xl font-bold" style={{ fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>{resumeData.name}</h2>
            </div>
            <div>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'rgba(255,255,255,0.5)', fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Contact</h3>
                <p className="text-sm mb-1">{resumeData.contact.email}</p>
                <p className="text-sm mb-1">{resumeData.contact.phone}</p>
                <p className="text-sm mb-4">{resumeData.contact.location}</p>

                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'rgba(255,255,255,0.5)', fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Skills</h3>
                <ul className="text-sm space-y-1 mb-4">
                    {resumeData.skills.map(skill => <li key={skill}>{skill}</li>)}
                </ul>

                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: 'rgba(255,255,255,0.5)', fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Languages</h3>
                <ul className="text-sm space-y-1">
                    {resumeData.languages.map((lang, i) => (
                        <li key={`lang-mod-${i}`}>
                            <span className="font-semibold">{lang.language}</span>
                            <p className="text-xs opacity-80">{lang.proficiency_level_name}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </aside>

        {/* Main Content */}
        <main className="w-2/3 p-8">
            <section className='mb-6'>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Summary</h3>
                <p className="text-sm text-gray-700">{resumeData.summary}</p>
            </section>
            
            <section className='mb-6'>
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Experience</h3>
                {resumeData.experience.map((exp, i) => (
                <div key={`exp-${i}`} className="text-sm mb-4 text-gray-700">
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
                <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Education</h3>
                {resumeData.education.map((edu, i) => (
                <div key={`edu-${i}`} className="text-sm mb-2 text-gray-700">
                    <div className="flex justify-between">
                    <p className="font-semibold">{edu.qualification}</p>
                    <p className="text-gray-500">{edu.start_month.substring(0,3)} {edu.start_year} - {edu.end_month.substring(0,3)} {edu.end_year}</p>
                    </div>
                    <p>{edu.institution} | {edu.location}</p>
                </div>
                ))}
            </section>
        </main>
    </div>
  );

  const renderFormalPreview = () => (
    <div 
        className={cn(
            "bg-white dark:bg-gray-950 shadow-lg rounded-lg p-8",
            { 'border-2': showBorders }
        )}
        style={{ borderColor: showBorders ? accentColor : 'transparent' }}
    >
        <header className='flex justify-between items-start mb-6'>
            <div>
                <h2 className="text-4xl font-bold" style={{ color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>{resumeData.name}</h2>
                <p className="text-sm text-gray-600 mt-2">
                    {resumeData.contact.email} | {resumeData.contact.phone} | {resumeData.contact.location}
                </p>
            </div>
            {selectedTemplate.photo_required && resumeData.profile_picture && (
                <img src={resumeData.profile_picture} alt="Profile" className="h-28 w-28 rounded-md object-cover" />
            )}
        </header>
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Summary</h3>
            <p className="text-sm text-gray-700">{resumeData.summary}</p>
        </section>
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Skills</h3>
            <div className="flex flex-wrap gap-2">
                {resumeData.skills.map(skill => (
                    <span key={skill} className="text-sm px-3 py-1 rounded-full text-white" style={{ backgroundColor: accentColor }}>
                        {skill}
                    </span>
                ))}
            </div>
        </section>

        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Experience</h3>
            {resumeData.experience.map((exp, i) => (
            <div key={`exp-${i}`} className="text-sm mb-4 text-gray-700">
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
        
        <section className='mb-6'>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Education</h3>
            {resumeData.education.map((edu, i) => (
            <div key={`edu-${i}`} className="text-sm mb-2 text-gray-700">
                <div className="flex justify-between">
                <p className="font-semibold">{edu.qualification}</p>
                <p className="text-gray-500">{edu.start_month.substring(0,3)} {edu.start_year} - {edu.end_month.substring(0,3)} {edu.end_year}</p>
                </div>
                <p>{edu.institution} | {edu.location}</p>
            </div>
            ))}
        </section>
        
        <section>
            <h3 className="font-bold text-lg mb-2 border-b-2" style={{ borderColor: accentColor, color: accentColor, fontFamily: `'${selectedTemplate.font_suggestions.header_font}', serif` }}>Languages</h3>
             {resumeData.languages.map((lang, i) => (
                <div key={`lang-formal-${i}`} className="text-sm mb-2 text-gray-700 flex justify-between">
                    <span className="font-semibold">{lang.language}</span>
                    <div className="flex items-center">
                        <span className="text-xs mr-2">{lang.proficiency_level_name}</span>
                        <div className="flex">
                            {Array.from({length: 5}).map((_, starIndex) => (
                                <Star 
                                    key={starIndex} 
                                    className={cn(
                                        "h-3 w-3", 
                                        starIndex < lang.star_rating ? "text-amber-400 fill-amber-400" : "text-gray-300"
                                    )} 
                                />
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </section>
    </div>
  );

  const renderCurrentTemplate = () => {
    switch(selectedTemplate.style_category) {
        case 'Modern':
            return renderModernPreview();
        case 'Formal':
            return renderFormalPreview();
        case 'Classic':
        default:
            return renderDefaultPreview();
    }
  };

  return (
    <>
      <div className="grid md:grid-cols-2 min-h-screen">
        <div className="bg-gray-50 dark:bg-gray-900 p-8 overflow-y-auto">
          <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Resume Builder</h1>

            <div className="flex border-b mb-6">
                <Button 
                    variant="ghost" 
                    onClick={() => setActiveTab('customize')}
                    className={cn(
                        "rounded-none rounded-t-md border-b-2",
                        activeTab === 'customize' 
                            ? 'border-primary text-primary' 
                            : 'border-transparent text-muted-foreground'
                    )}
                >
                    Customize
                </Button>
                <Button 
                    variant="ghost" 
                    onClick={() => setActiveTab('ats-checker')}
                    className={cn(
                        "rounded-none rounded-t-md border-b-2",
                        activeTab === 'ats-checker' 
                            ? 'border-primary text-primary' 
                            : 'border-transparent text-muted-foreground'
                    )}
                >
                    ATS Checker
                </Button>
            </div>

            {activeTab === 'customize' && (
              <div className="space-y-6">
                 <Card>
                  <CardHeader>
                    <CardTitle>Style</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="template">Template</Label>
                        <select id="template" value={selectedTemplate.template_id} onChange={handleTemplateChange} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                            {templates.map(t => <option key={t.template_id} value={t.template_id}>{t.style_category} - {t.description}</option>)}
                        </select>
                      </div>
                      <div>
                          <Label htmlFor="font-family">Font</Label>
                          <select id="font-family" value={fontFamily} onChange={(e) => setFontFamily(e.target.value)} className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                              {Object.entries(fonts).map(([groupName, fontList]) => (
                                  <optgroup label={groupName} key={groupName}>
                                      {fontList.map(f => <option key={f} value={f}>{f}</option>)}
                                  </optgroup>
                              ))}
                          </select>
                      </div>
                      <div>
                        <Label htmlFor="accent-color">Accent Color</Label>
                        <Input id="accent-color" type="color" value={accentColor} onChange={(e) => setAccentColor(e.target.value)} />
                      </div>
                      <div>
                          <div className="flex items-center space-x-2">
                              <input type="checkbox" id="show-borders" checked={showBorders} onChange={(e) => setShowBorders(e.target.checked)} />
                              <Label htmlFor="show-borders">Show Borders</Label>
                          </div>
                      </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="profile_picture_upload">Profile Picture</Label>
                      <label htmlFor="profile_picture_upload" className="w-full border-2 border-dashed border-gray-300 rounded-md p-4 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100">
                          <Upload className="h-8 w-8 text-gray-400 mb-2" />
                          <span className="text-sm text-gray-500">Click to upload a photo</span>
                          <Input id="profile_picture_upload" type="file" className="hidden" accept="image/*" onChange={handlePhotoUpload} />
                      </label>
                      {resumeData.profile_picture && (
                          <div className="mt-4">
                              <img src={resumeData.profile_picture} alt="Profile" className="h-24 w-24 rounded-full object-cover mx-auto"/>
                          </div>
                      )}
                    </div>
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

                <Card>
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
                    <CardTitle>Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                      <Textarea id="skills" value={resumeData.skills.join(', ')} onChange={handleInputChange} placeholder="Enter skills separated by commas" />
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle>Education</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {resumeData.education.map((edu, index) => (
                      <div key={index} className="space-y-2 border p-4 rounded-md relative">
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeEducation(index)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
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
                                  <option value="Present">Present</option>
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
                
                <Card>
                  <CardHeader>
                    <CardTitle>Experience</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {resumeData.experience.map((exp, index) => (
                      <div key={index} className="space-y-2 border p-4 rounded-md relative">
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeExperience(index)}>
                          <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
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
                              <Label>Start Date</Label>                              <div className='flex gap-2'>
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
                
                <Card>
                  <CardHeader>
                    <CardTitle>Languages</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {resumeData.languages.map((lang, index) => (
                      <div key={index} className="space-y-2 border p-4 rounded-md relative">
                        <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => removeLanguage(index)}>
                            <Trash2 className="h-4 w-4 text-red-500" />
                        </Button>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label>Language</Label>
                            <select 
                              value={lang.language} 
                              onChange={(e) => handleLanguageChange(index, 'language', e.target.value)}
                              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            >
                              {availableLanguages.map(l => <option key={l} value={l}>{l}</option>)}
                            </select>
                          </div>
                          <div>
                            <Label>Proficiency</Label>
                            <select 
                              value={lang.proficiency_level_name} 
                              onChange={(e) => handleLanguageChange(index, 'proficiency_level_name', e.target.value)}
                              className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            >
                              {proficiencyScale.map(p => <option key={p.level_name} value={p.level_name}>{p.level_name}</option>)}
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                    <Button onClick={addLanguage} variant="outline">Add Language</Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'ats-checker' && (
                <Card>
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
                                <div className='flex justify-between items-center'>
                                    <h3 className='text-xl font-semibold'>Analysis Results</h3>
                                    <Button onClick={handleGenerateCoverLetter} variant="secondary">Generate Cover Letter</Button>
                                </div>
                                <Card>
                                    <CardHeader>
                                        <CardTitle>ATS Match Report</CardTitle>
                                    </CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <Label>Overall Score: {analysisResult.ats_match_report.section_score_percent}%</Label>
                                            <Progress value={analysisResult.ats_match_report.section_score_percent} className="w-full" />
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-2">Top Keywords Required</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {analysisResult.ats_match_report.top_keywords_required.map((keyword, i) => (
                                                    <span key={`keyword-${i}`} className="bg-secondary text-secondary-foreground text-xs font-medium me-2 px-2.5 py-0.5 rounded-full">
                                                        {keyword}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                  <CardHeader><CardTitle>Keyword Match Details</CardTitle></CardHeader>
                                  <CardContent>
                                    <ul className="space-y-2">
                                      {analysisResult.ats_match_report.keyword_match_detail.map((skill, i) => (
                                        <li key={`skill-match-${i}`} className="flex items-start text-sm">
                                          {skill.is_present ? <CircleCheck className="h-4 w-4 text-green-500 mr-2 mt-0.5 shrink-0" /> : <CircleX className="h-4 w-4 text-red-500 mr-2 mt-0.5 shrink-0" />}
                                          <div>
                                            <span className="font-semibold">{skill.keyword}: </span>
                                            <span>Suggested Section: {skill.suggested_section}</span>
                                          </div>
                                        </li>
                                      ))}
                                    </ul>
                                  </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader><CardTitle>AI Content Suggestions</CardTitle></CardHeader>
                                    <CardContent className="space-y-4">
                                        <div>
                                            <h4 className="font-semibold mb-2 flex items-center"><Lightbulb className="h-4 w-4 mr-2" />Rewritten Summary/Bullets</h4>
                                            <ul className="list-disc list-inside text-sm space-y-1 bg-blue-50 p-3 rounded-md">
                                                {analysisResult.ai_content_suggestions.rewritten_summary_or_bullets.map((s, i) => <li key={`suggestion-${i}`}>{s}</li>)}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-semibold mb-2 flex items-center">Next Step Advice</h4>
                                            <p className="text-sm bg-amber-50 p-3 rounded-md">{analysisResult.ai_content_suggestions.next_step_advice}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                                <Card>
                                    <CardHeader><CardTitle>Interview Prep</CardTitle></CardHeader>
                                    <CardContent className="space-y-4">
                                        {analysisResult.interview_prep.map((prep, i) => (
                                            <div key={`prep-${i}`} className="text-sm p-3 bg-gray-50 rounded-md border">
                                                <p className="font-semibold flex items-center mb-1"><HelpCircle className="h-4 w-4 mr-2" />{prep.question}</p>
                                                <p className="text-xs text-gray-600">
                                                    <span className="font-bold">Focus Skill:</span> {prep.focus_skill}
                                                </p>
                                            </div>
                                        ))}
                                    </CardContent>
                                </Card>
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

          </div>
        </div>
        
        <div className="p-8 bg-gray-100 dark:bg-black overflow-y-auto">
          <div className='max-w-4xl mx-auto'>
            <div className='flex justify-end mb-4 space-x-2'>
                <Button onClick={handleDownloadPdf}>
                    <Download className="mr-2 h-4 w-4" />
                    Download as PDF
                </Button>
                <Button onClick={handleDownloadDoc} variant="outline">
                    <Download className="mr-2 h-4 w-4" />
                    Download as DOC
                </Button>
            </div>
            <div 
              ref={resumePreviewRef}
              className="max-w-4xl mx-auto"
              style={{ fontFamily: `'${fontFamily}', sans-serif` }}
            >
              {renderCurrentTemplate()}
            </div>
          </div>
        </div>
      </div>

      {showCoverLetterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <Card className="w-full max-w-3xl h-[80vh] flex flex-col">
                <CardHeader className='flex-row justify-between items-center'>
                    <CardTitle>Generated Cover Letter</CardTitle>
                    <Button variant="ghost" size="icon" onClick={() => setShowCoverLetterModal(false)}>
                        <X className="h-5 w-5" />
                    </Button>
                </CardHeader>
                <CardContent className='flex-grow'>
                    {isGeneratingCoverLetter ? (
                        <div className="flex flex-col items-center justify-center h-full">
                            <p className="mb-4">Generating your personalized cover letter...</p>
                            <Progress value={undefined} className="w-1/2" />
                        </div>
                    ) : (
                        <Textarea 
                            value={coverLetterContent} 
                            onChange={(e) => setCoverLetterContent(e.target.value)}
                            className="w-full h-full resize-none"
                            placeholder="Your generated cover letter will appear here."
                        />
                    )}
                </CardContent>
                <div className='p-6 pt-0 flex justify-end'>
                    <Button onClick={() => navigator.clipboard.writeText(coverLetterContent)} disabled={isGeneratingCoverLetter}>
                        Copy to Clipboard
                    </Button>
                </div>
            </Card>
        </div>
      )}
    </>
  );
}
