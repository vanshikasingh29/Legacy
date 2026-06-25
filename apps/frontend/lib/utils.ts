import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { format, formatDistanceToNow, differenceInDays, differenceInYears, parseISO, isValid } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: string | Date, formatStr: string = 'PPP'): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return 'Invalid date';
  return format(d, formatStr);
}

export function formatRelativeDate(date: string | Date): string {
  const d = typeof date === 'string' ? parseISO(date) : date;
  if (!isValid(d)) return 'Unknown';
  return formatDistanceToNow(d, { addSuffix: true });
}

export function getAge(birthDate: string | Date): number {
  const d = typeof birthDate === 'string' ? parseISO(birthDate) : birthDate;
  return differenceInYears(new Date(), d);
}

export function getCountdown(unlockDate: string | Date): { days: number; hours: number; minutes: number; isExpired: boolean } {
  const target = typeof unlockDate === 'string' ? parseISO(unlockDate) : unlockDate;
  const now = new Date();

  const diffMs = target.getTime() - now.getTime();
  const isExpired = diffMs <= 0;

  if (isExpired) {
    return { days: 0, hours: 0, minutes: 0, isExpired: true };
  }

  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

  return { days, hours, minutes, isExpired: false };
}

export function getDecade(year: number): string {
  const decadeStart = Math.floor(year / 10) * 10;
  return `${decadeStart}s`;
}

export function getLifeDecades(birthYear: number): number[] {
  const currentYear = new Date().getFullYear();
  const decades: number[] = [];

  for (let year = birthYear; year <= currentYear; year += 10) {
    decades.push(Math.floor(year / 10) * 10);
  }

  return [...new Set(decades)];
}

export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

export function capitalizeFirst(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function getEmotionColor(emotion: string): string {
  const colors: Record<string, string> = {
    joy: 'bg-memory-100 border-memory-300 text-memory-800',
    gratitude: 'bg-heritage-100 border-heritage-300 text-heritage-800',
    nostalgia: 'bg-wisdom-100 border-wisdom-300 text-wisdom-800',
    love: 'bg-legacy-100 border-legacy-300 text-legacy-800',
    pride: 'bg-heritage-100 border-heritage-300 text-heritage-800',
    wonder: 'bg-memory-100 border-memory-300 text-memory-800',
    peace: 'bg-heritage-100 border-heritage-300 text-heritage-800',
    hope: 'bg-memory-100 border-memory-300 text-memory-800',
  };
  return colors[emotion] || 'bg-gray-100 border-gray-300 text-gray-800';
}
