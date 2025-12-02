import { forumPostsData } from "@/lib/data";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { MessageCircle, Send } from "lucide-react";
import { Textarea } from "../ui/textarea";
import { Input } from "../ui/input";

export function CommunityForum() {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 flex flex-col gap-6">
        {forumPostsData.map((post) => (
          <Card key={post.id}>
            <CardHeader>
              <div className="flex items-start gap-4">
                <Avatar>
                  <AvatarImage src={post.avatar} alt={post.author} data-ai-hint="person face" />
                  <AvatarFallback>{post.author.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                    <div className="flex items-center gap-2">
                        <p className="font-semibold">{post.author}</p>
                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                    </div>
                    <CardTitle className="font-headline text-xl">{post.title}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{post.content}</p>
            </CardContent>
            <CardFooter>
              <Button variant="ghost" size="sm">
                <MessageCircle className="mr-2 h-4 w-4" />
                {post.comments} Comments
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="lg:col-span-1">
        <Card className="sticky top-20">
            <CardHeader>
                <CardTitle className="font-headline">Create a New Post</CardTitle>
                <CardDescription>Share your knowledge with the community.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
                <Input placeholder="Post title" />
                <Textarea placeholder="What's on your mind?" rows={5} />
            </CardContent>
            <CardFooter>
                <Button className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    Post
                </Button>
            </CardFooter>
        </Card>
      </div>
    </div>
  );
}
