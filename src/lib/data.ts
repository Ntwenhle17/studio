import type { Challenge, ForumPost, RecyclingCenter, RecyclingGuideItem } from "@/lib/types";
import { Award, Box, Leaf, Users } from "lucide-react";
import { PlaceHolderImages } from "./placeholder-images";

const plasticImage = PlaceHolderImages.find(p => p.id === 'guide_plastic');
const paperImage = PlaceHolderImages.find(p => p.id === 'guide_paper');
const glassImage = PlaceHolderImages.find(p => p.id === 'guide_glass');
const avatar1 = PlaceHolderImages.find(p => p.id === 'avatar1');
const avatar2 = PlaceHolderImages.find(p => p.id === 'avatar2');
const avatar3 = PlaceHolderImages.find(p => p.id === 'avatar3');

export const recyclingGuideData: RecyclingGuideItem[] = [
  {
    value: "plastics",
    title: "Recycling Plastics",
    content: "Plastics are versatile but tricky. Look for the recycling symbol (a triangle of arrows) with a number inside. Most curbside programs accept plastics #1 (PETE) and #2 (HDPE), which include water bottles and milk jugs. Clean items before recycling and remove caps.",
    imageUrl: plasticImage?.imageUrl || "https://picsum.photos/seed/plastic/400/200",
    imageHint: plasticImage?.imageHint || "plastic bottles"
  },
  {
    value: "paper",
    title: "Recycling Paper & Cardboard",
    content: "Paper products like newspapers, magazines, office paper, and cardboard are widely recyclable. Ensure they are clean and dry. Flatten cardboard boxes to save space. Items like greasy pizza boxes or used paper towels should be composted instead.",
    imageUrl: paperImage?.imageUrl || "https://picsum.photos/seed/paper/400/200",
    imageHint: paperImage?.imageHint || "newspapers stack"
  },
  {
    value: "glass",
    title: "Recycling Glass",
    content: "Glass bottles and jars are 100% recyclable and can be recycled endlessly without loss in quality. Rinse containers before placing them in the bin. Most programs require you to separate glass by color (clear, brown, green). Light bulbs, mirrors, and ceramics are generally not accepted.",
    imageUrl: glassImage?.imageUrl || "https://picsum.photos/seed/glass/400/200",
    imageHint: glassImage?.imageHint || "glass jars"
  },
];

export const challengesData: Challenge[] = [
  {
    id: "1",
    title: "Plastic-Free Week",
    description: "Avoid using single-use plastics for 7 days.",
    progress: 3,
    goal: 7,
    icon: Leaf,
  },
  {
    id: "2",
    title: "Cardboard Collector",
    description: "Recycle 10 cardboard boxes.",
    progress: 8,
    goal: 10,
    icon: Box,
  },
  {
    id: "3",
    title: "Community Recycler",
    description: "Help 5 neighbors with their recycling.",
    progress: 1,
    goal: 5,
    icon: Users,
  },
  {
    id: "4",
    title: "Recycling Streak",
    description: "Correctly recycle an item every day for a month.",
    progress: 25,
    goal: 30,
    icon: Award,
  }
];

export const forumPostsData: ForumPost[] = [
  {
    id: "1",
    author: "Jane Doe",
    avatar: avatar1?.imageUrl || "https://picsum.photos/seed/avatar1/100/100",
    timestamp: "2 hours ago",
    title: "Can I recycle coffee cups?",
    content: "I'm always confused about paper coffee cups. The outside is paper but the inside has a plastic lining. Are they recyclable or just trash?",
    comments: 5,
  },
  {
    id: "2",
    author: "John Smith",
    avatar: avatar2?.imageUrl || "https://picsum.photos/seed/avatar2/100/100",
    timestamp: "1 day ago",
    title: "My DIY compost bin setup",
    content: "Wanted to share my simple and cheap DIY compost bin I made from an old storage container. It's been great for kitchen scraps and reducing my waste!",
    comments: 12,
  },
    {
    id: "3",
    author: "Eco Warrior",
    avatar: avatar3?.imageUrl || "https://picsum.photos/seed/avatar3/100/100",
    timestamp: "3 days ago",
    title: "What to do with old electronics?",
    content: "I have an old laptop and some cables. I know I can't just throw them in the trash. What's the best way to dispose of e-waste?",
    comments: 8,
  },
];

export const recyclingCentersData: RecyclingCenter[] = [
    { id: "1", name: "GreenCycle Solutions", address: "123 Recycle Rd, Evergreen", position: { lat: 34.0522, lng: -118.2437 } },
    { id: "2", name: "Eco Hub", address: "456 Planet Way, Springfield", position: { lat: 34.058, lng: -118.25 } },
    { id: "3", name: "Central Recycling Facility", address: "789 Earth Ave, Metro City", position: { lat: 34.045, lng: -118.23 } },
];
