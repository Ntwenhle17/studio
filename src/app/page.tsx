'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Bot, FileText, Briefcase } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      <header className="container mx-auto py-6 px-4 md:px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
            <Bot className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold">AI Resume Suite</h1>
        </div>
        <nav>
            <Link href="/builder">
                <Button>Start Building</Button>
            </Link>
        </nav>
      </header>
      
      <main className="container mx-auto px-4 md:px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
          Build Your Perfect Resume, Faster.
        </h2>
        <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
          Create a professional resume, get instant AI-powered feedback, and generate personalized cover letters to land your dream job.
        </p>
        <Link href="/builder">
            <Button size="lg">
                Start Building Your Resume <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </Link>
      </main>

      <section className="container mx-auto px-4 md:px-6 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <Link href="/builder" className="block hover:no-underline">
            <Card className="h-full">
                <CardHeader className="items-center">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4">Resume Builder</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-center">
                        Easily create and customize a professional resume with multiple templates, fonts, and colors.
                    </CardDescription>
                </CardContent>
            </Card>
          </Link>
          <Link href="/builder" className="block hover:no-underline">
            <Card className="h-full">
                <CardHeader className="items-center">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Bot className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4">AI ATS Checker</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-center">
                        Analyze your resume against any job description to optimize for Applicant Tracking Systems (ATS).
                    </CardDescription>
                </CardContent>
            </Card>
          </Link>
          <Link href="/builder" className="block hover:no-underline">
            <Card className="h-full">
                <CardHeader className="items-center">
                    <div className="bg-primary/10 p-3 rounded-full">
                        <Briefcase className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="mt-4">Career Tools</CardTitle>
                </CardHeader>
                <CardContent>
                    <CardDescription className="text-center">
                        Generate personalized cover letters and get AI-powered interview prep questions to feel confident.
                    </CardDescription>
                </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      <footer className="container mx-auto py-8 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} AI Resume Suite. All rights reserved.</p>
      </footer>
    </div>
  );
}
