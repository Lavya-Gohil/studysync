'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useSessions } from '@/lib/hooks/useSessions';
import { useAuth } from '@/context/AuthContext';
import { cn, getVibeLabel, getVibeClass, getInitials } from '@/lib/utils';
import { Globe, Users, Clock, Send, MessageCircle, ArrowLeft, BookOpen } from 'lucide-react';
import SessionCardSkeleton from '@/components/feed/SessionCardSkeleton';

interface ChatMessage {
  id: string;
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  body: string;
  created_at: string;
}

interface RoomParticipant {
  user_id: string;
  full_name: string;
  avatar_url: string | null;
  status: string;
}

function ClassroomView({ sessionId, sessionSubject, hostName, onLeave }: {
  sessionId: string;
  sessionSubject: string;
  hostName: string;
  onLeave: () => void;
}) {
  const supabase = createClient();
  const { profile } = useAuth();
  const [participants, setParticipants] = useState<RoomParticipant[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const chatRef = useRef<HTMLDivElement>(null);

  // Real-time chat via Supabase
  useEffect(() => {
    // Load existing messages
    supabase
      .from('room_messages')
      .select('id, user_id, full_name, avatar_url, body, created_at')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true })
      .limit(100)
      .then(({ data }) => setMessages((data ?? []) as ChatMessage[]));

    // Subscribe to new messages
    const channel = supabase
      .channel(`room-${sessionId}`)
      .on('postgres_changes', {
        event: 'INSERT', schema: 'public', table: 'room_messages',
        filter: `session_id=eq.${sessionId}`,
      }, (payload) => {
        setMessages(prev => [...prev, payload.new as ChatMessage]);
      })
      .subscribe();

    // Presence — track who's in the room
    const presenceChannel = supabase.channel(`presence-${sessionId}`, {
      config: { presence: { key: profile?.id ?? 'anon' } },
    });

    presenceChannel
      .on('presence', { event: 'sync' }, () => {
        const state = presenceChannel.presenceState();
        const joined: RoomParticipant[] = Object.values(state).flat().map((p: unknown) => {
          const presence = p as { user_id: string; full_name: string; avatar_url: string | null; status: string };
          return {
            user_id: presence.user_id,
            full_name: presence.full_name,
            avatar_url: presence.avatar_url,
            status: presence.status,
          };
        });
        setParticipants(joined);
      })
      .subscribe(async (status) => {
        if (status === 'SUBSCRIBED' && profile) {
          await presenceChannel.track({
            user_id: profile.id,
            full_name: profile.full_name,
            avatar_url: profile.avatar_url,
            status: profile.status,
          });
        }
      });

    return () => {
      presenceChannel.untrack();
      supabase.removeChannel(channel);
      supabase.removeChannel(presenceChannel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sessionId]);

  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || !profile) return;
    const body = input.trim();
    setInput('');
    await supabase.from('room_messages').insert({
      session_id: sessionId,
      user_id: profile.id,
      full_name: profile.full_name,
      avatar_url: profile.avatar_url,
      body,
    });
  };

  // Bench layout: rows of 6 seats
  const BENCH_SIZE = 6;
  const benches: RoomParticipant[][] = [];
  for (let i = 0; i < participants.length; i += BENCH_SIZE) {
    benches.push(participants.slice(i, i + BENCH_SIZE));
  }
  // If no one else is in the room, show yourself
  const showSelf = participants.length === 0 && profile;

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between animate-fade-in" style={{ marginBottom: '32px' }}>
          <div>
            <button onClick={onLeave} className="flex items-center gap-1 text-sm text-text-secondary hover:text-text-primary transition-colors" style={{ marginBottom: '10px' }}>
              <ArrowLeft size={16} /> Back to rooms
            </button>
            <h1 style={{ fontSize: '22px', fontWeight: 700 }} className="text-text-primary">{sessionSubject}</h1>
            <p className="text-sm text-text-secondary" style={{ marginTop: '4px' }}>Hosted by {hostName}</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-success/10 border border-success/20" style={{ padding: '8px 16px' }}>
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            <span className="text-xs font-medium text-success">Live · {participants.length} in room</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '28px' }}>
          {/* Classroom */}
          <div className="lg:col-span-2 animate-fade-in-up">
            <div className="card" style={{ padding: '28px', minHeight: '380px' }}>
              {/* Blackboard */}
              <div className="rounded-xl flex items-center justify-center" style={{
                background: '#1A2F2A', border: '3px solid #2D4A3E',
                height: '90px', marginBottom: '32px',
              }}>
                <div className="text-center">
                  <BookOpen size={22} className="text-success mx-auto" style={{ marginBottom: '6px', opacity: 0.7 }} />
                  <p className="text-sm font-medium text-success" style={{ opacity: 0.8 }}>{sessionSubject}</p>
                </div>
              </div>

              {/* Benches */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {showSelf ? (
                  <div className="flex justify-center" style={{ gap: '20px' }}>
                    <div className="flex flex-col items-center" style={{ gap: '8px' }}>
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white overflow-hidden"
                        style={{ background: profile.avatar_url ? undefined : 'linear-gradient(135deg, #6C5CE7, #A29BFE)' }}
                      >
                        {profile.avatar_url
                          ? <img src={profile.avatar_url} alt="You" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          : getInitials(profile.full_name)}
                      </div>
                      <span className="text-xs text-text-secondary">You</span>
                    </div>
                  </div>
                ) : benches.map((bench, bi) => (
                  <div key={bi}>
                    {/* Bench plank */}
                    <div className="w-full rounded-lg" style={{ height: '6px', background: '#2A2A3E', marginBottom: '10px' }} />
                    <div className="flex justify-center" style={{ gap: '16px' }}>
                      {bench.map((p) => (
                        <div key={p.user_id} className="flex flex-col items-center" style={{ gap: '6px' }}>
                          <div
                            className="w-11 h-11 rounded-full flex items-center justify-center text-xs font-bold text-white overflow-hidden"
                            style={{ background: p.avatar_url ? undefined : 'linear-gradient(135deg, #6C5CE7, #A29BFE)', position: 'relative' }}
                          >
                            {p.avatar_url
                              ? <img src={p.avatar_url} alt={p.full_name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              : getInitials(p.full_name)}
                          </div>
                          <span className="text-[10px] text-text-tertiary truncate" style={{ maxWidth: '56px', textAlign: 'center' }}>
                            {p.user_id === profile?.id ? 'You' : p.full_name.split(' ')[0]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {participants.length === 0 && !showSelf && (
                <p className="text-sm text-text-tertiary text-center" style={{ marginTop: '20px' }}>
                  Waiting for students to join...
                </p>
              )}
            </div>
          </div>

          {/* Chat */}
          <div className="card flex flex-col animate-slide-in-right" style={{ height: '480px', padding: '20px' }}>
            <div className="flex items-center border-b border-border-default" style={{ gap: '8px', paddingBottom: '14px', marginBottom: '4px' }}>
              <MessageCircle size={16} className="text-text-secondary" />
              <h3 className="text-sm font-semibold text-text-primary">Room Chat</h3>
            </div>
            <div ref={chatRef} className="flex-1 overflow-y-auto" style={{ padding: '12px 0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {messages.length === 0 && (
                <p className="text-xs text-text-tertiary text-center" style={{ marginTop: '20px' }}>
                  No messages yet. Say hi!
                </p>
              )}
              {messages.map((msg) => {
                const isMe = msg.user_id === profile?.id;
                return (
                  <div key={msg.id} className={cn('flex flex-col', isMe ? 'items-end' : 'items-start')}>
                    <span className="text-[10px] text-text-tertiary" style={{ marginBottom: '4px' }}>
                      {isMe ? 'You' : msg.full_name} · {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <div className={cn('rounded-xl text-sm max-w-[85%]', isMe ? 'bg-brand-primary/20 text-brand-secondary' : 'bg-bg-tertiary text-text-primary')}
                      style={{ padding: '9px 13px' }}>
                      {msg.body}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="flex border-t border-border-default" style={{ gap: '8px', paddingTop: '14px' }}>
              <input type="text" value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Type a message..."
                className="input flex-1 text-sm" style={{ padding: '10px 12px' }} />
              <button onClick={sendMessage} className="btn-primary" style={{ padding: '10px' }}><Send size={15} /></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RoomsPage() {
  const { profile } = useAuth();
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);

  const location = profile?.country ? { country: profile.country, state_region: profile.state_region } : undefined;
  const { sessions, loading } = useSessions({ session_type: 'online' }, location);

  const room = sessions.find(s => s.id === activeRoomId);

  if (activeRoomId && room) {
    return (
      <ClassroomView
        sessionId={room.id}
        sessionSubject={room.subject}
        hostName={room.host?.full_name ?? 'Unknown'}
        onLeave={() => setActiveRoomId(null)}
      />
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700 }} className="text-text-primary">Online Study Rooms</h1>
          <p className="text-text-secondary" style={{ marginTop: '8px', fontSize: '15px', lineHeight: '1.6' }}>
            {profile?.state_region
              ? `Rooms open to students in ${profile.state_region}, ${profile.country}.`
              : 'Join a virtual room and study together.'}
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: '24px' }}>
            {[1, 2].map(i => <SessionCardSkeleton key={i} />)}
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center" style={{ padding: '80px 0' }}>
            <Globe size={32} className="text-text-tertiary mx-auto" style={{ marginBottom: '16px' }} />
            <h3 className="text-base font-semibold text-text-primary" style={{ marginBottom: '6px' }}>
              No online rooms yet
            </h3>
            <p className="text-sm text-text-secondary">
              {profile?.state_region
                ? `No online sessions in ${profile.state_region}. Create one and others will join!`
                : 'Create an online session to get started.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 stagger-children" style={{ gap: '24px' }}>
            {sessions.map((room) => (
              <div key={room.id} className="card hover-lift cursor-pointer" onClick={() => setActiveRoomId(room.id)} style={{ padding: '28px' }}>
                <div className="flex items-start justify-between" style={{ marginBottom: '16px' }}>
                  <div className="flex items-center" style={{ gap: '14px' }}>
                    <div className="w-11 h-11 rounded-xl bg-brand-primary/10 flex items-center justify-center">
                      <Globe size={18} className="text-brand-secondary" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-text-primary">{room.subject}</h3>
                      <p className="text-xs text-text-secondary" style={{ marginTop: '3px' }}>by {room.host?.full_name}</p>
                    </div>
                  </div>
                  {room.status === 'active' && (
                    <div className="flex items-center rounded-full bg-success/10 border border-success/20" style={{ gap: '6px', padding: '5px 10px' }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      <span className="text-[10px] font-medium text-success">Live</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center text-xs text-text-secondary" style={{ gap: '16px', marginBottom: '16px' }}>
                  <span className="flex items-center" style={{ gap: '5px' }}>
                    <Clock size={11} />
                    {new Date(room.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="flex items-center" style={{ gap: '5px' }}>
                    <Users size={11} />
                    {room.current_participants}/{room.max_participants}
                  </span>
                </div>

                <span className={cn('vibe-tag text-xs', getVibeClass(room.study_vibe))}>
                  {getVibeLabel(room.study_vibe)}
                </span>

                {room.description && (
                  <p className="text-xs text-text-secondary line-clamp-2" style={{ marginTop: '14px', lineHeight: '1.6' }}>
                    {room.description}
                  </p>
                )}

                <button className="btn-primary w-full text-sm" style={{ marginTop: '20px', padding: '12px 0' }}>
                  Enter Room
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
