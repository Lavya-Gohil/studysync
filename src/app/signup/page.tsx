'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/context/AuthContext';
import { COUNTRIES, STATES_BY_COUNTRY } from '@/lib/location-data';
import {
  ArrowLeft, ArrowRight, Check, Loader2, Upload, Eye, EyeOff, X
} from 'lucide-react';

const SUBJECT_OPTIONS = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology',
  'Computer Science', 'Data Structures', 'Machine Learning', 'Web Development',
  'Marketing', 'Finance', 'Economics', 'Accounting', 'CA Foundation',
  'Psychology', 'Law', 'Medicine', 'Design', 'Civil Engineering',
  'Mechanical Engineering', 'Electronics', 'GATE Prep', 'UPSC Prep', 'Other',
];

const TOTAL_STEPS = 5;
const STEP_LABELS = ['Account', 'Personal', 'Location', 'Education', 'Verification'];

function StepIndicator({ current }: { current: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '0', marginBottom: '40px' }}>
      {STEP_LABELS.map((label, i) => {
        const num = i + 1;
        const done = num < current;
        const active = num === current;
        return (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: num < TOTAL_STEPS ? 1 : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '32px', height: '32px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: 600,
                backgroundColor: done ? '#6C5CE7' : active ? '#6C5CE7' : '#1A1A2E',
                color: done || active ? 'white' : '#5A5A70',
                border: done || active ? 'none' : '1px solid #2A2A3E',
                transition: 'all 0.2s',
              }}>
                {done ? <Check size={14} /> : num}
              </div>
              <span style={{
                fontSize: '11px', fontWeight: 500,
                color: active ? '#F5F5F7' : done ? '#8B8B9E' : '#5A5A70',
                whiteSpace: 'nowrap',
              }}>
                {label}
              </span>
            </div>
            {num < TOTAL_STEPS && (
              <div style={{
                flex: 1, height: '1px', marginBottom: '18px',
                backgroundColor: done ? '#6C5CE7' : '#2A2A3E',
                transition: 'background-color 0.2s',
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
}

function FieldLabel({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label style={{ display: 'block', fontSize: '14px', fontWeight: 500, color: '#C0C0D0', marginBottom: '8px' }}>
      {children}{required && <span style={{ color: '#6C5CE7', marginLeft: '3px' }}>*</span>}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  width: '100%', padding: '12px 16px', borderRadius: '8px', fontSize: '15px',
  backgroundColor: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
  outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s',
  fontFamily: "'Inter', system-ui, sans-serif",
};

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState(false);
  const router = useRouter();
  const supabase = createClient();
  const { supabaseUser, refreshProfile } = useAuth();

  // Step 1 — Account
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleUser, setIsGoogleUser] = useState(false);

  // Step 2 — Personal
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');

  // Step 3 — Location
  const [country, setCountry] = useState('');
  const [stateRegion, setStateRegion] = useState('');

  // Step 4 — Education
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');
  const [subjects, setSubjects] = useState<string[]>([]);

  // Step 5 — Verification
  const [studentIdFile, setStudentIdFile] = useState<File | null>(null);
  const [studentIdPreview, setStudentIdPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  // Pre-fill email if user came from Google OAuth
  useEffect(() => {
    if (supabaseUser) {
      const googleEmail = supabaseUser.email ?? '';
      setEmail(googleEmail);
      // Check if authenticated via Google (no password provider)
      const isGoogle = supabaseUser.app_metadata?.provider === 'google' ||
        supabaseUser.identities?.some(id => id.provider === 'google');
      setIsGoogleUser(!!isGoogle);
      // Pre-fill name from Google profile if available
      const googleName = supabaseUser.user_metadata?.full_name ?? supabaseUser.user_metadata?.name ?? '';
      if (googleName) setFullName(googleName);
    }
  }, [supabaseUser]);

  const availableStates = country ? (STATES_BY_COUNTRY[country] ?? []) : [];

  const toggleSubject = (s: string) => {
    setSubjects(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        if (isGoogleUser) return true; // Already authenticated via Google
        return email.trim() && password.length >= 8 && password === confirmPassword;
      case 2:
        return fullName.trim() && dob;
      case 3:
        return country && stateRegion;
      case 4:
        return college.trim() && course.trim() && year && subjects.length >= 1;
      case 5:
        return true; // Verification is optional
      default:
        return false;
    }
  };

  const handleNext = async () => {
    setError('');

    // Step 1: Create account if not Google user
    if (step === 1 && !isGoogleUser) {
      setLoading(true);
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
        },
      });
      if (signUpError) {
        setError(signUpError.message);
        setLoading(false);
        return;
      }
      setLoading(false);
    }

    if (step < TOTAL_STEPS) {
      setStep(s => s + 1);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError('File must be under 5 MB.');
      return;
    }
    setStudentIdFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setStudentIdPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleComplete = async () => {
    setLoading(true);
    setError('');

    // Get the current user (either Google or newly created)
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError('Session expired. Please go back and try again.');
      setLoading(false);
      return;
    }

    let studentIdUrl: string | null = null;

    // Upload student ID if provided
    if (studentIdFile) {
      const ext = studentIdFile.name.split('.').pop();
      const path = `${user.id}/student-id.${ext}`;
      const { error: uploadError } = await supabase.storage
        .from('student-verification')
        .upload(path, studentIdFile, { upsert: true });

      if (!uploadError) {
        const { data: urlData } = supabase.storage
          .from('student-verification')
          .getPublicUrl(path);
        studentIdUrl = urlData.publicUrl;
      }
    }

    // Save full profile
    const { error: saveError } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        dob: dob || null,
        country,
        state_region: stateRegion,
        college,
        course,
        year_of_study: parseInt(year) || null,
        subjects,
        student_id_url: studentIdUrl,
        verification_status: studentIdFile ? 'pending' : 'none',
        onboarding_complete: true,
      })
      .eq('id', user.id);

    if (saveError) {
      setError(saveError.message);
      setLoading(false);
      return;
    }

    await refreshProfile();
    setCompleted(true);
    setTimeout(() => router.push('/feed'), 2000);
  };

  if (completed) {
    return (
      <div style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: '#0A0A0F', fontFamily: "'Inter', system-ui, sans-serif",
      }}>
        <div style={{ textAlign: 'center', padding: '40px 24px' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            backgroundColor: 'rgba(0,184,148,0.12)', border: '1px solid rgba(0,184,148,0.25)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 24px',
          }}>
            <Check size={28} color="#00B894" />
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: 700, color: '#F5F5F7', marginBottom: '8px' }}>
            You&apos;re all set, {fullName.split(' ')[0]}!
          </h1>
          <p style={{ fontSize: '15px', color: '#8B8B9E', lineHeight: 1.6 }}>
            Taking you to your feed...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh', backgroundColor: '#0A0A0F',
      fontFamily: "'Inter', system-ui, sans-serif",
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      padding: '40px 24px 80px',
    }}>
      {/* Top nav */}
      <div style={{ width: '100%', maxWidth: '520px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '48px' }}>
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#F5F5F7' }}>StudySync</span>
        <Link href="/login" style={{ fontSize: '14px', color: '#5A5A70', textDecoration: 'none' }}>
          Already have an account? Log in
        </Link>
      </div>

      <div style={{ width: '100%', maxWidth: '520px' }}>
        <StepIndicator current={step} />

        {/* Section heading */}
        <div style={{ marginBottom: '32px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: '#F5F5F7', marginBottom: '6px' }}>
            {step === 1 && (isGoogleUser ? 'Welcome! Confirm your account' : 'Create your account')}
            {step === 2 && 'Tell us about yourself'}
            {step === 3 && 'Where are you studying?'}
            {step === 4 && 'Your education'}
            {step === 5 && 'Verify your student status'}
          </h1>
          <p style={{ fontSize: '14px', color: '#8B8B9E', lineHeight: 1.6 }}>
            {step === 1 && (isGoogleUser ? 'Your Google account is connected. Click Next to continue.' : 'Use your college email and set a password.')}
            {step === 2 && 'Your name and date of birth.'}
            {step === 3 && 'We use this to show you sessions in your area only.'}
            {step === 4 && 'Pick at least one subject so we can match you with the right sessions.'}
            {step === 5 && 'Upload a photo of your college ID or fee receipt. Optional, but verified users get priority matching.'}
          </p>
        </div>

        {/* Error banner */}
        {error && (
          <div style={{
            padding: '12px 16px', borderRadius: '8px', marginBottom: '24px',
            backgroundColor: 'rgba(255,107,107,0.1)', border: '1px solid rgba(255,107,107,0.25)',
            fontSize: '14px', color: '#FF6B6B',
          }}>
            {error}
          </div>
        )}

        {/* ── STEP 1: Account ── */}
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {isGoogleUser ? (
              <div style={{ padding: '16px', borderRadius: '8px', backgroundColor: '#12121A', border: '1px solid #2A2A3E' }}>
                <p style={{ fontSize: '13px', color: '#8B8B9E', marginBottom: '4px' }}>Signed in with Google as</p>
                <p style={{ fontSize: '15px', fontWeight: 600, color: '#F5F5F7' }}>{email}</p>
              </div>
            ) : (
              <>
                <div>
                  <FieldLabel required>Email address</FieldLabel>
                  <input
                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="you@college.edu" autoFocus
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
                  />
                </div>

                {/* Password */}
                <div>
                  <FieldLabel required>Password</FieldLabel>
                  <div style={{ position: 'relative' }}>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password} onChange={e => setPassword(e.target.value)}
                      placeholder="At least 8 characters"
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
                  {password && password.length < 8 && (
                    <p style={{ fontSize: '12px', color: '#FF6B6B', marginTop: '6px' }}>Password must be at least 8 characters</p>
                  )}
                </div>

                <div>
                  <FieldLabel required>Confirm password</FieldLabel>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat your password"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
                  />
                  {confirmPassword && password !== confirmPassword && (
                    <p style={{ fontSize: '12px', color: '#FF6B6B', marginTop: '6px' }}>Passwords do not match</p>
                  )}
                </div>

                <div style={{ borderTop: '1px solid #1E1E30', paddingTop: '20px' }}>
                  <p style={{ fontSize: '13px', color: '#5A5A70', marginBottom: '12px', textAlign: 'center' }}>or</p>
                  <button
                    onClick={async () => {
                      setLoading(true);
                      await supabase.auth.signInWithOAuth({
                        provider: 'google',
                        options: { redirectTo: `${window.location.origin}/auth/callback` },
                      });
                    }}
                    style={{
                      width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                      padding: '12px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
                      backgroundColor: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
                      cursor: 'pointer',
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
                </div>
              </>
            )}
          </div>
        )}

        {/* ── STEP 2: Personal ── */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <FieldLabel required>Full name</FieldLabel>
              <input
                type="text" value={fullName} onChange={e => setFullName(e.target.value)}
                placeholder="Arjun Sharma" autoFocus
                style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
            </div>
            <div>
              <FieldLabel required>Date of birth</FieldLabel>
              <input
                type="date" value={dob} onChange={e => setDob(e.target.value)}
                max={new Date(Date.now() - 14 * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]}
                style={{ ...inputStyle, colorScheme: 'dark' }}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
              <p style={{ fontSize: '12px', color: '#5A5A70', marginTop: '6px' }}>
                Used only to verify you are at least 14 years old. Not shown publicly.
              </p>
            </div>
          </div>
        )}

        {/* ── STEP 3: Location ── */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              padding: '14px 16px', borderRadius: '8px',
              backgroundColor: 'rgba(108,92,231,0.08)', border: '1px solid rgba(108,92,231,0.2)',
              fontSize: '13px', color: '#A29BFE', lineHeight: 1.6,
            }}>
              You will only see study sessions from people in the same country and state/region as you. This keeps sessions relevant and local.
            </div>
            <div>
              <FieldLabel required>Country</FieldLabel>
              <select
                value={country}
                onChange={e => { setCountry(e.target.value); setStateRegion(''); }}
                style={{ ...inputStyle, cursor: 'pointer' }}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              >
                <option value="">Select your country</option>
                {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            {country && (
              <div>
                <FieldLabel required>State / Region</FieldLabel>
                <select
                  value={stateRegion}
                  onChange={e => setStateRegion(e.target.value)}
                  style={{ ...inputStyle, cursor: 'pointer' }}
                  onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                  onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
                >
                  <option value="">Select your state / region</option>
                  {availableStates.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            )}
          </div>
        )}

        {/* ── STEP 4: Education ── */}
        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <FieldLabel required>College / University</FieldLabel>
              <input
                type="text" value={college} onChange={e => setCollege(e.target.value)}
                placeholder="IIT Bombay" autoFocus
                style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
            </div>
            <div>
              <FieldLabel required>Course / Major</FieldLabel>
              <input
                type="text" value={course} onChange={e => setCourse(e.target.value)}
                placeholder="B.Tech Computer Science"
                style={inputStyle}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              />
            </div>
            <div>
              <FieldLabel required>Year of study</FieldLabel>
              <select
                value={year} onChange={e => setYear(e.target.value)}
                style={{ ...inputStyle, cursor: 'pointer' }}
                onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')}
              >
                <option value="">Select year</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
                <option value="5">5th Year</option>
                <option value="6">Postgraduate</option>
                <option value="7">PhD</option>
                <option value="8">Other</option>
              </select>
            </div>
            <div>
              <FieldLabel required>Subjects you study</FieldLabel>
              <p style={{ fontSize: '13px', color: '#5A5A70', marginBottom: '12px' }}>
                Pick at least one. People with matching subjects will be suggested to you.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {SUBJECT_OPTIONS.map(subject => {
                  const selected = subjects.includes(subject);
                  return (
                    <button
                      key={subject}
                      type="button"
                      onClick={() => toggleSubject(subject)}
                      style={{
                        padding: '7px 14px', borderRadius: '100px', fontSize: '13px', fontWeight: 500,
                        cursor: 'pointer', border: 'none',
                        backgroundColor: selected ? 'rgba(108,92,231,0.2)' : '#1A1A2E',
                        color: selected ? '#A29BFE' : '#8B8B9E',
                        outline: selected ? '1px solid rgba(108,92,231,0.4)' : '1px solid #2A2A3E',
                        display: 'flex', alignItems: 'center', gap: '6px',
                        transition: 'all 0.15s',
                      }}
                    >
                      {subject}
                      {selected && <X size={12} />}
                    </button>
                  );
                })}
              </div>
              {subjects.length > 0 && (
                <p style={{ fontSize: '12px', color: '#6C5CE7', marginTop: '12px' }}>
                  {subjects.length} subject{subjects.length !== 1 ? 's' : ''} selected
                </p>
              )}
            </div>
          </div>
        )}

        {/* ── STEP 5: Verification ── */}
        {step === 5 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div style={{
              padding: '14px 16px', borderRadius: '8px',
              backgroundColor: '#12121A', border: '1px solid #2A2A3E',
              fontSize: '13px', color: '#8B8B9E', lineHeight: 1.7,
            }}>
              Upload a photo of your <strong style={{ color: '#C0C0D0' }}>college ID card, enrollment letter, or fee receipt</strong>.
              We review it manually and mark your profile as Verified. This is optional — you can skip and upload later.
            </div>

            {studentIdPreview ? (
              <div style={{ position: 'relative' }}>
                <img
                  src={studentIdPreview} alt="Student ID preview"
                  style={{ width: '100%', borderRadius: '8px', border: '1px solid #2A2A3E', maxHeight: '240px', objectFit: 'cover' }}
                />
                <button
                  onClick={() => { setStudentIdFile(null); setStudentIdPreview(null); }}
                  style={{
                    position: 'absolute', top: '10px', right: '10px',
                    width: '28px', height: '28px', borderRadius: '50%',
                    backgroundColor: 'rgba(0,0,0,0.7)', border: 'none',
                    cursor: 'pointer', color: 'white',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileRef.current?.click()}
                style={{
                  width: '100%', padding: '32px', borderRadius: '8px',
                  border: '2px dashed #2A2A3E', backgroundColor: '#0D0D14',
                  cursor: 'pointer', display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '10px', color: '#5A5A70',
                  transition: 'border-color 0.15s, color 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#6C5CE7'; e.currentTarget.style.color = '#A29BFE'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#2A2A3E'; e.currentTarget.style.color = '#5A5A70'; }}
              >
                <Upload size={24} />
                <span style={{ fontSize: '14px', fontWeight: 500 }}>Click to upload student ID</span>
                <span style={{ fontSize: '12px' }}>JPG, PNG or PDF · Max 5 MB</span>
              </button>
            )}

            <input ref={fileRef} type="file" accept="image/*,.pdf" onChange={handleFileSelect} style={{ display: 'none' }} />

            <p style={{ fontSize: '13px', color: '#5A5A70', lineHeight: 1.6 }}>
              Your ID is stored privately and only used for verification. It is never shown to other users.
            </p>
          </div>
        )}

        {/* Navigation */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginTop: '40px', paddingTop: '24px', borderTop: '1px solid #1E1E30',
        }}>
          {step > 1 ? (
            <button
              onClick={() => { setStep(s => s - 1); setError(''); }}
              style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '10px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
                backgroundColor: 'transparent', border: '1px solid #2A2A3E', color: '#8B8B9E',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < TOTAL_STEPS ? (
            <button
              onClick={handleNext}
              disabled={!canProceed() || loading}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '11px 24px', borderRadius: '8px', fontSize: '15px', fontWeight: 600,
                backgroundColor: canProceed() && !loading ? '#6C5CE7' : '#1A1A2E',
                color: canProceed() && !loading ? 'white' : '#5A5A70',
                border: 'none', cursor: canProceed() && !loading ? 'pointer' : 'not-allowed',
                transition: 'all 0.15s',
              }}
            >
              {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Creating account...</> : <>Next <ArrowRight size={16} /></>}
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
              <button
                onClick={handleComplete}
                disabled={loading}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '11px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: 600,
                  backgroundColor: '#6C5CE7', color: 'white',
                  border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                  opacity: loading ? 0.7 : 1,
                }}
              >
                {loading ? <><Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /> Saving...</> : <><Check size={16} /> Complete signup</>}
              </button>
              {!studentIdFile && (
                <button
                  onClick={handleComplete}
                  disabled={loading}
                  style={{
                    background: 'none', border: 'none', fontSize: '13px', color: '#5A5A70',
                    cursor: 'pointer', textDecoration: 'underline',
                  }}
                >
                  Skip verification for now
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
