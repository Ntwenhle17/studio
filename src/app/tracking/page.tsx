import { WasteTracker } from "@/components/features/waste-tracker";

export default function TrackingPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          My Waste Profile
        </h1>
        <p className="text-muted-foreground">
          Track your recycling habits and see your environmental impact over time.
        </p>
      </div>
      <WasteTracker />
    </div>
  );
}
