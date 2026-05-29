'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { type SessionType, type StudyVibe, STUDY_VIBES } from '@/lib/types';
import { cn, getVibeClass } from '@/lib/utils';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/context/AuthContext';
import {
  MapPin,
  Globe,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Clock,
  Users,
  FileText,
  Sparkles,
  CheckCircle2,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';

export default function CreateSessionPage() {
  const [step, setStep] = useState(1);
  const [sessionType, setSessionType] = useState<SessionType | null>(null);
  const [subject, setSubject] = useState('');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [maxParticipants, setMaxParticipants] = useState(4);
  const [vibe, setVibe] = useState<StudyVibe | null>(null);
  const [description, setDescription] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const { supabaseUser } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  const totalSteps = 3;

  const canProceedStep1 = sessionType !== null;
  const canProceedStep2 = subject.trim() !== '' && (sessionType === 'online' || location.trim() !== '') && date && startTime && endTime;
  const canProceedStep3 = vibe !== null;

  const handleSubmit = async () => {
    if (!supabaseUser || !sessionType || !vibe) return;
    setSubmitting(true);
    setSubmitError('');

    const startISO = new Date(`${date}T${startTime}`).toISOString();
    const endISO = new Date(`${date}T${endTime}`).toISOString();

    const { data, error } = await supabase
      .from('sessions')
      .insert({
        host_id: supabaseUser.id,
        subject,
        session_type: sessionType,
        location_name: sessionType === 'in-person' ? location : null,
        start_time: startISO,
        end_time: endISO,
        max_participants: maxParticipants,
        current_participants: 1,
        study_vibe: vibe,
        description: description || null,
        status: 'upcoming',
      })
      .select()
      .single();

    if (error) {
      setSubmitError(error.message);
      setSubmitting(false);
    } else {
      setIsSubmitted(true);
      setTimeout(() => router.push(`/session/${data.id}`), 2000);
    }
  };


  if (isSubmitted) {
    return (
      <div className="page-container" style={{ paddingTop: '48px', paddingBottom: '60px' }}>
        <div className="max-w-lg mx-auto text-center animate-scale-in">
          <div className="w-20 h-20 rounded-full bg-success/15 border border-success/30 flex items-center justify-center mx-auto" style={{ marginBottom: '28px' }}>
            <CheckCircle2 size={40} className="text-success" />
          </div>
          <h1 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '12px' }} className="text-text-primary">
            Session Created! 🎉
          </h1>
          <p className="text-text-secondary" style={{ marginBottom: '36px', lineHeight: '1.7' }}>
            Your {sessionType === 'online' ? 'online' : 'in-person'} study session for{' '}
            <span className="text-text-primary font-medium">{subject}</span> has been posted.
            Students will be able to find and join your session.
          </p>
          <div className="flex flex-col sm:flex-row justify-center" style={{ gap: '14px' }}>
            <Link href="/" className="btn-primary inline-flex items-center justify-center" style={{ gap: '8px', padding: '14px 32px' }}>
              <Sparkles size={16} />
              View in Feed
            </Link>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setStep(1);
                setSessionType(null);
                setSubject('');
                setLocation('');
                setDate('');
                setStartTime('');
                setEndTime('');
                setMaxParticipants(4);
                setVibe(null);
                setDescription('');
              }}
              className="btn-secondary"
              style={{ padding: '14px 32px' }}
            >
              Create Another
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center animate-fade-in" style={{ gap: '14px', marginBottom: '28px' }}>
          <Link
            href="/"
            className="rounded-xl text-text-secondary hover:text-text-primary hover:bg-white/5 transition-all"
            style={{ padding: '10px' }}
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: 700 }} className="text-text-primary">Create Session</h1>
            <p className="text-sm text-text-secondary" style={{ marginTop: '4px' }}>
              Step {step} of {totalSteps}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="flex" style={{ gap: '8px', marginBottom: '40px' }}>
          {Array.from({ length: totalSteps }).map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1 flex-1 rounded-full transition-all duration-500',
                i < step ? 'bg-gradient-to-r from-brand-primary to-brand-accent' : 'bg-border-default'
              )}
            />
          ))}
        </div>

        {/* Step 1: Session Type */}
        {step === 1 && (
          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }} className="text-text-primary">
                What type of session?
              </h2>
              <p className="text-sm text-text-secondary" style={{ lineHeight: '1.6' }}>
                Choose whether you want to meet in person or study online.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2" style={{ gap: '18px' }}>
              {/* In-Person */}
              <button
                onClick={() => setSessionType('in-person')}
                className={cn(
                  'relative rounded-2xl border-2 text-left transition-all duration-300 group',
                  sessionType === 'in-person'
                    ? 'border-brand-primary bg-brand-primary/10 shadow-glow'
                    : 'border-border-default bg-bg-secondary hover:border-border-strong hover:bg-bg-tertiary'
                )}
                style={{ padding: '28px' }}
                id="type-in-person"
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
                  sessionType === 'in-person'
                    ? 'bg-brand-primary/20'
                    : 'bg-bg-tertiary group-hover:bg-bg-elevated'
                )} style={{ marginBottom: '18px' }}>
                  <MapPin size={24} className={cn(
                    sessionType === 'in-person' ? 'text-brand-secondary' : 'text-text-secondary'
                  )} />
                </div>
                <h3 className="text-base font-semibold text-text-primary" style={{ marginBottom: '6px' }}>In-Person</h3>
                <p className="text-sm text-text-secondary" style={{ lineHeight: '1.5' }}>
                  Meet at a café, library, or campus spot
                </p>
                {sessionType === 'in-person' && (
                  <div className="absolute" style={{ top: '18px', right: '18px' }}>
                    <CheckCircle2 size={20} className="text-brand-secondary" />
                  </div>
                )}
              </button>

              {/* Online */}
              <button
                onClick={() => setSessionType('online')}
                className={cn(
                  'relative rounded-2xl border-2 text-left transition-all duration-300 group',
                  sessionType === 'online'
                    ? 'border-brand-accent bg-brand-accent/10 shadow-glow-accent'
                    : 'border-border-default bg-bg-secondary hover:border-border-strong hover:bg-bg-tertiary'
                )}
                style={{ padding: '28px' }}
                id="type-online"
              >
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
                  sessionType === 'online'
                    ? 'bg-brand-accent/20'
                    : 'bg-bg-tertiary group-hover:bg-bg-elevated'
                )} style={{ marginBottom: '18px' }}>
                  <Globe size={24} className={cn(
                    sessionType === 'online' ? 'text-brand-accent' : 'text-text-secondary'
                  )} />
                </div>
                <h3 className="text-base font-semibold text-text-primary" style={{ marginBottom: '6px' }}>Online</h3>
                <p className="text-sm text-text-secondary" style={{ lineHeight: '1.5' }}>
                  Virtual study room with text chat & timer
                </p>
                {sessionType === 'online' && (
                  <div className="absolute" style={{ top: '18px', right: '18px' }}>
                    <CheckCircle2 size={20} className="text-brand-accent" />
                  </div>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }} className="text-text-primary">
                Session Details
              </h2>
              <p className="text-sm text-text-secondary" style={{ lineHeight: '1.6' }}>
                Tell others what you&apos;ll be studying.
              </p>
            </div>

            {/* Subject */}
            <div>
              <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                <FileText size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                Subject / Topic
              </label>
              <input
                type="text" value={subject} onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Calculus II, Data Structures, Marketing"
                className="input" style={{ padding: '14px 16px' }} id="input-subject"
              />
            </div>

            {/* Location */}
            {sessionType === 'in-person' && (
              <div>
                <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                  <MapPin size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                  Location
                </label>
                <input
                  type="text" value={location} onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Blue Tokai Bandra, Mumbai University Library"
                  className="input" style={{ padding: '14px 16px' }} id="input-location"
                />
              </div>
            )}

            {/* Date */}
            <div>
              <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                <Calendar size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                Date
              </label>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)}
                className="input" style={{ padding: '14px 16px' }} id="input-date" />
            </div>

            {/* Time Range */}
            <div className="grid grid-cols-2" style={{ gap: '18px' }}>
              <div>
                <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                  <Clock size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                  Start Time
                </label>
                <input type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)}
                  className="input" style={{ padding: '14px 16px' }} id="input-start-time" />
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                  <Clock size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                  End Time
                </label>
                <input type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)}
                  className="input" style={{ padding: '14px 16px' }} id="input-end-time" />
              </div>
            </div>

            {/* Max Participants */}
            <div>
              <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                <Users size={14} className="inline text-text-secondary" style={{ marginRight: '6px' }} />
                People Wanted: <span className="text-brand-secondary">{maxParticipants}</span>
              </label>
              <input
                type="range" min={2} max={10} value={maxParticipants}
                onChange={(e) => setMaxParticipants(Number(e.target.value))}
                className="w-full accent-brand-primary" id="input-participants"
              />
              <div className="flex justify-between text-xs text-text-tertiary" style={{ marginTop: '6px' }}>
                <span>2</span>
                <span>10</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Vibe & Description */}
        {step === 3 && (
          <div className="animate-fade-in-up" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div>
              <h2 style={{ fontSize: '20px', fontWeight: 600, marginBottom: '8px' }} className="text-text-primary">
                Set the Vibe
              </h2>
              <p className="text-sm text-text-secondary" style={{ lineHeight: '1.6' }}>
                What kind of study energy are you going for?
              </p>
            </div>

            {/* Vibe Selection */}
            <div className="grid grid-cols-2 sm:grid-cols-3" style={{ gap: '14px' }}>
              {STUDY_VIBES.map((v) => (
                <button
                  key={v.value}
                  onClick={() => setVibe(v.value)}
                  className={cn(
                    'rounded-xl border-2 text-left transition-all duration-200',
                    vibe === v.value
                      ? cn('border-brand-primary bg-brand-primary/10', getVibeClass(v.value))
                      : 'border-border-default bg-bg-secondary hover:border-border-strong'
                  )}
                  style={{ padding: '20px' }}
                >
                  <span className="text-2xl block" style={{ marginBottom: '10px' }}>{v.emoji}</span>
                  <span className="text-sm font-medium text-text-primary">{v.label}</span>
                </button>
              ))}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-text-primary" style={{ marginBottom: '10px' }}>
                Description (optional)
              </label>
              <textarea
                value={description} onChange={(e) => setDescription(e.target.value)}
                placeholder="Add any details — what you'll cover, what to bring, expectations..."
                className="input resize-none" rows={4} id="input-description"
                style={{ padding: '14px 16px', minHeight: '120px' }}
              />
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between border-t border-border-default" style={{ marginTop: '40px', paddingTop: '28px' }}>
          {step > 1 ? (
            <button onClick={() => setStep(step - 1)} className="btn-ghost flex items-center" style={{ gap: '8px' }}>
              <ArrowLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={(step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)}
              className={cn(
                'btn-primary flex items-center',
                ((step === 1 && !canProceedStep1) || (step === 2 && !canProceedStep2)) && 'opacity-50 cursor-not-allowed'
              )}
              style={{ gap: '8px', padding: '12px 28px' }}
            >
              Next <ArrowRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canProceedStep3}
              className={cn('btn-accent flex items-center', !canProceedStep3 && 'opacity-50 cursor-not-allowed')}
              style={{ gap: '8px', padding: '12px 32px' }}
              id="submit-session"
            >
              <Sparkles size={16} /> Create Session
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
