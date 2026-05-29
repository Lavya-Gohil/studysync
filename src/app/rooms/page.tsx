'use client';

import { useState } from 'react';
import { MOCK_SESSIONS } from '@/lib/mock-data';
import { cn, getVibeEmoji, getVibeLabel, getVibeClass, getInitials, formatTimeRange } from '@/lib/utils';
import { Globe, Users, Clock, Timer, Play, Pause, RotateCcw, Send, MessageCircle } from 'lucide-react';

export default function RoomsPage() {
  const onlineRooms = MOCK_SESSIONS.filter((s) => s.session_type === 'online');
  const [activeRoom, setActiveRoom] = useState<string | null>(null);
  const [timer, setTimer] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', user: 'Vikram', text: 'Starting the CNN tutorial now 🧠', time: '8:02 PM' },
    { id: '2', user: 'Sneha', text: 'Which chapter are we on?', time: '8:03 PM' },
    { id: '3', user: 'Vikram', text: 'Chapter 6 - Convolutional layers', time: '8:03 PM' },
  ]);

  const mins = Math.floor(timer / 60);
  const secs = timer % 60;

  const sendMessage = () => {
    if (!chatMessage.trim()) return;
    setMessages([...messages, { id: Date.now().toString(), user: 'You', text: chatMessage, time: 'Now' }]);
    setChatMessage('');
  };

  if (activeRoom) {
    const room = onlineRooms.find((r) => r.id === activeRoom);
    if (!room) return null;

    return (
      <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="max-w-5xl mx-auto">
          {/* Room Header */}
          <div className="flex items-center justify-between animate-fade-in" style={{ marginBottom: '32px' }}>
            <div>
              <button onClick={() => setActiveRoom(null)} className="text-sm text-brand-secondary hover:text-brand-primary block" style={{ marginBottom: '10px' }}>
                ← Back to rooms
              </button>
              <h1 style={{ fontSize: '24px', fontWeight: 700 }} className="text-text-primary">{room.subject}</h1>
              <p className="text-sm text-text-secondary" style={{ marginTop: '6px' }}>Hosted by {room.host?.full_name}</p>
            </div>
            <span className={cn('vibe-tag', getVibeClass(room.study_vibe))} style={{ padding: '8px 16px' }}>
              {getVibeEmoji(room.study_vibe)} {getVibeLabel(room.study_vibe)}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3" style={{ gap: '28px' }}>
            {/* Main Area */}
            <div className="lg:col-span-2" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Timer */}
              <div className="card text-center animate-fade-in-up" style={{ padding: '32px' }}>
                <h3 className="text-sm font-medium text-text-secondary" style={{ marginBottom: '20px' }}>Study Timer</h3>
                <div className="text-6xl font-mono font-bold gradient-text" style={{ marginBottom: '28px' }}>
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </div>
                <div className="flex items-center justify-center" style={{ gap: '14px' }}>
                  <button onClick={() => setIsTimerRunning(!isTimerRunning)}
                    className="btn-primary flex items-center gap-2 px-6">
                    {isTimerRunning ? <><Pause size={16} /> Pause</> : <><Play size={16} /> Start</>}
                  </button>
                  <button onClick={() => { setTimer(25 * 60); setIsTimerRunning(false); }}
                    className="btn-secondary flex items-center gap-2">
                    <RotateCcw size={16} /> Reset
                  </button>
                </div>
                <div className="flex justify-center" style={{ gap: '10px', marginTop: '20px' }}>
                  {[15, 25, 45, 60].map((m) => (
                    <button key={m} onClick={() => { setTimer(m * 60); setIsTimerRunning(false); }}
                      className={cn('rounded-lg text-xs font-medium transition-all',
                        timer === m * 60 && !isTimerRunning ? 'bg-brand-primary/15 text-brand-secondary' : 'text-text-tertiary hover:text-text-secondary')}
                      style={{ padding: '8px 14px' }}>
                      {m}m
                    </button>
                  ))}
                </div>
              </div>

              {/* Participants */}
              <div className="card animate-fade-in-up" style={{ animationDelay: '0.1s', padding: '28px' }}>
                <div className="flex items-center" style={{ gap: '10px', marginBottom: '20px' }}>
                  <Users size={16} className="text-text-secondary" />
                  <h3 className="text-sm font-semibold text-text-primary">
                    Participants ({room.current_participants})
                  </h3>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3" style={{ gap: '14px' }}>
                  {[room.host!, ...MOCK_SESSIONS[0].host ? [MOCK_SESSIONS[0].host] : []].filter(Boolean).map((user) => (
                    <div key={user.id} className="flex items-center rounded-xl bg-bg-tertiary" style={{ gap: '10px', padding: '12px' }}>
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-xs font-bold text-white">
                        {getInitials(user.full_name)}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-text-primary">{user.full_name.split(' ')[0]}</p>
                        <p className="text-[10px] text-success">studying</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Chat Sidebar */}
            <div className="card flex flex-col animate-slide-in-right" style={{ height: '500px', padding: '24px' }}>
              <div className="flex items-center border-b border-border-default" style={{ gap: '10px', paddingBottom: '16px' }}>
                <MessageCircle size={16} className="text-text-secondary" />
                <h3 className="text-sm font-semibold text-text-primary">Room Chat</h3>
              </div>
              <div className="flex-1 overflow-y-auto" style={{ padding: '16px 0', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {messages.map((msg) => (
                  <div key={msg.id} className={cn('flex flex-col', msg.user === 'You' ? 'items-end' : 'items-start')}>
                    <span className="text-[10px] text-text-tertiary" style={{ marginBottom: '4px' }}>{msg.user} · {msg.time}</span>
                    <div className={cn('rounded-xl text-sm max-w-[85%]',
                      msg.user === 'You' ? 'bg-brand-primary/20 text-brand-secondary' : 'bg-bg-tertiary text-text-primary')}
                      style={{ padding: '10px 14px' }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex border-t border-border-default" style={{ gap: '10px', paddingTop: '16px' }}>
                <input type="text" value={chatMessage} onChange={(e) => setChatMessage(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type a message..." className="input flex-1 text-sm" style={{ padding: '10px 14px' }} />
                <button onClick={sendMessage} className="btn-primary" style={{ padding: '10px' }}><Send size={16} /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-4xl mx-auto">
        <div className="animate-fade-in" style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700 }} className="text-text-primary">Online Study Rooms</h1>
          <p className="text-text-secondary" style={{ marginTop: '8px', fontSize: '15px', lineHeight: '1.6' }}>Join a virtual room and study together with students across India.</p>
        </div>

        {onlineRooms.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 stagger-children" style={{ gap: '24px' }}>
            {onlineRooms.map((room) => (
              <div key={room.id} className="card card-glow hover-lift cursor-pointer" onClick={() => setActiveRoom(room.id)} style={{ padding: '28px' }}>
                <div className="flex items-start justify-between" style={{ marginBottom: '18px' }}>
                  <div className="flex items-center" style={{ gap: '14px' }}>
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center">
                      <Globe size={20} className="text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-text-primary">{room.subject}</h3>
                      <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>by {room.host?.full_name}</p>
                    </div>
                  </div>
                  {room.status === 'active' && (
                    <div className="flex items-center rounded-full bg-success/10 border border-success/20" style={{ gap: '6px', padding: '6px 12px' }}>
                      <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                      <span className="text-[10px] font-medium text-success">Live</span>
                    </div>
                  )}
                </div>
                <div className="flex items-center text-xs text-text-secondary" style={{ gap: '16px', marginBottom: '16px' }}>
                  <span className="flex items-center" style={{ gap: '6px' }}><Clock size={12} /> {formatTimeRange(room.start_time, room.end_time)}</span>
                  <span className="flex items-center" style={{ gap: '6px' }}><Users size={12} /> {room.current_participants}/{room.max_participants}</span>
                </div>
                <span className={cn('vibe-tag text-xs', getVibeClass(room.study_vibe))} style={{ padding: '8px 14px' }}>
                  {getVibeEmoji(room.study_vibe)} {getVibeLabel(room.study_vibe)}
                </span>
                {room.description && <p className="text-xs text-text-secondary line-clamp-2" style={{ marginTop: '16px', lineHeight: '1.6' }}>{room.description}</p>}
                <button className="btn-primary w-full text-sm" style={{ marginTop: '20px', padding: '12px 0' }}>Join Room</button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center" style={{ padding: '80px 0' }}>
            <Globe size={32} className="text-text-tertiary mx-auto" style={{ marginBottom: '16px' }} />
            <p className="text-text-secondary">No online rooms available right now.</p>
          </div>
        )}
      </div>
    </div>
  );
}
