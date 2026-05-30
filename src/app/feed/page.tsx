'use client';

import { useState } from 'react';
import { type SessionType, type StudyVibe } from '@/lib/types';
import SessionCard from '@/components/feed/SessionCard';
import SessionCardSkeleton from '@/components/feed/SessionCardSkeleton';
import FeedFilters from '@/components/feed/FeedFilters';
import { TrendingUp, Zap, Users, MapPin } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import { useSessions } from '@/lib/hooks/useSessions';
import { useActiveUsers } from '@/lib/hooks/usePresence';
import { useAuth } from '@/context/AuthContext';

const STATUS_COLORS: Record<string, string> = {
  active: '#00B894',
  dnd: '#E17055',
  invisible: 'transparent',
};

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

  const { users: activeUsers, loading: usersLoading } = useActiveUsers(
    profile?.country,
    profile?.state_region,
  );

  const activeSessions = sessions.filter((s) => s.status === 'active');
  const upcomingSessions = sessions.filter((s) => s.status === 'upcoming');

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      {/* Hero Section */}
      <section className="animate-fade-in-up" style={{ marginBottom: '80px' }}>
        <div className="rounded-2xl bg-bg-secondary border border-border-default" style={{ padding: '36px 40px' }}>
          <div style={{ marginBottom: '10px' }}>
            <span className="text-xs font-medium text-text-tertiary uppercase tracking-widest">
              {profile?.state_region && profile?.country
                ? `${profile.state_region}, ${profile.country}`
                : 'Your feed'}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-text-primary" style={{ marginBottom: '10px' }}>
            Hey, {profile?.full_name?.split(' ')[0] ?? 'there'}
          </h1>
          <p className="text-text-secondary text-base max-w-lg" style={{ lineHeight: '1.7' }}>
            Find students to study with — online or in person. Create a session or join one nearby.
          </p>

          {/* Quick Stats */}
          <div className="flex flex-wrap" style={{ gap: '12px', marginTop: '28px' }}>
            <div className="flex items-center gap-2 rounded-xl bg-bg-tertiary border border-border-default" style={{ padding: '10px 18px' }}>
              <Zap size={14} className="text-warning" />
              <span className="text-sm font-medium text-text-primary">
                {profile?.study_streak ?? 0} day streak
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-bg-tertiary border border-border-default" style={{ padding: '10px 18px' }}>
              <Users size={14} className="text-brand-secondary" />
              <span className="text-sm font-medium text-text-primary">
                {sessions.length} session{sessions.length !== 1 ? 's' : ''} near you
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-bg-tertiary border border-border-default" style={{ padding: '10px 18px' }}>
              <MapPin size={14} className="text-success" />
              <span className="text-sm font-medium text-text-primary">
                {profile?.state_region && profile?.country
                  ? `${profile.state_region}, ${profile.country}`
                  : 'Location not set'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Live Now */}
      {activeSessions.length > 0 && (
        <section className="animate-fade-in-up" style={{ marginBottom: '80px', animationDelay: '0.1s' }}>
          <div className="flex items-center" style={{ gap: '10px', marginBottom: '24px' }}>
            <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
            <h2 style={{ fontSize: '20px', fontWeight: 700 }} className="text-text-primary">Live Now</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
            {activeSessions.map((session, i) => (
              <SessionCard key={session.id} session={session} index={i} />
            ))}
          </div>
        </section>
      )}

      {/* Active Students — real data only */}
      <section className="animate-fade-in-up" style={{ marginBottom: '80px', animationDelay: '0.15s' }}>
        <div className="flex items-center" style={{ gap: '10px', marginBottom: '24px' }}>
          <TrendingUp size={20} className="text-brand-secondary" />
          <h2 style={{ fontSize: '20px', fontWeight: 700 }} className="text-text-primary">Active Students</h2>
          <span className="text-xs text-text-tertiary" style={{ marginLeft: '4px' }}>
            online in last 30 min
          </span>
        </div>
        {usersLoading ? (
          <div className="flex" style={{ gap: '24px' }}>
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex flex-col items-center" style={{ gap: '10px', minWidth: '72px' }}>
                <div className="skeleton w-14 h-14 rounded-full" />
                <div className="skeleton w-12 h-3 rounded" />
              </div>
            ))}
          </div>
        ) : activeUsers.length === 0 ? (
          <p className="text-sm text-text-tertiary">
            No students online in {profile?.state_region ?? 'your area'} right now. Be the first!
          </p>
        ) : (
          <div className="flex overflow-x-auto no-scrollbar" style={{ gap: '24px', paddingBottom: '12px' }}>
            {activeUsers.map((user) => (
              <div
                key={user.id}
                className="flex flex-col items-center group cursor-pointer"
                style={{ gap: '10px', minWidth: '72px' }}
              >
                <div className="relative">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold text-white group-hover:ring-2 group-hover:ring-brand-primary/50 transition-all overflow-hidden"
                    style={{ background: user.avatar_url ? undefined : 'linear-gradient(135deg, #6C5CE7, #A29BFE)' }}
                  >
                    {user.avatar_url
                      ? <img src={user.avatar_url} alt={user.full_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      : getInitials(user.full_name)}
                  </div>
                  {/* Status dot */}
                  <div className={cn('absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-bg-primary')}
                    style={{ backgroundColor: STATUS_COLORS[user.status] ?? STATUS_COLORS.active }} />
                </div>
                <span className="text-xs text-text-secondary text-center truncate w-full group-hover:text-text-primary transition-colors">
                  {user.full_name.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>
        )}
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
        <div className="flex items-center" style={{ marginBottom: '24px' }}>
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
