export type Challenge = {
  id: string;
  title: string;
  description: string;
  progress: number;
  goal: number;
  icon: React.ElementType;
};

export type ForumPost = {
  id: string;
  author: string;
  avatar: string;
  timestamp: string;
  title: string;
  content: string;
  comments: number;
};

export type RecyclingCenter = {
  id: string;
  name: string;
  address: string;
  position: { lat: number; lng: number };
};

export type RecyclingGuideItem = {
  value: string;
  title: string;
  content: string;
  imageUrl: string;
  imageHint: string;
}
