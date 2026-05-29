'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { MOCK_SESSIONS, MOCK_USERS } from '@/lib/mock-data';
import {
  cn,
  formatDate,
  formatTimeRange,
  getVibeEmoji,
  getVibeLabel,
  getVibeClass,
  getInitials,
  getRelativeTime,
} from '@/lib/utils';
import {
  ArrowLeft,
  MapPin,
  Globe,
  Clock,
  Users,
  Heart,
  Bookmark,
  Share2,
  CheckCircle,
  MessageCircle,
  Send,
  CalendarCheck,
  Shield,
  Flag,
} from 'lucide-react';

export default function SessionDetailPage() {
  const params = useParams();
  const sessionId = params.id as string;
  const session = MOCK_SESSIONS.find((s) => s.id === sessionId);

  const [isInterested, setIsInterested] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', user: 'Host', text: 'Hey everyone! Looking forward to this session 📚', time: '2 hours ago' },
    { id: '2', user: 'Participant', text: 'Excited! Should I bring any specific materials?', time: '1 hour ago' },
    { id: '3', user: 'Host', text: 'Just your laptop and notes. See you there!', time: '45 min ago' },
  ]);

  if (!session) {
    return (
      <div className="page-container text-center" style={{ paddingTop: '60px' }}>
        <div className="w-16 h-16 rounded-2xl bg-bg-secondary border border-border-default flex items-center justify-center mx-auto" style={{ marginBottom: '18px' }}>
          <CalendarCheck size={24} className="text-text-tertiary" />
        </div>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px' }} className="text-text-primary">Session Not Found</h1>
        <p className="text-sm text-text-secondary" style={{ marginBottom: '28px' }}>This session may have been removed or doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary inline-flex items-center" style={{ gap: '8px', padding: '12px 24px' }}>
          <ArrowLeft size={16} /> Back to Feed
        </Link>
      </div>
    );
  }

  const spotsLeft = session.max_participants - session.current_participants;
  const isOnline = session.session_type === 'online';
  const participants = MOCK_USERS.slice(0, session.current_participants);

  const sendMessage = () => {
    if (!chatMessage.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), user: 'You', text: chatMessage, time: 'Just now' }]);
    setChatMessage('');
  };

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-4xl mx-auto">
        {/* Back Navigation */}
        <div className="animate-fade-in" style={{ marginBottom: '28px' }}>
          <Link href="/" className="inline-flex items-center text-sm text-text-secondary hover:text-text-primary transition-colors" style={{ gap: '8px' }}>
            <ArrowLeft size={16} /> Back to Feed
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '28px' }}>
          {/* Main Content */}
          <div className="lg:col-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Session Header Card */}
            <div className="card animate-fade-in-up" style={{ padding: '32px' }}>
              {/* Host Info */}
              <div className="flex items-start justify-between" style={{ marginBottom: '24px' }}>
                <div className="flex items-center" style={{ gap: '14px' }}>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-sm font-bold text-white">
                    {session.host ? getInitials(session.host.full_name) : '??'}
                  </div>
                  <div>
                    <div className="flex items-center" style={{ gap: '6px' }}>
                      <span className="font-semibold text-text-primary">{session.host?.full_name}</span>
                      {session.host?.verification_status === 'verified' && (
                        <CheckCircle size={15} className="text-brand-accent" />
                      )}
                    </div>
                    <span className="text-sm text-text-secondary" style={{ marginTop: '2px', display: 'block' }}>{session.host?.college}</span>
                  </div>
                </div>
                {session.status === 'active' && (
                  <div className="flex items-center rounded-full bg-success/10 border border-success/20" style={{ gap: '6px', padding: '8px 14px' }}>
                    <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs font-medium text-success">Live Now</span>
                  </div>
                )}
              </div>

              {/* Subject */}
              <h1 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '20px' }} className="text-text-primary">{session.subject}</h1>

              {/* Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                <div className="flex items-center text-text-secondary" style={{ gap: '12px' }}>
                  {isOnline ? (
                    <><Globe size={18} className="text-brand-accent flex-shrink-0" /><span>Online Session</span></>
                  ) : (
                    <><MapPin size={18} className="text-brand-primary flex-shrink-0" /><span>{session.location_name}</span></>
                  )}
                </div>
                <div className="flex items-center text-text-secondary" style={{ gap: '12px' }}>
                  <Clock size={18} className="text-text-tertiary flex-shrink-0" />
                  <span>{formatDate(session.start_time)} • {formatTimeRange(session.start_time, session.end_time)}</span>
                </div>
                <div className="flex items-center text-text-secondary" style={{ gap: '12px' }}>
                  <Users size={18} className="text-text-tertiary flex-shrink-0" />
                  <span>
                    {session.current_participants}/{session.max_participants} participants
                    {spotsLeft > 0 && (
                      <span className="text-brand-secondary" style={{ marginLeft: '6px' }}>({spotsLeft} spots left)</span>
                    )}
                  </span>
                </div>
              </div>

              {/* Vibe */}
              <div style={{ marginBottom: '24px' }}>
                <span className={cn('vibe-tag text-sm', getVibeClass(session.study_vibe))} style={{ padding: '8px 16px' }}>
                  {getVibeEmoji(session.study_vibe)} {getVibeLabel(session.study_vibe)}
                </span>
              </div>

              {/* Description */}
              {session.description && (
                <div style={{ marginBottom: '24px' }}>
                  <h3 className="text-sm font-semibold text-text-primary" style={{ marginBottom: '10px' }}>About this session</h3>
                  <p className="text-sm text-text-secondary" style={{ lineHeight: '1.7' }}>{session.description}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center border-t border-border-default" style={{ gap: '14px', paddingTop: '24px' }}>
                <button
                  onClick={() => setIsInterested(!isInterested)}
                  className={cn(
                    'flex-1 flex items-center justify-center rounded-xl font-medium transition-all duration-200',
                    isInterested
                      ? 'bg-brand-primary/15 text-brand-secondary border border-brand-primary/30'
                      : 'btn-primary'
                  )}
                  style={{ gap: '8px', padding: '14px 0' }}
                  id="interested-detail-btn"
                >
                  <Heart size={18} className={cn(isInterested && 'fill-current')} />
                  {isInterested ? 'Interest Sent ✓' : "I'm Interested"}
                </button>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={cn(
                    'rounded-xl border transition-all',
                    isSaved
                      ? 'text-warning bg-warning/10 border-warning/20'
                      : 'text-text-tertiary bg-bg-tertiary border-border-default hover:text-text-secondary'
                  )}
                  style={{ padding: '14px' }}
                >
                  <Bookmark size={18} className={cn(isSaved && 'fill-current')} />
                </button>
                <button className="rounded-xl text-text-tertiary bg-bg-tertiary border border-border-default hover:text-text-secondary transition-all" style={{ padding: '14px' }}>
                  <Share2 size={18} />
                </button>
              </div>
            </div>

            {/* Chat Section */}
            <div className="card animate-fade-in-up" style={{ animationDelay: '0.1s', padding: '28px' }}>
              <button
                onClick={() => setShowChat(!showChat)}
                className="w-full flex items-center justify-between"
              >
                <div className="flex items-center" style={{ gap: '10px' }}>
                  <MessageCircle size={18} className="text-brand-secondary" />
                  <h3 className="font-semibold text-text-primary">Session Chat</h3>
                  <span className="badge badge-brand text-[10px]">{messages.length}</span>
                </div>
                <span className="text-xs text-text-tertiary">{showChat ? 'Hide' : 'Show'}</span>
              </button>

              {showChat && (
                <div className="animate-fade-in" style={{ marginTop: '20px' }}>
                  <div className="max-h-64 overflow-y-auto" style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
                    {messages.map((msg) => (
                      <div key={msg.id} className={cn('flex flex-col', msg.user === 'You' ? 'items-end' : 'items-start')}>
                        <span className="text-[10px] text-text-tertiary" style={{ marginBottom: '4px' }}>{msg.user} · {msg.time}</span>
                        <div className={cn(
                          'rounded-xl text-sm max-w-[80%]',
                          msg.user === 'You'
                            ? 'bg-brand-primary/20 text-brand-secondary'
                            : 'bg-bg-tertiary text-text-primary'
                        )} style={{ padding: '10px 14px' }}>
                          {msg.text}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex" style={{ gap: '10px' }}>
                    <input
                      type="text" value={chatMessage} onChange={(e) => setChatMessage(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..." className="input flex-1 text-sm" style={{ padding: '12px 14px' }}
                    />
                    <button onClick={sendMessage} className="btn-primary" style={{ padding: '12px' }}>
                      <Send size={16} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Participants */}
            <div className="card animate-fade-in-up" style={{ animationDelay: '0.15s', padding: '28px' }}>
              <div className="flex items-center" style={{ gap: '10px', marginBottom: '20px' }}>
                <Users size={16} className="text-text-secondary" />
                <h3 className="text-sm font-semibold text-text-primary">Participants</h3>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {participants.map((user, i) => (
                  <div key={user.id} className="flex items-center rounded-xl hover:bg-bg-tertiary transition-colors" style={{ gap: '12px', padding: '10px' }}>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-xs font-bold text-white">
                      {getInitials(user.full_name)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center" style={{ gap: '6px' }}>
                        <span className="text-sm font-medium text-text-primary truncate">{user.full_name}</span>
                        {user.verification_status === 'verified' && <CheckCircle size={12} className="text-brand-accent flex-shrink-0" />}
                      </div>
                      <span className="text-xs text-text-secondary">{user.college}</span>
                    </div>
                    {i === 0 && <span className="badge badge-brand text-[10px]">Host</span>}
                  </div>
                ))}
                {spotsLeft > 0 && (
                  <div className="flex items-center rounded-xl border border-dashed border-border-default" style={{ gap: '12px', padding: '10px' }}>
                    <div className="w-9 h-9 rounded-full bg-bg-tertiary border border-border-default flex items-center justify-center">
                      <Users size={14} className="text-text-tertiary" />
                    </div>
                    <span className="text-xs text-text-tertiary">{spotsLeft} spots open</span>
                  </div>
                )}
              </div>
            </div>

            {/* Host Info */}
            <div className="card animate-fade-in-up" style={{ animationDelay: '0.2s', padding: '28px' }}>
              <h3 className="text-sm font-semibold text-text-primary" style={{ marginBottom: '16px' }}>About the Host</h3>
              {session.host && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div className="flex items-center" style={{ gap: '14px' }}>
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center font-bold text-white text-sm">
                      {getInitials(session.host.full_name)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{session.host.full_name}</p>
                      <p className="text-xs text-text-secondary" style={{ marginTop: '2px' }}>{session.host.course}</p>
                    </div>
                  </div>
                  {session.host.bio && (
                    <p className="text-xs text-text-secondary" style={{ lineHeight: '1.6' }}>{session.host.bio}</p>
                  )}
                  <div className="flex text-xs text-text-tertiary" style={{ gap: '16px' }}>
                    <span>{session.host.completed_sessions} sessions</span>
                    <span>🔥 {session.host.study_streak} day streak</span>
                  </div>
                </div>
              )}
            </div>

            {/* Safety */}
            <div className="card animate-fade-in-up" style={{ animationDelay: '0.25s', padding: '24px' }}>
              <div className="flex items-center" style={{ gap: '8px', marginBottom: '14px' }}>
                <Shield size={14} className="text-success" />
                <h3 className="text-xs font-semibold text-text-primary">Safety</h3>
              </div>
              <p className="text-xs text-text-secondary" style={{ marginBottom: '14px', lineHeight: '1.6' }}>
                All meetup locations are public spaces. Report any inappropriate behavior.
              </p>
              <button className="flex items-center text-xs text-error hover:text-error/80 transition-colors" style={{ gap: '6px' }}>
                <Flag size={12} /> Report this session
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
