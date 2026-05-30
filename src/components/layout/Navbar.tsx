'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Plus, MessageCircle, User, Bell, Zap, Check, CheckCheck } from 'lucide-react';
import { cn, getInitials } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/lib/hooks/usePresence';

const NAV_ITEMS = [
  { href: '/feed', label: 'Feed', icon: Home },
  { href: '/search', label: 'Search', icon: Search },
  { href: '/create', label: 'Create', icon: Plus, isCreate: true },
  { href: '/rooms', label: 'Rooms', icon: MessageCircle },
  { href: '/profile', label: 'Profile', icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const { profile, supabaseUser } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const { notifications, markRead, markAllRead } = useNotifications(supabaseUser?.id);
  const unreadCount = notifications.filter(n => !n.read).length;

  const initials = profile?.full_name ? getInitials(profile.full_name) : '?';

  return (
    <>
      {/* Desktop Top Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 glass-strong hidden md:block">
        <div className="page-container">
          <div className="flex items-center justify-between" style={{ height: '80px' }}>
            {/* Logo */}
            <Link href="/feed" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center transition-transform group-hover:scale-110">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-lg font-bold tracking-tight">
                <span className="gradient-text">Study</span>
                <span className="text-text-primary">Sync</span>
              </span>
            </Link>

            {/* Desktop Nav Links */}
            <nav className="flex items-center" style={{ gap: '6px' }}>
              {NAV_ITEMS.filter((i) => !i.isCreate).map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 rounded-xl text-sm font-medium transition-all duration-200',
                      isActive
                        ? 'bg-brand-primary/15 text-brand-secondary'
                        : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                    )}
                    style={{ gap: '8px', padding: '10px 20px' }}
                  >
                    <Icon size={18} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center" style={{ gap: '16px' }}>
              <Link href="/create" className="btn-primary flex items-center gap-2 text-sm">
                <Plus size={16} />
                <span>Create Session</span>
              </Link>

              {/* Notifications */}
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="relative rounded-xl text-text-secondary hover:text-text-primary hover:bg-white/5 transition-all"
                style={{ padding: '10px' }}
                id="notifications-btn"
              >
                <Bell size={20} />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-brand-primary text-[10px] font-bold flex items-center justify-center text-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Avatar */}
              <Link
                href="/profile"
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white hover:ring-2 hover:ring-brand-primary/50 transition-all overflow-hidden"
                style={{ background: profile?.avatar_url ? undefined : 'linear-gradient(135deg, #6C5CE7, #A29BFE)' }}
              >
                {profile?.avatar_url
                  ? <img src={profile.avatar_url} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : initials
                }
              </Link>
            </div>
          </div>
        </div>

        {/* Notification Dropdown */}
        {showNotifications && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
            <div className="absolute right-4 w-96 glass rounded-2xl shadow-lg z-50 animate-fade-in-down overflow-hidden" style={{ top: '84px' }}>
              <div className="flex items-center justify-between border-b border-border-default" style={{ padding: '16px 20px' }}>
                <h3 className="font-semibold text-text-primary">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="flex items-center gap-1 text-xs text-brand-secondary hover:text-brand-primary transition-colors"
                  >
                    <CheckCheck size={13} /> Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center text-center" style={{ padding: '40px 20px' }}>
                    <Bell size={24} className="text-text-tertiary" style={{ marginBottom: '10px' }} />
                    <p className="text-sm text-text-secondary">Nothing here yet.</p>
                    <p className="text-xs text-text-tertiary" style={{ marginTop: '4px' }}>
                      You&apos;ll get notified when someone joins your session or sends a request.
                    </p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div
                      key={notif.id}
                      onClick={() => markRead(notif.id)}
                      className={cn(
                        'border-b border-border-subtle hover:bg-white/5 transition-colors cursor-pointer',
                        !notif.read && 'bg-brand-primary/5'
                      )}
                      style={{ padding: '14px 20px' }}
                    >
                      <div className="flex items-start gap-3">
                        <div className={cn('flex-shrink-0 w-2 h-2 rounded-full mt-2', notif.read ? 'bg-transparent' : 'bg-brand-primary')} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-text-primary">{notif.title}</p>
                          <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>{notif.body}</p>
                          <p className="text-[10px] text-text-tertiary" style={{ marginTop: '6px' }}>
                            {new Date(notif.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                        {notif.read && <Check size={12} className="text-text-tertiary flex-shrink-0 mt-1" />}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </header>

      {/* Mobile Bottom Navbar */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass-strong md:hidden safe-area-bottom">
        <div className="flex items-center justify-around px-2" style={{ height: '68px' }}>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            if (item.isCreate) {
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="relative -mt-5"
                  id="mobile-create-btn"
                >
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center shadow-glow transition-transform hover:scale-110 active:scale-95">
                    <Plus size={22} className="text-white" />
                  </div>
                </Link>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex flex-col items-center gap-1 px-3 py-1 rounded-xl transition-all duration-200',
                  isActive ? 'text-brand-secondary' : 'text-text-secondary'
                )}
              >
                <Icon size={20} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
