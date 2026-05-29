'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Zap, Mail, ArrowLeft, CheckCircle2, Loader2, ShieldCheck, ArrowRight, Users, Timer, Globe } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

type AuthStep = 'choose' | 'email' | 'otp' | 'done';

export default function LoginPage() {
  const [step, setStep] = useState<AuthStep>('choose');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const otpRefs = useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    if (step === 'done') {
      setTimeout(() => router.push('/feed'), 2000);
    }
  }, [step, router]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setErrorMsg('');
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) { setErrorMsg(error.message); setLoading(false); }
  };

  const handleSendOtp = async () => {
    if (!email) return;
    setLoading(true);
    setErrorMsg('');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: true, emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    if (error) setErrorMsg(error.message);
    else setStep('otp');
    setLoading(false);
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) otpRefs.current[index + 1]?.focus();
  };

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) otpRefs.current[index - 1]?.focus();
  };

  const handleVerify = async () => {
    const token = otp.join('');
    if (token.length < 6) return;
    setLoading(true);
    setErrorMsg('');
    const { error } = await supabase.auth.verifyOtp({ email, token, type: 'email' });
    if (error) setErrorMsg(error.message);
    else setStep('done');
    setLoading(false);
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', backgroundColor: '#0A0A0F',
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>

      {/* ===== LEFT PANEL — Brand ===== */}
      <div style={{
        display: 'none',
        flex: '1', padding: '60px', flexDirection: 'column', justifyContent: 'space-between',
        background: 'linear-gradient(135deg, #0D0B1F 0%, #0A0A0F 100%)',
        borderRight: '1px solid #1E1E30', position: 'relative', overflow: 'hidden',
      }} className="login-left-panel">
        {/* Glow */}
        <div style={{
          position: 'absolute', width: '400px', height: '400px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,92,231,0.2) 0%, transparent 70%)',
          top: '-100px', right: '-100px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: '300px', height: '300px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,210,255,0.12) 0%, transparent 70%)',
          bottom: '-50px', left: '-50px', pointerEvents: 'none',
        }} />

        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', position: 'relative' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={20} color="white" />
          </div>
          <span style={{ fontSize: '20px', fontWeight: 700, color: '#F5F5F7' }}>StudySync</span>
        </div>

        {/* Main text */}
        <div style={{ position: 'relative' }}>
          <h2 style={{ fontSize: '40px', fontWeight: 800, lineHeight: 1.15, color: '#F5F5F7', marginBottom: '20px' }}>
            Your study squad<br />
            <span style={{ background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              is waiting.
            </span>
          </h2>
          <p style={{ fontSize: '16px', color: '#8B8B9E', lineHeight: 1.7 }}>
            Join thousands of students already studying together in Mumbai.
          </p>

          {/* Mini stats */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '40px' }}>
            {[
              { icon: Users, label: '2,000+ students', color: '#6C5CE7' },
              { icon: Globe, label: '500+ sessions this week', color: '#00D2FF' },
              { icon: Timer, label: 'Avg 3.5 hours/session', color: '#00B894' },
            ].map((item) => (
              <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  width: '36px', height: '36px', borderRadius: '10px',
                  background: `${item.color}18`, border: `1px solid ${item.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                }}>
                  <item.icon size={16} color={item.color} />
                </div>
                <span style={{ fontSize: '14px', color: '#C0C0D0', fontWeight: 500 }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Back link */}
        <Link href="/" style={{
          display: 'inline-flex', alignItems: 'center', gap: '6px',
          fontSize: '13px', color: '#5A5A70', textDecoration: 'none',
          transition: 'color 0.2s', position: 'relative',
        }}
          onMouseEnter={(e) => (e.currentTarget.style.color = '#8B8B9E')}
          onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A70')}
        >
          <ArrowLeft size={14} /> Back to home
        </Link>
      </div>

      {/* ===== RIGHT PANEL — Auth form ===== */}
      <div style={{
        flex: '1', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '40px 24px', position: 'relative',
      }}>
        {/* Background blob */}
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,92,231,0.08) 0%, transparent 70%)',
          top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
        }} />

        <div style={{ width: '100%', maxWidth: '440px', position: 'relative' }}>

          {/* Back to home — mobile */}
          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            fontSize: '13px', color: '#5A5A70', textDecoration: 'none',
            marginBottom: '40px', transition: 'color 0.2s',
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#8B8B9E')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A70')}
          >
            <ArrowLeft size={14} /> Back to home
          </Link>

          {/* Logo + Title */}
          {step !== 'done' && (
            <div style={{ marginBottom: '40px' }}>
              <div style={{
                width: '52px', height: '52px', borderRadius: '16px',
                background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '24px',
                boxShadow: '0 0 30px rgba(108,92,231,0.35)',
              }}>
                <Zap size={26} color="white" />
              </div>
              <h1 style={{ fontSize: '28px', fontWeight: 800, color: '#F5F5F7', marginBottom: '8px', lineHeight: 1.2 }}>
                {step === 'choose' && 'Welcome back 👋'}
                {step === 'email' && 'Enter your email'}
                {step === 'otp' && 'Check your inbox'}
              </h1>
              <p style={{ fontSize: '15px', color: '#8B8B9E', lineHeight: 1.6 }}>
                {step === 'choose' && 'Sign in or create your free account'}
                {step === 'email' && "We'll send you a one-time code"}
                {step === 'otp' && `We sent a 6-digit code to ${email}`}
              </p>
            </div>
          )}

          {/* Error */}
          {errorMsg && (
            <div style={{
              padding: '14px 18px', borderRadius: '12px',
              background: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.25)',
              color: '#FF6B6B', fontSize: '14px', marginBottom: '24px',
            }}>
              {errorMsg}
            </div>
          )}

          {/* ===== CHOOSE METHOD ===== */}
          {step === 'choose' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Google */}
              <button onClick={handleGoogleLogin} disabled={loading} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                padding: '16px 24px', borderRadius: '14px', fontSize: '15px', fontWeight: 600,
                background: '#18181F', border: '1px solid #2A2A3E', color: '#F5F5F7',
                cursor: loading ? 'not-allowed' : 'pointer', width: '100%',
                transition: 'border-color 0.2s, background 0.2s',
              }}
                onMouseEnter={(e) => { if (!loading) { e.currentTarget.style.borderColor = '#3A3A50'; e.currentTarget.style.background = '#1E1E2A'; }}}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A3E'; e.currentTarget.style.background = '#18181F'; }}
              >
                {loading ? <Loader2 size={20} style={{ animation: 'spin 1s linear infinite' }} /> : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                    </svg>
                    Continue with Google
                  </>
                )}
              </button>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ flex: 1, height: '1px', background: '#1E1E30' }} />
                <span style={{ fontSize: '12px', color: '#5A5A70', fontWeight: 500, letterSpacing: '1px' }}>OR</span>
                <div style={{ flex: 1, height: '1px', background: '#1E1E30' }} />
              </div>

              {/* Email */}
              <button onClick={() => setStep('email')} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                padding: '16px 24px', borderRadius: '14px', fontSize: '15px', fontWeight: 600,
                background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', color: 'white',
                cursor: 'pointer', width: '100%', border: 'none',
                boxShadow: '0 0 30px rgba(108,92,231,0.3)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(108,92,231,0.45)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(108,92,231,0.3)'; }}
              >
                <Mail size={20} /> Continue with Email
              </button>

              <p style={{ fontSize: '13px', color: '#5A5A70', textAlign: 'center', marginTop: '8px', lineHeight: 1.6 }}>
                By continuing, you agree to our{' '}
                <span style={{ color: '#A29BFE', cursor: 'pointer' }}>Terms</span> and{' '}
                <span style={{ color: '#A29BFE', cursor: 'pointer' }}>Privacy Policy</span>
              </p>
            </div>
          )}

          {/* ===== EMAIL INPUT ===== */}
          {step === 'email' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                autoFocus
                onKeyDown={(e) => e.key === 'Enter' && handleSendOtp()}
                style={{
                  padding: '16px 20px', borderRadius: '14px', fontSize: '15px',
                  background: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
                  outline: 'none', width: '100%', boxSizing: 'border-box',
                  transition: 'border-color 0.2s',
                }}
                onFocus={(e) => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={(e) => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
              <button onClick={handleSendOtp} disabled={!email || loading} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                padding: '16px', borderRadius: '14px', fontSize: '15px', fontWeight: 600,
                background: !email || loading ? '#1A1A2E' : 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
                color: !email || loading ? '#5A5A70' : 'white',
                border: 'none', cursor: !email || loading ? 'not-allowed' : 'pointer', width: '100%',
                transition: 'all 0.2s',
              }}>
                {loading ? <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Sending...</> : <><ShieldCheck size={18} /> Send Code <ArrowRight size={16} /></>}
              </button>
              <button onClick={() => { setStep('choose'); setErrorMsg(''); }} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '6px',
                fontSize: '14px', color: '#5A5A70', padding: '0',
                transition: 'color 0.2s',
              }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#8B8B9E')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A70')}
              >
                <ArrowLeft size={14} /> Back
              </button>
            </div>
          )}

          {/* ===== OTP INPUT ===== */}
          {step === 'otp' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                {otp.map((digit, i) => (
                  <input key={i}
                    ref={(el) => { otpRefs.current[i] = el; }}
                    type="text" inputMode="numeric" maxLength={1} value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value.replace(/\D/, ''))}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    autoFocus={i === 0}
                    style={{
                      width: '56px', height: '64px', borderRadius: '14px',
                      textAlign: 'center', fontSize: '24px', fontWeight: 700,
                      background: digit ? 'rgba(108,92,231,0.12)' : '#12121A',
                      border: digit ? '1.5px solid rgba(108,92,231,0.5)' : '1px solid #2A2A3E',
                      color: '#F5F5F7', outline: 'none', cursor: 'text',
                      transition: 'all 0.15s',
                    }}
                    onFocus={(e) => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={(e) => (e.currentTarget.style.borderColor = digit ? 'rgba(108,92,231,0.5)' : '#2A2A3E')}
                  />
                ))}
              </div>
              <button onClick={handleVerify} disabled={otp.some((d) => !d) || loading} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                padding: '16px', borderRadius: '14px', fontSize: '15px', fontWeight: 600,
                background: otp.some((d) => !d) || loading ? '#1A1A2E' : 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
                color: otp.some((d) => !d) || loading ? '#5A5A70' : 'white',
                border: 'none', cursor: otp.some((d) => !d) || loading ? 'not-allowed' : 'pointer', width: '100%',
                transition: 'all 0.2s',
              }}>
                {loading ? <><Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /> Verifying...</> : 'Verify & Enter →'}
              </button>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button onClick={() => { setStep('email'); setOtp(['','','','','','']); setErrorMsg(''); }} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '6px',
                  fontSize: '14px', color: '#5A5A70',
                }}>
                  <ArrowLeft size={14} /> Back
                </button>
                <button onClick={handleSendOtp} style={{
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontSize: '14px', color: '#A29BFE',
                }}>
                  Resend code
                </button>
              </div>
            </div>
          )}

          {/* ===== SUCCESS ===== */}
          {step === 'done' && (
            <div style={{ textAlign: 'center', padding: '20px 0' }}>
              <div style={{
                width: '80px', height: '80px', borderRadius: '50%', margin: '0 auto 24px',
                background: 'rgba(0,184,148,0.12)', border: '1px solid rgba(0,184,148,0.25)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <CheckCircle2 size={40} color="#00B894" />
              </div>
              <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#F5F5F7', marginBottom: '10px' }}>You&apos;re in! 🎉</h2>
              <p style={{ fontSize: '15px', color: '#8B8B9E' }}>Taking you to StudySync...</p>
            </div>
          )}
        </div>
      </div>

      {/* CSS for large screen split layout & spin animation */}
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @media (min-width: 900px) {
          .login-left-panel { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
