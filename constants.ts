
import { User, Post, Question, MarketplaceItem, Review } from './types';

export const MOCK_GOOGLE_REVIEWS: Review[] = [
  {
    id: 'gr1',
    authorName: 'Maria Gonzalez',
    rating: 5,
    content: 'Alex is a fantastic host and guide! He showed me the best local coffee spots in Lisbon that I would never have found on my own. Highly recommended!',
    date: '2 months ago',
    source: 'Google'
  },
  {
    id: 'gr2',
    authorName: 'Thomas Mueller',
    rating: 4,
    content: 'Very friendly and knowledgeable about the local area. Helped me navigate the bureaucracy of getting a NIF number.',
    date: '5 months ago',
    source: 'Google'
  },
  {
    id: 'gr3',
    authorName: 'Sarah Jenkins',
    rating: 5,
    content: 'Trustworthy and kind. Sold me some furniture when I arrived and even helped me carry it up the stairs.',
    date: '1 year ago',
    source: 'Google'
  }
];

export const CURRENT_USER: User = {
  id: 'u1',
  name: 'Alex Mercer',
  avatar: 'https://picsum.photos/100/100?random=1',
  location: 'Lisbon, Portugal',
  origin: 'San Francisco, USA',
  bio: 'Digital nomad exploring Europe. Coffee addict and sunset chaser.',
  isPremium: false,
  reviews: [] // Starts empty
};

export const MOCK_USERS: Record<string, User> = {
  'u2': {
    id: 'u2',
    name: 'Elena Rossi',
    avatar: 'https://picsum.photos/100/100?random=2',
    location: 'Lisbon, Portugal',
    origin: 'Rome, Italy',
    bio: 'Architect loving the tile work here.',
    isPremium: true,
  },
  'u3': {
    id: 'u3',
    name: 'Kenji Sato',
    avatar: 'https://picsum.photos/100/100?random=3',
    location: 'Berlin, Germany',
    origin: 'Osaka, Japan',
    bio: 'Tech expat. Berlin techno enthusiast.',
  },
  'u4': {
    id: 'u4',
    name: 'Sarah Jenkins',
    avatar: 'https://picsum.photos/100/100?random=4',
    location: 'Berlin, Germany',
    origin: 'Toronto, Canada',
    bio: 'Freelance writer and mom of two.',
    isPremium: true,
  },
  'brand1': {
    id: 'brand1',
    name: 'Global Health Secure',
    avatar: 'https://ui-avatars.com/api/?name=GH&background=0D9488&color=fff',
    location: 'Worldwide',
    origin: 'Insurance',
    bio: 'Premium health coverage for expats worldwide.',
    isPremium: true,
  }
};

export const INITIAL_POSTS: Post[] = [
  {
    id: 'p1',
    author: MOCK_USERS['u2'],
    content: 'Found this hidden gem of a cafe in Alfama today. The Pasteis de Nata are out of this world! 🇵🇹☕️ #LisbonLife #Foodie',
    image: 'https://picsum.photos/800/600?random=10',
    likes: 42,
    comments: [],
    timestamp: '2 hours ago',
    tags: ['Lisbon', 'Food'],
  },
  {
    id: 'sp1',
    author: MOCK_USERS['brand1'],
    content: 'Moving abroad? Don\'t leave your health behind. Get comprehensive international health insurance starting at $59/mo. Coverage in 190+ countries.',
    image: 'https://picsum.photos/800/400?random=99',
    likes: 234,
    comments: [],
    timestamp: 'Sponsored',
    tags: ['Health', 'Insurance', 'ExpatEssentials'],
    isSponsored: true,
    sponsoredLabel: 'Sponsored',
    ctaText: 'Get a Quote',
    ctaLink: '#'
  },
  {
    id: 'p2',
    author: MOCK_USERS['u3'],
    content: 'First winter in Berlin... send help (and warm coat recommendations)! ❄️🥶 Ich lerne noch Deutsch, es ist schwer.',
    likes: 156,
    comments: [
      {
        id: 'c1',
        author: CURRENT_USER,
        content: 'Uniqlo heattech is your best friend, Kenji!',
        timestamp: '1 hour ago'
      }
    ],
    timestamp: '5 hours ago',
    tags: ['Berlin', 'Winter', 'Advice'],
  },
];

export const INITIAL_QUESTIONS: Question[] = [
  {
    id: 'q1',
    author: MOCK_USERS['u4'],
    title: 'Best neighborhoods in Berlin for families?',
    content: 'We are moving to Berlin next month with two kids (ages 5 and 8). We are looking for a safe area with good schools and parks. Mitte seems too busy. Any recommendations?',
    answers: [
      {
        id: 'a1',
        author: MOCK_USERS['u3'],
        content: 'Prenzlauer Berg is the classic choice! Tons of playgrounds (Spielplatz) and very stroller friendly. It can be pricey though.',
        upvotes: 12,
        timestamp: '2 days ago',
      },
      {
        id: 'a2',
        author: CURRENT_USER,
        content: 'Consider Pankow as well. It is a bit further out but much greener and quieter, perfect for kids.',
        upvotes: 5,
        timestamp: '1 day ago',
      }
    ],
    timestamp: '3 days ago',
    tags: ['Berlin', 'Family', 'Housing'],
    location: 'Berlin, Germany',
    views: 142
  },
  {
    id: 'q2',
    author: CURRENT_USER,
    title: 'How to navigate healthcare in France as a freelancer?',
    content: 'I am planning a move to Lyon. As a non-EU freelancer, how hard is it to get into the Carte Vitale system? Should I just stick to private insurance?',
    answers: [],
    timestamp: '5 hours ago',
    tags: ['France', 'Healthcare', 'Visa'],
    location: 'Lyon, France',
    views: 45
  }
];

export const INITIAL_MARKETPLACE_ITEMS: MarketplaceItem[] = [
  {
    id: 'm1',
    seller: MOCK_USERS['u2'],
    title: 'Moving Sale: IKEA Desk & Chair',
    price: 85,
    currency: '€',
    description: 'Moving back to Italy. Selling my white IKEA Malm desk and office chair. Both in great condition, barely used for 6 months. Pick up in Alfama.',
    image: 'https://picsum.photos/400/300?random=50',
    category: 'Furniture',
    condition: 'Like New',
    location: 'Alfama, Lisbon',
    distanceKm: 1.2,
    timestamp: '2 hours ago'
  },
  {
    id: 'm2',
    seller: MOCK_USERS['u3'],
    title: 'Vintage Film Camera (Canon AE-1)',
    price: 150,
    currency: '€',
    description: 'Classic 35mm film camera. Works perfectly. Includes 50mm lens. Great for capturing your travels!',
    image: 'https://picsum.photos/400/300?random=51',
    category: 'Electronics',
    condition: 'Good',
    location: 'Baixa, Lisbon',
    distanceKm: 0.8,
    timestamp: '1 day ago'
  },
  {
    id: 'm3',
    seller: MOCK_USERS['u4'],
    title: 'US to EU Voltage Converter',
    price: 30,
    currency: '€',
    description: 'Heavy duty step-down transformer. Essential if you brought kitchen appliances from the US. 2000W capacity.',
    image: 'https://picsum.photos/400/300?random=52',
    category: 'Electronics',
    condition: 'Like New',
    location: 'Belem, Lisbon',
    distanceKm: 5.4,
    timestamp: '3 days ago'
  },
  {
    id: 'm4',
    seller: MOCK_USERS['u2'],
    title: 'Surfboard 7ft Foamie',
    price: 120,
    currency: '€',
    description: 'Perfect beginner board for the Portuguese coast. Comes with leash and fins.',
    image: 'https://picsum.photos/400/300?random=53',
    category: 'Sports',
    condition: 'Fair',
    location: 'Cascais, Lisbon',
    distanceKm: 25.0,
    timestamp: '5 days ago'
  }
];
