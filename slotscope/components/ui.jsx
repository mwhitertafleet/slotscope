'use client';

export function Card({ children, style, className, onClick }) {
  return (
    <div
      className={className}
      onClick={onClick}
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.25rem',
        transition: 'border-color 0.2s',
        cursor: onClick ? 'pointer' : 'default',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Surface({ children, style }) {
  return (
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '0.75rem 1rem',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Label({ children }) {
  return (
    <span
      style={{
        display: 'block',
        fontSize: 11,
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        color: 'var(--txt-m)',
        marginBottom: 4,
      }}
    >
      {children}
    </span>
  );
}

export function Tag({ children, color = '#f0b429' }) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '3px 8px',
        borderRadius: 5,
        fontSize: 11,
        fontWeight: 600,
        background: color + '18',
        color: color,
        border: `1px solid ${color}35`,
        letterSpacing: '0.05em',
      }}
    >
      {children}
    </span>
  );
}

export function Button({ children, variant = 'default', onClick, style, disabled }) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 7,
    padding: '9px 18px',
    borderRadius: 'var(--radius-md)',
    fontSize: 13,
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: '1px solid',
    transition: 'all 0.15s',
    opacity: disabled ? 0.45 : 1,
    letterSpacing: '0.02em',
  };
  const variants = {
    primary: { background: 'var(--gold)', borderColor: 'var(--gold)', color: '#000' },
    outline: { background: 'transparent', borderColor: 'var(--border-b)', color: 'var(--txt)' },
    danger: { background: 'rgba(239,68,68,0.08)', borderColor: 'rgba(239,68,68,0.3)', color: '#ef4444' },
    default: { background: 'var(--surface)', borderColor: 'var(--border-b)', color: 'var(--txt)' },
  };
  return (
    <button
      style={{ ...base, ...variants[variant], ...style }}
      onClick={!disabled ? onClick : undefined}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export function Pill({ children, active, color = '#f0b429', onClick }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '6px 16px',
        borderRadius: 100,
        cursor: 'pointer',
        fontSize: 13,
        fontWeight: active ? 600 : 400,
        border: `1.5px solid ${active ? color : 'var(--border-b)'}`,
        background: active ? color + '18' : 'transparent',
        color: active ? color : 'var(--txt-m)',
        transition: 'all 0.15s',
        letterSpacing: '0.03em',
      }}
    >
      {children}
    </button>
  );
}

export function StatCard({ label, value, sub, color = 'var(--gold)', accentLine }) {
  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-md)',
        padding: '1.1rem',
        position: 'relative',
        overflow: 'hidden',
        borderTop: `2px solid ${accentLine || color}`,
      }}
    >
      <Label>{label}</Label>
      <div style={{ fontSize: 28, fontWeight: 700, color, lineHeight: 1.1, fontFamily: 'var(--font-cond)' }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: 'var(--txt-m)', marginTop: 5 }}>{sub}</div>}
    </div>
  );
}

export function TabBar({ tabs, active, onSelect }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 2,
        borderBottom: '1px solid var(--border)',
        marginBottom: '1.25rem',
        overflowX: 'auto',
      }}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onSelect(t.id)}
          style={{
            padding: '9px 18px',
            fontSize: 12,
            fontWeight: active === t.id ? 600 : 400,
            cursor: 'pointer',
            border: 'none',
            background: 'none',
            color: active === t.id ? 'var(--gold)' : 'var(--txt-m)',
            borderBottom: active === t.id ? '2px solid var(--gold)' : '2px solid transparent',
            marginBottom: -1,
            transition: 'all 0.15s',
            whiteSpace: 'nowrap',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  );
}

export function RtpBar({ value, max = 98, min = 88 }) {
  const pct = Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100));
  const color = value >= 95 ? '#10b981' : value >= 93 ? '#f0b429' : '#ef4444';
  return (
    <div style={{ height: 4, background: 'var(--border)', borderRadius: 2, overflow: 'hidden', marginTop: 5 }}>
      <div style={{ height: '100%', width: `${pct}%`, background: color, borderRadius: 2, transition: 'width 0.4s' }} />
    </div>
  );
}

export function FormField({ label, children }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <Label>{label}</Label>
      {children}
    </div>
  );
}

export const inputStyle = {
  width: '100%',
  padding: '9px 13px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border-b)',
  background: 'var(--surface)',
  fontSize: 14,
  color: 'var(--txt)',
  outline: 'none',
  appearance: 'none',
  fontFamily: 'var(--font-sans)',
};

export function SectionHeader({ label, title, right }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1.25rem', flexWrap: 'wrap', gap: 10 }}>
      <div>
        <Label>{label}</Label>
        <h2 style={{ fontFamily: 'var(--font-cond)', fontSize: 26, fontWeight: 700, letterSpacing: '0.03em', lineHeight: 1 }}>
          {title}
        </h2>
      </div>
      {right}
    </div>
  );
}
