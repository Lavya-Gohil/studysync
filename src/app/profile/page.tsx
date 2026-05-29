'use client';

import { useState } from 'react';
import { MOCK_SESSIONS } from '@/lib/mock-data';
import { cn, getVibeEmoji, getVibeLabel, getVibeClass, getInitials, formatDate, formatTimeRange } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import {
  CheckCircle, Edit3, BookOpen, Flame, Calendar, Settings,
  Shield, LogOut, ChevronRight, MapPin, Globe, Clock, Upload
} from 'lucide-react';

export default function ProfilePage() {
  const { profile } = useAuth();
  const user = profile;
  const mySessions = MOCK_SESSIONS.filter((s) => s.host_id === profile?.id);
  const [activeTab, setActiveTab] = useState<'sessions' | 'settings'>('sessions');

  if (!user) {
    return (
      <div className="page-container" style={{ paddingTop: '40px' }}>
        <div className="max-w-3xl mx-auto text-center py-20">
          <p className="text-text-secondary">Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-3xl mx-auto">
        {/* Profile Header */}
        <div className="card animate-fade-in-up" style={{ marginBottom: '32px', padding: '32px' }}>
          <div className="flex flex-col sm:flex-row items-center sm:items-start" style={{ gap: '24px' }}>
            {/* Avatar */}
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-2xl font-bold text-white">
                {getInitials(user.full_name)}
              </div>
              {user.verification_status === 'verified' && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-bg-secondary border-2 border-bg-secondary flex items-center justify-center">
                  <CheckCircle size={16} className="text-brand-accent" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start" style={{ gap: '10px', marginBottom: '6px' }}>
                <h1 style={{ fontSize: '22px', fontWeight: 700 }} className="text-text-primary">{user.full_name}</h1>
                {user.verification_status === 'verified' && (
                  <span className="badge badge-accent text-[10px]">Verified Student</span>
                )}
              </div>
              <p className="text-sm text-text-secondary">{user.college}</p>
              <p className="text-xs text-text-tertiary" style={{ marginTop: '4px' }}>{user.course} • Year {user.year_of_study}</p>
              {user.bio && <p className="text-sm text-text-secondary" style={{ marginTop: '12px', lineHeight: '1.6' }}>{user.bio}</p>}

              {/* Stats */}
              <div className="flex items-center justify-center sm:justify-start" style={{ gap: '20px', marginTop: '20px' }}>
                <div className="text-center">
                  <p className="text-lg font-bold text-text-primary">{user.completed_sessions}</p>
                  <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Sessions</p>
                </div>
                <div className="w-px bg-border-default" style={{ height: '32px' }} />
                <div className="text-center">
                  <p className="text-lg font-bold text-text-primary flex items-center" style={{ gap: '4px' }}>
                    {user.study_streak} <Flame size={16} className="text-warning" />
                  </p>
                  <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Streak</p>
                </div>
                <div className="w-px bg-border-default" style={{ height: '32px' }} />
                <div className="text-center">
                  <p className="text-lg font-bold text-text-primary">{user.subjects.length}</p>
                  <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Subjects</p>
                </div>
              </div>
            </div>

            {/* Edit */}
            <button className="btn-secondary flex items-center text-sm" style={{ gap: '8px', padding: '10px 20px' }}>
              <Edit3 size={14} /> Edit
            </button>
          </div>

          {/* Subject Tags */}
          <div className="flex flex-wrap border-t border-border-subtle" style={{ gap: '10px', marginTop: '24px', paddingTop: '20px' }}>
            {user.subjects.map((sub) => (
              <span key={sub} className="badge badge-brand">{sub}</span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-bg-secondary rounded-xl border border-border-default" style={{ gap: '4px', marginBottom: '32px', padding: '4px' }}>
          {([['sessions', 'My Sessions', Calendar], ['settings', 'Settings', Settings]] as const).map(([id, label, Icon]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={cn('flex-1 flex items-center justify-center rounded-lg text-sm font-medium transition-all',
                activeTab === id ? 'bg-bg-tertiary text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary')}
              style={{ gap: '8px', padding: '12px 0' }}>
              <Icon size={16} />{label}
            </button>
          ))}
        </div>

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {mySessions.length > 0 ? mySessions.map((session) => (
              <div key={session.id} className="card hover-lift flex items-center" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center text-lg',
                  session.session_type === 'online' ? 'bg-brand-accent/10' : 'bg-brand-primary/10')}>
                  {session.session_type === 'online' ? <Globe size={18} className="text-brand-accent" /> : <MapPin size={18} className="text-brand-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-text-primary truncate">{session.subject}</h3>
                  <div className="flex items-center text-xs text-text-secondary" style={{ gap: '8px', marginTop: '4px' }}>
                    <Clock size={11} />
                    <span>{formatDate(session.start_time)} • {formatTimeRange(session.start_time, session.end_time)}</span>
                  </div>
                </div>
                <span className={cn('vibe-tag text-[10px]', getVibeClass(session.study_vibe))}>
                  {getVibeEmoji(session.study_vibe)}
                </span>
                <ChevronRight size={16} className="text-text-tertiary" />
              </div>
            )) : (
              <div className="text-center" style={{ padding: '60px 0' }}>
                <BookOpen size={28} className="text-text-tertiary mx-auto" style={{ marginBottom: '14px' }} />
                <p className="text-sm text-text-secondary">No sessions yet. Create your first one!</p>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { icon: Upload, label: 'Verify Student Status', desc: 'Upload college ID for verification', color: 'text-brand-accent' },
              { icon: Shield, label: 'Privacy & Safety', desc: 'Blocked users, report history', color: 'text-success' },
              { icon: Settings, label: 'Notifications', desc: 'Push & email preferences', color: 'text-text-secondary' },
              { icon: LogOut, label: 'Sign Out', desc: 'Log out of your account', color: 'text-error' },
            ].map((item) => (
              <button key={item.label} className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className={cn('w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center', item.color)}>
                  <item.icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">{item.label}</p>
                  <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>{item.desc}</p>
                </div>
                <ChevronRight size={16} className="text-text-tertiary" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
