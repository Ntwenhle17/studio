import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { challengesData } from "@/lib/data";

export function ChallengesList() {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {challengesData.map((challenge) => (
                <Card key={challenge.id}>
                    <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
                        <div className="grid gap-1">
                            <CardTitle className="font-headline">{challenge.title}</CardTitle>
                            <CardDescription>{challenge.description}</CardDescription>
                        </div>
                        <challenge.icon className="h-8 w-8 text-muted-foreground ml-auto" />
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Progress:</span>
                            <span className="font-semibold text-foreground">{challenge.progress} / {challenge.goal}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Progress value={(challenge.progress / challenge.goal) * 100} />
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
