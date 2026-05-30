import Skeleton, { SkeletonAvatar, SkeletonText, SkeletonButton } from '@/components/ui/Skeleton';

/**
 * SessionCardSkeleton — exact layout mirror of SessionCard.
 * Shown while real data is loading from Supabase.
 */
export default function SessionCardSkeleton() {
  return (
    <div
      className="card"
      style={{ padding: '28px 28px 24px' }}
      role="status"
      aria-label="Loading session..."
      aria-busy="true"
    >
      {/* Header: avatar + host name + vibe badge */}
      <div className="flex items-start justify-between" style={{ marginBottom: '20px' }}>
        <div className="flex items-center" style={{ gap: '14px' }}>
          <SkeletonAvatar size={44} />
          <div>
            <Skeleton width={112} height={13} borderRadius="4px" style={{ marginBottom: '8px' }} />
            <Skeleton width={80} height={11} borderRadius="4px" />
          </div>
        </div>
        {/* Vibe badge */}
        <Skeleton width={64} height={24} borderRadius="100px" />
      </div>

      {/* Subject title */}
      <Skeleton width="72%" height={16} borderRadius="4px" style={{ marginBottom: '16px' }} />

      {/* Meta details: date, location, seats */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', marginBottom: '20px' }}>
        <Skeleton width="50%" height={12} borderRadius="4px" />
        <Skeleton width="65%" height={12} borderRadius="4px" />
        <Skeleton width="40%" height={12} borderRadius="4px" />
      </div>

      {/* Description */}
      <SkeletonText lines={2} />

      {/* Action row */}
      <div
        className="flex items-center border-t border-border-subtle"
        style={{ gap: '10px', paddingTop: '18px', marginTop: '20px' }}
      >
        <SkeletonButton />
        <Skeleton width={40} height={40} borderRadius="8px" />
        <Skeleton width={40} height={40} borderRadius="8px" />
      </div>
    </div>
  );
}
