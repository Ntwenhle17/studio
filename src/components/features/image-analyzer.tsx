"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { analyzeWasteImage, type AnalyzeWasteImageOutput } from "@/ai/flows/analyze-waste-image";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { Camera, Loader, Recycle, Trash2 } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

export function ImageAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AnalyzeWasteImageOutput | null>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const handleAnalyze = async () => {
    if (!file || !preview) {
      toast({
        title: "No file selected",
        description: "Please select an image file to analyze.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResult(null);

    try {
      const analysisResult = await analyzeWasteImage({ photoDataUri: preview });
      setResult(analysisResult);
    } catch (error) {
      console.error("Analysis failed:", error);
      toast({
        title: "Analysis Failed",
        description: "Could not analyze the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Upload Image</CardTitle>
          <CardDescription>
            Choose an image of a waste item from your device.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center gap-4 rounded-lg border-2 border-dashed border-muted-foreground/50 p-8 text-center">
            {preview ? (
              <Image
                src={preview}
                alt="Image preview"
                width={300}
                height={300}
                className="max-h-64 w-auto rounded-md object-contain"
              />
            ) : (
              <>
                <Camera className="h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Your image preview will appear here
                </p>
              </>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex-col items-stretch gap-2 sm:flex-row">
            <div className="relative flex-1">
                <Input id="picture" type="file" accept="image/*" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                <Button variant="outline" asChild className="w-full cursor-pointer">
                    <div>{file ? 'Change Image' : 'Choose Image'}</div>
                </Button>
            </div>
            <Button onClick={handleAnalyze} disabled={!file || isLoading} className="flex-1">
                {isLoading ? (
                <Loader className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                <Recycle className="mr-2 h-4 w-4" />
                )}
                Analyze
            </Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Analysis Result</CardTitle>
          <CardDescription>
            Here&apos;s how you should handle this item.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          {isLoading && (
            <div className="space-y-4">
                <Skeleton className="h-8 w-1/3" />
                <div className="space-y-2">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                </div>
            </div>
          )}
          {!isLoading && !result && (
            <div className="flex flex-col items-center justify-center gap-2 text-center text-muted-foreground p-8">
              <Trash2 className="h-10 w-10" />
              <p>Results will be displayed here.</p>
            </div>
          )}
          {result && (
            <>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Waste Type</h3>
                <p className="text-xl font-semibold">{result.wasteType}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground">Recycling Instructions</h3>
                <p className="whitespace-pre-wrap">{result.recyclingInstructions}</p>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
