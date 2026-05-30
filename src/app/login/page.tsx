'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { Eye, EyeOff, Loader2, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    setError('');

    const { error: loginError } = await supabase.auth.signInWithPassword({ email, password });
    if (loginError) {
      setError(loginError.message === 'Invalid login credentials'
        ? 'Wrong email or password. Check your details and try again.'
        : loginError.message
      );
      setLoading(false);
    } else {
      router.push('/feed');
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '13px 16px', borderRadius: '8px', fontSize: '15px',
    backgroundColor: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
    outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
    fontFamily: "'Inter', system-ui, sans-serif",
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      backgroundColor: '#0A0A0F', fontFamily: "'Inter', system-ui, sans-serif",
      padding: '40px 24px',
    }}>
      <div style={{ width: '100%', maxWidth: '400px' }}>

        {/* Logo */}
        <div style={{ marginBottom: '40px', textAlign: 'center' }}>
          <span style={{ fontSize: '20px', fontWeight: 700, color: '#F5F5F7' }}>StudySync</span>
        </div>

        {/* Heading */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#F5F5F7', marginBottom: '8px' }}>
            Log in to your account
          </h1>
          <p style={{ fontSize: '14px', color: '#8B8B9E', lineHeight: 1.6 }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" style={{ color: '#6C5CE7', textDecoration: 'none', fontWeight: 500 }}>
              Sign up free
            </Link>
          </p>
        </div>

        {/* Google button */}
        <button
          onClick={handleGoogle}
          disabled={loading}
          style={{
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
            padding: '13px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
            backgroundColor: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
            cursor: 'pointer', marginBottom: '24px',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
          </svg>
          Continue with Google
        </button>

        {/* Divider */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#1E1E30' }} />
          <span style={{ fontSize: '12px', color: '#5A5A70', fontWeight: 500 }}>or log in with email</span>
          <div style={{ flex: 1, height: '1px', backgroundColor: '#1E1E30' }} />
        </div>

        {/* Error */}
        {error && (
          <div style={{
            padding: '12px 16px', borderRadius: '8px', marginBottom: '20px',
            backgroundColor: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.25)',
            fontSize: '14px', color: '#FF6B6B',
          }}>
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#C0C0D0', marginBottom: '8px' }}>
              Email address
            </label>
            <input
              type="email" value={email} onChange={e => setEmail(e.target.value)}
              placeholder="you@college.edu" autoFocus required
              style={inputStyle}
              onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
              onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label style={{ fontSize: '14px', fontWeight: 500, color: '#C0C0D0' }}>Password</label>
              <button
                type="button"
                style={{ background: 'none', border: 'none', fontSize: '13px', color: '#6C5CE7', cursor: 'pointer', padding: 0 }}
              >
                Forgot password?
              </button>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="Your password" required
                style={{ ...inputStyle, paddingRight: '44px' }}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
              <button
                type="button"
                onClick={() => setShowPassword(v => !v)}
                style={{
                  position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)',
                  background: 'none', border: 'none', cursor: 'pointer', color: '#5A5A70', padding: 0,
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={!email || !password || loading}
            style={{
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              padding: '13px 24px', borderRadius: '8px', fontSize: '15px', fontWeight: 600,
              backgroundColor: email && password && !loading ? '#6C5CE7' : '#1A1A2E',
              color: email && password && !loading ? 'white' : '#5A5A70',
              border: 'none', cursor: email && password && !loading ? 'pointer' : 'not-allowed',
              marginTop: '4px', transition: 'all 0.15s',
            }}
          >
            {loading
              ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Logging in...</>
              : <>Log in <ArrowRight size={16} /></>
            }
          </button>
        </form>

        <p style={{ fontSize: '13px', color: '#5A5A70', textAlign: 'center', marginTop: '28px', lineHeight: 1.6 }}>
          By logging in, you agree to our Terms and Privacy Policy.
        </p>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
