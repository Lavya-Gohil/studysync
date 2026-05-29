'use client';

import Link from 'next/link';
import { Zap, Users, MapPin, Globe, ArrowRight, CheckCircle, Sparkles, BookOpen, Timer, MessageCircle, Star, TrendingUp } from 'lucide-react';

const FEATURES = [
  {
    icon: MapPin,
    color: '#6C5CE7',
    title: 'Find Study Spots',
    desc: 'Discover the best cafés, libraries, and campus spots where students actually get work done.',
  },
  {
    icon: Globe,
    color: '#00D2FF',
    title: 'Online Study Rooms',
    desc: 'Join live virtual rooms with Pomodoro timers and real-time chat. Stay accountable together.',
  },
  {
    icon: Users,
    color: '#00B894',
    title: 'Study Squad',
    desc: 'Match with students at your college, studying your subjects, with the same energy as you.',
  },
  {
    icon: Timer,
    color: '#FDCB6E',
    title: 'Pomodoro Sessions',
    desc: 'Structured 25/5 focus blocks to keep you on track, with study partners holding you accountable.',
  },
  {
    icon: MessageCircle,
    color: '#E17055',
    title: 'Session Chat',
    desc: 'Coordinate before, during, and after sessions. Plan what to cover, share notes, stay connected.',
  },
  {
    icon: TrendingUp,
    color: '#A29BFE',
    title: 'Study Streaks',
    desc: 'Track your daily sessions, build streaks, and see yourself on the leaderboard of top students.',
  },
];

const VIBES = [
  { emoji: '🤫', label: 'Silent Study', color: 'rgba(108,92,231,0.15)', border: 'rgba(108,92,231,0.3)' },
  { emoji: '🍅', label: 'Pomodoro', color: 'rgba(225,112,85,0.15)', border: 'rgba(225,112,85,0.3)' },
  { emoji: '💬', label: 'Group Discussion', color: 'rgba(0,206,201,0.15)', border: 'rgba(0,206,201,0.3)' },
  { emoji: '💻', label: 'Coding Session', color: 'rgba(0,210,255,0.15)', border: 'rgba(0,210,255,0.3)' },
  { emoji: '📝', label: 'Exam Prep', color: 'rgba(253,203,110,0.15)', border: 'rgba(253,203,110,0.3)' },
  { emoji: '☕', label: 'Casual Study', color: 'rgba(162,155,254,0.15)', border: 'rgba(162,155,254,0.3)' },
];

const TESTIMONIALS = [
  { name: 'Priya S.', college: 'IIT Bombay', text: 'Found my entire study group for GATE prep here. We meet 3x a week at the library. Best decision ever.', streak: 34 },
  { name: 'Aryan P.', college: 'NMIMS Mumbai', text: 'The Pomodoro rooms are insane. I get more done in 2 hours here than in a whole day alone.', streak: 12 },
  { name: 'Sneha I.', college: 'Wilson College', text: 'CA Foundation is brutal but having accountability partners on StudySync made it so much easier.', streak: 45 },
];

export default function LandingPage() {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#0A0A0F', color: '#F5F5F7', fontFamily: "'Inter', system-ui, sans-serif" }}>

      {/* ===== NAVBAR ===== */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 40px', height: '72px',
        background: 'rgba(10,10,15,0.85)', backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={18} color="white" />
          </div>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#F5F5F7' }}>StudySync</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Link href="/login" style={{
            padding: '10px 20px', borderRadius: '12px', fontSize: '14px', fontWeight: 500,
            color: '#8B8B9E', textDecoration: 'none', transition: 'color 0.2s',
          }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#F5F5F7')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#8B8B9E')}
          >
            Log in
          </Link>
          <Link href="/login" style={{
            padding: '10px 24px', borderRadius: '12px', fontSize: '14px', fontWeight: 600,
            background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)',
            color: 'white', textDecoration: 'none',
            boxShadow: '0 0 20px rgba(108,92,231,0.3)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 0 30px rgba(108,92,231,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 20px rgba(108,92,231,0.3)'; }}
          >
            Get Started Free
          </Link>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', textAlign: 'center',
        padding: '120px 24px 80px', position: 'relative', overflow: 'hidden',
      }}>
        {/* Background blobs */}
        <div style={{
          position: 'absolute', width: '600px', height: '600px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(108,92,231,0.18) 0%, transparent 70%)',
          top: '-100px', right: '-150px', pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', width: '500px', height: '500px', borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,210,255,0.12) 0%, transparent 70%)',
          bottom: '-80px', left: '-100px', pointerEvents: 'none',
        }} />
        {/* Grid pattern */}
        <div style={{
          position: 'absolute', inset: 0, opacity: 0.03,
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)',
          backgroundSize: '60px 60px', pointerEvents: 'none',
        }} />

        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '8px',
          padding: '8px 16px', borderRadius: '100px',
          background: 'rgba(108,92,231,0.12)', border: '1px solid rgba(108,92,231,0.25)',
          marginBottom: '32px', fontSize: '13px', fontWeight: 500, color: '#A29BFE',
        }}>
          <Sparkles size={14} />
          Now live in Mumbai · Join 2,000+ students
        </div>

        {/* Main heading */}
        <h1 style={{
          fontSize: 'clamp(42px, 7vw, 80px)', fontWeight: 800, lineHeight: 1.1,
          marginBottom: '24px', maxWidth: '900px',
        }}>
          Study better,{' '}
          <span style={{
            background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            together.
          </span>
        </h1>

        <p style={{
          fontSize: 'clamp(16px, 2vw, 20px)', color: '#8B8B9E', maxWidth: '600px',
          lineHeight: 1.7, marginBottom: '48px',
        }}>
          Find productive students near you, join live study rooms, and build the accountability
          habit that actually makes you study. Made for Mumbai students.
        </p>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center', marginBottom: '64px' }}>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '16px 36px', borderRadius: '14px', fontSize: '16px', fontWeight: 600,
            background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', color: 'white',
            textDecoration: 'none', boxShadow: '0 0 40px rgba(108,92,231,0.35)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(108,92,231,0.5)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(108,92,231,0.35)'; }}
          >
            Start Studying Free <ArrowRight size={18} />
          </Link>
          <a href="#how-it-works" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '16px 36px', borderRadius: '14px', fontSize: '16px', fontWeight: 600,
            background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)',
            color: '#F5F5F7', textDecoration: 'none', transition: 'background 0.2s',
          }}
            onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
          >
            See how it works
          </a>
        </div>

        {/* Social proof */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', flexWrap: 'wrap', justifyContent: 'center' }}>
          {[
            { label: '2,000+', sub: 'Students' },
            { label: '500+', sub: 'Sessions/week' },
            { label: '50+', sub: 'Study spots' },
          ].map((stat) => (
            <div key={stat.label} style={{ textAlign: 'center' }}>
              <p style={{ fontSize: '24px', fontWeight: 800, color: '#F5F5F7', lineHeight: 1 }}>{stat.label}</p>
              <p style={{ fontSize: '13px', color: '#5A5A70', marginTop: '4px' }}>{stat.sub}</p>
            </div>
          ))}
          <div style={{ width: '1px', height: '40px', background: '#2A2A3E' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="#FDCB6E" color="#FDCB6E" />)}
            <span style={{ fontSize: '13px', color: '#8B8B9E', marginLeft: '4px' }}>4.9 rating</span>
          </div>
        </div>
      </section>

      {/* ===== STUDY VIBES ===== */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#A29BFE', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>Study Your Way</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, lineHeight: 1.2 }}>Pick your vibe, find your people</h2>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', justifyContent: 'center' }}>
          {VIBES.map((v) => (
            <div key={v.label} style={{
              display: 'flex', alignItems: 'center', gap: '10px',
              padding: '14px 22px', borderRadius: '100px',
              background: v.color, border: `1px solid ${v.border}`,
              fontSize: '15px', fontWeight: 500, color: '#F5F5F7',
              cursor: 'pointer', transition: 'transform 0.2s',
            }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              <span style={{ fontSize: '20px' }}>{v.emoji}</span>
              {v.label}
            </div>
          ))}
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#00D2FF', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>How It Works</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, lineHeight: 1.2 }}>From zero to study squad in 3 steps</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {[
            { step: '01', icon: '📱', title: 'Create your profile', desc: 'Tell us your college, subjects, and study style. Takes 2 minutes.' },
            { step: '02', icon: '🔍', title: 'Find or create a session', desc: 'Browse sessions near you or online, filtered by subject, vibe, and time.' },
            { step: '03', icon: '🚀', title: 'Show up & study', desc: 'Meet your study partners, use the built-in timer, and track your streak.' },
          ].map((item) => (
            <div key={item.step} style={{
              padding: '36px 32px', borderRadius: '20px',
              background: '#12121A', border: '1px solid #2A2A3E',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(108,92,231,0.4)'; e.currentTarget.style.transform = 'translateY(-4px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A3E'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#5A5A70', letterSpacing: '2px', marginBottom: '20px' }}>{item.step}</div>
              <div style={{ fontSize: '40px', marginBottom: '20px' }}>{item.icon}</div>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '12px' }}>{item.title}</h3>
              <p style={{ fontSize: '15px', color: '#8B8B9E', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== FEATURES GRID ===== */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#00B894', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>Features</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, lineHeight: 1.2 }}>Everything you need to study smarter</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {FEATURES.map((f) => (
            <div key={f.title} style={{
              padding: '32px 28px', borderRadius: '20px',
              background: '#12121A', border: '1px solid #2A2A3E',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = `${f.color}40`; e.currentTarget.style.transform = 'translateY(-3px)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#2A2A3E'; e.currentTarget.style.transform = 'translateY(0)'; }}
            >
              <div style={{
                width: '48px', height: '48px', borderRadius: '14px',
                background: `${f.color}18`, border: `1px solid ${f.color}30`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px',
              }}>
                <f.icon size={22} color={f.color} />
              </div>
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '10px' }}>{f.title}</h3>
              <p style={{ fontSize: '14px', color: '#8B8B9E', lineHeight: 1.65 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section style={{ padding: '80px 24px', maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '64px' }}>
          <p style={{ fontSize: '13px', fontWeight: 600, color: '#FDCB6E', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px' }}>Students Love It</p>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, lineHeight: 1.2 }}>Real results from real students</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} style={{
              padding: '32px 28px', borderRadius: '20px',
              background: '#12121A', border: '1px solid #2A2A3E',
            }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="#FDCB6E" color="#FDCB6E" />)}
              </div>
              <p style={{ fontSize: '15px', color: '#C0C0D0', lineHeight: 1.7, marginBottom: '24px' }}>"{t.text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <p style={{ fontSize: '14px', fontWeight: 600, color: '#F5F5F7' }}>{t.name}</p>
                  <p style={{ fontSize: '12px', color: '#5A5A70', marginTop: '2px' }}>{t.college}</p>
                </div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '6px',
                  padding: '6px 12px', borderRadius: '100px',
                  background: 'rgba(253,203,110,0.1)', border: '1px solid rgba(253,203,110,0.2)',
                }}>
                  <span style={{ fontSize: '14px' }}>🔥</span>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#FDCB6E' }}>{t.streak} days</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section style={{ padding: '80px 24px 120px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(108,92,231,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', borderRadius: '100px',
            background: 'rgba(0,184,148,0.12)', border: '1px solid rgba(0,184,148,0.25)',
            marginBottom: '28px', fontSize: '13px', fontWeight: 500, color: '#00B894',
          }}>
            <CheckCircle size={14} />
            Free forever · No credit card needed
          </div>
          <h2 style={{ fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 800, lineHeight: 1.1, marginBottom: '20px' }}>
            Ready to find your<br />
            <span style={{ background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              study squad?
            </span>
          </h2>
          <p style={{ fontSize: '18px', color: '#8B8B9E', marginBottom: '48px', maxWidth: '500px', margin: '0 auto 48px' }}>
            Join thousands of students in Mumbai already using StudySync to study smarter.
          </p>
          <Link href="/login" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '18px 48px', borderRadius: '16px', fontSize: '18px', fontWeight: 700,
            background: 'linear-gradient(135deg, #6C5CE7, #A29BFE)', color: 'white',
            textDecoration: 'none', boxShadow: '0 0 60px rgba(108,92,231,0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s',
          }}
            onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 0 80px rgba(108,92,231,0.6)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 0 60px rgba(108,92,231,0.4)'; }}
          >
            <Zap size={20} /> Get Started Free
          </Link>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer style={{
        borderTop: '1px solid #1E1E30', padding: '32px 40px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '28px', height: '28px', borderRadius: '8px',
            background: 'linear-gradient(135deg, #6C5CE7, #00D2FF)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Zap size={14} color="white" />
          </div>
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#F5F5F7' }}>StudySync</span>
        </div>
        <p style={{ fontSize: '13px', color: '#5A5A70' }}>© 2026 StudySync. Built for students, by students. Mumbai 🇮🇳</p>
        <div style={{ display: 'flex', gap: '24px' }}>
          {['Privacy', 'Terms', 'Contact'].map((link) => (
            <a key={link} href="#" style={{ fontSize: '13px', color: '#5A5A70', textDecoration: 'none', transition: 'color 0.2s' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#A29BFE')}
              onMouseLeave={(e) => (e.currentTarget.style.color = '#5A5A70')}
            >{link}</a>
          ))}
        </div>
      </footer>
    </div>
  );
}
