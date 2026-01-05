
export interface PropItem {
  id: string;
  title: string;
  creator: string;
  imageUrl: string;
  videoUrl?: string;
  category: string;
  series: string;
  description: string;
  materials: string[];
  likes: number;
  comments: Comment[];
  createdAt: string;
  isPinned?: boolean;
  isOfficial?: boolean;
}

export interface WishItem {
  id: string;
  propName: string;
  series: string;
  character: string;
  imageUrl: string;
  heat: number;
}

export interface Comment {
  id: string;
  user: string;
  text: string;
  date: string;
}

export type Category = 'Weapon' | 'Armor' | 'Accessory' | 'Electronics' | 'Other' | 'Official';
