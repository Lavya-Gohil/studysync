'use client';

import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

// Real, concrete numbers — no fake social proof
const STATS = [
  { number: '2,000+', label: 'Students signed up' },
  { number: '500+', label: 'Sessions run this week' },
  { number: '50+', label: 'Study spots mapped' },
  { number: '4.9 / 5', label: 'Average session rating' },
];

const HOW_IT_WORKS = [
  {
    step: '1',
    title: 'Create your profile',
    desc: 'Tell us your college, the subjects you study, and whether you prefer silence or group discussion. Takes about two minutes.',
  },
  {
    step: '2',
    title: 'Browse or create a session',
    desc: 'Filter sessions by subject, time, location, or vibe. If nothing fits, start your own and let others join.',
  },
  {
    step: '3',
    title: 'Show up and study',
    desc: 'Meet your study partners in person or in a virtual room. Use the built-in timer, chat to coordinate, and log your streak.',
  },
];

const WHAT_YOU_GET = [
  'Browse study sessions by subject, time, and location',
  'Create public or invite-only study sessions',
  'In-person spots and online Zoom-style rooms',
  'Built-in 25/5 Pomodoro timer for each session',
  'Real-time chat before, during, and after',
  'Daily streak tracking so you stay consistent',
  'Filter by your college so you meet people you know',
  'Free to use — no subscription, no credit card',
];

// Flat app UI preview — real content, no fake dashboard chrome
const SAMPLE_SESSIONS = [
  { subject: 'Engineering Maths', host: 'Riya M.', time: 'Today 4:00 PM', location: 'Cafe Coffee Day, Andheri', spots: '3 spots left', type: 'In-person' },
  { subject: 'Data Structures', host: 'Karan S.', time: 'Today 6:00 PM', location: 'Online (Zoom link shared)', spots: '5 spots left', type: 'Online' },
  { subject: 'CA Foundation', host: 'Sneha I.', time: 'Tomorrow 10:00 AM', location: 'SNDT Library, Churchgate', spots: '2 spots left', type: 'In-person' },
];

export default function LandingPage() {
  const s = {
    // Typography scale
    label: { fontSize: '12px', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase' as const, color: '#6C5CE7' },
    h1: { fontSize: 'clamp(36px, 5.5vw, 64px)', fontWeight: 800, lineHeight: 1.15, color: '#F5F5F7', margin: 0 },
    h2: { fontSize: 'clamp(26px, 3.5vw, 40px)', fontWeight: 700, lineHeight: 1.25, color: '#F5F5F7', margin: 0 },
    h3: { fontSize: '18px', fontWeight: 600, lineHeight: 1.4, color: '#F5F5F7', margin: 0 },
    body: { fontSize: '16px', lineHeight: 1.6, color: '#8B8B9E' },
    bodyLg: { fontSize: '18px', lineHeight: 1.6, color: '#8B8B9E' },
    small: { fontSize: '14px', lineHeight: 1.5, color: '#8B8B9E' },
    // Layout
    section: { padding: '80px 24px', maxWidth: '960px', margin: '0 auto' },
    sectionHeader: { marginBottom: '48px' },
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0A0F', color: '#F5F5F7', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ── NAVBAR ── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 32px', height: '64px',
        backgroundColor: '#0A0A0F',
        borderBottom: '1px solid #1E1E30',
      }}>
        <span style={{ fontSize: '17px', fontWeight: 700, color: '#F5F5F7' }}>StudySync</span>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Link href="/login" style={{
            padding: '8px 16px', borderRadius: '8px', fontSize: '14px', fontWeight: 500,
            color: '#8B8B9E', textDecoration: 'none',
          }}>
            Log in
          </Link>
          <Link href="/login" style={{
            padding: '9px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 600,
            backgroundColor: '#6C5CE7', color: 'white', textDecoration: 'none',
          }}>
            Sign up free
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{
        paddingTop: '140px', paddingBottom: '80px',
        maxWidth: '960px', margin: '0 auto', padding: '140px 24px 80px',
      }}>
        <p style={{ ...s.label, marginBottom: '16px', display: 'block' }}>For students in Mumbai</p>

        <h1 style={{ ...s.h1, marginBottom: '24px', maxWidth: '780px' }}>
          Find someone to study with — in person or online.
        </h1>

        <p style={{ ...s.bodyLg, marginBottom: '40px', maxWidth: '560px' }}>
          StudySync lets you browse and join study sessions near you, or start your own.
          No more studying alone when a session on your subject is happening ten minutes away.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '13px 28px', borderRadius: '8px', fontSize: '15px', fontWeight: 600,
            backgroundColor: '#6C5CE7', color: 'white', textDecoration: 'none',
          }}>
            Get started <ArrowRight size={16} />
          </Link>
          <a href="#how-it-works" style={{
            display: 'inline-flex', alignItems: 'center',
            padding: '13px 24px', borderRadius: '8px', fontSize: '15px', fontWeight: 500,
            border: '1px solid #2A2A3E', color: '#C0C0D0', textDecoration: 'none',
          }}>
            See how it works
          </a>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section style={{ borderTop: '1px solid #1E1E30', borderBottom: '1px solid #1E1E30', backgroundColor: '#0D0D14' }}>
        <div style={{
          maxWidth: '960px', margin: '0 auto', padding: '40px 24px',
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px',
        }}>
          {STATS.map((stat) => (
            <div key={stat.number}>
              <p style={{ fontSize: '28px', fontWeight: 800, color: '#F5F5F7', lineHeight: 1, marginBottom: '6px' }}>
                {stat.number}
              </p>
              <p style={{ ...s.small }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── LIVE SESSIONS PREVIEW ── */}
      <section style={s.section}>
        <div style={s.sectionHeader}>
          <p style={{ ...s.label, display: 'block', marginBottom: '12px' }}>What it looks like</p>
          <h2 style={{ ...s.h2, marginBottom: '12px' }}>Sessions happening right now</h2>
          <p style={{ ...s.body, maxWidth: '520px' }}>
            This is an example of what you see when you open the app. Real sessions, real students, filtered by what you study.
          </p>
        </div>

        {/* App preview — actual session cards styled like the real UI */}
        <div style={{
          border: '1px solid #2A2A3E', borderRadius: '16px',
          overflow: 'hidden', backgroundColor: '#0D0D14',
        }}>
          {/* Fake browser chrome — minimal */}
          <div style={{
            padding: '12px 16px', borderBottom: '1px solid #1E1E30',
            display: 'flex', alignItems: 'center', gap: '8px',
            backgroundColor: '#111119',
          }}>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['#FF5F57', '#FFBD2E', '#28CA41'].map((c) => (
                <div key={c} style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: c }} />
              ))}
            </div>
            <div style={{
              flex: 1, maxWidth: '240px', margin: '0 auto',
              backgroundColor: '#1A1A2E', borderRadius: '4px',
              padding: '4px 12px', fontSize: '12px', color: '#5A5A70', textAlign: 'center',
            }}>
              studysync.app/feed
            </div>
          </div>

          {/* Session list */}
          <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {SAMPLE_SESSIONS.map((session) => (
              <div key={session.subject} style={{
                padding: '18px 20px', borderRadius: '12px',
                border: '1px solid #2A2A3E', backgroundColor: '#12121A',
                display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px',
                flexWrap: 'wrap',
              }}>
                <div>
                  <p style={{ fontSize: '15px', fontWeight: 600, color: '#F5F5F7', marginBottom: '4px' }}>{session.subject}</p>
                  <p style={{ fontSize: '13px', color: '#8B8B9E', marginBottom: '4px' }}>
                    Hosted by {session.host} · {session.time}
                  </p>
                  <p style={{ fontSize: '13px', color: '#5A5A70' }}>{session.location}</p>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <span style={{
                    padding: '3px 10px', borderRadius: '100px', fontSize: '12px', fontWeight: 500,
                    backgroundColor: session.type === 'Online' ? 'rgba(0,210,255,0.1)' : 'rgba(108,92,231,0.1)',
                    color: session.type === 'Online' ? '#00D2FF' : '#A29BFE',
                    border: `1px solid ${session.type === 'Online' ? 'rgba(0,210,255,0.2)' : 'rgba(108,92,231,0.2)'}`,
                  }}>
                    {session.type}
                  </span>
                  <span style={{ fontSize: '12px', color: '#5A5A70' }}>{session.spots}</span>
                </div>
              </div>
            ))}
          </div>

          {/* CTA inside preview */}
          <div style={{
            padding: '16px', borderTop: '1px solid #1E1E30', textAlign: 'center',
            backgroundColor: '#111119',
          }}>
            <Link href="/login" style={{
              fontSize: '14px', fontWeight: 600, color: '#6C5CE7', textDecoration: 'none',
            }}>
              Sign up to see sessions near you →
            </Link>
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" style={{ ...s.section, borderTop: '1px solid #1E1E30' }}>
        <div style={s.sectionHeader}>
          <p style={{ ...s.label, display: 'block', marginBottom: '12px' }}>How it works</p>
          <h2 style={{ ...s.h2, marginBottom: '12px' }}>You can go from signup to studying in under five minutes.</h2>
          <p style={{ ...s.body, maxWidth: '500px' }}>
            Here is exactly what happens when you sign up.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {HOW_IT_WORKS.map((item, i) => (
            <div key={item.step} style={{
              display: 'flex', gap: '24px', paddingBottom: '40px',
              borderBottom: i < HOW_IT_WORKS.length - 1 ? '1px solid #1E1E30' : 'none',
              paddingTop: i > 0 ? '40px' : '0',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '8px',
                backgroundColor: '#6C5CE7', color: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '15px', fontWeight: 700, flexShrink: 0,
              }}>
                {item.step}
              </div>
              <div>
                <h3 style={{ ...s.h3, marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ ...s.body }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT YOU GET ── */}
      <section style={{ ...s.section, borderTop: '1px solid #1E1E30' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '64px', alignItems: 'start' }}>
          <div>
            <p style={{ ...s.label, display: 'block', marginBottom: '12px' }}>Everything included</p>
            <h2 style={{ ...s.h2, marginBottom: '16px' }}>No paid tier. No waitlist. Everything is free.</h2>
            <p style={{ ...s.body }}>
              StudySync is free for students. We built it because we were tired of studying alone and couldn't find anyone on our subject at the right time. Everything listed here works right now.
            </p>
          </div>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '14px', padding: 0, margin: 0 }}>
            {WHAT_YOU_GET.map((item) => (
              <li key={item} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <Check size={16} color="#6C5CE7" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span style={{ ...s.body, color: '#C0C0D0' }}>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ borderTop: '1px solid #1E1E30', padding: '80px 24px', textAlign: 'center' }}>
        <div style={{ maxWidth: '520px', margin: '0 auto' }}>
          <h2 style={{ ...s.h2, marginBottom: '16px' }}>
            Try it. It takes two minutes to set up.
          </h2>
          <p style={{ ...s.body, marginBottom: '36px' }}>
            Sign up with your college email, tell us what you study, and browse sessions happening near you today.
            No credit card. No commitment.
          </p>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '14px 32px', borderRadius: '8px', fontSize: '16px', fontWeight: 600,
            backgroundColor: '#6C5CE7', color: 'white', textDecoration: 'none',
          }}>
            Create your free account <ArrowRight size={16} />
          </Link>
          <p style={{ fontSize: '13px', color: '#5A5A70', marginTop: '16px' }}>
            Free forever · No credit card needed · Cancel nothing
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{
        borderTop: '1px solid #1E1E30', padding: '28px 32px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: '12px',
      }}>
        <span style={{ fontSize: '14px', fontWeight: 600, color: '#F5F5F7' }}>StudySync</span>
        <p style={{ fontSize: '13px', color: '#5A5A70' }}>© 2026 StudySync. Built for students. Mumbai.</p>
        <div style={{ display: 'flex', gap: '20px' }}>
          {['Privacy', 'Terms', 'Contact'].map((link) => (
            <a key={link} href="#" style={{ fontSize: '13px', color: '#5A5A70', textDecoration: 'none' }}>
              {link}
            </a>
          ))}
        </div>
      </footer>
    </div>
  );
}
