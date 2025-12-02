import { ImageAnalyzer } from "@/components/features/image-analyzer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Waste Analyzer
        </h1>
        <p className="text-muted-foreground">
          Snap a photo of an item, and we&apos;ll tell you how to recycle it.
        </p>
      </div>
      <ImageAnalyzer />
    </div>
  );
}
