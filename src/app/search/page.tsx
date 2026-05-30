'use client';

import { useState, useMemo } from 'react';
import { type SessionType, type StudyVibe, STUDY_VIBES } from '@/lib/types';
import SessionCard from '@/components/feed/SessionCard';
import SessionCardSkeleton from '@/components/feed/SessionCardSkeleton';
import { cn, getVibeClass } from '@/lib/utils';
import { Search as SearchIcon, SlidersHorizontal, MapPin, Globe, X } from 'lucide-react';
import { useSessions } from '@/lib/hooks/useSessions';
import { useAuth } from '@/context/AuthContext';

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [typeFilter, setTypeFilter] = useState<SessionType | 'both'>('both');
  const [vibeFilter, setVibeFilter] = useState<StudyVibe | null>(null);
  const { profile } = useAuth();

  const location = profile?.country ? {
    country: profile.country,
    state_region: profile.state_region,
  } : undefined;

  // Fetch all sessions in user's location (RLS handles it server-side too)
  const { sessions, loading } = useSessions({ session_type: typeFilter, study_vibe: vibeFilter ?? undefined }, location);

  // Client-side text search on top of the already-filtered list
  const filteredSessions = useMemo(() => {
    if (!query.trim()) return sessions;
    const q = query.toLowerCase();
    return sessions.filter((s) => {
      return (
        s.subject.toLowerCase().includes(q) ||
        s.location_name?.toLowerCase().includes(q) ||
        s.host?.full_name?.toLowerCase().includes(q) ||
        s.host?.college?.toLowerCase().includes(q)
      );
    });
  }, [sessions, query]);

  const hasActiveFilters = typeFilter !== 'both' || vibeFilter !== null;

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700 }} className="text-text-primary">Search Sessions</h1>
          <p className="text-text-secondary" style={{ marginTop: '8px', fontSize: '15px', lineHeight: '1.6' }}>
            {profile?.state_region
              ? `Showing sessions in ${profile.state_region}, ${profile.country}.`
              : 'Find the right session for you.'}
          </p>
        </div>

        {/* Search Bar */}
        <div className="relative animate-fade-in-up" style={{ marginBottom: '24px' }}>
          <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-tertiary" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by subject, host name, college..."
            className="input"
            style={{ paddingLeft: '44px', paddingRight: '48px', padding: '14px 48px 14px 44px' }}
            id="search-input"
            autoFocus
          />
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn('absolute right-2 top-1/2 -translate-y-1/2 rounded-lg transition-all',
              showFilters || hasActiveFilters ? 'text-brand-secondary bg-brand-primary/10' : 'text-text-tertiary hover:text-text-secondary')}
            style={{ padding: '10px' }}
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="card animate-fade-in-down" style={{ marginBottom: '32px', padding: '28px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-text-primary">Filters</h3>
                {hasActiveFilters && (
                  <button
                    onClick={() => { setTypeFilter('both'); setVibeFilter(null); }}
                    className="flex items-center gap-1 text-xs text-error"
                  >
                    <X size={12} /> Clear all
                  </button>
                )}
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary block" style={{ marginBottom: '12px' }}>Session Type</label>
                <div className="flex" style={{ gap: '10px' }}>
                  {([['both', 'All', SlidersHorizontal], ['in-person', 'In-Person', MapPin], ['online', 'Online', Globe]] as const).map(([v, l, Icon]) => (
                    <button key={v} onClick={() => setTypeFilter(v as SessionType | 'both')}
                      className={cn('flex items-center rounded-lg text-xs font-medium transition-all',
                        typeFilter === v ? 'bg-brand-primary/15 text-brand-secondary border border-brand-primary/30'
                          : 'bg-bg-tertiary text-text-secondary border border-border-default hover:bg-bg-elevated')}
                      style={{ gap: '6px', padding: '10px 16px' }}>
                      <Icon size={12} />{l}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary block" style={{ marginBottom: '12px' }}>Study Vibe</label>
                <div className="flex flex-wrap" style={{ gap: '10px' }}>
                  {STUDY_VIBES.map((v) => (
                    <button key={v.value} onClick={() => setVibeFilter(vibeFilter === v.value ? null : v.value)}
                      className={cn('vibe-tag text-xs', vibeFilter === v.value ? getVibeClass(v.value)
                        : 'bg-bg-tertiary text-text-secondary border border-border-default hover:bg-bg-elevated')}>
                      {v.value === 'pomodoro' && v.emoji} {v.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
            {[1, 2, 3, 4].map(i => <SessionCardSkeleton key={i} />)}
          </div>
        ) : filteredSessions.length > 0 ? (
          <>
            <p className="text-xs text-text-tertiary" style={{ marginBottom: '20px' }}>
              {filteredSessions.length} result{filteredSessions.length !== 1 ? 's' : ''}
              {query ? ` for "${query}"` : ''}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 stagger-children" style={{ gap: '24px' }}>
              {filteredSessions.map((session, i) => (
                <SessionCard key={session.id} session={session} index={i} />
              ))}
            </div>
          </>
        ) : (
          <div className="text-center animate-fade-in" style={{ padding: '80px 0' }}>
            <SearchIcon size={28} className="text-text-tertiary mx-auto" style={{ marginBottom: '14px' }} />
            <h3 className="text-base font-semibold text-text-primary" style={{ marginBottom: '6px' }}>
              {query ? 'No sessions match your search' : 'No sessions in your area yet'}
            </h3>
            <p className="text-sm text-text-secondary">
              {query ? 'Try different keywords.' : 'Create the first one!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
