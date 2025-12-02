'use client';

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ResumeBuilderPage() {
  const [resumeData, setResumeData] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    phone: '(123) 456-7890',
    location: 'San Francisco, CA',
    summary: 'A brief summary about yourself...',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setResumeData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="grid md:grid-cols-2 min-h-screen">
      <div className="bg-gray-100 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6">Resume Builder</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <Input id="name" value={resumeData.name} onChange={handleInputChange} placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <Input id="email" type="email" value={resumeData.email} onChange={handleInputChange} placeholder="john.doe@example.com" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone</label>
              <Input id="phone" value={resumeData.phone} onChange={handleInputChange} placeholder="(123) 456-7890" />
            </div>
             <div>
              <label htmlFor="location" className="block text-sm font-medium mb-1">Location</label>
              <Input id="location" value={resumeData.location} onChange={handleInputChange} placeholder="San Francisco, CA" />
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
      </div>
      
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Preview</h2>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h3 className="text-xl font-bold">{resumeData.name}</h3>
          <p className="text-sm text-gray-500">{resumeData.email} | {resumeData.phone} | {resumeData.location}</p>
          <hr className="my-4" />
          <h4 className="font-bold text-lg mb-2">Summary</h4>
          <p className="text-sm">{resumeData.summary}</p>
        </div>
      </div>
    </div>
  );
}
