import { CommunityForum } from "@/components/features/community-forum";

export default function CommunityPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
      <div className="grid gap-2">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Community Forum
        </h1>
        <p className="text-muted-foreground">
          Share tips, ask questions, and connect with other eco-conscious individuals.
        </p>
      </div>
      <CommunityForum />
    </div>
  );
}
