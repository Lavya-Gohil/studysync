'use client';

import { useState, useRef } from 'react';
import { cn, getVibeEmoji, getVibeClass, getInitials, formatDate, formatTimeRange } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { MOCK_SESSIONS } from '@/lib/mock-data';
import {
  CheckCircle, Edit3, BookOpen, Flame, Calendar, Settings,
  Shield, LogOut, ChevronRight, MapPin, Globe, Clock, Upload,
  X, Check, Loader2, Camera, Save,
} from 'lucide-react';

export default function ProfilePage() {
  const { profile, refreshProfile, signOut } = useAuth();
  const supabase = createClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const verifyRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'sessions' | 'settings'>('sessions');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [uploadingVerify, setUploadingVerify] = useState(false);
  const [saveError, setSaveError] = useState('');

  // Editable fields
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editCollege, setEditCollege] = useState('');
  const [editCourse, setEditCourse] = useState('');

  const mySessions = MOCK_SESSIONS.filter((s) => s.host_id === profile?.id);

  if (!profile) {
    return (
      <div className="page-container" style={{ paddingTop: '40px' }}>
        <div className="max-w-3xl mx-auto text-center py-20">
          <p className="text-text-secondary">Loading profile...</p>
        </div>
      </div>
    );
  }

  const startEditing = () => {
    setEditName(profile.full_name ?? '');
    setEditBio(profile.bio ?? '');
    setEditCollege(profile.college ?? '');
    setEditCourse(profile.course ?? '');
    setSaveError('');
    setEditing(true);
  };

  const cancelEditing = () => {
    setEditing(false);
    setSaveError('');
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setSaveError('');
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: editName,
        bio: editBio,
        college: editCollege,
        course: editCourse,
      })
      .eq('id', profile.id);

    if (error) {
      setSaveError(error.message);
    } else {
      await refreshProfile();
      setEditing(false);
    }
    setSaving(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `${profile.id}/avatar.${file.name.split('.').pop()}`;
    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(path, file, { upsert: true });
    if (!uploadError) {
      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      await supabase.from('profiles').update({ avatar_url: data.publicUrl }).eq('id', profile.id);
      await refreshProfile();
    }
  };

  const handleVerifyUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingVerify(true);
    const ext = file.name.split('.').pop();
    const path = `${profile.id}/student-id.${ext}`;
    const { error: uploadError } = await supabase.storage
      .from('student-verification')
      .upload(path, file, { upsert: true });

    if (!uploadError) {
      const { data } = supabase.storage.from('student-verification').getPublicUrl(path);
      await supabase.from('profiles').update({
        student_id_url: data.publicUrl,
        verification_status: 'pending',
      }).eq('id', profile.id);
      await refreshProfile();
    }
    setUploadingVerify(false);
  };

  const handleSignOut = async () => {
    setSigningOut(true);
    await signOut();
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: '8px', fontSize: '14px',
    backgroundColor: '#1A1A2E', border: '1px solid #2A2A3E', color: '#F5F5F7',
    outline: 'none', boxSizing: 'border-box', fontFamily: "'Inter', system-ui, sans-serif",
    transition: 'border-color 0.15s',
  };

  return (
    <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
      <div className="max-w-3xl mx-auto">

        {/* Profile Header */}
        <div className="card animate-fade-in-up" style={{ marginBottom: '32px', padding: '32px' }}>
          <div className="flex flex-col sm:flex-row items-center sm:items-start" style={{ gap: '24px' }}>

            {/* Avatar with upload */}
            <div style={{ position: 'relative', flexShrink: 0 }}>
              <div
                style={{ width: '80px', height: '80px', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
                onClick={() => fileRef.current?.click()}
                title="Change photo"
              >
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)' }}>
                    {getInitials(profile.full_name)}
                  </div>
                )}
                {/* Hover overlay */}
                <div style={{
                  position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  opacity: 0, transition: 'opacity 0.15s', borderRadius: '16px',
                }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                  onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
                >
                  <Camera size={20} color="white" />
                </div>
              </div>
              {profile.verification_status === 'verified' && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-bg-secondary border-2 border-bg-secondary flex items-center justify-center">
                  <CheckCircle size={16} className="text-brand-accent" />
                </div>
              )}
              <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
            </div>

            {/* Info / Edit form */}
            <div className="flex-1 text-center sm:text-left" style={{ width: '100%' }}>
              {editing ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="Full name"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                  <input value={editCollege} onChange={e => setEditCollege(e.target.value)} placeholder="College"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                  <input value={editCourse} onChange={e => setEditCourse(e.target.value)} placeholder="Course"
                    style={inputStyle}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                  <textarea value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Short bio"
                    rows={2} maxLength={160}
                    style={{ ...inputStyle, resize: 'none' }}
                    onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                    onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                  {saveError && <p style={{ fontSize: '13px', color: '#FF6B6B' }}>{saveError}</p>}
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={handleSaveProfile} disabled={saving}
                      className="btn-primary flex items-center gap-2"
                      style={{ padding: '9px 18px', fontSize: '14px' }}>
                      {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />}
                      Save changes
                    </button>
                    <button onClick={cancelEditing} className="btn-ghost flex items-center gap-2"
                      style={{ padding: '9px 14px', fontSize: '14px' }}>
                      <X size={14} /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-center sm:justify-start" style={{ gap: '10px', marginBottom: '6px' }}>
                    <h1 style={{ fontSize: '22px', fontWeight: 700 }} className="text-text-primary">
                      {profile.full_name || 'Your Name'}
                    </h1>
                    {profile.verification_status === 'verified' && (
                      <span className="badge badge-accent text-[10px]">Verified</span>
                    )}
                    {profile.verification_status === 'pending' && (
                      <span className="badge badge-warning text-[10px]">Pending review</span>
                    )}
                  </div>
                  <p className="text-sm text-text-secondary">{profile.college || 'No college set'}</p>
                  <p className="text-xs text-text-tertiary" style={{ marginTop: '4px' }}>
                    {profile.course || 'No course set'}
                    {profile.year_of_study ? ` • Year ${profile.year_of_study}` : ''}
                  </p>
                  {profile.country && (
                    <p className="text-xs text-text-tertiary" style={{ marginTop: '2px' }}>
                      {profile.state_region ? `${profile.state_region}, ` : ''}{profile.country}
                    </p>
                  )}
                  {profile.bio && (
                    <p className="text-sm text-text-secondary" style={{ marginTop: '12px', lineHeight: '1.6' }}>
                      {profile.bio}
                    </p>
                  )}

                  {/* Stats */}
                  <div className="flex items-center justify-center sm:justify-start" style={{ gap: '20px', marginTop: '20px' }}>
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary">{profile.completed_sessions}</p>
                      <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Sessions</p>
                    </div>
                    <div className="w-px bg-border-default" style={{ height: '32px' }} />
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary flex items-center" style={{ gap: '4px' }}>
                        {profile.study_streak} <Flame size={16} className="text-warning" />
                      </p>
                      <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Streak</p>
                    </div>
                    <div className="w-px bg-border-default" style={{ height: '32px' }} />
                    <div className="text-center">
                      <p className="text-lg font-bold text-text-primary">{profile.subjects?.length ?? 0}</p>
                      <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Subjects</p>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Edit button */}
            {!editing && (
              <button onClick={startEditing} className="btn-secondary flex items-center text-sm" style={{ gap: '8px', padding: '10px 20px', flexShrink: 0 }}>
                <Edit3 size={14} /> Edit
              </button>
            )}
          </div>

          {/* Subject tags */}
          {!editing && profile.subjects && profile.subjects.length > 0 && (
            <div className="flex flex-wrap border-t border-border-subtle" style={{ gap: '10px', marginTop: '24px', paddingTop: '20px' }}>
              {profile.subjects.map((sub) => (
                <span key={sub} className="badge badge-brand">{sub}</span>
              ))}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex bg-bg-secondary rounded-xl border border-border-default" style={{ gap: '4px', marginBottom: '32px', padding: '4px' }}>
          {([['sessions', 'My Sessions', Calendar], ['settings', 'Settings', Settings]] as const).map(([id, label, Icon]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={cn('flex-1 flex items-center justify-center rounded-lg text-sm font-medium transition-all',
                activeTab === id ? 'bg-bg-tertiary text-text-primary shadow-sm' : 'text-text-secondary hover:text-text-primary')}
              style={{ gap: '8px', padding: '12px 0' }}>
              <Icon size={16} />{label}
            </button>
          ))}
        </div>

        {/* Sessions Tab */}
        {activeTab === 'sessions' && (
          <div className="stagger-children" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {mySessions.length > 0 ? mySessions.map((session) => (
              <div key={session.id} className="card hover-lift flex items-center" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className={cn('w-11 h-11 rounded-xl flex items-center justify-center',
                  session.session_type === 'online' ? 'bg-brand-accent/10' : 'bg-brand-primary/10')}>
                  {session.session_type === 'online'
                    ? <Globe size={18} className="text-brand-accent" />
                    : <MapPin size={18} className="text-brand-primary" />}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-text-primary truncate">{session.subject}</h3>
                  <div className="flex items-center text-xs text-text-secondary" style={{ gap: '8px', marginTop: '4px' }}>
                    <Clock size={11} />
                    <span>{formatDate(session.start_time)} • {formatTimeRange(session.start_time, session.end_time)}</span>
                  </div>
                </div>
                <span className={cn('vibe-tag text-[10px]', getVibeClass(session.study_vibe))}>
                  {getVibeEmoji(session.study_vibe)}
                </span>
                <ChevronRight size={16} className="text-text-tertiary" />
              </div>
            )) : (
              <div className="text-center" style={{ padding: '60px 0' }}>
                <BookOpen size={28} className="text-text-tertiary mx-auto" style={{ marginBottom: '14px' }} />
                <p className="text-sm text-text-secondary">No sessions yet. Create your first one!</p>
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>

            {/* Verify student status */}
            <button
              onClick={() => verifyRef.current?.click()}
              disabled={uploadingVerify || profile.verification_status === 'verified'}
              className="card w-full flex items-center text-left hover:bg-bg-tertiary"
              style={{ gap: '18px', padding: '20px 24px' }}
            >
              <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-brand-accent">
                {uploadingVerify ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">
                  {profile.verification_status === 'verified' ? 'Student Verified' :
                   profile.verification_status === 'pending' ? 'Verification Pending' :
                   'Verify Student Status'}
                </p>
                <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>
                  {profile.verification_status === 'verified' ? 'Your student status has been confirmed.' :
                   profile.verification_status === 'pending' ? 'We are reviewing your uploaded ID.' :
                   'Upload college ID for a verified badge on your profile.'}
                </p>
              </div>
              {profile.verification_status !== 'verified' && (
                <ChevronRight size={16} className="text-text-tertiary" />
              )}
              {profile.verification_status === 'verified' && (
                <Check size={16} color="#00CEC9" />
              )}
            </button>
            <input ref={verifyRef} type="file" accept="image/*,.pdf" onChange={handleVerifyUpload} style={{ display: 'none' }} />

            {/* Privacy */}
            <button className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
              <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-success">
                <Shield size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Privacy &amp; Safety</p>
                <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>Blocked users, report history</p>
              </div>
              <ChevronRight size={16} className="text-text-tertiary" />
            </button>

            {/* Notifications */}
            <button className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
              <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-secondary">
                <Settings size={18} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-text-primary">Notifications</p>
                <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>Push &amp; email preferences</p>
              </div>
              <ChevronRight size={16} className="text-text-tertiary" />
            </button>

            {/* Sign Out */}
            <button
              onClick={handleSignOut}
              disabled={signingOut}
              className="card w-full flex items-center text-left hover:bg-bg-tertiary"
              style={{ gap: '18px', padding: '20px 24px' }}
            >
              <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-error">
                {signingOut ? <Loader2 size={18} className="animate-spin" /> : <LogOut size={18} />}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-error">{signingOut ? 'Signing out...' : 'Sign Out'}</p>
                <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>Log out of your account</p>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
