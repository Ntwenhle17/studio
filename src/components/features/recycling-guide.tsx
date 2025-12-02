import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { recyclingGuideData } from "@/lib/data";
import Image from "next/image";

export function RecyclingGuide() {
  return (
    <Card>
      <CardContent className="p-0">
        <Accordion type="single" collapsible className="w-full" defaultValue="plastics">
          {recyclingGuideData.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionTrigger className="px-6 text-lg font-medium hover:no-underline">
                {item.title}
              </AccordionTrigger>
              <AccordionContent className="border-t">
                <div className="grid gap-4 md:grid-cols-2">
                    <div className="p-6 text-base">
                        <p>{item.content}</p>
                    </div>
                    <div className="p-6 pt-0 md:pt-6">
                        <Image
                            src={item.imageUrl}
                            alt={item.title}
                            width={400}
                            height={200}
                            data-ai-hint={item.imageHint}
                            className="w-full h-auto rounded-lg object-cover aspect-video"
                        />
                    </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
