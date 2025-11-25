
export interface User {
  id: string;
  name: string;
  avatar: string;
  location: string; // e.g., "Tokyo, Japan"
  origin: string; // e.g., "London, UK"
  bio: string;
  isPremium?: boolean;
  reviews?: Review[];
}

export interface Review {
  id: string;
  authorName: string;
  rating: number; // 1-5
  content: string;
  date: string;
  source: 'Google';
}

export interface Comment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  author: User;
  content: string;
  image?: string;
  likes: number;
  comments: Comment[];
  timestamp: string;
  tags: string[];
  isTranslated?: boolean;
  originalContent?: string;
  // Monetization fields
  isSponsored?: boolean;
  sponsoredLabel?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface Answer {
  id: string;
  author: User;
  content: string;
  upvotes: number;
  timestamp: string;
  isUpvotedByCurrentUser?: boolean;
}

export interface Question {
  id: string;
  author: User;
  title: string;
  content: string;
  answers: Answer[];
  timestamp: string;
  tags: string[];
  location: string;
  views: number;
}

export interface MarketplaceItem {
  id: string;
  seller: User;
  title: string;
  price: number;
  currency: string;
  description: string;
  image: string;
  category: string;
  condition: 'New' | 'Like New' | 'Good' | 'Fair';
  location: string;
  distanceKm: number;
  timestamp: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export enum ViewState {
  FEED = 'FEED',
  PROFILE = 'PROFILE',
  EXPLORE = 'EXPLORE',
  QA = 'QA',
  MARKETPLACE = 'MARKETPLACE'
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: 'month' | 'year';
  features: string[];
}
