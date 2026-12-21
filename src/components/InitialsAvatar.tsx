// Initials avatar — replaces external portrait photos (randomuser.me etc.).
// Deterministic colour from the existing palette, keyed by name.
const PALETTE = [
  { bg: 'rgba(2,132,199,0.12)', fg: '#0079BB' },   // primary blue
  { bg: 'rgba(13,148,136,0.12)', fg: '#008277' },  // secondary teal
  { bg: 'rgba(124,58,237,0.12)', fg: '#6D28D9' },  // tertiary violet
  { bg: 'rgba(217,119,6,0.12)', fg: '#B45309' },   // amber
];

export function initialsOf(name: string): string {
  return name.replace(/^Dr\.\s*/i, '').split(/\s+/).filter(Boolean)
    .slice(0, 2).map(w => w[0]!.toUpperCase()).join('');
}

export default function InitialsAvatar({ name, className = '', textClassName = 'text-xs' }: {
  name: string; className?: string; textClassName?: string;
}) {
  const hash = [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
  const c = PALETTE[hash % PALETTE.length];
  return (
    <div role="img" aria-label={name} title={name}
      className={`flex items-center justify-center font-bold shrink-0 select-none ${textClassName} ${className}`}
      style={{ backgroundColor: c.bg, color: c.fg }}>
      {initialsOf(name)}
    </div>
  );
}
