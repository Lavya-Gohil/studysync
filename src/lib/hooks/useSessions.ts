'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type StudySession, type SessionFilters } from '@/lib/types';

interface LocationFilter {
  country?: string;
  state_region?: string;
}

export function useSessions(filters?: SessionFilters, location?: LocationFilter) {
  const [sessions, setSessions] = useState<StudySession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  const fetchSessions = async () => {
    setLoading(true);
    setError(null);

    let query = supabase
      .from('sessions')
      .select(`
        *,
        host:profiles!sessions_host_id_fkey (
          id, full_name, college, course, avatar_url,
          verification_status, study_streak, completed_sessions, bio
        )
      `)
      .in('status', ['upcoming', 'active'])
      .order('created_at', { ascending: false });

    // Location-based filtering (mirrors the RLS policy but lets us show
    // a nice "no sessions in your area" message rather than an empty list)
    if (location?.country) {
      query = query.eq('country', location.country);
    }
    if (location?.state_region) {
      query = query.eq('state_region', location.state_region);
    }

    // Regular filters
    if (filters?.session_type && filters.session_type !== 'both') {
      query = query.eq('session_type', filters.session_type);
    }
    if (filters?.study_vibe) {
      query = query.eq('study_vibe', filters.study_vibe);
    }
    if (filters?.subject) {
      query = query.ilike('subject', `%${filters.subject}%`);
    }

    const { data, error: err } = await query;
    if (err) {
      setError(err.message);
    } else {
      setSessions((data ?? []) as StudySession[]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSessions();

    const channel = supabase
      .channel('sessions-feed')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'sessions' }, () => fetchSessions())
      .subscribe();

    return () => { supabase.removeChannel(channel); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(filters), JSON.stringify(location)]);

  return { sessions, loading, error, refetch: fetchSessions };
}

export function useSession(id: string) {
  const [session, setSession] = useState<StudySession | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const supabase = createClient();

  useEffect(() => {
    const fetch = async () => {
      const { data, error: err } = await supabase
        .from('sessions')
        .select(`
          *,
          host:profiles!sessions_host_id_fkey (
            id, full_name, college, course, avatar_url,
            verification_status, study_streak, completed_sessions, bio
          )
        `)
        .eq('id', id)
        .single();

      if (err) setError(err.message);
      else setSession(data as StudySession);
      setLoading(false);
    };
    fetch();
  }, [id]);

  return { session, loading, error };
}
