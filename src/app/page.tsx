import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ResumeBuilderPage() {
  return (
    <div className="grid md:grid-cols-2 min-h-screen">
      <div className="bg-gray-100 p-8 overflow-y-auto">
        <h1 className="text-3xl font-bold mb-6">Resume Builder</h1>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Contact</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium mb-1">Name</label>
              <Input id="name" placeholder="John Doe" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium mb-1">Email</label>
              <Input id="email" type="email" placeholder="john.doe@example.com" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium mb-1">Phone</label>
              <Input id="phone" placeholder="(123) 456-7890" />
            </div>
             <div>
              <label htmlFor="location" className="block text-sm font-medium mb-1">Location</label>
              <Input id="location" placeholder="San Francisco, CA" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div>
              <Textarea placeholder="A brief summary about yourself..." />
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Preview</h2>
        <div className="bg-white shadow-lg rounded-lg p-8">
          <h3 className="text-xl font-bold">John Doe</h3>
          <p className="text-sm text-gray-500">john.doe@example.com | (123) 456-7890 | San Francisco, CA</p>
          <hr className="my-4" />
          <h4 className="font-bold text-lg mb-2">Summary</h4>
          <p className="text-sm">A brief summary about yourself...</p>
        </div>
      </div>
    </div>
  );
}
