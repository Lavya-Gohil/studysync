'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function useInterest(sessionId: string, userId?: string) {
  const [isInterested, setIsInterested] = useState(false);
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (!sessionId) return;

    const fetch = async () => {
      // Get total interest count
      const { count: total } = await supabase
        .from('session_interests')
        .select('*', { count: 'exact', head: true })
        .eq('session_id', sessionId);

      setCount(total ?? 0);

      // Check if current user is interested
      if (userId) {
        const { data } = await supabase
          .from('session_interests')
          .select('id')
          .eq('session_id', sessionId)
          .eq('user_id', userId)
          .single();
        setIsInterested(!!data);
      }
    };

    fetch();
  }, [sessionId, userId]);

  const toggleInterest = async () => {
    if (!userId) return;
    setLoading(true);

    if (isInterested) {
      await supabase
        .from('session_interests')
        .delete()
        .eq('session_id', sessionId)
        .eq('user_id', userId);
      setIsInterested(false);
      setCount((c) => Math.max(0, c - 1));
    } else {
      await supabase
        .from('session_interests')
        .insert({ session_id: sessionId, user_id: userId });
      setIsInterested(true);
      setCount((c) => c + 1);
    }

    setLoading(false);
  };

  return { isInterested, count, loading, toggleInterest };
}
