"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { day: "Monday", recycled: 12, trash: 5 },
  { day: "Tuesday", recycled: 15, trash: 4 },
  { day: "Wednesday", recycled: 11, trash: 6 },
  { day: "Thursday", recycled: 17, trash: 3 },
  { day: "Friday", recycled: 9, trash: 8 },
  { day: "Saturday", recycled: 20, trash: 5 },
  { day: "Sunday", recycled: 14, trash: 6 },
];

const chartConfig = {
  recycled: {
    label: "Recycled",
    color: "hsl(var(--chart-1))",
  },
  trash: {
    label: "Trash",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export function WasteTracker() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weekly Waste Breakdown</CardTitle>
        <CardDescription>
          Number of items recycled vs. thrown away this week
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="min-h-[300px] w-full">
          <BarChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="recycled" fill="var(--color-recycled)" radius={4} />
            <Bar dataKey="trash" fill="var(--color-trash)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
