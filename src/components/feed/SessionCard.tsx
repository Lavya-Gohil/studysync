'use client';

import Link from 'next/link';
import { type StudySession } from '@/lib/types';
import {
  formatDate,
  formatTimeRange,
  getVibeEmoji,
  getVibeLabel,
  getVibeClass,
  getInitials,
  cn,
} from '@/lib/utils';
import {
  MapPin,
  Clock,
  Users,
  Globe,
  Heart,
  Bookmark,
  Share2,
  CheckCircle,
} from 'lucide-react';
import { useState } from 'react';

interface SessionCardProps {
  session: StudySession;
  index?: number;
}

export default function SessionCard({ session, index = 0 }: SessionCardProps) {
  const [isInterested, setIsInterested] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const spotsLeft = session.max_participants - session.current_participants;
  const isOnline = session.session_type === 'online';

  return (
    <div
      className="card card-glow hover-lift group"
      style={{ animationDelay: `${index * 0.08}s`, padding: '28px 28px 24px' }}
    >
      {/* Header: User Info */}
      <div className="flex items-start justify-between" style={{ marginBottom: '20px' }}>
        <div className="flex items-center" style={{ gap: '14px' }}>
          {/* Avatar */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
            {session.host ? getInitials(session.host.full_name) : '??'}
          </div>
          <div>
            <div className="flex items-center" style={{ gap: '6px' }}>
              <span className="text-sm font-semibold text-text-primary">
                {session.host?.full_name || 'Unknown'}
              </span>
              {session.host?.verification_status === 'verified' && (
                <CheckCircle size={14} className="text-brand-accent" />
              )}
            </div>
            <span className="text-xs text-text-secondary" style={{ marginTop: '2px', display: 'block' }}>
              {session.host?.college || 'Unknown College'}
            </span>
          </div>
        </div>

        {/* Status Badge */}
        {session.status === 'active' && (
          <div className="flex items-center rounded-full bg-success/10 border border-success/20" style={{ gap: '6px', padding: '6px 12px' }}>
            <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
            <span className="text-[11px] font-medium text-success">Live</span>
          </div>
        )}
      </div>

      {/* Subject */}
      <Link href={`/session/${session.id}`}>
        <h3 className="text-base font-semibold text-text-primary group-hover:text-brand-secondary transition-colors cursor-pointer" style={{ marginBottom: '16px', lineHeight: '1.4' }}>
          {session.subject}
        </h3>
      </Link>

      {/* Details Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        {/* Location or Online */}
        <div className="flex items-center text-sm text-text-secondary" style={{ gap: '10px' }}>
          {isOnline ? (
            <>
              <Globe size={15} className="text-brand-accent flex-shrink-0" />
              <span>Online Session</span>
            </>
          ) : (
            <>
              <MapPin size={15} className="text-brand-primary flex-shrink-0" />
              <span className="truncate">{session.location_name}</span>
            </>
          )}
        </div>

        {/* Date & Time */}
        <div className="flex items-center text-sm text-text-secondary" style={{ gap: '10px' }}>
          <Clock size={15} className="text-text-tertiary flex-shrink-0" />
          <span>
            {formatDate(session.start_time)} • {formatTimeRange(session.start_time, session.end_time)}
          </span>
        </div>

        {/* Participants */}
        <div className="flex items-center text-sm text-text-secondary" style={{ gap: '10px' }}>
          <Users size={15} className="text-text-tertiary flex-shrink-0" />
          <span>
            {spotsLeft > 0 ? (
              <>
                Looking for <span className="text-brand-secondary font-medium">{spotsLeft} more</span>{' '}
                {spotsLeft === 1 ? 'person' : 'people'}
              </>
            ) : (
              <span className="text-warning font-medium">Session full</span>
            )}
          </span>
        </div>
      </div>

      {/* Vibe Tag */}
      <div style={{ marginBottom: '18px' }}>
        <span className={cn('vibe-tag', getVibeClass(session.study_vibe))} style={{ padding: '8px 16px' }}>
          <span>{getVibeEmoji(session.study_vibe)}</span>
          <span>{getVibeLabel(session.study_vibe)}</span>
        </span>
      </div>

      {/* Description */}
      {session.description && (
        <p className="text-sm text-text-secondary line-clamp-2" style={{ marginBottom: '20px', lineHeight: '1.7' }}>
          {session.description}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center border-t border-border-subtle" style={{ gap: '10px', paddingTop: '18px' }}>
        <button
          onClick={() => setIsInterested(!isInterested)}
          className={cn(
            'flex-1 flex items-center justify-center rounded-xl text-sm font-medium transition-all duration-200',
            isInterested
              ? 'bg-brand-primary/15 text-brand-secondary border border-brand-primary/30'
              : 'bg-bg-tertiary text-text-secondary hover:text-text-primary hover:bg-bg-elevated border border-transparent'
          )}
          style={{ gap: '8px', padding: '12px 0' }}
          id={`interested-btn-${session.id}`}
        >
          <Heart size={16} className={cn(isInterested && 'fill-current')} />
          <span>{isInterested ? 'Interested' : "I'm Interested"}</span>
        </button>

        <button
          onClick={() => setIsSaved(!isSaved)}
          className={cn(
            'rounded-xl transition-all duration-200',
            isSaved
              ? 'text-warning bg-warning/10'
              : 'text-text-tertiary hover:text-text-secondary hover:bg-white/5'
          )}
          style={{ padding: '12px' }}
          title="Save session"
          id={`save-btn-${session.id}`}
        >
          <Bookmark size={16} className={cn(isSaved && 'fill-current')} />
        </button>

        <button
          className="rounded-xl text-text-tertiary hover:text-text-secondary hover:bg-white/5 transition-all duration-200"
          style={{ padding: '12px' }}
          title="Share session"
          id={`share-btn-${session.id}`}
        >
          <Share2 size={16} />
        </button>
      </div>
    </div>
  );
}
