'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { type User as SupabaseUser } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/client';
import { type User } from '@/lib/types';

interface AuthContextType {
  supabaseUser: SupabaseUser | null;
  profile: User | null;
  loading: boolean;
  refreshProfile: () => Promise<void>;
  signOut: () => Promise<void>;
  setStatus: (s: 'active' | 'dnd' | 'invisible') => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  supabaseUser: null,
  profile: null,
  loading: true,
  refreshProfile: async () => {},
  signOut: async () => {},
  setStatus: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const [supabaseUser, setSupabaseUser] = useState<SupabaseUser | null>(null);
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();
  const router = useRouter();

  const fetchProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (data) setProfile(data as User);
  };

  const refreshProfile = async () => {
    if (supabaseUser) await fetchProfile(supabaseUser.id);
  };

  const pingLastSeen = async (userId: string) => {
    await supabase
      .from('profiles')
      .update({ last_seen: new Date().toISOString(), status: 'active' })
      .eq('id', userId)
      .eq('status', 'active'); // only ping if not manually set to dnd/invisible
  };

  const setStatus = async (s: 'active' | 'dnd' | 'invisible') => {
    if (!supabaseUser) return;
    await supabase.from('profiles').update({ status: s }).eq('id', supabaseUser.id);
    setProfile(prev => prev ? { ...prev, status: s } : prev);
  };

  const signOut = async () => {
    if (supabaseUser) {
      await supabase.from('profiles')
        .update({ status: 'invisible', last_seen: new Date().toISOString() })
        .eq('id', supabaseUser.id);
    }
    await supabase.auth.signOut();
    setSupabaseUser(null);
    setProfile(null);
    router.push('/');
  };

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => {
      setSupabaseUser(user);
      if (user) {
        fetchProfile(user.id);
        pingLastSeen(user.id);
      }
      setLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        const user = session?.user ?? null;
        setSupabaseUser(user);
        if (user) {
          await fetchProfile(user.id);
          await pingLastSeen(user.id);
        } else {
          setProfile(null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Heartbeat: update last_seen every 2 minutes while tab is open
  useEffect(() => {
    if (!supabaseUser) return;
    const interval = setInterval(() => pingLastSeen(supabaseUser.id), 2 * 60 * 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supabaseUser]);

  return (
    <AuthContext.Provider value={{ supabaseUser, profile, loading, refreshProfile, signOut, setStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

