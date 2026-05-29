'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { useAuth } from '@/context/AuthContext';
import {
  Zap,
  ArrowLeft,
  ArrowRight,
  User,
  GraduationCap,
  BookOpen,
  Camera,
  Sparkles,
  CheckCircle2,
  X,
  Upload,
  Loader2,
} from 'lucide-react';


const TOTAL_STEPS = 4;

const SUBJECT_OPTIONS = [
  'Physics',
  'Chemistry',
  'Maths',
  'Computer Science',
  'Data Structures',
  'Machine Learning',
  'Marketing',
  'Finance',
  'Economics',
  'Psychology',
  'CA Foundation',
  'GATE Prep',
  'Law',
  'Medicine',
  'Design',
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const { supabaseUser, refreshProfile } = useAuth();
  const router = useRouter();
  const supabase = createClient();

  // Step 1
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');

  // Step 2
  const [college, setCollege] = useState('');
  const [course, setCourse] = useState('');
  const [year, setYear] = useState('');

  // Step 3
  const [subjects, setSubjects] = useState<string[]>([]);

  // Step 4
  const [bio, setBio] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toggleSubject = (subject: string) => {
    setSubjects((prev) =>
      prev.includes(subject) ? prev.filter((s) => s !== subject) : [...prev, subject]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return fullName.trim() && age.trim();
      case 2:
        return college.trim() && course.trim() && year.trim();
      case 3:
        return subjects.length >= 1;
      case 4:
        return true;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const handleComplete = async () => {
    if (!supabaseUser) return;
    setSaving(true);
    setSaveError('');

    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: fullName,
        age: parseInt(age),
        college,
        course,
        year_of_study: parseInt(year) || 1,
        subjects,
        bio,
        onboarding_complete: true,
      })
      .eq('id', supabaseUser.id);

    if (error) {
      setSaveError(error.message);
      setSaving(false);
    } else {
      await refreshProfile();
      setCompleted(true);
      setTimeout(() => router.push('/'), 2000);
    }
  };

  const stepIcons = [
    <User key="user" size={18} />,
    <GraduationCap key="grad" size={18} />,
    <BookOpen key="book" size={18} />,
    <Camera key="cam" size={18} />,
  ];

  const stepLabels = ['Personal', 'Education', 'Interests', 'Profile'];

  if (completed) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-bg-primary overflow-hidden">
        {/* Confetti-style decorative elements */}
        <div
          className="absolute w-[500px] h-[500px] rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(0,184,148,0.4) 0%, transparent 70%)',
            top: '-10%',
            right: '-5%',
          }}
        />
        <div
          className="absolute w-[400px] h-[400px] rounded-full opacity-30 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(108,92,231,0.4) 0%, transparent 70%)',
            bottom: '-10%',
            left: '-5%',
          }}
        />
        <div
          className="absolute w-[300px] h-[300px] rounded-full opacity-20 blur-3xl"
          style={{
            background: 'radial-gradient(circle, rgba(0,210,255,0.3) 0%, transparent 70%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />

        <div className="relative z-10 text-center animate-scale-in px-4">
          <div
            className="w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center animate-pulse-glow"
            style={{ background: 'rgba(0, 184, 148, 0.15)' }}
          >
            <CheckCircle2 size={48} className="text-success" />
          </div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">You&apos;re all set! 🎉</h1>
          <p className="text-text-secondary max-w-sm mx-auto mb-6">
            Welcome to StudySync, {fullName.split(' ')[0]}! Your profile is ready.
            Let&apos;s find your study squad.
          </p>
          <button
            className="btn-accent flex items-center gap-2 mx-auto py-3 px-8 text-base"
            onClick={() => {
              // Navigate to home in a real app
            }}
          >
            <Sparkles size={18} />
            Start Exploring
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-bg-primary overflow-hidden">
      {/* Decorative gradient blur circles */}
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(108,92,231,0.4) 0%, transparent 70%)',
          top: '-10%',
          left: '-10%',
        }}
      />
      <div
        className="absolute w-[400px] h-[400px] rounded-full opacity-20 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(0,210,255,0.3) 0%, transparent 70%)',
          bottom: '-8%',
          right: '-8%',
        }}
      />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Onboarding Card */}
      <div className="relative z-10 w-full max-w-lg mx-4">
        {/* Header with logo */}
        <div className="flex items-center gap-3 mb-6 animate-fade-in-up">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)' }}
          >
            <Zap size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-text-primary">StudySync</h1>
            <p className="text-xs text-text-secondary">Complete your profile</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-6 animate-fade-in-up" style={{ animationDelay: '0.05s' }}>
          <div className="flex items-center justify-between mb-3">
            {stepLabels.map((label, i) => (
              <div key={label} className="flex items-center gap-1.5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-all duration-300"
                  style={{
                    background:
                      i + 1 <= currentStep
                        ? 'linear-gradient(135deg, #6C5CE7, #A29BFE)'
                        : 'var(--color-bg-tertiary)',
                    border:
                      i + 1 <= currentStep
                        ? 'none'
                        : '1px solid var(--color-border-default)',
                    color: i + 1 <= currentStep ? 'white' : 'var(--color-text-tertiary)',
                  }}
                >
                  {i + 1 < currentStep ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    stepIcons[i]
                  )}
                </div>
                <span
                  className={`text-xs font-medium hidden sm:inline transition-colors duration-300 ${
                    i + 1 <= currentStep ? 'text-text-primary' : 'text-text-tertiary'
                  }`}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>

          {/* Progress track */}
          <div className="h-1 rounded-full bg-bg-tertiary overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500 ease-out"
              style={{
                width: `${(currentStep / TOTAL_STEPS) * 100}%`,
                background: 'linear-gradient(90deg, #6C5CE7, #00D2FF)',
              }}
            />
          </div>
          <p className="text-xs text-text-tertiary mt-2">
            Step {currentStep} of {TOTAL_STEPS}
          </p>
        </div>

        {/* Form Card */}
        <div className="glass-strong rounded-2xl animate-scale-in" style={{ padding: '32px' }}>
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="animate-fade-in-up" key="step1">
              <h2 className="text-xl font-bold text-text-primary" style={{ marginBottom: '8px' }}>Tell us about yourself</h2>
              <p className="text-sm text-text-secondary" style={{ marginBottom: '28px' }}>Let&apos;s start with the basics</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Arjun Sharma"
                    className="input"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="20"
                    className="input"
                    min={14}
                    max={99}
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Education */}
          {currentStep === 2 && (
            <div className="animate-fade-in-up" key="step2">
              <h2 className="text-xl font-bold text-text-primary" style={{ marginBottom: '8px' }}>Your education</h2>
              <p className="text-sm text-text-secondary" style={{ marginBottom: '28px' }}>
                Help us match you with the right study partners
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    College / University
                  </label>
                  <input
                    type="text"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    placeholder="IIT Bombay"
                    className="input"
                    autoFocus
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Course / Major
                  </label>
                  <input
                    type="text"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    placeholder="B.Tech Computer Science"
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Year of Study
                  </label>
                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    className="input cursor-pointer"
                  >
                    <option value="" disabled>
                      Select year
                    </option>
                    <option value="1">1st Year</option>
                    <option value="2">2nd Year</option>
                    <option value="3">3rd Year</option>
                    <option value="4">4th Year</option>
                    <option value="5">5th Year</option>
                    <option value="pg">Postgraduate</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Subjects / Interests */}
          {currentStep === 3 && (
            <div className="animate-fade-in-up" key="step3">
              <h2 className="text-xl font-bold text-text-primary" style={{ marginBottom: '8px' }}>
                What are you studying?
              </h2>
              <p className="text-sm text-text-secondary" style={{ marginBottom: '28px' }}>
                Pick your subjects and interests — select at least one
              </p>

              <div className="flex flex-wrap" style={{ gap: '10px' }}>
                {SUBJECT_OPTIONS.map((subject) => {
                  const isSelected = subjects.includes(subject);
                  return (
                    <button
                      key={subject}
                      onClick={() => toggleSubject(subject)}
                      className={`badge transition-all duration-200 cursor-pointer text-sm py-2 px-4 ${
                        isSelected
                          ? 'badge-brand border-brand-primary/40'
                          : ''
                      }`}
                      style={
                        isSelected
                          ? {
                              background: 'rgba(108, 92, 231, 0.2)',
                              border: '1px solid rgba(108, 92, 231, 0.4)',
                              color: 'var(--color-brand-secondary)',
                            }
                          : {
                              background: 'var(--color-bg-tertiary)',
                              border: '1px solid var(--color-border-default)',
                              color: 'var(--color-text-secondary)',
                            }
                      }
                    >
                      {subject}
                      {isSelected && <X size={14} className="ml-1 inline" />}
                    </button>
                  );
                })}
              </div>

              {subjects.length > 0 && (
                <p className="text-xs text-brand-secondary mt-4 animate-fade-in">
                  {subjects.length} selected
                </p>
              )}
            </div>
          )}

          {/* Step 4: Profile Picture & Bio */}
          {currentStep === 4 && (
            <div className="animate-fade-in-up" key="step4">
              <h2 className="text-xl font-bold text-text-primary" style={{ marginBottom: '8px' }}>Final touches</h2>
              <p className="text-sm text-text-secondary" style={{ marginBottom: '28px' }}>
                Add a photo and a short bio — you can always update these later
              </p>

              {/* Profile Picture Upload */}
              <div className="flex flex-col items-center mb-6">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="relative w-28 h-28 rounded-full flex items-center justify-center overflow-hidden group transition-all duration-300 hover:ring-2 hover:ring-brand-primary/50 cursor-pointer"
                  style={{
                    background: profileImage
                      ? 'transparent'
                      : 'var(--color-bg-tertiary)',
                    border: '2px dashed var(--color-border-default)',
                  }}
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-text-tertiary group-hover:text-brand-secondary transition-colors">
                      <Upload size={24} />
                      <span className="text-xs">Upload</span>
                    </div>
                  )}

                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                    <Camera size={24} className="text-white" />
                  </div>
                </button>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <p className="text-xs text-text-tertiary mt-2">
                  Tap to upload a photo
                </p>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Short Bio
                </label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="3rd year CS student who loves late-night coding and chai ☕"
                  className="input"
                  rows={3}
                  maxLength={160}
                  style={{ resize: 'none' }}
                />
                <p className="text-xs text-text-tertiary mt-1 text-right">
                  {bio.length}/160
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-border-default" style={{ marginTop: '36px', paddingTop: '24px' }}>
            {currentStep > 1 ? (
              <button onClick={handleBack} className="btn-ghost flex items-center gap-1">
                <ArrowLeft size={16} />
                Back
              </button>
            ) : (
              <div />
            )}

            {currentStep < TOTAL_STEPS ? (
              <button
                onClick={handleNext}
                disabled={!canProceed()}
                className="btn-primary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
                <ArrowRight size={16} />
              </button>
            ) : (
              <>
                {saveError && (
                  <p className="text-xs text-error">{saveError}</p>
                )}
                <button
                  onClick={handleComplete}
                  disabled={saving}
                  className="btn-accent flex items-center gap-2 py-2.5 px-6 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? (
                    <><Loader2 size={16} className="animate-spin" /> Saving...</>
                  ) : (
                    <><Sparkles size={16} /> Complete Profile</>
                  )}
                </button>
              </>
            )}
          </div>
        </div>

        {/* Skip */}
        <div className="text-center mt-4">
          <button className="btn-ghost text-xs">
            Skip for now
          </button>
        </div>
      </div>
    </div>
  );
}
