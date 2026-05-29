import { cn } from '@/lib/utils';

export default function SessionCardSkeleton() {
  return (
    <div className="card" style={{ padding: '28px 28px 24px' }}>
      {/* Header */}
      <div className="flex items-start justify-between" style={{ marginBottom: '20px' }}>
        <div className="flex items-center" style={{ gap: '14px' }}>
          <div className="w-12 h-12 rounded-full bg-bg-tertiary animate-pulse" />
          <div>
            <div className="h-3.5 w-28 rounded bg-bg-tertiary animate-pulse" style={{ marginBottom: '8px' }} />
            <div className="h-2.5 w-20 rounded bg-bg-tertiary animate-pulse" />
          </div>
        </div>
        <div className="h-6 w-14 rounded-full bg-bg-tertiary animate-pulse" />
      </div>

      {/* Subject */}
      <div className="h-4 w-3/4 rounded bg-bg-tertiary animate-pulse" style={{ marginBottom: '16px' }} />

      {/* Details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <div className="h-3 w-1/2 rounded bg-bg-tertiary animate-pulse" />
        <div className="h-3 w-2/3 rounded bg-bg-tertiary animate-pulse" />
        <div className="h-3 w-2/5 rounded bg-bg-tertiary animate-pulse" />
      </div>

      {/* Vibe tag */}
      <div className="h-7 w-24 rounded-full bg-bg-tertiary animate-pulse" style={{ marginBottom: '18px' }} />

      {/* Description */}
      <div style={{ marginBottom: '20px' }}>
        <div className="h-3 w-full rounded bg-bg-tertiary animate-pulse" style={{ marginBottom: '6px' }} />
        <div className="h-3 w-4/5 rounded bg-bg-tertiary animate-pulse" />
      </div>

      {/* Actions */}
      <div className="flex items-center border-t border-border-subtle" style={{ gap: '10px', paddingTop: '18px' }}>
        <div className="flex-1 h-10 rounded-xl bg-bg-tertiary animate-pulse" />
        <div className="w-10 h-10 rounded-xl bg-bg-tertiary animate-pulse" />
        <div className="w-10 h-10 rounded-xl bg-bg-tertiary animate-pulse" />
      </div>
    </div>
  );
}
