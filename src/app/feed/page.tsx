'use client';

import { useState } from 'react';
import { type SessionType, type StudyVibe } from '@/lib/types';
import { MOCK_USERS } from '@/lib/mock-data';
import SessionCard from '@/components/feed/SessionCard';
import SessionCardSkeleton from '@/components/feed/SessionCardSkeleton';
import FeedFilters from '@/components/feed/FeedFilters';
import { Sparkles, TrendingUp, Zap, Users, ArrowRight, MapPin } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import { useSessions } from '@/lib/hooks/useSessions';
import { useAuth } from '@/context/AuthContext';

export default function HomePage() {
  const [activeType, setActiveType] = useState<SessionType | 'both'>('both');
  const [activeVibe, setActiveVibe] = useState<StudyVibe | null>(null);

  const { profile } = useAuth();

  const location = profile?.country ? {
    country: profile.country,
    state_region: profile.state_region,
  } : undefined;

  const { sessions, loading } = useSessions({
    session_type: activeType,
    study_vibe: activeVibe ?? undefined,
  }, location);

  const activeSessions = sessions.filter((s) => s.status === 'active');
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming');
  // Fallback to mock users for trending section until we have real user data
  const trendingUsers = MOCK_USERS.slice(0, 4);


  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      {/* Hero Section */}
      <section className="animate-fade-in-up" style={{ marginBottom: '80px' }}>
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-primary/20 via-bg-secondary to-brand-accent/10 border border-border-default" style={{ padding: '36px 40px' }}>
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <div className="flex items-center gap-2" style={{ marginBottom: '14px' }}>
              <Sparkles size={18} className="text-brand-accent" />
              <span className="text-sm font-medium text-brand-accent">Mumbai</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-text-primary" style={{ marginBottom: '10px' }}>
              Hey, {profile?.full_name?.split(' ')[0] ?? 'there'}! 👋
            </h1>
            <p className="text-text-secondary text-base md:text-lg max-w-lg" style={{ lineHeight: '1.7' }}>
              Find productive students to study with — online or in real life.
              Create a session or join one nearby.
            </p>

            {/* Quick Stats */}
            <div className="flex flex-wrap" style={{ gap: '14px', marginTop: '28px' }}>
              <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-border-subtle" style={{ padding: '10px 18px' }}>
                <Zap size={14} className="text-warning" />
                <span className="text-sm font-medium text-text-primary">
                  {profile?.study_streak ?? 0} day streak 🔥
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-border-subtle" style={{ padding: '10px 18px' }}>
                <Users size={14} className="text-brand-secondary" />
                <span className="text-sm font-medium text-text-primary">
                  {sessions.length} sessions near you
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-border-subtle" style={{ padding: '10px 18px' }}>
                <MapPin size={14} className="text-success" />
                <span className="text-sm font-medium text-text-primary">
                  {profile?.state_region && profile?.country
                    ? `${profile.state_region}, ${profile.country}`
                    : 'Location not set'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Active Now Section */}
      {activeSessions.length > 0 && (
        <section className="animate-fade-in-up" style={{ marginBottom: '80px', animationDelay: '0.1s' }}>
          <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
            <div className="flex items-center" style={{ gap: '10px' }}>
              <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
              <h2 style={{ fontSize: '20px', fontWeight: 700 }} className="text-text-primary">Live Now</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
            {activeSessions.map((session, i) => (
              <SessionCard key={session.id} session={session} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Trending Users */}
      <section className="animate-fade-in-up" style={{ marginBottom: '80px', animationDelay: '0.15s' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div className="flex items-center" style={{ gap: '10px' }}>
            <TrendingUp size={20} className="text-brand-secondary" />
            <h2 style={{ fontSize: '20px', fontWeight: 700 }} className="text-text-primary">Active Students</h2>
          </div>
          <button className="flex items-center gap-1 text-sm text-brand-secondary hover:text-brand-primary transition-colors">
            View all <ArrowRight size={14} />
          </button>
        </div>
        <div className="flex overflow-x-auto no-scrollbar" style={{ gap: '24px', paddingBottom: '12px' }}>
          {trendingUsers.map((user) => (
            <div
              key={user.id}
              className="flex flex-col items-center group cursor-pointer"
              style={{ gap: '10px', minWidth: '80px' }}
            >
              <div className="relative">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-sm font-bold text-white group-hover:ring-2 group-hover:ring-brand-primary/50 transition-all">
                  {getInitials(user.full_name)}
                </div>
                {user.study_streak > 10 && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-bg-primary flex items-center justify-center">
                    <span className="text-[10px]">🔥</span>
                  </div>
                )}
              </div>
              <span className="text-xs text-text-secondary text-center truncate w-full group-hover:text-text-primary transition-colors">
                {user.full_name.split(' ')[0]}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Feed Filters */}
      <section className="animate-fade-in-up" style={{ marginBottom: '40px', animationDelay: '0.2s' }}>
        <FeedFilters
          activeType={activeType}
          activeVibe={activeVibe}
          onTypeChange={setActiveType}
          onVibeChange={setActiveVibe}
        />
      </section>

      {/* Session Feed */}
      <section className="animate-fade-in-up" style={{ animationDelay: '0.25s' }}>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700 }} className="text-text-primary">
            Upcoming Sessions
            <span className="text-text-tertiary font-normal text-sm" style={{ marginLeft: '10px' }}>
              ({upcomingSessions.length})
            </span>
          </h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
            {[1, 2, 3, 4].map((i) => <SessionCardSkeleton key={i} />)}
          </div>
        ) : upcomingSessions.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 stagger-children" style={{ gap: '24px' }}>
            {upcomingSessions.map((session, i) => (
              <SessionCard key={session.id} session={session} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center" style={{ padding: '80px 0' }}>
            <div className="w-16 h-16 rounded-2xl bg-bg-secondary border border-border-default flex items-center justify-center mx-auto mb-4">
              <MapPin size={24} className="text-text-tertiary" />
            </div>
            <h3 className="text-base font-semibold text-text-primary mb-1">
              No sessions in your area yet
            </h3>
            <p className="text-sm text-text-secondary">
              {profile?.state_region
                ? `No upcoming sessions in ${profile.state_region}. Be the first to create one!`
                : 'Create a session and be the first in your area.'}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
