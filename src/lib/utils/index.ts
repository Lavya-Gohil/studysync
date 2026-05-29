import { type StudyVibe, type StudySession, type User } from '@/lib/types';

export function formatTime(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleTimeString('en-IN', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);

  if (date.toDateString() === today.toDateString()) return 'Today';
  if (date.toDateString() === tomorrow.toDateString()) return 'Tomorrow';

  return date.toLocaleDateString('en-IN', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

export function formatTimeRange(start: string, end: string): string {
  return `${formatTime(start)} – ${formatTime(end)}`;
}

export function getRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export function getVibeEmoji(vibe: StudyVibe): string {
  const map: Record<StudyVibe, string> = {
    'silent-study': '🤫',
    'pomodoro': '🍅',
    'group-discussion': '💬',
    'coding-session': '💻',
    'exam-prep': '📝',
    'casual-study': '☕',
  };
  return map[vibe] || '📚';
}

export function getVibeLabel(vibe: StudyVibe): string {
  const map: Record<StudyVibe, string> = {
    'silent-study': 'Silent Study',
    'pomodoro': 'Pomodoro',
    'group-discussion': 'Group Discussion',
    'coding-session': 'Coding Session',
    'exam-prep': 'Exam Prep',
    'casual-study': 'Casual Study',
  };
  return map[vibe] || vibe;
}

export function getVibeClass(vibe: StudyVibe): string {
  const map: Record<StudyVibe, string> = {
    'silent-study': 'vibe-silent',
    'pomodoro': 'vibe-pomodoro',
    'group-discussion': 'vibe-discussion',
    'coding-session': 'vibe-coding',
    'exam-prep': 'vibe-exam',
    'casual-study': 'vibe-casual',
  };
  return map[vibe] || 'vibe-casual';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}

export function pluralize(count: number, singular: string, plural?: string): string {
  return count === 1 ? singular : plural || `${singular}s`;
}

export function truncate(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str;
  return str.slice(0, maxLength - 3) + '...';
}
