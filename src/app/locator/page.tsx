import { CenterLocator } from "@/components/features/center-locator";

export default function LocatorPage() {
  return (
    <div className="flex h-full flex-1 flex-col">
       <div className="grid gap-2 p-4 md:p-8 md:pb-0">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Recycling Center Locator
        </h1>
        <p className="text-muted-foreground">
          Find recycling centers near you.
        </p>
      </div>
      <div className="flex-1 p-4 md:p-8">
        <CenterLocator />
      </div>
    </div>
  );
}
