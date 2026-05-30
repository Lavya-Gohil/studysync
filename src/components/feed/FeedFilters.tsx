'use client';

import { useState } from 'react';
import { type SessionType, type StudyVibe, STUDY_VIBES } from '@/lib/types';
import { cn, getVibeClass } from '@/lib/utils';
import { Filter, MapPin, Globe, X, SlidersHorizontal } from 'lucide-react';

interface FeedFiltersProps {
  activeType: SessionType | 'both';
  activeVibe: StudyVibe | null;
  onTypeChange: (type: SessionType | 'both') => void;
  onVibeChange: (vibe: StudyVibe | null) => void;
}

const TYPE_OPTIONS: { value: SessionType | 'both'; label: string; icon: typeof Filter }[] = [
  { value: 'both', label: 'All', icon: SlidersHorizontal },
  { value: 'in-person', label: 'In-Person', icon: MapPin },
  { value: 'online', label: 'Online', icon: Globe },
];

export default function FeedFilters({
  activeType,
  activeVibe,
  onTypeChange,
  onVibeChange,
}: FeedFiltersProps) {
  const [showVibes, setShowVibes] = useState(true);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Type Filter */}
      <div className="flex items-center" style={{ gap: '12px' }}>
        {TYPE_OPTIONS.map((opt) => {
          const Icon = opt.icon;
          const isActive = activeType === opt.value;
          return (
            <button
              key={opt.value}
              onClick={() => onTypeChange(opt.value)}
              className={cn(
                'flex items-center rounded-xl text-sm font-medium transition-all duration-200',
                isActive
                  ? 'bg-brand-primary/15 text-brand-secondary border border-brand-primary/30'
                  : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary border border-border-default'
              )}
              style={{ gap: '8px', padding: '10px 20px' }}
            >
              <Icon size={14} />
              <span>{opt.label}</span>
            </button>
          );
        })}

        {/* Vibe toggle */}
        <button
          onClick={() => setShowVibes(!showVibes)}
          className={cn(
            'ml-auto flex items-center rounded-xl text-sm font-medium transition-all duration-200',
            showVibes || activeVibe
              ? 'bg-brand-primary/15 text-brand-secondary border border-brand-primary/30'
              : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary border border-border-default'
          )}
          style={{ gap: '8px', padding: '10px 20px' }}
        >
          <Filter size={14} />
          <span>Vibe</span>
        </button>
      </div>

      {/* Vibe Filter Row */}
      {showVibes && (
        <div className="flex flex-wrap animate-fade-in" style={{ gap: '12px' }}>
          {activeVibe && (
            <button
              onClick={() => onVibeChange(null)}
              className="flex items-center gap-1 rounded-full text-xs font-medium bg-error/10 text-error border border-error/20 hover:bg-error/20 transition-colors"
              style={{ padding: '8px 16px' }}
            >
              <X size={12} />
              Clear
            </button>
          )}
          {STUDY_VIBES.map((vibe) => (
            <button
              key={vibe.value}
              onClick={() => onVibeChange(activeVibe === vibe.value ? null : vibe.value)}
              className={cn(
                'vibe-tag transition-all duration-200',
                activeVibe === vibe.value
                  ? cn(getVibeClass(vibe.value), 'ring-2 ring-offset-1 ring-offset-bg-primary')
                  : 'bg-bg-secondary text-text-secondary border border-border-default hover:bg-bg-tertiary'
              )}
            >
              {vibe.value === 'pomodoro' && <span>{vibe.emoji}</span>}
              <span>{vibe.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
