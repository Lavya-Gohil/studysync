// ===== USER & AUTH =====
export interface User {
  id: string;
  email: string;
  full_name: string;
  age: number | null;
  dob: string | null;
  country: string;
  state_region: string;
  college: string;
  course: string;
  year_of_study: number | null;
  subjects: string[];
  bio: string;
  avatar_url: string | null;
  student_id_url: string | null;
  verification_status: 'pending' | 'verified' | 'rejected' | 'none';
  status: 'active' | 'dnd' | 'invisible';
  last_seen: string;
  study_streak: number;
  completed_sessions: number;
  onboarding_complete: boolean;
  created_at: string;
  updated_at: string;
}

export interface VerificationRequest {
  id: string;
  user_id: string;
  document_type: 'college_id' | 'timetable' | 'fee_receipt';
  document_url: string;
  status: 'pending' | 'verified' | 'rejected';
  created_at: string;
  reviewed_at: string | null;
}

// ===== SESSIONS =====
export type SessionType = 'in-person' | 'online';

export type StudyVibe =
  | 'silent-study'
  | 'pomodoro'
  | 'group-discussion'
  | 'coding-session'
  | 'exam-prep'
  | 'casual-study';

export interface StudySession {
  id: string;
  host_id: string;
  host?: User;
  subject: string;
  session_type: SessionType;
  location_name: string | null;
  location_lat: number | null;
  location_lng: number | null;
  start_time: string;
  end_time: string;
  max_participants: number;
  current_participants: number;
  study_vibe: StudyVibe;
  description: string | null;
  status: 'upcoming' | 'active' | 'completed' | 'cancelled';
  created_at: string;
}

export interface SessionRequest {
  id: string;
  session_id: string;
  user_id: string;
  user?: User;
  status: 'pending' | 'accepted' | 'rejected';
  created_at: string;
}

export interface SessionParticipant {
  id: string;
  session_id: string;
  user_id: string;
  user?: User;
  joined_at: string;
}

// ===== CHAT =====
export interface Message {
  id: string;
  session_id: string;
  user_id: string;
  user?: User;
  content: string;
  created_at: string;
}

// ===== ONLINE ROOMS =====
export interface OnlineRoom {
  id: string;
  session_id: string;
  session?: StudySession;
  participants: RoomParticipant[];
  timer_duration: number | null;
  timer_started_at: string | null;
  is_active: boolean;
}

export interface RoomParticipant {
  user_id: string;
  user?: User;
  joined_at: string;
  status: 'studying' | 'break' | 'away';
}

// ===== NOTIFICATIONS =====
export interface Notification {
  id: string;
  user_id: string;
  type: 'session_accepted' | 'new_interest' | 'session_reminder' | 'new_message';
  title: string;
  body: string;
  data: Record<string, string>;
  read: boolean;
  created_at: string;
}

// ===== SAFETY =====
export interface Report {
  id: string;
  reporter_id: string;
  reported_user_id: string;
  reason: string;
  description: string;
  status: 'pending' | 'reviewed' | 'resolved';
  created_at: string;
}

export interface Block {
  id: string;
  blocker_id: string;
  blocked_id: string;
  created_at: string;
}

// ===== FILTERS =====
export interface SessionFilters {
  subject?: string;
  session_type?: SessionType | 'both';
  study_vibe?: StudyVibe;
  date?: string;
  distance_km?: 1 | 3 | 5 | 10 | 25;
  max_participants?: number;
}

// ===== UI =====
export interface NavItem {
  label: string;
  href: string;
  icon: string;
  active?: boolean;
}

export const STUDY_VIBES: { value: StudyVibe; label: string; emoji: string; color: string }[] = [
  { value: 'silent-study', label: 'Silent Study', emoji: '🤫', color: 'vibe-silent' },
  { value: 'pomodoro', label: 'Pomodoro', emoji: '🍅', color: 'vibe-pomodoro' },
  { value: 'group-discussion', label: 'Group Discussion', emoji: '💬', color: 'vibe-discussion' },
  { value: 'coding-session', label: 'Coding Session', emoji: '💻', color: 'vibe-coding' },
  { value: 'exam-prep', label: 'Exam Prep', emoji: '📝', color: 'vibe-exam' },
  { value: 'casual-study', label: 'Casual Study', emoji: '☕', color: 'vibe-casual' },
];

export const DISTANCE_OPTIONS = [1, 3, 5, 10, 25] as const;
