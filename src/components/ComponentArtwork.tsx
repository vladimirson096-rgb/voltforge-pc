import { ComponentCategory } from '@/types/marketplace';

interface ComponentArtworkProps {
  category: ComponentCategory;
  accent?: string;
  brand?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ComponentArtwork({
  category,
  accent = '#10b981',
  brand,
  size = 'md',
}: ComponentArtworkProps) {
  const heightClass =
    size === 'sm' ? 'h-16 w-16' : size === 'lg' ? 'h-56 w-full' : 'h-36 w-full';

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] ${heightClass}`}
      style={{
        backgroundImage: `radial-gradient(circle at 50% 30%, ${accent}22, transparent 70%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)',
          backgroundSize: '18px 18px',
          color: 'var(--border-strong)',
        }}
      />

      {category === 'cpu' && (
        <svg viewBox="0 0 120 120" className="relative h-24 w-24" fill="none">
          <rect x="24" y="24" width="72" height="72" rx="10" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <rect x="38" y="38" width="44" height="44" rx="6" stroke="var(--text-muted)" strokeWidth="1.5" fill={`${accent}18`} />
          <path d="M46 60h28M60 46v28" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          {[36, 48, 60, 72, 84].map((p) => (
            <g key={p}>
              <line x1={p} y1="14" x2={p} y2="24" stroke={accent} strokeWidth="2" strokeLinecap="round" />
              <line x1={p} y1="96" x2={p} y2="106" stroke={accent} strokeWidth="2" strokeLinecap="round" />
              <line x1="14" y1={p} x2="24" y2={p} stroke={accent} strokeWidth="2" strokeLinecap="round" />
              <line x1="96" y1={p} x2="106" y2={p} stroke={accent} strokeWidth="2" strokeLinecap="round" />
            </g>
          ))}
        </svg>
      )}

      {category === 'gpu' && (
        <svg viewBox="0 0 150 96" className="relative h-24 w-32" fill="none">
          <rect x="14" y="22" width="122" height="52" rx="8" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <circle cx="44" cy="48" r="15" stroke={accent} strokeWidth="2" fill={`${accent}14`} />
          <circle cx="80" cy="48" r="15" stroke={accent} strokeWidth="2" fill={`${accent}14`} />
          <circle cx="114" cy="48" r="11" stroke="var(--text-muted)" strokeWidth="1.5" />
          <circle cx="44" cy="48" r="4" fill={accent} />
          <circle cx="80" cy="48" r="4" fill={accent} />
          <rect x="28" y="74" width="60" height="6" rx="2" fill={accent} opacity="0.7" />
        </svg>
      )}

      {category === 'motherboard' && (
        <svg viewBox="0 0 120 120" className="relative h-24 w-24" fill="none">
          <rect x="20" y="16" width="80" height="88" rx="8" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <rect x="40" y="30" width="26" height="26" rx="4" stroke={accent} strokeWidth="2" fill={`${accent}18`} />
          <line x1="76" y1="28" x2="76" y2="58" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
          <line x1="84" y1="28" x2="84" y2="58" stroke={accent} strokeWidth="3" strokeLinecap="round" />
          <line x1="34" y1="74" x2="84" y2="74" stroke={accent} strokeWidth="4" strokeLinecap="round" />
          <line x1="34" y1="86" x2="72" y2="86" stroke="var(--text-muted)" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}

      {category === 'ram' && (
        <svg viewBox="0 0 140 96" className="relative h-24 w-32" fill="none">
          <rect x="16" y="24" width="108" height="20" rx="4" stroke={accent} strokeWidth="2.2" fill="var(--bg-surface)" />
          <rect x="16" y="50" width="108" height="20" rx="4" stroke={accent} strokeWidth="2.2" fill="var(--bg-surface)" />
          <line x1="22" y1="24" x2="118" y2="24" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="22" y1="50" x2="118" y2="50" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
          {[30, 50, 70, 90].map((x) => (
            <g key={x}>
              <rect x={x} y="30" width="12" height="8" rx="1.5" fill={`${accent}40`} />
              <rect x={x} y="56" width="12" height="8" rx="1.5" fill={`${accent}40`} />
            </g>
          ))}
        </svg>
      )}

      {category === 'ssd' && (
        <svg viewBox="0 0 140 96" className="relative h-24 w-32" fill="none">
          <rect x="18" y="34" width="104" height="28" rx="4" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <rect x="34" y="40" width="24" height="16" rx="2" fill={`${accent}30`} stroke={accent} strokeWidth="1.5" />
          <rect x="64" y="40" width="18" height="16" rx="2" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.5" />
          <rect x="88" y="40" width="18" height="16" rx="2" fill="var(--bg-subtle)" stroke="var(--text-muted)" strokeWidth="1.5" />
          <path d="M18 43h-6v10h6" stroke={accent} strokeWidth="2" />
        </svg>
      )}

      {category === 'psu' && (
        <svg viewBox="0 0 130 100" className="relative h-24 w-28" fill="none">
          <rect x="18" y="20" width="94" height="60" rx="8" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <circle cx="52" cy="50" r="19" stroke={accent} strokeWidth="2" fill={`${accent}14`} />
          <circle cx="52" cy="50" r="6" fill={accent} />
          <rect x="82" y="34" width="18" height="8" rx="2" fill={accent} opacity="0.7" />
          <rect x="82" y="48" width="18" height="8" rx="2" fill="var(--text-muted)" opacity="0.5" />
          <rect x="82" y="62" width="18" height="6" rx="2" fill="var(--text-muted)" opacity="0.4" />
        </svg>
      )}

      {category === 'case' && (
        <svg viewBox="0 0 110 120" className="relative h-24 w-24" fill="none">
          <rect x="28" y="14" width="54" height="92" rx="7" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <rect x="36" y="24" width="38" height="54" rx="4" stroke="var(--text-muted)" strokeWidth="1.5" fill={`${accent}10`} />
          <circle cx="55" cy="40" r="9" stroke={accent} strokeWidth="1.8" />
          <circle cx="55" cy="63" r="9" stroke={accent} strokeWidth="1.8" />
          <line x1="36" y1="90" x2="74" y2="90" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}

      {category === 'cooling' && (
        <svg viewBox="0 0 120 120" className="relative h-24 w-24" fill="none">
          <rect x="24" y="24" width="72" height="72" rx="14" stroke={accent} strokeWidth="2.5" fill="var(--bg-surface)" />
          <circle cx="60" cy="60" r="24" stroke={accent} strokeWidth="2" fill={`${accent}14`} />
          <path d="M60 36c6 8 6 16 0 24M84 60c-8 6-16 6-24 0M60 84c-6-8-6-16 0-24M36 60c8-6 16-6 24 0" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <circle cx="60" cy="60" r="5" fill={accent} />
        </svg>
      )}

      {brand && size !== 'sm' && (
        <span className="absolute right-2.5 top-2.5 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 font-display text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {brand}
        </span>
      )}
    </div>
  );
}
