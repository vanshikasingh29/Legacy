// Core types for LEGACY platform

export interface User {
  id: string;
  name: string;
  email: string;
  authId?: string;
  values: string[];
  avatarUrl?: string;
  birthDate?: string;
  bio?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Memory {
  id: string;
  userId: string;
  title: string;
  description?: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio' | 'document';
  emotion?: string;
  location?: string;
  date: string;
  tags: string[];
  metadata?: Record<string, any>;
  isPrivate: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimelineEvent {
  id: string;
  userId: string;
  type: string;
  title: string;
  description?: string;
  date: string;
  linkedMemoryId?: string;
  icon?: string;
  color?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  memory?: Memory;
}

export interface Relationship {
  id: string;
  userId: string;
  personName: string;
  type: string;
  photoUrl?: string;
  notes?: string;
  startDate?: string;
  endDate?: string;
  isDeceased: boolean;
  metadata?: Record<string, any>;
  createdAt: string;
  memories?: MemoryRelation[];
}

export interface MemoryRelation {
  id: string;
  memoryId: string;
  relationshipId: string;
  role?: string;
  memory?: Memory;
}

export interface WisdomEntry {
  id: string;
  userId: string;
  promptQuestion: string;
  lessonLearned?: string;
  advice?: string;
  reflection?: string;
  tags: string[];
  isShared: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FutureMessage {
  id: string;
  userId: string;
  recipient: string;
  recipientName?: string;
  subject?: string;
  messageText: string;
  mediaUrl?: string;
  unlockDate: string;
  status: 'locked' | 'unlocked' | 'sent';
  sentAt?: string;
  createdAt: string;
}

export interface DashboardStats {
  memories: number;
  milestones: number;
  connections: number;
  wisdomEntries: number;
  pendingMessages: number;
}

export interface GrowthMetric {
  month: string;
  memories: number;
  wisdom: number;
  connections: number;
}

export interface AIPrompt {
  id: string;
  question: string;
  category: 'memory' | 'wisdom' | 'reflection' | 'relationship';
}

export interface SearchResult {
  memory: Memory;
  score: number;
}

export interface BiographyChapter {
  id: string;
  title: string;
  content: string;
  timeRange: string;
}

export type EventType =
  | 'birth'
  | 'childhood'
  | 'school'
  | 'graduation'
  | 'career'
  | 'marriage'
  | 'parenthood'
  | 'achievement'
  | 'travel'
  | 'challenge'
  | 'legacy'
  | 'other';

export type RelationshipType =
  | 'mother'
  | 'father'
  | 'sibling'
  | 'spouse'
  | 'child'
  | 'friend'
  | 'mentor'
  | 'colleague'
  | 'grandparent'
  | 'other';

export const EMOTIONS = [
  { value: 'joy', label: 'Joy', color: 'bg-memory-100 text-memory-700' },
  { value: 'gratitude', label: 'Gratitude', color: 'bg-heritage-100 text-heritage-700' },
  { value: 'nostalgia', label: 'Nostalgia', color: 'bg-wisdom-100 text-wisdom-700' },
  { value: 'love', label: 'Love', color: 'bg-legacy-100 text-legacy-700' },
  { value: 'pride', label: 'Pride', color: 'bg-gold/20 text-gold' },
  { value: 'wonder', label: 'Wonder', color: 'bg-memory-100 text-memory-700' },
  { value: 'peace', label: 'Peace', color: 'bg-heritage-100 text-heritage-700' },
  { value: 'hope', label: 'Hope', color: 'bg-memory-100 text-memory-700' },
];

export const EVENT_TYPE_LABELS: Record<EventType, string> = {
  birth: 'Birth',
  childhood: 'Childhood',
  school: 'Education',
  graduation: 'Graduation',
  career: 'Career',
  marriage: 'Marriage',
  parenthood: 'Parenthood',
  achievement: 'Achievement',
  travel: 'Travel',
  challenge: 'Challenge & Growth',
  legacy: 'Legacy',
  other: 'Other',
};
