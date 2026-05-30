import { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

interface SkeletonProps {
  className?: string;
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
  style?: CSSProperties;
}

/**
 * Skeleton — a generic shimmer placeholder.
 * Uses the `.skeleton` class defined in globals.css (neutral grey, no colour tint).
 *
 * Usage:
 *   <Skeleton height={20} width="60%" />
 *   <Skeleton className="w-full h-10 rounded-full" />
 */
export default function Skeleton({ className, width, height, borderRadius, style }: SkeletonProps) {
  return (
    <div
      className={cn('skeleton', className)}
      style={{
        width,
        height,
        borderRadius,
        display: 'block',
        ...style,
      }}
    />
  );
}

// ── Preset skeletons for common UI patterns ──────────────────────────────

/** A text line skeleton — defaults to a single line of body text height */
export function SkeletonText({ width = '100%', lines = 1 }: { width?: string | number; lines?: number }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width }}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          height={14}
          // Make last line slightly shorter so it looks more natural
          width={lines > 1 && i === lines - 1 ? '75%' : '100%'}
          borderRadius="4px"
        />
      ))}
    </div>
  );
}

/** A circular avatar skeleton */
export function SkeletonAvatar({ size = 40 }: { size?: number }) {
  return <Skeleton width={size} height={size} borderRadius="50%" />;
}

/** A full-width button skeleton */
export function SkeletonButton({ width = '100%' }: { width?: string | number }) {
  return <Skeleton width={width} height={40} borderRadius="8px" />;
}
