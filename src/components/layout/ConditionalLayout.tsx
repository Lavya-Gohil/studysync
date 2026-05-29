'use client';

import { usePathname } from 'next/navigation';
import Navbar from '@/components/layout/Navbar';
import { type ReactNode } from 'react';

// Pages that have their own full-screen layout (no shared Navbar)
const NO_NAVBAR_PATHS = ['/', '/login', '/onboarding'];

export default function ConditionalLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const showNavbar = !NO_NAVBAR_PATHS.includes(pathname);

  if (!showNavbar) {
    // Landing, login, onboarding — full-screen, no padding
    return <>{children}</>;
  }

  // App pages — show Navbar with proper padding
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: '112px', paddingBottom: '48px', minHeight: '100vh' }}>
        {children}
      </main>
      <style>{`
        @media (max-width: 767px) {
          main { padding-top: 12px !important; padding-bottom: 88px !important; }
        }
      `}</style>
    </>
  );
}
