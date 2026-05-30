import Skeleton, { SkeletonAvatar, SkeletonText, SkeletonButton } from '@/components/ui/Skeleton';

/**
 * ProfilePageSkeleton — shown while user profile data is loading.
 */
export default function ProfilePageSkeleton() {
  return (
    <div style={{ maxWidth: '760px', margin: '0 auto', padding: '32px' }} role="status" aria-busy="true" aria-label="Loading profile...">
      {/* Avatar + name block */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '24px', marginBottom: '40px', flexWrap: 'wrap' }}>
        <SkeletonAvatar size={96} />
        <div style={{ flex: 1 }}>
          <Skeleton width={180} height={22} borderRadius="4px" style={{ marginBottom: '10px' }} />
          <Skeleton width={120} height={14} borderRadius="4px" style={{ marginBottom: '8px' }} />
          <Skeleton width={200} height={13} borderRadius="4px" />
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '40px' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="card" style={{ padding: '20px 24px' }}>
            <Skeleton width={48} height={28} borderRadius="4px" style={{ marginBottom: '8px' }} />
            <Skeleton width={72} height={12} borderRadius="4px" />
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="card" style={{ padding: '24px', marginBottom: '24px' }}>
        <Skeleton width={80} height={13} borderRadius="4px" style={{ marginBottom: '16px' }} />
        <SkeletonText lines={3} />
      </div>

      {/* Sessions list */}
      <Skeleton width={140} height={15} borderRadius="4px" style={{ marginBottom: '16px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {[1, 2].map((i) => (
          <div key={i} className="card" style={{ padding: '20px 24px' }}>
            <Skeleton width="60%" height={15} borderRadius="4px" style={{ marginBottom: '10px' }} />
            <SkeletonText lines={2} />
          </div>
        ))}
      </div>
    </div>
  );
}
