'use client';

import { useState, useMemo } from 'react';
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell,
} from 'recharts';
import {
  CASINOS, STATE_INFO, MAKERS, STATE_AVG, VOL_COLOR,
  MOCK_OBS, genMonthlyRTP,
} from '../lib/data';
import {
  Card, Surface, Label, Tag, Button, Pill, StatCard,
  TabBar, RtpBar, FormField, inputStyle, SectionHeader,
} from './ui';

/* ─────────────────── LAYOUT ─────────────────── */

const WRAP = { maxWidth: 1280, margin: '0 auto', padding: '1.75rem 1.25rem' };
const WRAP_NARROW = { maxWidth: 860, margin: '0 auto', padding: '1.75rem 1.25rem' };

/* ─────────────────── AGE GATE ─────────────────── */

function AgeGate({ onAccept }) {
  const [checked, setChecked] = useState(false);
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1.5rem', background: 'var(--bg)' }}>
      <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 18, maxWidth: 520, width: '100%', padding: '3rem 2.25rem', borderTop: '3px solid var(--gold)', textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: '1rem' }}>🎰</div>
        <h1 style={{ fontFamily: 'var(--font-cond)', fontSize: 36, fontWeight: 700, letterSpacing: '0.04em', marginBottom: 8, color: 'var(--gold)' }}>
          AGE VERIFICATION
        </h1>
        <p style={{ color: 'var(--txt-m)', fontSize: 14, lineHeight: 1.75, marginBottom: '1.5rem' }}>
          SlotScope is a public data intelligence platform providing casino and slot machine RTP analytics. 
          This platform contains gambling-related information restricted to adults age <strong style={{ color: 'var(--txt)' }}>21 and older</strong>.
        </p>
        <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 10, padding: '1rem 1.25rem', marginBottom: '1.5rem', textAlign: 'left' }}>
          <p style={{ fontSize: 13, color: 'var(--txt)', lineHeight: 1.8 }}>
            <strong style={{ color: '#ef4444' }}>⚠ Important:</strong> SlotScope does NOT offer gambling services, accept wagers, or facilitate betting of any kind. All data is aggregated from public regulatory sources for informational purposes only. Past RTP data does not predict future machine performance.
          </p>
        </div>
        <label style={{ display: 'flex', gap: 12, textAlign: 'left', cursor: 'pointer', marginBottom: '1.75rem' }}>
          <input
            type="checkbox"
            checked={checked}
            onChange={e => setChecked(e.target.checked)}
            style={{ marginTop: 3, width: 17, height: 17, accentColor: 'var(--gold)', flexShrink: 0 }}
          />
          <span style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.75 }}>
            I confirm I am <strong style={{ color: 'var(--txt)' }}>21 years of age or older</strong>, have read and agree to the Terms of Service, and understand this is a data analytics platform — not a gambling service.
          </span>
        </label>
        <Button
          variant="primary"
          onClick={onAccept}
          disabled={!checked}
          style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '13px' }}
        >
          Enter SlotScope — Data Platform
        </Button>
        <div style={{ marginTop: '1.25rem', display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
          {['NCPG Helpline: 1-800-522-4700', 'ncpgambling.org', 'gamblersanonymous.org'].map(r => (
            <span key={r} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6, padding: '4px 10px', fontSize: 11, color: 'var(--txt-m)' }}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── DISCLAIMER BANNER ─────────────────── */

function DisclaimerBanner() {
  return (
    <div style={{ background: 'rgba(239,68,68,0.07)', borderBottom: '1px solid rgba(239,68,68,0.2)', padding: '7px 1.5rem', fontSize: 12, textAlign: 'center', color: '#8896a8' }}>
      <strong style={{ color: '#ef4444' }}>DATA ONLY — NOT GAMBLING.</strong> SlotScope aggregates public gaming commission reports for informational purposes.
      Past RTP ≠ future results. Must be 21+.{' '}
      <strong style={{ color: '#f59e0b' }}>Problem gambling? Call 1-800-522-4700</strong>
    </div>
  );
}

/* ─────────────────── NAV ─────────────────── */

function Nav({ view, setView }) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'casinos', label: 'Casinos' },
    { id: 'machines', label: 'Slot Machines' },
    { id: 'analytics', label: 'Analytics' },
    { id: 'community', label: 'Community' },
    { id: 'terms', label: 'Terms & Compliance' },
  ];
  return (
    <nav style={{ position: 'sticky', top: 0, zIndex: 100, background: 'rgba(6,9,15,0.96)', backdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', padding: '0 1.25rem', height: 60 }}>
      <div
        style={{ display: 'flex', alignItems: 'center', gap: 8, marginRight: '1.5rem', cursor: 'pointer', flexShrink: 0 }}
        onClick={() => setView('home')}
      >
        <span style={{ fontSize: 22, fontFamily: 'var(--font-cond)', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--gold)' }}>
          SLOT<span style={{ color: 'var(--cyan)' }}>SCOPE</span>
        </span>
      </div>
      <div style={{ display: 'flex', gap: 2, flex: 1, overflowX: 'auto' }}>
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setView(t.id)}
            style={{
              padding: '7px 14px',
              fontSize: 12,
              fontWeight: view === t.id ? 600 : 400,
              cursor: 'pointer',
              border: '1px solid',
              borderRadius: 7,
              background: view === t.id ? 'var(--gold-dim)' : 'none',
              borderColor: view === t.id ? 'rgba(240,180,41,0.35)' : 'transparent',
              color: view === t.id ? 'var(--gold)' : 'var(--txt-m)',
              whiteSpace: 'nowrap',
              transition: 'all 0.15s',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 'auto', paddingLeft: '1rem', flexShrink: 0, fontSize: 11, fontWeight: 600, color: 'var(--green)', letterSpacing: '0.08em' }}>
        <span className="animate-pulse" style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
        LIVE DATA
      </div>
    </nav>
  );
}

/* ─────────────────── HOME PAGE ─────────────────── */

function HomePage({ setView }) {
  const features = [
    { icon: '🏛️', title: 'Casino Directory', desc: 'Browse all licensed casinos in AZ, NV, and NJ with machine counts, regulator info, and authority details.', action: 'casinos' },
    { icon: '🎰', title: 'Machine RTP Lookup', desc: 'Search 8 manufacturers and 100+ game titles. View base RTP, volatility, denomination data, and 18-month trends.', action: 'machines' },
    { icon: '📈', title: 'Trend Analytics', desc: 'State-by-state RTP charts, volatility distributions, manufacturer comparisons, and historical top-performer rankings.', action: 'analytics' },
    { icon: '👥', title: 'Community Intelligence', desc: 'Player-submitted session data: wins/losses, jackpot timing, machine behavior, and denomination observations.', action: 'community' },
  ];
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '4rem 1.5rem 3rem', position: 'relative' }}>
        <Tag color="var(--gold)" style={{ marginBottom: '1rem', display: 'inline-block' }}>
          Public Data Intelligence Platform — Not a Gambling Service
        </Tag>
        <h1 style={{ fontFamily: 'var(--font-cond)', fontSize: 'clamp(44px, 8vw, 84px)', fontWeight: 700, letterSpacing: '0.04em', lineHeight: 0.95, marginBottom: '0.75rem' }}>
          <span style={{ color: 'var(--gold)' }}>SLOT</span>
          <span style={{ color: 'var(--cyan)' }}>SCOPE</span>
          <br />
          <span style={{ fontSize: '50%', color: 'var(--txt-m)', fontWeight: 400, letterSpacing: '0.08em' }}>CASINO RTP INTELLIGENCE</span>
        </h1>
        <p style={{ color: 'var(--txt-m)', maxWidth: 540, margin: '0 auto 2rem', fontSize: 16, lineHeight: 1.75, fontWeight: 300 }}>
          The most comprehensive public slot machine analytics platform — aggregating state gaming commission reports,
          manufacturer PAR sheets, and crowdsourced player observations across Arizona, Nevada, and New Jersey.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button variant="primary" onClick={() => setView('machines')} style={{ fontSize: 14 }}>🎰 Explore Slot Data</Button>
          <Button onClick={() => setView('analytics')} style={{ fontSize: 14 }}>📊 View Analytics</Button>
        </div>
      </div>

      <div style={WRAP}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: '1.5rem' }}>
          {[
            { label: 'Machines Tracked', value: '219,000+', sub: 'Across 3 states', color: 'var(--gold)' },
            { label: 'States Monitored', value: '3', sub: 'AZ · NV · NJ', color: 'var(--cyan)' },
            { label: 'Data Points', value: '4.2M+', sub: 'From regulatory reports', color: 'var(--green)' },
            { label: 'Community Reports', value: '12,847', sub: 'Player observations', color: 'var(--purple)' },
          ].map(s => <StatCard key={s.label} {...s} />)}
        </div>

        {/* Sources + State RTPs */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: '1.5rem' }}>
          <Card>
            <Label>Data Sources</Label>
            <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>Official state gaming regulatory bodies</p>
            {[
              { abbr: 'ADG', name: 'Arizona Dept. of Gaming', url: 'azgaming.gov', color: '#ef4444' },
              { abbr: 'NGCB', name: 'Nevada Gaming Control Board', url: 'gaming.nv.gov', color: 'var(--gold)' },
              { abbr: 'DGE', name: 'NJ Division of Gaming Enforcement', url: 'nj.gov/oag/ge', color: 'var(--cyan)' },
            ].map(s => (
              <div key={s.abbr} style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 8, background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 8, padding: '8px 12px' }}>
                <span style={{ fontFamily: 'var(--font-cond)', fontWeight: 700, fontSize: 16, color: s.color, letterSpacing: '0.04em', minWidth: 36 }}>{s.abbr}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{s.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--txt-m)', fontFamily: 'var(--font-mono)' }}>{s.url}</div>
                </div>
              </div>
            ))}
          </Card>
          <Card>
            <Label>Statewide RTP Averages — All Denominations</Label>
            <p style={{ fontWeight: 600, marginBottom: '0.75rem' }}>From state gaming commission reports</p>
            {STATE_AVG.map(s => {
              const pct = ((s.avgRTP - 88) / 12 * 100).toFixed(0);
              return (
                <div key={s.state} style={{ marginBottom: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>{s.state} <span style={{ fontSize: 11, color: 'var(--txt-m)', fontWeight: 400 }}>({s.src})</span></span>
                    <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700, fontSize: 15 }}>{s.avgRTP}%</span>
                  </div>
                  <RtpBar value={s.avgRTP} />
                  <div style={{ fontSize: 11, color: 'var(--txt-m)', marginTop: 3 }}>{s.machines.toLocaleString()} machines · {s.casinos} casinos</div>
                </div>
              );
            })}
          </Card>
        </div>

        {/* Feature cards */}
        <SectionHeader label="Platform Features" title="What SlotScope Offers" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 12 }}>
          {features.map(f => (
            <Card key={f.title} onClick={() => setView(f.action)} style={{ cursor: 'pointer' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{f.icon}</div>
              <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 15 }}>{f.title}</div>
              <div style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.7, marginBottom: '1rem' }}>{f.desc}</div>
              <Button onClick={() => setView(f.action)}>Explore →</Button>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── CASINOS PAGE ─────────────────── */

function CasinoPage() {
  const [state, setState] = useState('NV');
  const [sel, setSel] = useState(null);
  const casinos = CASINOS[state];
  const si = STATE_INFO[state];

  return (
    <div style={WRAP}>
      <SectionHeader
        label="Casino Directory"
        title="Browse by State"
        right={
          <div style={{ display: 'flex', gap: 8 }}>
            {['AZ', 'NV', 'NJ'].map(s => (
              <Pill key={s} active={state === s} onClick={() => { setState(s); setSel(null); }}>{s}</Pill>
            ))}
          </div>
        }
      />

      <Surface style={{ marginBottom: '1rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div><Label>Regulator</Label><div style={{ fontWeight: 600, fontSize: 14 }}>{si.reg}</div></div>
        <div><Label>Data Source</Label><a href={`https://${si.url}`} target="_blank" rel="noopener" style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--gold)' }}>{si.url}</a></div>
        <div style={{ marginLeft: 'auto' }}><Label>Casinos Listed</Label><div style={{ fontSize: 24, fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-cond)' }}>{casinos.length}</div></div>
        <div><Label>Est. Machines</Label><div style={{ fontSize: 24, fontWeight: 700, color: 'var(--cyan)', fontFamily: 'var(--font-cond)' }}>{casinos.reduce((a, c) => a + c.slots, 0).toLocaleString()}</div></div>
      </Surface>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: sel ? '1rem' : 0 }}>
        {casinos.map(c => (
          <Card
            key={c.id}
            onClick={() => setSel(sel?.id === c.id ? null : c)}
            style={{ cursor: 'pointer', borderColor: sel?.id === c.id ? 'var(--gold)' : 'var(--border)', background: sel?.id === c.id ? 'linear-gradient(135deg, var(--gold-dim), var(--card))' : 'var(--card)' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <Tag color="var(--gold)">{state}</Tag>
              {sel?.id === c.id && <Tag color="var(--cyan)">Selected</Tag>}
            </div>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: 4, lineHeight: 1.4 }}>{c.name}</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: 10 }}>{c.city}</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--txt-m)' }}>
              <span>🎰 {c.slots.toLocaleString()} slots</span>
              <span>{c.est}</span>
            </div>
          </Card>
        ))}
      </div>

      {sel && (
        <Card style={{ borderColor: 'rgba(240,180,41,0.3)', marginTop: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <Tag color="var(--gold)" style={{ marginBottom: 8 }}>{state === 'AZ' ? 'Tribal Gaming' : state === 'NV' ? 'Nevada Licensed' : 'NJ Licensed'}</Tag>
              <h2 style={{ fontFamily: 'var(--font-cond)', fontSize: 26, fontWeight: 700, margin: '6px 0 4px', letterSpacing: '0.03em' }}>{sel.name}</h2>
              <div style={{ color: 'var(--txt-m)', fontSize: 14 }}>{sel.city} · {sel.auth}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <Label>Slot Machines</Label>
              <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--gold)', fontFamily: 'var(--font-cond)' }}>{sel.slots.toLocaleString()}</div>
              <div style={{ fontSize: 12, color: 'var(--txt-m)' }}>on property</div>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
            {[{ l: 'State Authority', v: si.abbr }, { l: 'Established', v: sel.est || 'N/A' }, { l: 'Data Source', v: si.reg }, { l: 'Report Frequency', v: 'Monthly' }].map(d => (
              <Surface key={d.l}><Label>{d.l}</Label><div style={{ fontWeight: 600, fontSize: 13 }}>{d.v}</div></Surface>
            ))}
          </div>
          <Surface style={{ marginTop: 12, fontSize: 12, color: 'var(--txt-m)', lineHeight: 1.7 }}>
            📋 RTP data for individual machines at this property may be available through {si.reg} public records requests. Aggregate slot performance data is published in monthly {si.abbr} reports.
          </Surface>
        </Card>
      )}
    </div>
  );
}

/* ─────────────────── SLOT MACHINES PAGE ─────────────────── */

function MachinePage() {
  const [maker, setMaker] = useState('IGT');
  const [model, setModel] = useState(null);
  const [denom, setDenom] = useState(null);
  const makerData = MAKERS[maker];
  const modelData = model ? makerData.models.find(m => m.name === model) : null;

  const rtpData = useMemo(() => {
    if (!modelData) return [];
    const bonus = denom === '$5.00' ? 2.5 : denom === '$1.00' ? 1.2 : denom === '$0.50' ? 0.5 : 0;
    return genMonthlyRTP(modelData.rtp + bonus);
  }, [model, denom]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--card)', border: '1px solid var(--border-b)', borderRadius: 9, padding: '10px 14px' }}>
        <div style={{ fontSize: 11, color: 'var(--txt-m)', marginBottom: 4 }}>{label}</div>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700, fontSize: 15 }}>{payload[0].value}% RTP</div>
      </div>
    );
  };

  return (
    <div style={WRAP}>
      <SectionHeader label="Slot Machine Database" title="RTP Lookup by Make & Model" />

      {/* Step 1 */}
      <Card style={{ marginBottom: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>Step 1 — Select Manufacturer</div>
          <Tag color="var(--cyan)">{Object.keys(MAKERS).length} Manufacturers</Tag>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {Object.keys(MAKERS).map(m => (
            <Pill key={m} active={maker === m} onClick={() => { setMaker(m); setModel(null); setDenom(null); }}>{m}</Pill>
          ))}
        </div>
        <div style={{ marginTop: 10, fontSize: 12, color: 'var(--txt-m)' }}>{makerData.full} · {makerData.models.length} tracked models</div>
      </Card>

      {/* Step 2 */}
      <Card style={{ marginBottom: 14 }}>
        <div style={{ fontWeight: 600, fontSize: 14, marginBottom: '0.75rem' }}>Step 2 — Select Game Title</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 8 }}>
          {makerData.models.map(m => (
            <div
              key={m.name}
              onClick={() => { setModel(m.name); setDenom(null); }}
              style={{ background: 'var(--surface)', border: `1px solid ${model === m.name ? 'var(--cyan)' : 'var(--border)'}`, borderRadius: 9, padding: '12px 14px', cursor: 'pointer', transition: 'border-color 0.15s', background: model === m.name ? 'var(--cyan-dim)' : 'var(--surface)' }}
            >
              <div style={{ fontWeight: model === m.name ? 600 : 400, fontSize: 13, marginBottom: 6, lineHeight: 1.4 }}>{m.name}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span style={{ fontSize: 11, color: VOL_COLOR[m.vol] || 'var(--txt-m)', fontWeight: 600 }}>Vol: {m.vol}</span>
                <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700, fontSize: 13 }}>{m.rtp}%</span>
              </div>
              <RtpBar value={m.rtp} />
            </div>
          ))}
        </div>
      </Card>

      {modelData && (
        <>
          {/* Step 3 */}
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, fontSize: 14, marginBottom: '0.75rem' }}>Step 3 — Select Denomination</div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {modelData.denom.map(d => (
                <Pill key={d} active={denom === d} color="var(--cyan)" onClick={() => setDenom(d)}>{d}</Pill>
              ))}
            </div>
          </Card>

          {/* Machine Overview */}
          <Card style={{ borderColor: 'rgba(240,180,41,0.3)', marginBottom: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', flexWrap: 'wrap', gap: 14 }}>
              <div>
                <Tag color="var(--gold)" style={{ marginBottom: 8 }}>{maker}</Tag>
                <h2 style={{ fontFamily: 'var(--font-cond)', fontSize: 26, fontWeight: 700, margin: '6px 0 6px', letterSpacing: '0.03em' }}>{model}</h2>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <span style={{ fontSize: 13, color: VOL_COLOR[modelData.vol] || 'var(--txt-m)', fontWeight: 600 }}>⚡ {modelData.vol} Volatility</span>
                  {denom && <Tag color="var(--cyan)">{denom}</Tag>}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <Label>Reported Base RTP</Label>
                <div style={{ fontSize: 44, fontWeight: 700, color: 'var(--gold)', lineHeight: 1, fontFamily: 'var(--font-cond)' }}>
                  {denom === '$5.00' ? (modelData.rtp + 2.5).toFixed(2) : denom === '$1.00' ? (modelData.rtp + 1.2).toFixed(2) : modelData.rtp}%
                </div>
                <div style={{ fontSize: 12, color: 'var(--txt-m)', marginTop: 4 }}>
                  {denom ? `at ${denom} denomination` : 'base rate — all denominations avg'}
                </div>
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 10 }}>
              {[
                { l: 'Manufacturer', v: MAKERS[maker].full },
                { l: 'Volatility', v: modelData.vol, color: VOL_COLOR[modelData.vol] },
                { l: 'Denominations', v: modelData.denom.join(', ') },
                { l: 'Data Type', v: 'Public PAR Sheet / State Reports' },
              ].map(d => (
                <Surface key={d.l}>
                  <Label>{d.l}</Label>
                  <div style={{ fontWeight: 600, fontSize: 13, color: d.color || 'var(--txt)', lineHeight: 1.5 }}>{d.v}</div>
                </Surface>
              ))}
            </div>
          </Card>

          {/* RTP Trend Chart */}
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>18-Month RTP Trend</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>Monthly reported payout percentage · Source: Aggregated state gaming commission reports</div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={rtpData} margin={{ top: 5, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="rtpGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f0b429" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#f0b429" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="rtp" stroke="#f0b429" strokeWidth={2} fill="url(#rtpGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Monthly table */}
          <Card>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em' }}>Monthly Data Table</div>
              <Tag color="var(--cyan)">Last 18 months</Tag>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr style={{ background: 'var(--surface)' }}>
                    {['Month', 'Reported RTP', 'House Hold %', 'Est. Handle', 'vs. Base'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--txt-m)', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...rtpData].reverse().map(row => {
                    const diff = (row.rtp - modelData.rtp).toFixed(2);
                    const pos = parseFloat(diff) >= 0;
                    return (
                      <tr key={row.month} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '11px 14px', fontWeight: 600 }}>{row.month}</td>
                        <td style={{ padding: '11px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700 }}>{row.rtp}%</span></td>
                        <td style={{ padding: '11px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--txt-m)' }}>{row.hold}%</span></td>
                        <td style={{ padding: '11px 14px' }}><span style={{ fontFamily: 'var(--font-mono)' }}>${row.handle.toLocaleString()}</span></td>
                        <td style={{ padding: '11px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: pos ? 'var(--green)' : 'var(--red)' }}>{pos ? '+' : ''}{diff}%</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </>
      )}

      {!model && (
        <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--txt-m)' }}>
          <div style={{ fontSize: 52, marginBottom: '1rem' }}>🎰</div>
          <div style={{ fontFamily: 'var(--font-cond)', fontSize: 22, letterSpacing: '0.04em', marginBottom: 8 }}>Select a game title above</div>
          <div style={{ fontSize: 14 }}>Choose a manufacturer and model to view RTP data, trends, and analytics</div>
        </div>
      )}
    </div>
  );
}

/* ─────────────────── ANALYTICS PAGE ─────────────────── */

function AnalyticsPage() {
  const [tab, setTab] = useState('overview');
  const tabs = [{ id: 'overview', label: 'Overview' }, { id: 'by-maker', label: 'By Manufacturer' }, { id: 'by-state', label: 'By State' }, { id: 'top', label: 'Top & Bottom' }];

  const trendData = useMemo(() => {
    const nv = genMonthlyRTP(95.12, 0.8);
    const nj = genMonthlyRTP(91.86, 0.6);
    const az = genMonthlyRTP(92.50, 0.7);
    return nv.map((r, i) => ({ month: r.month, Nevada: r.rtp, 'New Jersey': nj[i]?.rtp, Arizona: az[i]?.rtp }));
  }, []);

  const makerCmp = useMemo(() => Object.entries(MAKERS).map(([k, v]) => ({
    maker: k.length > 8 ? k.split(/[\s&]/)[0] : k,
    avg: +(v.models.reduce((a, m) => a + m.rtp, 0) / v.models.length).toFixed(2),
    max: Math.max(...v.models.map(m => m.rtp)),
    min: Math.min(...v.models.map(m => m.rtp)),
    n: v.models.length,
  })).sort((a, b) => b.avg - a.avg), []);

  const allModels = useMemo(() => Object.entries(MAKERS).flatMap(([k, v]) => v.models.map(m => ({ ...m, maker: k }))), []);
  const top10 = useMemo(() => [...allModels].sort((a, b) => b.rtp - a.rtp).slice(0, 10), [allModels]);
  const bot10 = useMemo(() => [...allModels].sort((a, b) => a.rtp - b.rtp).slice(0, 10), [allModels]);

  const volDist = [{ vol: 'Low', n: 4 }, { vol: 'Low-Med', n: 8 }, { vol: 'Medium', n: 22 }, { vol: 'Med-High', n: 14 }, { vol: 'High', n: 18 }, { vol: 'Very High', n: 10 }];

  const CT = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
      <div style={{ background: 'var(--card)', border: '1px solid var(--border-b)', borderRadius: 9, padding: '10px 14px' }}>
        <div style={{ fontSize: 11, color: 'var(--txt-m)', marginBottom: 6 }}>{label}</div>
        {payload.map(p => <div key={p.name} style={{ color: p.color, fontFamily: 'var(--font-mono)', fontSize: 13, marginBottom: 2 }}>{p.name}: {p.value}%</div>)}
      </div>
    );
  };

  return (
    <div style={WRAP}>
      <SectionHeader label="Analytics Dashboard" title="RTP Intelligence & Trends" />
      <TabBar tabs={tabs} active={tab} onSelect={setTab} />

      {tab === 'overview' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: '1.25rem' }}>
            {[
              { label: 'Highest Tracked RTP', value: '96.80%', sub: "Jumpin' Jalapeños · Konami", color: 'var(--green)' },
              { label: 'Industry Avg RTP', value: '94.52%', sub: 'All tracked titles', color: 'var(--gold)' },
              { label: 'Lowest Tracked RTP', value: '88.39%', sub: 'Lock It Link Honu · L&W', color: 'var(--red)' },
              { label: 'High-Vol Machines', value: '28', sub: 'High or Very High vol', color: 'var(--purple)' },
            ].map(s => <StatCard key={s.label} {...s} />)}
          </div>
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>State RTP Comparison — 18 Months</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>Statewide average slot machine RTP across Nevada, New Jersey, and Arizona</div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={trendData} margin={{ top: 5, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} />
                <YAxis domain={['auto', 'auto']} tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip content={<CT />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="Nevada" stroke="#f0b429" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="New Jersey" stroke="#0ef0fc" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="Arizona" stroke="#10b981" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>Volatility Distribution</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>Number of tracked slot machines by volatility rating</div>
            <ResponsiveContainer width="100%" height={190}>
              <BarChart data={volDist} margin={{ top: 5, right: 10, bottom: 0, left: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="vol" tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} />
                <YAxis tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-b)', borderRadius: 9, fontSize: 12 }} />
                <Bar dataKey="n" radius={[4, 4, 0, 0]}>
                  {volDist.map((d, i) => <Cell key={i} fill={VOL_COLOR[d.vol] || '#888'} opacity={0.85} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}

      {tab === 'by-maker' && (
        <div>
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>Average RTP by Manufacturer</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>Mean RTP across all tracked models per manufacturer — sorted highest to lowest</div>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={makerCmp} layout="vertical" margin={{ top: 5, right: 60, bottom: 5, left: 55 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" horizontal={false} />
                <XAxis type="number" domain={[88, 98]} tick={{ fill: 'var(--txt-m)', fontSize: 11 }} unit="%" />
                <YAxis type="category" dataKey="maker" tick={{ fill: 'var(--txt)', fontSize: 12, fontWeight: 600 }} tickLine={false} width={55} />
                <Tooltip formatter={v => [v + '%', 'Avg RTP']} contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-b)', borderRadius: 9, fontSize: 12 }} />
                <Bar dataKey="avg" fill="var(--gold)" opacity={0.85} radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
          <Card>
            <div style={{ overflowX: 'auto' }}>
              <table>
                <thead>
                  <tr style={{ background: 'var(--surface)' }}>
                    {['Manufacturer', 'Full Name', 'Models', 'Avg RTP', 'Max RTP', 'Min RTP'].map(h => (
                      <th key={h} style={{ padding: '10px 14px', fontSize: 11, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--txt-m)', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {makerCmp.map(m => (
                    <tr key={m.maker} style={{ borderBottom: '1px solid var(--border)' }}>
                      <td style={{ padding: '10px 14px', fontWeight: 700 }}>{m.maker}</td>
                      <td style={{ padding: '10px 14px', color: 'var(--txt-m)', fontSize: 13 }}>{Object.entries(MAKERS).find(([k]) => k.startsWith(m.maker) || m.maker === k.split(/[\s&]/)[0])?.[1]?.full || ''}</td>
                      <td style={{ padding: '10px 14px' }}><Tag color="var(--gold)">{m.n}</Tag></td>
                      <td style={{ padding: '10px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--gold)', fontWeight: 700 }}>{m.avg}%</span></td>
                      <td style={{ padding: '10px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--green)' }}>{m.max}%</span></td>
                      <td style={{ padding: '10px 14px' }}><span style={{ fontFamily: 'var(--font-mono)', color: 'var(--red)' }}>{m.min}%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {tab === 'by-state' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: '1.25rem' }}>
            {STATE_AVG.map(s => <StatCard key={s.state} label={s.state} value={s.avgRTP + '%'} sub={`${s.machines.toLocaleString()} machines · ${s.casinos} casinos · Source: ${s.src}`} />)}
          </div>
          <Card style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>State-by-State Trends — All Denominations</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>18-month statewide average RTP comparison</div>
            <ResponsiveContainer width="100%" height={260}>
              <AreaChart data={trendData} margin={{ top: 5, right: 10, bottom: 0, left: 0 }}>
                <defs>
                  {[['nvG', '#f0b429'], ['njG', '#0ef0fc'], ['azG', '#10b981']].map(([id, c]) => (
                    <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={c} stopOpacity={0.15} />
                      <stop offset="95%" stopColor={c} stopOpacity={0} />
                    </linearGradient>
                  ))}
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} />
                <YAxis domain={[89, 97]} tick={{ fill: 'var(--txt-m)', fontSize: 11 }} tickLine={false} axisLine={false} unit="%" />
                <Tooltip content={<CT />} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area type="monotone" dataKey="Nevada" stroke="#f0b429" fill="url(#nvG)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="New Jersey" stroke="#0ef0fc" fill="url(#njG)" strokeWidth={2} dot={false} />
                <Area type="monotone" dataKey="Arizona" stroke="#10b981" fill="url(#azG)" strokeWidth={2} dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
          <Surface style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.8 }}>
            <strong style={{ color: 'var(--txt)' }}>Why does Nevada average higher?</strong> Nevada's competitive market (450+ licensed casinos) drives higher RTPs as properties compete for players. NJ's Atlantic City market has fewer properties and different regulatory frameworks. Arizona tribal gaming operates under tribal-state compacts with varying minimum RTP requirements. Higher denomination machines in all states return higher RTPs on average.
          </Surface>
        </div>
      )}

      {tab === 'top' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 14 }}>
            {[
              { title: '🏆 Highest RTP Machines', data: top10, color: 'var(--green)', tagColor: 'var(--green)' },
              { title: '⚠ Lowest RTP Machines', data: bot10, color: 'var(--red)', tagColor: 'var(--red)' },
            ].map(({ title, data, color, tagColor }) => (
              <Card key={title}>
                <div style={{ fontWeight: 700, fontSize: 14, color, marginBottom: '0.75rem' }}>{title}</div>
                <table>
                  <thead>
                    <tr>
                      {['#', 'Machine', 'Maker', 'RTP'].map(h => (
                        <th key={h} style={{ padding: '6px 10px', fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--txt-m)', borderBottom: '1px solid var(--border)', textAlign: 'left' }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((m, i) => (
                      <tr key={m.name} style={{ borderBottom: '1px solid var(--border)' }}>
                        <td style={{ padding: '7px 10px', color: 'var(--txt-m)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>{i + 1}</td>
                        <td style={{ padding: '7px 10px', fontWeight: i < 3 ? 600 : 400, fontSize: 12, lineHeight: 1.35 }}>{m.name}</td>
                        <td style={{ padding: '7px 10px' }}><Tag color="var(--gold)">{m.maker.split(' ')[0]}</Tag></td>
                        <td style={{ padding: '7px 10px' }}><span style={{ fontFamily: 'var(--font-mono)', color, fontWeight: 700, fontSize: 13 }}>{m.rtp}%</span></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Card>
            ))}
          </div>
          <Surface style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.8, borderLeft: '3px solid var(--amber)', paddingLeft: '1rem' }}>
            ⚠️ <strong style={{ color: 'var(--txt)' }}>Important context:</strong> Lower RTP machines are often high-volatility progressives (like Lock It Link) where a portion of the RTP funds a jackpot pool. The lower base RTP may be offset by large jackpot potential not captured in the base rate. Always consider volatility alongside RTP when analyzing machine performance.
          </Surface>
        </div>
      )}
    </div>
  );
}

/* ─────────────────── COMMUNITY PAGE ─────────────────── */

function CommunityPage() {
  const [tab, setTab] = useState('feed');
  const [form, setForm] = useState({ casino: '', maker: '', machine: '', denom: '$0.01', dur: 30, result: '', jp: false, note: '' });
  const [done, setDone] = useState(false);

  const submit = () => {
    if (form.casino && form.maker && form.machine) {
      setDone(true);
      setForm({ casino: '', maker: '', machine: '', denom: '$0.01', dur: 30, result: '', jp: false, note: '' });
      setTimeout(() => setDone(false), 4000);
    }
  };

  const tabs = [{ id: 'feed', label: 'Recent Observations' }, { id: 'submit', label: 'Submit Observation' }, { id: 'stats', label: 'Community Stats' }];

  return (
    <div style={WRAP}>
      <SectionHeader label="Community Intelligence" title="Crowdsourced Player Data" right={<Tag color="var(--purple)">12,847 observations</Tag>} />
      <Surface style={{ marginBottom: '1rem', borderLeft: '3px solid var(--cyan)', paddingLeft: '1rem' }}>
        <p style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.75 }}>
          👥 <strong style={{ color: 'var(--txt)' }}>Community Data Platform:</strong> Players voluntarily submit machine observations. All submissions are anonymous. Community data is anecdotal and supplementary — <strong style={{ color: 'var(--amber)' }}>do not gamble based on community observations alone.</strong>
        </p>
      </Surface>

      <TabBar tabs={tabs} active={tab} onSelect={setTab} />

      {tab === 'feed' && (
        <div>
          {MOCK_OBS.map((obs, i) => (
            <Card key={i} style={{ display: 'flex', gap: 14, marginBottom: 10, alignItems: 'flex-start' }}>
              <div style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--surface)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 18 }}>
                {['🎰', '🎲', '💰', '⭐', '🔥', '💎', '🃏', '🎯'][i % 8]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
                  <div style={{ display: 'flex', gap: 7, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 700, fontSize: 14 }}>{obs.user}</span>
                    <Tag color="var(--gold)">{obs.casino}</Tag>
                    <Tag color="var(--cyan)">{obs.machine}</Tag>
                    {obs.jp && <Tag color="var(--amber)">⚡ Jackpot</Tag>}
                  </div>
                  <span style={{ fontSize: 11, color: 'var(--txt-m)', flexShrink: 0 }}>{obs.time}</span>
                </div>
                <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 8 }}>
                  <span style={{ fontSize: 12, color: 'var(--txt-m)' }}>{obs.denom}</span>
                  <span style={{ fontSize: 12, color: 'var(--txt-m)' }}>{obs.dur} min</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: obs.delta >= 0 ? 'var(--green)' : 'var(--red)' }}>
                    {obs.delta >= 0 ? '+' : ''}{obs.delta >= 0 ? `$${obs.delta}` : `-$${Math.abs(obs.delta)}`}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.65 }}>{obs.note}</p>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === 'submit' && (
        <Card>
          {done && (
            <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 9, padding: '14px', marginBottom: '1rem', textAlign: 'center', color: 'var(--green)', fontWeight: 600 }}>
              ✅ Observation submitted! Thank you for contributing to SlotScope.
            </div>
          )}
          <Surface style={{ marginBottom: '1rem', borderLeft: '3px solid var(--red)', paddingLeft: '1rem' }}>
            <p style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.75 }}>
              ⚠️ <strong style={{ color: 'var(--txt)' }}>Guidelines:</strong> Submit factual observations only. All submissions are anonymous. Data is used for trend analysis only and does not constitute gambling advice. You must be 21+ to submit.
            </p>
          </Surface>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
            <FormField label="Casino Name *">
              <input style={inputStyle} value={form.casino} onChange={e => setForm({ ...form, casino: e.target.value })} placeholder="e.g. Bellagio" />
            </FormField>
            <FormField label="Manufacturer *">
              <select style={inputStyle} value={form.maker} onChange={e => setForm({ ...form, maker: e.target.value, machine: '' })}>
                <option value="">Select manufacturer...</option>
                {Object.keys(MAKERS).map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </FormField>
            <FormField label="Game Title *">
              <select style={inputStyle} value={form.machine} onChange={e => setForm({ ...form, machine: e.target.value })}>
                <option value="">{form.maker ? 'Select game...' : 'Select manufacturer first'}</option>
                {form.maker && MAKERS[form.maker]?.models.map(m => <option key={m.name} value={m.name}>{m.name}</option>)}
              </select>
            </FormField>
            <FormField label="Denomination">
              <select style={inputStyle} value={form.denom} onChange={e => setForm({ ...form, denom: e.target.value })}>
                {['$0.01', '$0.02', '$0.05', '$0.10', '$0.25', '$0.50', '$1.00', '$2.00', '$5.00'].map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </FormField>
            <FormField label="Session Duration (minutes)">
              <input type="number" style={inputStyle} value={form.dur} min={1} max={480} onChange={e => setForm({ ...form, dur: e.target.value })} />
            </FormField>
            <FormField label="Net Session Result ($)">
              <input style={inputStyle} value={form.result} placeholder="e.g. +120 or -85" onChange={e => setForm({ ...form, result: e.target.value })} />
            </FormField>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '12px 0', cursor: 'pointer' }}>
            <input type="checkbox" checked={form.jp} onChange={e => setForm({ ...form, jp: e.target.checked })} style={{ width: 15, height: 15, accentColor: 'var(--gold)' }} />
            <span style={{ fontSize: 13 }}>Jackpot hit during this session</span>
          </label>
          <FormField label="Observation Notes">
            <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 75 }} value={form.note} placeholder="Describe machine behavior, bonus frequency, session patterns (optional)" onChange={e => setForm({ ...form, note: e.target.value })} />
          </FormField>
          <Surface style={{ marginBottom: '1rem', fontSize: 12, color: 'var(--txt-m)', lineHeight: 1.7 }}>
            🔒 Your submission is completely anonymous. No personal data is collected. By submitting you confirm you are 21+ and this data is accurate to the best of your knowledge.
          </Surface>
          <Button variant="primary" onClick={submit}>📊 Submit Observation</Button>
        </Card>
      )}

      {tab === 'stats' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: '1.25rem' }}>
            {[
              { label: 'Total Observations', value: '12,847', color: 'var(--gold)' },
              { label: 'Active Contributors', value: '2,341', color: 'var(--cyan)' },
              { label: 'Jackpots Reported', value: '847', color: 'var(--purple)' },
              { label: 'Avg Session Length', value: '47 min', color: 'var(--green)' },
            ].map(s => <StatCard key={s.label} {...s} />)}
          </div>
          <Card>
            <div style={{ fontWeight: 700, fontFamily: 'var(--font-cond)', fontSize: 18, letterSpacing: '0.03em', marginBottom: 4 }}>Top Reported Machines</div>
            <div style={{ fontSize: 12, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>By observation count — more observations = higher data confidence</div>
            <ResponsiveContainer width="100%" height={230}>
              <BarChart layout="vertical"
                data={[{ m: 'Buffalo Grand', n: 1243 }, { m: 'Dragon Link', n: 987 }, { m: '88 Fortunes', n: 876 }, { m: 'Lightning Link', n: 821 }, { m: "Rakin' Bacon!", n: 763 }, { m: 'Quick Hit Plat.', n: 698 }, { m: 'Buffalo Gold', n: 654 }, { m: 'China Shores', n: 589 }]}
                margin={{ top: 5, right: 60, bottom: 5, left: 90 }}>
                <CartesianGrid stroke="var(--border)" horizontal={false} strokeDasharray="3 3" />
                <XAxis type="number" tick={{ fill: 'var(--txt-m)', fontSize: 11 }} />
                <YAxis type="category" dataKey="m" tick={{ fill: 'var(--txt)', fontSize: 11 }} width={90} />
                <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--border-b)', borderRadius: 9, fontSize: 12 }} />
                <Bar dataKey="n" fill="var(--purple)" opacity={0.85} radius={[0, 5, 5, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </div>
      )}
    </div>
  );
}

/* ─────────────────── TERMS PAGE ─────────────────── */

function TermsPage() {
  const sections = [
    { t: '1. Nature of Service — Not a Gambling Platform', body: 'SlotScope is a public data aggregation and analytics service. We compile, organize, and present publicly available data from the Nevada Gaming Control Board (NGCB), New Jersey Division of Gaming Enforcement (DGE), and Arizona Department of Gaming (ADG). SlotScope does NOT: accept wagers or bets of any kind; offer gambling services; provide a gambling platform; guarantee outcomes or predict future machine performance; have any affiliation with or receive compensation from any casino operator; or hold any gaming license.' },
    { t: '2. Gambling Disclaimer', body: 'Slot machine payout percentages (RTP) are programmed averages calculated over tens of millions of spins. Individual sessions do not reflect long-term averages. Historical RTP data presented on this platform does not predict, guarantee, or influence future machine performance. A machine with a 95% RTP returns $95 of every $100 wagered on average across millions of spins — this does NOT mean you will win 95% of the time in any single session. All gambling involves financial risk. The house edge means that over time, players are statistically expected to lose money.' },
    { t: '3. Age Restriction — 21+ Only', body: 'You must be 21 years of age or older to use SlotScope. Gambling-related content is restricted to adults in all jurisdictions covered by this platform. By accessing SlotScope, you represent and warrant that you are at least 21 years of age. If you are under 21, you must exit immediately. Parents and guardians are responsible for monitoring minors\' internet usage and should use appropriate filtering tools.' },
    { t: '4. Responsible Gaming', body: 'National Problem Gambling Helpline: 1-800-522-4700 (24/7, free, confidential) · ncpgambling.org · Gamblers Anonymous: gamblersanonymous.org · (626) 960-3500 · Arizona: (800) NEXT-STEP · Nevada: problemgambling.nv.gov · New Jersey: 1-800-GAMBLER. Signs of problem gambling include: gambling with money needed for essentials, lying about gambling, chasing losses, inability to stop. If these apply to you, please seek help immediately.' },
    { t: '5. Data Accuracy & Sources', body: 'SlotScope aggregates data from: Nevada Gaming Control Board (NGCB) monthly gaming revenue reports; New Jersey Division of Gaming Enforcement (DGE) monthly casino revenue reports; Arizona Department of Gaming (ADG) gaming compact reports; manufacturer PAR sheets; and voluntary community submissions. While we strive to present accurate data, SlotScope cannot guarantee accuracy, completeness, or timeliness. Data may be delayed, estimated, or subject to rounding. Community-submitted data is unverified.' },
    { t: '6. Community User-Submitted Content', body: 'By submitting community data, you confirm you are 21+, all information is truthful, you will not submit false data, your submission is anonymous and contains no personally identifying information, and community data is anecdotal and should not be relied upon for gambling decisions. SlotScope reserves the right to remove any community submission that violates these terms.' },
    { t: '7. Jurisdiction & Legal Compliance', body: 'This platform covers data from Arizona, Nevada, and New Jersey. All data presented is aggregated from publicly available government regulatory reports and is legal to access under U.S. law. Users are responsible for ensuring compliance with all applicable local, state, federal, and international laws. This platform is intended for U.S. use only. SlotScope is not affiliated with, endorsed by, or sponsored by any state gaming regulatory authority, casino operator, or slot machine manufacturer.' },
    { t: '8. Limitation of Liability', body: 'TO THE MAXIMUM EXTENT PERMITTED BY LAW, SLOTSCOPE SHALL NOT BE LIABLE FOR: gambling losses or financial losses of any kind; decisions made based on SlotScope data; inaccuracies in data from third-party sources; loss of data, profits, or business opportunities; or any use or misuse of platform data. The platform is provided "AS IS" without warranties of any kind. Your use of SlotScope is at your sole risk.' },
    { t: '9. Privacy & Data Collection', body: 'SlotScope respects your privacy. Anonymous usage analytics may be collected to improve platform performance. Community submissions are anonymous. We do not sell personal data. We do not collect: name, address, financial information, gambling history, or any personally identifiable information through normal platform use. Age gate confirmation is stored locally in your browser only.' },
    { t: '10. Changes to Terms', body: 'SlotScope reserves the right to update these Terms of Service at any time. Continued use of the platform after changes constitutes acceptance of the updated terms. Users are encouraged to review these terms periodically. For questions, contact us through the platform support channel.' },
  ];

  return (
    <div style={WRAP_NARROW}>
      <div style={{ textAlign: 'center', padding: '2rem 0 1.75rem' }}>
        <Tag color="var(--red)" style={{ marginBottom: '1rem', display: 'inline-block' }}>Legal Notice & Compliance</Tag>
        <h1 style={{ fontFamily: 'var(--font-cond)', fontSize: 40, fontWeight: 700, letterSpacing: '0.04em', marginBottom: 8 }}>TERMS OF SERVICE</h1>
        <p style={{ fontSize: 13, color: 'var(--txt-m)' }}>SlotScope Data Intelligence Platform · Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
      </div>

      <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.25)', borderRadius: 12, padding: '1.25rem 1.5rem', marginBottom: '2rem' }}>
        <p style={{ fontWeight: 700, marginBottom: 10, color: '#ef4444', fontSize: 14 }}>Critical Notices — Read Before Using SlotScope</p>
        {[
          'SlotScope is a PUBLIC DATA INTELLIGENCE PLATFORM ONLY — not a gambling service, casino, or betting platform.',
          'We do NOT accept wagers, process bets, or facilitate gambling of any kind.',
          'Minimum age: 21 years old. No exceptions. By using this platform you confirm you are 21+.',
          'Past RTP data does NOT predict future machine performance. All data is informational only.',
          'If you have a gambling problem: Call 1-800-522-4700 (National Problem Gambling Helpline, 24/7).',
        ].map((s, i) => <p key={i} style={{ fontSize: 13, color: 'var(--txt)', lineHeight: 1.8, marginBottom: 4 }}>• {s}</p>)}
      </div>

      {sections.map(s => (
        <div key={s.t} style={{ marginBottom: '1.75rem' }}>
          <h3 style={{ fontFamily: 'var(--font-cond)', fontSize: 20, fontWeight: 700, letterSpacing: '0.03em', color: 'var(--gold)', marginBottom: '0.6rem', borderBottom: '1px solid var(--border)', paddingBottom: 8 }}>{s.t}</h3>
          <p style={{ fontSize: 13, color: 'var(--txt-m)', lineHeight: 1.9 }}>{s.body}</p>
        </div>
      ))}

      <div style={{ background: 'var(--gold-dim)', border: '1px solid rgba(240,180,41,0.25)', borderRadius: 14, padding: '2rem', textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-cond)', fontSize: 22, fontWeight: 700, letterSpacing: '0.04em', color: 'var(--gold)', marginBottom: 10 }}>NEED HELP WITH PROBLEM GAMBLING?</div>
        <div style={{ fontSize: 22, fontWeight: 700, marginBottom: 6 }}>1-800-522-4700</div>
        <div style={{ fontSize: 13, color: 'var(--txt-m)', marginBottom: '1.25rem' }}>National Problem Gambling Helpline · 24/7 · Free · Confidential</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
          {['ncpgambling.org', 'gamblersanonymous.org', '1-800-GAMBLER (NJ)', '(800) NEXT-STEP (AZ)'].map(r => (
            <span key={r} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 7, padding: '5px 11px', fontSize: 12, color: 'var(--txt-m)' }}>{r}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── MAIN APP ─────────────────── */

export default function SlotScopeApp() {
  const [ageOk, setAgeOk] = useState(false);
  const [view, setView] = useState('home');

  if (!ageOk) return <AgeGate onAccept={() => setAgeOk(true)} />;

  return (
    <div className="app-root">
      <DisclaimerBanner />
      <Nav view={view} setView={setView} />
      {view === 'home' && <HomePage setView={setView} />}
      {view === 'casinos' && <CasinoPage />}
      {view === 'machines' && <MachinePage />}
      {view === 'analytics' && <AnalyticsPage />}
      {view === 'community' && <CommunityPage />}
      {view === 'terms' && <TermsPage />}
    </div>
  );
}
