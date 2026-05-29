'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { type Message } from '@/lib/types';

export function useMessages(sessionId: string) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!sessionId) return;

    // Fetch existing messages
    const fetchMessages = async () => {
      const { data } = await supabase
        .from('messages')
        .select(`
          *,
          user:profiles!messages_user_id_fkey (
            id, full_name, avatar_url
          )
        `)
        .eq('session_id', sessionId)
        .order('created_at', { ascending: true });

      setMessages((data ?? []) as Message[]);
      setLoading(false);
    };

    fetchMessages();

    // Real-time subscription for new messages
    const channel = supabase
      .channel(`messages-${sessionId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `session_id=eq.${sessionId}`,
        },
        async (payload) => {
          // Fetch the new message with user info
          const { data } = await supabase
            .from('messages')
            .select(`
              *,
              user:profiles!messages_user_id_fkey (
                id, full_name, avatar_url
              )
            `)
            .eq('id', payload.new.id)
            .single();

          if (data) setMessages((prev) => [...prev, data as Message]);
        }
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [sessionId]);

  const sendMessage = async (userId: string, content: string) => {
    if (!content.trim()) return;
    await supabase.from('messages').insert({
      session_id: sessionId,
      user_id: userId,
      content: content.trim(),
    });
  };

  return { messages, loading, sendMessage };
}
