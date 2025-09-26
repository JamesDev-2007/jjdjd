
export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
  bio: string;
}

export interface Event {
  title: string;
  date: string;
  description: string;
  details: string;
}

export interface Ministry {
  name: string;
  description: string;
  imageUrl: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Sermon {
  title: string;
  preacher: string;
  date: string;
  videoUrl?: string;
  audioUrl?: string;
  summary: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: string;
  reference?: string;
}

export interface Post {
  id: number;
  type: 'Devotional' | 'Letter';
  title: string;
  date: string;
  content: string;
}

export interface GalleryImage {
    src: string;
    alt: string;
    category: string;
    year?: number;
}

export interface GalleryVideo {
    src: string; // Embed URL
    title: string;
    category: string;
    year?: number;
}

export type ResourceType = 'pdf' | 'audio' | 'video' | 'ebook' | 'link' | 'info';

export interface Resource {
  title: string;
  description: string;
  type: ResourceType;
  link: string; // URL for download or viewing
}

export type PrayerCategory = 'Healing' | 'Family & Marriage' | 'Career & Finances' | 'Spiritual Growth' | 'General Needs';

export interface PrayerResponse {
  author: string;
  message: string;
  isPastor: boolean;
}

export interface PrayerRequest {
  id: number;
  name: string; // "Anonymous" if anonymous
  request: string;
  date: string;
  category: PrayerCategory;
  isTestimony: boolean;
  prayedCount: number;
  responses: PrayerResponse[];
  location?: { name: string; x: string; y: string; };
}

export interface CommunityPost {
  id: number;
  author: string;
  avatarUrl: string;
  content: string;
  timestamp: string;
  amenCount: number;
  fireCount: number;
}

export interface InterestGroup {
  name: string;
  description: string;
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

export interface Poll {
  question: string;
  options: string[];
}

export interface UserProfile {
  name: string;
  avatarUrl: string;
  score: number;
  badges: string[];
}

export interface Devotional {
    title: string;
    scripture: string;
    content: string;
}

export interface StudyGuide {
    title: string;
    description: string;
    link: string;
}

export interface VideoTeaching {
    title: string;
    speaker: string;
    embedUrl: string;
}