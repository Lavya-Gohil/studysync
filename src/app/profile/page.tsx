'use client';

import { useState, useRef } from 'react';
import { cn, getVibeEmoji, getVibeClass, getInitials, formatDate, formatTimeRange } from '@/lib/utils';
import { useAuth } from '@/context/AuthContext';
import { createClient } from '@/lib/supabase/client';
import { COUNTRIES, STATES_BY_COUNTRY } from '@/lib/location-data';
import {
  CheckCircle, Edit3, BookOpen, Flame, Calendar, Settings,
  Shield, LogOut, ChevronRight, MapPin, Globe, Clock, Upload,
  X, Check, Loader2, Camera, Save, Bell, Circle, MinusCircle, EyeOff,
} from 'lucide-react';
import { useSessions } from '@/lib/hooks/useSessions';

const STATUS_CONFIG = {
  active: { label: 'Active', icon: Circle, color: '#00B894', desc: 'Visible and open to sessions' },
  dnd: { label: 'Do Not Disturb', icon: MinusCircle, color: '#E17055', desc: 'Online but not accepting requests' },
  invisible: { label: 'Invisible', icon: EyeOff, color: '#636e72', desc: 'Appear offline to others' },
} as const;

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 100,
      backgroundColor: 'rgba(0,0,0,0.6)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px',
    }}
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          backgroundColor: '#111118', borderRadius: '16px', border: '1px solid #2A2A3E',
          width: '100%', maxWidth: '480px', maxHeight: '80vh', overflowY: 'auto',
          padding: '28px',
        }}
      >
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 700 }} className="text-text-primary">{title}</h2>
          <button onClick={onClose} className="text-text-tertiary hover:text-text-primary transition-colors"><X size={18} /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

function PrivacyModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Privacy & Safety" onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="rounded-xl bg-bg-secondary border border-border-default" style={{ padding: '18px' }}>
          <p className="text-sm font-medium text-text-primary" style={{ marginBottom: '6px' }}>Blocked Users</p>
          <p className="text-xs text-text-secondary" style={{ lineHeight: '1.6' }}>
            You have not blocked anyone. If someone is bothering you, open their profile and tap Block.
          </p>
        </div>
        <div className="rounded-xl bg-bg-secondary border border-border-default" style={{ padding: '18px' }}>
          <p className="text-sm font-medium text-text-primary" style={{ marginBottom: '6px' }}>Report History</p>
          <p className="text-xs text-text-secondary" style={{ lineHeight: '1.6' }}>No reports submitted.</p>
        </div>
        <div className="rounded-xl bg-bg-secondary border border-border-default" style={{ padding: '18px' }}>
          <p className="text-sm font-medium text-text-primary" style={{ marginBottom: '6px' }}>Data & Account</p>
          <p className="text-xs text-text-secondary" style={{ lineHeight: '1.6' }}>
            To delete your account or export your data, email <span className="text-brand-secondary">support@studysync.app</span>.
          </p>
        </div>
      </div>
    </Modal>
  );
}

function NotificationsModal({ onClose }: { onClose: () => void }) {
  const [emailNotifs, setEmailNotifs] = useState(true);
  const [sessionReminders, setSessionReminders] = useState(true);
  const [joinRequests, setJoinRequests] = useState(true);
  const supabase = createClient();
  const { supabaseUser } = useAuth();
  const [saved, setSaved] = useState(false);

  const save = async () => {
    if (!supabaseUser) return;
    await supabase.from('profiles').update({
      notif_email: emailNotifs,
      notif_session_reminders: sessionReminders,
      notif_join_requests: joinRequests,
    }).eq('id', supabaseUser.id);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const Toggle = ({ value, onChange, label, desc }: { value: boolean; onChange: (v: boolean) => void; label: string; desc: string }) => (
    <div className="flex items-center justify-between rounded-xl bg-bg-secondary border border-border-default" style={{ padding: '16px 18px' }}>
      <div>
        <p className="text-sm font-medium text-text-primary">{label}</p>
        <p className="text-xs text-text-secondary" style={{ marginTop: '3px' }}>{desc}</p>
      </div>
      <button
        onClick={() => onChange(!value)}
        style={{
          width: '44px', height: '24px', borderRadius: '100px', cursor: 'pointer', border: 'none',
          backgroundColor: value ? '#6C5CE7' : '#2A2A3E', transition: 'background-color 0.2s',
          position: 'relative', flexShrink: 0,
        }}
      >
        <div style={{
          width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white',
          position: 'absolute', top: '3px',
          left: value ? '23px' : '3px', transition: 'left 0.2s',
        }} />
      </button>
    </div>
  );

  return (
    <Modal title="Notifications" onClose={onClose}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <Toggle value={emailNotifs} onChange={setEmailNotifs} label="Email notifications" desc="Session summaries and updates" />
        <Toggle value={sessionReminders} onChange={setSessionReminders} label="Session reminders" desc="15 minutes before your session starts" />
        <Toggle value={joinRequests} onChange={setJoinRequests} label="Join requests" desc="When someone wants to join your session" />
        <button onClick={save} className="btn-primary w-full flex items-center justify-center gap-2 text-sm" style={{ marginTop: '8px', padding: '13px' }}>
          {saved ? <><Check size={15} /> Saved!</> : 'Save preferences'}
        </button>
      </div>
    </Modal>
  );
}

function LocationModal({ onClose, currentCountry, currentState }: {
  onClose: () => void;
  currentCountry: string;
  currentState: string;
}) {
  const supabase = createClient();
  const { supabaseUser, refreshProfile } = useAuth();
  const [country, setCountry] = useState(currentCountry);
  const [state, setState] = useState(currentState);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const states = country ? (STATES_BY_COUNTRY[country] ?? []) : [];

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '12px 14px', borderRadius: '8px', fontSize: '14px',
    backgroundColor: '#12121A', border: '1px solid #2A2A3E', color: '#F5F5F7',
    outline: 'none', boxSizing: 'border-box', cursor: 'pointer',
  };

  const save = async () => {
    if (!supabaseUser || !country || !state) return;
    setSaving(true);
    await supabase.from('profiles').update({ country, state_region: state }).eq('id', supabaseUser.id);
    await refreshProfile();
    setSaved(true);
    setSaving(false);
    setTimeout(onClose, 1200);
  };

  return (
    <Modal title="Change Location" onClose={onClose}>
      <p className="text-xs text-text-secondary" style={{ marginBottom: '20px', lineHeight: '1.6' }}>
        Updating your location changes which sessions and students you see. You will only see people in your new state/region.
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <label className="text-xs font-medium text-text-secondary block" style={{ marginBottom: '8px' }}>Country</label>
          <select value={country} onChange={e => { setCountry(e.target.value); setState(''); }} style={inputStyle}>
            <option value="">Select country</option>
            {COUNTRIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        {country && (
          <div>
            <label className="text-xs font-medium text-text-secondary block" style={{ marginBottom: '8px' }}>State / Region</label>
            <select value={state} onChange={e => setState(e.target.value)} style={inputStyle}>
              <option value="">Select state</option>
              {states.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
        )}
        <button
          onClick={save}
          disabled={!country || !state || saving}
          className="btn-primary w-full flex items-center justify-center gap-2 text-sm"
          style={{ padding: '13px', marginTop: '4px', opacity: !country || !state ? 0.5 : 1 }}
        >
          {saving ? <Loader2 size={15} className="animate-spin" /> : saved ? <><Check size={15} /> Saved!</> : 'Update location'}
        </button>
      </div>
    </Modal>
  );
}

export default function ProfilePage() {
  const { profile, refreshProfile, signOut, setStatus } = useAuth();
  const supabase = createClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const verifyRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<'sessions' | 'settings'>('sessions');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [uploadingVerify, setUploadingVerify] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [settingStatus, setSettingStatus] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showNotifSettings, setShowNotifSettings] = useState(false);
  const [showLocation, setShowLocation] = useState(false);

  // Editable fields
  const [editName, setEditName] = useState('');
  const [editBio, setEditBio] = useState('');
  const [editCollege, setEditCollege] = useState('');
  const [editCourse, setEditCourse] = useState('');

  const location = profile?.country ? { country: profile.country, state_region: profile.state_region } : undefined;
  const { sessions: mySessions } = useSessions({}, location);
  const userSessions = mySessions.filter(s => s.host_id === profile?.id);

  if (!profile) {
    return (
      <div className="page-container" style={{ paddingTop: '40px' }}>
        <div className="max-w-3xl mx-auto text-center py-20">
          <p className="text-text-secondary">Loading profile...</p>
        </div>
      </div>
    );
  }

  const currentStatus = profile.status ?? 'active';
  const statusConf = STATUS_CONFIG[currentStatus as keyof typeof STATUS_CONFIG] ?? STATUS_CONFIG.active;

  const startEditing = () => {
    setEditName(profile.full_name ?? '');
    setEditBio(profile.bio ?? '');
    setEditCollege(profile.college ?? '');
    setEditCourse(profile.course ?? '');
    setSaveError('');
    setEditing(true);
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setSaveError('');
    const { error } = await supabase
      .from('profiles')
      .update({ full_name: editName, bio: editBio, college: editCollege, course: editCourse })
      .eq('id', profile.id);
    if (error) setSaveError(error.message);
    else { await refreshProfile(); setEditing(false); }
    setSaving(false);
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `${profile.id}/avatar.${file.name.split('.').pop()}`;
    const { error: uploadError } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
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
    await supabase.storage.from('student-verification').upload(path, file, { upsert: true });
    const { data } = supabase.storage.from('student-verification').getPublicUrl(path);
    await supabase.from('profiles').update({ student_id_url: data.publicUrl, verification_status: 'pending' }).eq('id', profile.id);
    await refreshProfile();
    setUploadingVerify(false);
  };

  const handleStatusChange = async (s: 'active' | 'dnd' | 'invisible') => {
    setSettingStatus(true);
    await setStatus(s);
    setSettingStatus(false);
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: '8px', fontSize: '14px',
    backgroundColor: '#1A1A2E', border: '1px solid #2A2A3E', color: '#F5F5F7',
    outline: 'none', boxSizing: 'border-box', fontFamily: "'Inter', system-ui, sans-serif",
    transition: 'border-color 0.15s',
  };

  return (
    <>
      {showPrivacy && <PrivacyModal onClose={() => setShowPrivacy(false)} />}
      {showNotifSettings && <NotificationsModal onClose={() => setShowNotifSettings(false)} />}
      {showLocation && (
        <LocationModal
          onClose={() => setShowLocation(false)}
          currentCountry={profile.country}
          currentState={profile.state_region}
        />
      )}

      <div className="page-container" style={{ paddingTop: '40px', paddingBottom: '60px' }}>
        <div className="max-w-3xl mx-auto">

          {/* Profile Header */}
          <div className="card animate-fade-in-up" style={{ marginBottom: '32px', padding: '32px' }}>
            <div className="flex flex-col sm:flex-row items-center sm:items-start" style={{ gap: '24px' }}>

              {/* Avatar */}
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div
                  style={{ width: '80px', height: '80px', borderRadius: '16px', overflow: 'hidden', cursor: 'pointer', position: 'relative' }}
                  onClick={() => fileRef.current?.click()}
                >
                  {profile.avatar_url ? (
                    <img src={profile.avatar_url} alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-2xl font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)' }}>
                      {getInitials(profile.full_name)}
                    </div>
                  )}
                  <div style={{
                    position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.45)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.15s',
                  }}
                    onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                    onMouseLeave={e => (e.currentTarget.style.opacity = '0')}>
                    <Camera size={20} color="white" />
                  </div>
                </div>
                {/* Status dot */}
                <div style={{
                  position: 'absolute', bottom: '-4px', right: '-4px',
                  width: '20px', height: '20px', borderRadius: '50%',
                  border: '2px solid #0A0A0F',
                  backgroundColor: statusConf.color,
                }} />
                <input ref={fileRef} type="file" accept="image/*" onChange={handleAvatarUpload} style={{ display: 'none' }} />
              </div>

              {/* Info */}
              <div className="flex-1 text-center sm:text-left" style={{ width: '100%' }}>
                {editing ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <input value={editName} onChange={e => setEditName(e.target.value)} placeholder="Full name" style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                      onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                    <input value={editCollege} onChange={e => setEditCollege(e.target.value)} placeholder="College" style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                      onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                    <input value={editCourse} onChange={e => setEditCourse(e.target.value)} placeholder="Course" style={inputStyle}
                      onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                      onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                    <textarea value={editBio} onChange={e => setEditBio(e.target.value)} placeholder="Short bio" rows={2} maxLength={160}
                      style={{ ...inputStyle, resize: 'none' }}
                      onFocus={e => (e.currentTarget.style.borderColor = '#6C5CE7')}
                      onBlur={e => (e.currentTarget.style.borderColor = '#2A2A3E')} />
                    {saveError && <p style={{ fontSize: '13px', color: '#FF6B6B' }}>{saveError}</p>}
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={handleSaveProfile} disabled={saving} className="btn-primary flex items-center gap-2" style={{ padding: '9px 18px', fontSize: '14px' }}>
                        {saving ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Save
                      </button>
                      <button onClick={() => setEditing(false)} className="btn-ghost flex items-center gap-2" style={{ padding: '9px 14px', fontSize: '14px' }}>
                        <X size={14} /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-center sm:justify-start" style={{ gap: '10px', marginBottom: '4px' }}>
                      <h1 style={{ fontSize: '22px', fontWeight: 700 }} className="text-text-primary">
                        {profile.full_name || 'Your Name'}
                      </h1>
                      {profile.verification_status === 'verified' && (
                        <CheckCircle size={18} color="#00CEC9" />
                      )}
                    </div>
                    <p className="text-sm text-text-secondary">{profile.college || 'No college set'}</p>
                    <p className="text-xs text-text-tertiary" style={{ marginTop: '3px' }}>
                      {profile.course}{profile.year_of_study ? ` · Year ${profile.year_of_study}` : ''}
                    </p>
                    {(profile.country || profile.state_region) && (
                      <p className="text-xs text-text-tertiary" style={{ marginTop: '2px' }}>
                        <MapPin size={10} style={{ display: 'inline', marginRight: '4px' }} />
                        {profile.state_region ? `${profile.state_region}, ` : ''}{profile.country}
                      </p>
                    )}
                    {/* Status */}
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '10px', padding: '5px 12px', borderRadius: '100px', backgroundColor: '#1A1A2E', border: '1px solid #2A2A3E' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: statusConf.color }} />
                      <span style={{ fontSize: '12px', color: '#C0C0D0' }}>{statusConf.label}</span>
                    </div>
                    {profile.bio && (
                      <p className="text-sm text-text-secondary" style={{ marginTop: '12px', lineHeight: '1.6' }}>{profile.bio}</p>
                    )}
                    {/* Stats */}
                    <div className="flex items-center justify-center sm:justify-start" style={{ gap: '20px', marginTop: '20px' }}>
                      <div className="text-center">
                        <p className="text-lg font-bold text-text-primary">{profile.completed_sessions}</p>
                        <p className="text-[10px] text-text-tertiary uppercase tracking-wide">Sessions</p>
                      </div>
                      <div className="w-px bg-border-default" style={{ height: '32px' }} />
                      <div className="text-center">
                        <p className="text-lg font-bold text-text-primary">{profile.study_streak}</p>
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
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {userSessions.length > 0 ? userSessions.map((session) => (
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
                      <span>{formatDate(session.start_time)} · {formatTimeRange(session.start_time, session.end_time)}</span>
                    </div>
                  </div>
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

              {/* Status picker */}
              <div className="card" style={{ padding: '20px 24px' }}>
                <p className="text-sm font-medium text-text-primary" style={{ marginBottom: '14px' }}>Status</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(Object.entries(STATUS_CONFIG) as [keyof typeof STATUS_CONFIG, typeof STATUS_CONFIG[keyof typeof STATUS_CONFIG]][]).map(([key, conf]) => {
                    const isActive = currentStatus === key;
                    return (
                      <button
                        key={key}
                        onClick={() => handleStatusChange(key)}
                        disabled={settingStatus}
                        className={cn('w-full flex items-center rounded-xl transition-all text-left', isActive ? 'bg-bg-tertiary' : 'hover:bg-bg-secondary')}
                        style={{ gap: '14px', padding: '12px 16px', border: isActive ? '1px solid #2A2A3E' : '1px solid transparent' }}
                      >
                        <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: conf.color, flexShrink: 0 }} />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-text-primary">{conf.label}</p>
                          <p className="text-xs text-text-secondary">{conf.desc}</p>
                        </div>
                        {isActive && <Check size={15} className="text-brand-secondary" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Change location */}
              <button onClick={() => setShowLocation(true)} className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-success">
                  <MapPin size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">Location</p>
                  <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>
                    {profile.state_region ? `${profile.state_region}, ${profile.country}` : 'Not set'}
                  </p>
                </div>
                <ChevronRight size={16} className="text-text-tertiary" />
              </button>

              {/* Verify student status */}
              <button onClick={() => verifyRef.current?.click()} disabled={uploadingVerify || profile.verification_status === 'verified'}
                className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-brand-accent">
                  {uploadingVerify ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">
                    {profile.verification_status === 'verified' ? 'Student Verified' :
                      profile.verification_status === 'pending' ? 'Verification Pending' : 'Verify Student Status'}
                  </p>
                  <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>
                    {profile.verification_status === 'verified' ? 'Your student status has been confirmed.' :
                      profile.verification_status === 'pending' ? 'We are reviewing your uploaded ID.' :
                        'Upload college ID for a verified badge.'}
                  </p>
                </div>
                {profile.verification_status !== 'verified' && <ChevronRight size={16} className="text-text-tertiary" />}
                {profile.verification_status === 'verified' && <Check size={16} color="#00CEC9" />}
              </button>
              <input ref={verifyRef} type="file" accept="image/*,.pdf" onChange={handleVerifyUpload} style={{ display: 'none' }} />

              {/* Privacy */}
              <button onClick={() => setShowPrivacy(true)} className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-success">
                  <Shield size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">Privacy & Safety</p>
                  <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>Blocked users, report history</p>
                </div>
                <ChevronRight size={16} className="text-text-tertiary" />
              </button>

              {/* Notifications */}
              <button onClick={() => setShowNotifSettings(true)} className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
                <div className="w-11 h-11 rounded-xl bg-bg-tertiary flex items-center justify-center text-text-secondary">
                  <Bell size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-text-primary">Notifications</p>
                  <p className="text-xs text-text-secondary" style={{ marginTop: '4px' }}>Email and push preferences</p>
                </div>
                <ChevronRight size={16} className="text-text-tertiary" />
              </button>

              {/* Sign Out */}
              <button onClick={async () => { setSigningOut(true); await signOut(); }}
                disabled={signingOut}
                className="card w-full flex items-center text-left hover:bg-bg-tertiary" style={{ gap: '18px', padding: '20px 24px' }}>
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
    </>
  );
}
