'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type User } from '@/lib/types';

/**
 * useActiveUsers — returns users who are:
 * - status = 'active'
 * - last_seen within the past 30 minutes
 * - same country + state_region as the current profile
 * - NOT invisible
 *
 * Updates in real-time via Supabase subscription on profiles table.
 */
export function useActiveUsers(country?: string, stateRegion?: string) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetch = async () => {
    const thirtyMinsAgo = new Date(Date.now() - 30 * 60 * 1000).toISOString();

    let query = supabase
      .from('profiles')
      .select('*')
      .eq('status', 'active')
      .eq('onboarding_complete', true)
      .gte('last_seen', thirtyMinsAgo)
      .order('last_seen', { ascending: false })
      .limit(20);

    if (country) query = query.eq('country', country);
    if (stateRegion) query = query.eq('state_region', stateRegion);

    const { data } = await query;
    setUsers((data ?? []) as User[]);
    setLoading(false);
  };

  useEffect(() => {
    fetch();
    const channel = supabase
      .channel('active-users')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'profiles' }, fetch)
      .subscribe();
    return () => { supabase.removeChannel(channel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [country, stateRegion]);

  return { users, loading };
}

/**
 * useNotifications — fetches notifications for the current user from Supabase.
 */
export function useNotifications(userId?: string) {
  const [notifications, setNotifications] = useState<Array<{
    id: string; title: string; body: string; read: boolean; created_at: string; type: string;
  }>>([]);
  const supabase = createClient();

  const fetch = async () => {
    if (!userId) return;
    const { data } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(30);
    setNotifications(data ?? []);
  };

  useEffect(() => {
    fetch();
    if (!userId) return;
    const channel = supabase
      .channel(`notifications-${userId}`)
      .on('postgres_changes',
        { event: '*', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` },
        fetch
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const markRead = async (id: string) => {
    await supabase.from('notifications').update({ read: true }).eq('id', id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const markAllRead = async () => {
    if (!userId) return;
    await supabase.from('notifications').update({ read: true }).eq('user_id', userId);
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return { notifications, markRead, markAllRead };
}
