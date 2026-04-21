import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const SCENARIOS = ['Conservative', 'Base', 'Optimistic'];

const roiData = {
  Conservative: [
    { year: 'Year 1', revenue: 4200000, outlets: 8,  s100xRevenue: 420000,  ebitda: 180000,  franchiseeROI: 14 },
    { year: 'Year 2', revenue: 9800000, outlets: 20, s100xRevenue: 980000,  ebitda: 520000,  franchiseeROI: 22 },
    { year: 'Year 3', revenue: 16500000, outlets: 35, s100xRevenue: 1650000, ebitda: 1050000, franchiseeROI: 31 },
  ],
  Base: [
    { year: 'Year 1', revenue: 6000000,  outlets: 12, s100xRevenue: 600000,  ebitda: 310000,  franchiseeROI: 18 },
    { year: 'Year 2', revenue: 13750000, outlets: 30, s100xRevenue: 1375000, ebitda: 880000,  franchiseeROI: 28 },
    { year: 'Year 3', revenue: 24000000, outlets: 55, s100xRevenue: 2400000, ebitda: 1720000, franchiseeROI: 38 },
  ],
  Optimistic: [
    { year: 'Year 1', revenue: 8500000,  outlets: 18, s100xRevenue: 850000,  ebitda: 520000,  franchiseeROI: 24 },
    { year: 'Year 2', revenue: 19200000, outlets: 45, s100xRevenue: 1920000, ebitda: 1380000, franchiseeROI: 36 },
    { year: 'Year 3', revenue: 36000000, outlets: 85, s100xRevenue: 3600000, ebitda: 2900000, franchiseeROI: 48 },
  ],
};

const benchmarkData = [
  { metric: 'Royalty %',         brand: 10,  indianMedian: 6,  indianTopQ: 9,  usBenchmark: 12 },
  { metric: 'Payback (months)',  brand: 14,  indianMedian: 22, indianTopQ: 16, usBenchmark: 18 },
  { metric: 'Outlet EBITDA %',   brand: 21,  indianMedian: 12, indianTopQ: 18, usBenchmark: 24 },
];

const insights = [
  { tag: 'Opportunity', color: '#10B981', bg: 'rgba(16,185,129,0.12)', text: 'Your payback period of 14 months beats Indian market median by 36%. Lead with this in every investor conversation.' },
  { tag: 'Risk',        color: '#F59E0B', bg: 'rgba(245,158,11,0.12)',  text: 'Royalty % at 10% is above Indian median. Consider a tiered structure (8% Year 1, 10% Year 2+) to lower investor entry barrier.' },
  { tag: 'Benchmark',   color: '#2563EB', bg: 'rgba(37,99,235,0.12)',   text: 'Outlet EBITDA of 21% is approaching US benchmark (24%). Scale100x AI-managed outlets are 3pts above Indian top quartile.' },
];

const fmt = (n) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : `₹${(n / 100000).toFixed(0)}L`;

const styles = {
  root: {
    minHeight: '100vh',
    background: '#0A0A0F',
    fontFamily: "'DM Sans', sans-serif",
    color: '#E2E8F0',
    padding: '32px 24px',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: '36px',
    flexWrap: 'wrap',
    gap: '16px',
  },
  logo: {
    fontFamily: "'Space Mono', monospace",
    fontSize: '13px',
    color: '#2563EB',
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#F8FAFC',
    margin: '4px 0 2px',
    letterSpacing: '-0.02em',
  },
  subtitle: {
    fontSize: '13px',
    color: '#64748B',
  },
  toggleRow: {
    display: 'flex',
    gap: '8px',
    background: '#111118',
    padding: '6px',
    borderRadius: '12px',
    border: '1px solid #1E293B',
  },
  toggleBtn: (active) => ({
    padding: '8px 20px',
    borderRadius: '8px',
    border: 'none',
    cursor: 'pointer',
    fontFamily: "'DM Sans', sans-serif",
    fontSize: '13px',
    fontWeight: '600',
    transition: 'all 0.2s',
    background: active ? '#2563EB' : 'transparent',
    color: active ? '#fff' : '#64748B',
  }),
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  card: {
    background: '#111118',
    borderRadius: '16px',
    border: '1px solid #1E293B',
    padding: '24px',
  },
  cardTitle: {
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '20px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    padding: '10px 14px',
    fontSize: '12px',
    fontWeight: '600',
    color: '#64748B',
    textAlign: 'left',
    borderBottom: '1px solid #1E293B',
  },
  td: (active) => ({
    padding: '12px 14px',
    fontSize: '14px',
    color: active ? '#F8FAFC' : '#94A3B8',
    fontWeight: active ? '600' : '400',
    borderBottom: '1px solid #1E293B',
    borderLeft: active ? '3px solid #2563EB' : '3px solid transparent',
    background: active ? 'rgba(37,99,235,0.07)' : 'transparent',
    transition: 'all 0.2s',
  }),
  insightTag: (color, bg) => ({
    display: 'inline-block',
    padding: '3px 10px',
    borderRadius: '6px',
    fontSize: '11px',
    fontWeight: '700',
    color,
    background: bg,
    marginBottom: '10px',
    letterSpacing: '0.05em',
  }),
  insightText: {
    fontSize: '13px',
    color: '#94A3B8',
    lineHeight: '1.6',
  },
  insightCard: {
    padding: '16px',
    borderRadius: '12px',
    border: '1px solid #1E293B',
    marginBottom: '12px',
  },
  readiness: {
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  meter: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  meterLabel: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '13px',
    color: '#94A3B8',
  },
  meterBar: {
    height: '6px',
    background: '#1E293B',
    borderRadius: '99px',
    overflow: 'hidden',
  },
  meterFill: (pct, color) => ({
    height: '100%',
    width: `${pct}%`,
    background: color,
    borderRadius: '99px',
    transition: 'width 0.8s ease',
  }),
  bigScore: {
    fontFamily: "'Space Mono', monospace",
    fontSize: '48px',
    fontWeight: '700',
    color: '#10B981',
    lineHeight: 1,
    marginBottom: '4px',
  },
  scoreLabel: {
    fontSize: '12px',
    color: '#64748B',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
};

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#1E293B', border: '1px solid #334155', borderRadius: '10px', padding: '12px 16px' }}>
      <p style={{ fontSize: '12px', color: '#64748B', marginBottom: '8px' }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ fontSize: '13px', color: p.color, margin: '3px 0' }}>
          {p.name}: <b>{p.value}{label === 'Payback (months)' ? 'mo' : '%'}</b>
        </p>
      ))}
    </div>
  );
};

export default function App() {
  const [scenario, setScenario] = useState('Base');
  const data = roiData[scenario];

  return (
    <div style={styles.root}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <div style={styles.logo}>Scale100x.ai</div>
          <div style={styles.title}>ROI Engine Dashboard</div>
          <div style={styles.subtitle}>Franchise Financial Intelligence — Live Model</div>
        </div>
        <div style={styles.toggleRow}>
          {SCENARIOS.map(s => (
            <button key={s} style={styles.toggleBtn(scenario === s)} onClick={() => setScenario(s)}>
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Row */}
      <div style={{ ...styles.grid, gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', marginBottom: '20px' }}>
        {[
          { label: 'Year 3 Revenue', val: fmt(data[2].revenue) },
          { label: 'Outlets (Y3)', val: data[2].outlets },
          { label: 'Scale100x Revenue', val: fmt(data[2].s100xRevenue) },
          { label: 'Franchisee ROI', val: `${data[2].franchiseeROI}%` },
        ].map((kpi, i) => (
          <div key={i} style={{ ...styles.card, textAlign: 'center' }}>
            <div style={{ fontFamily: "'Space Mono', monospace", fontSize: '26px', fontWeight: '700', color: '#2563EB', marginBottom: '6px' }}>{kpi.val}</div>
            <div style={styles.scoreLabel}>{kpi.label}</div>
          </div>
        ))}
      </div>

      {/* Main Grid */}
      <div style={styles.grid}>

        {/* ROI Table */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>3-Year ROI Projection — {scenario} Scenario</div>
          <table style={styles.table}>
            <thead>
              <tr>
                {['Year', 'Revenue', 'Outlets', 'S100x Fee', 'EBITDA', 'ROI %'].map(h => (
                  <th key={h} style={styles.th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <td style={styles.td(true)}>{row.year}</td>
                  <td style={styles.td(true)}>{fmt(row.revenue)}</td>
                  <td style={styles.td(true)}>{row.outlets}</td>
                  <td style={styles.td(true)}>{fmt(row.s100xRevenue)}</td>
                  <td style={styles.td(true)}>{fmt(row.ebitda)}</td>
                  <td style={{ ...styles.td(true), color: '#10B981' }}>{row.franchiseeROI}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* AI Readiness */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>AI Readiness Score</div>
          <div style={{ marginBottom: '20px' }}>
            <div style={styles.bigScore}>84</div>
            <div style={styles.scoreLabel}>Overall Score — High Readiness ✓</div>
          </div>
          <div style={styles.readiness}>
            {[
              { label: 'Brand Strength', pct: 88, color: '#10B981' },
              { label: 'Unit Economics', pct: 82, color: '#2563EB' },
              { label: 'Scalability', pct: 79, color: '#2563EB' },
              { label: 'Market Timing', pct: 91, color: '#10B981' },
            ].map((m, i) => (
              <div key={i} style={styles.meter}>
                <div style={styles.meterLabel}><span>{m.label}</span><span style={{ color: m.color, fontWeight: 600 }}>{m.pct}</span></div>
                <div style={styles.meterBar}><div style={styles.meterFill(m.pct, m.color)} /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Grid */}
      <div style={styles.grid}>

        {/* Benchmark Chart */}
        <div style={{ ...styles.card, gridColumn: 'span 1' }}>
          <div style={styles.cardTitle}>Global Benchmark Comparison</div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={benchmarkData} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
              <XAxis dataKey="metric" tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '11px', color: '#64748B' }} />
              <Bar dataKey="brand"        name="Your Brand"       fill="#2563EB" radius={[4,4,0,0]} />
              <Bar dataKey="indianMedian" name="Indian Median"    fill="#334155" radius={[4,4,0,0]} />
              <Bar dataKey="indianTopQ"   name="Indian Top Q"     fill="#10B981" radius={[4,4,0,0]} />
              <Bar dataKey="usBenchmark"  name="US Benchmark"     fill="#F59E0B" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* AI Insights */}
        <div style={styles.card}>
          <div style={styles.cardTitle}>AI Insight Panel</div>
          {insights.map((ins, i) => (
            <div key={i} style={styles.insightCard}>
              <div style={styles.insightTag(ins.color, ins.bg)}>{ins.tag}</div>
              <div style={styles.insightText}>{ins.text}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '12px', color: '#334155' }}>
        Scale100x.ai — ROI Engine v1.0 · Data is illustrative · Built with React + Recharts
      </div>
    </div>
  );
}
