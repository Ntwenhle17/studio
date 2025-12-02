import { ChallengesList } from "@/components/features/challenges-list";

export default function ChallengesPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Recycling Challenges
        </h1>
        <p className="text-muted-foreground">
          Join challenges, track your progress, and earn rewards for your efforts.
        </p>
      </div>
      <ChallengesList />
    </div>
  );
}
