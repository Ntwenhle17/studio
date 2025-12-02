import { RecyclingGuide } from "@/components/features/recycling-guide";

export default function GuidePage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Recycling Guide
        </h1>
        <p className="text-muted-foreground">
          Your complete guide to recycling different materials properly.
        </p>
      </div>
      <RecyclingGuide />
    </div>
  );
}
