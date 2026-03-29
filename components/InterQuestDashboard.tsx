'use client';

import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const DEPARTMENTS = ['Engineering', 'Product', 'Marketing', 'Sales', 'Support', 'Design'];
const MODELS = ['GPT-4o', 'Claude 3.5', 'Gemini Pro', 'Llama 3'];
const MODEL_COLORS: Record<string, string> = {
  'GPT-4o': '#6366f1',
  'Claude 3.5': '#22d3ee',
  'Gemini Pro': '#f59e0b',
  'Llama 3': '#10b981',
};

const generateDailyData = () => {
  const data = [];
  for (let i = 28; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const day = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    const row: Record<string, string | number> = { date: day };
    row['GPT-4o'] = Math.floor(Math.random() * 800 + 400);
    row['Claude 3.5'] = Math.floor(Math.random() * 600 + 200);
    row['Gemini Pro'] = Math.floor(Math.random() * 400 + 100);
    row['Llama 3'] = Math.floor(Math.random() * 300 + 50);
    row.total = (row['GPT-4o'] as number) + (row['Claude 3.5'] as number) + (row['Gemini Pro'] as number) + (row['Llama 3'] as number);
    data.push(row);
  }
  return data;
};

const dailyData = generateDailyData();

const deptUsage = DEPARTMENTS.map(dept => ({
  name: dept,
  queries: Math.floor(Math.random() * 5000 + 1000),
  cost: Math.floor(Math.random() * 2000 + 500),
  avgResponseTime: (Math.random() * 2 + 0.5).toFixed(1),
  satisfaction: (Math.random() * 1.5 + 3.5).toFixed(1),
}));

const modelBreakdown = MODELS.map(model => ({
  name: model,
  queries: Math.floor(Math.random() * 8000 + 2000),
  cost: Math.floor(Math.random() * 3000 + 800),
  avgTokens: Math.floor(Math.random() * 1500 + 500),
}));

const heatmapData = Array.from({ length: 7 }, (_, dayIdx) =>
  Array.from({ length: 24 }, (_, hour) => ({
    day: dayIdx, hour, value: Math.floor(Math.random() * 100),
  }))
).flat();

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const promptExamples = [
  { dept: 'Engineering', model: 'GPT-4o', prompt: 'Explain the difference between async/await and promises in JavaScript', tokens: 1240, time: '0.8s', sentiment: 'positive' },
  { dept: 'Marketing', model: 'Claude 3.5', prompt: 'Write a product launch email for our new enterprise tier', tokens: 2100, time: '1.2s', sentiment: 'positive' },
  { dept: 'Support', model: 'GPT-4o', prompt: 'Summarize this customer complaint and suggest a resolution', tokens: 890, time: '0.6s', sentiment: 'neutral' },
  { dept: 'Product', model: 'Gemini Pro', prompt: 'Generate user stories for a mobile onboarding flow', tokens: 1580, time: '1.5s', sentiment: 'positive' },
  { dept: 'Sales', model: 'Claude 3.5', prompt: 'Draft a follow-up email after demo call with Acme Corp', tokens: 1120, time: '0.9s', sentiment: 'positive' },
  { dept: 'Design', model: 'Llama 3', prompt: 'Describe accessible color contrast ratios for WCAG compliance', tokens: 750, time: '0.7s', sentiment: 'neutral' },
];

const TABS = [
  { id: 'overview', label: 'Executive Overview', icon: '📊' },
  { id: 'usage', label: 'Usage Analytics', icon: '📈' },
  { id: 'prompts', label: 'Prompt Explorer', icon: '🔍' },
  { id: 'productivity', label: 'Productivity', icon: '⚡' },
  { id: 'sentiment', label: 'Sentiment & Quality', icon: '💬' },
  { id: 'costs', label: 'Cost & Billing', icon: '💰' },
  { id: 'settings', label: 'Settings', icon: '⚙️' },
];

const heatColor = (v: number) => {
  if (v > 80) return '#6366f1';
  if (v > 60) return '#4f46e5';
  if (v > 40) return '#3730a3';
  if (v > 20) return '#1e1b4b';
  return '#111827';
};

const tooltipStyle = { background: '#0d1424', border: '1px solid #1e2a3a', color: '#e2e8f0' };
const cardStyle = { background: '#111827', border: '1px solid #1e2a3a' };
const gridStroke = '#1e2a3a';
const tickStyle = { fill: '#64748b', fontSize: 11 };

const StatCard = ({ label, value, change, icon }: { label: string; value: string; change?: string; icon: string }) => (
  <div style={cardStyle} className="rounded-xl p-5">
    <div className="flex items-center justify-between mb-3">
      <span className="text-2xl">{icon}</span>
      {change && (
        <span className={`text-xs px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-emerald-900/50 text-emerald-400' : 'bg-red-900/50 text-red-400'}`}>
          {change}
        </span>
      )}
    </div>
    <div className="text-2xl font-bold text-white">{value}</div>
    <div className="text-sm mt-1" style={{ color: '#64748b' }}>{label}</div>
  </div>
);

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-xl font-semibold text-white">{title}</h2>
    {subtitle && <p className="text-sm mt-1" style={{ color: '#64748b' }}>{subtitle}</p>}
  </div>
);

const OverviewTab = () => (
  <div>
    <SectionHeader title="Executive Overview" subtitle="AI usage summary for the last 30 days" />
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
      <StatCard label="Total Queries" value="127,430" change="+18%" icon="🤖" />
      <StatCard label="Active Users" value="842" change="+12%" icon="👥" />
      <StatCard label="Monthly Cost" value="$14,280" change="+9%" icon="💳" />
      <StatCard label="Avg Response" value="0.94s" change="-7%" icon="⚡" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Daily Query Volume (14 days)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={dailyData.slice(-14)}>
            <defs>
              <linearGradient id="totalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="date" tick={tickStyle} />
            <YAxis tick={tickStyle} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="total" stroke="#6366f1" fill="url(#totalGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Usage by Department</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={deptUsage} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis type="number" tick={tickStyle} />
            <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 11 }} width={70} />
            <Tooltip contentStyle={tooltipStyle} />
            <Bar dataKey="queries" fill="#6366f1" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div style={cardStyle} className="rounded-xl p-5">
      <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Queries vs Cost by Department</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={deptUsage}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
          <XAxis dataKey="name" tick={tickStyle} />
          <YAxis tick={tickStyle} />
          <Tooltip contentStyle={tooltipStyle} />
          <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
          <Bar dataKey="queries" fill="#6366f1" name="Queries" />
          <Bar dataKey="cost" fill="#22d3ee" name="Cost ($)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const UsageTab = () => {
  const heatGrid: number[][] = Array.from({ length: 7 }, (_, d) =>
    Array.from({ length: 24 }, (_, h) => {
      const cell = heatmapData.find(x => x.day === d && x.hour === h);
      return cell ? cell.value : 0;
    })
  );
  return (
    <div>
      <SectionHeader title="Usage Analytics" subtitle="Query patterns, model distribution, and timing heatmap" />
      <div style={cardStyle} className="rounded-xl p-5 mb-6 overflow-x-auto">
        <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Usage Heatmap — Queries by Hour &amp; Day</h3>
        <div className="flex gap-1">
          <div className="flex flex-col gap-1 mr-2">
            <div className="w-8 h-4" />
            {DAYS.map(d => (
              <div key={d} className="h-5 flex items-center text-xs" style={{ color: '#64748b', width: 28 }}>{d}</div>
            ))}
          </div>
          <div>
            <div className="flex gap-1 mb-1">
              {Array.from({ length: 24 }, (_, h) => (
                <div key={h} className="text-xs text-center" style={{ color: '#64748b', width: 20, fontSize: 9 }}>
                  {h % 6 === 0 ? `${h}h` : ''}
                </div>
              ))}
            </div>
            {heatGrid.map((row, d) => (
              <div key={d} className="flex gap-1 mb-1">
                {row.map((val, h) => (
                  <div key={h} className="rounded-sm" style={{ width: 20, height: 20, background: heatColor(val) }}
                    title={`${DAYS[d]} ${h}:00 — ${val} queries`} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs" style={{ color: '#64748b' }}>Low</span>
          {[10, 30, 50, 70, 90].map(v => (
            <div key={v} className="w-4 h-4 rounded-sm" style={{ background: heatColor(v) }} />
          ))}
          <span className="text-xs" style={{ color: '#64748b' }}>High</span>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Model Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={modelBreakdown} dataKey="queries" nameKey="name" cx="50%" cy="50%" outerRadius={80}
                label={({ name, percent }: { name: string; percent: number }) => `${name} ${(percent * 100).toFixed(0)}%`}
                labelLine={{ stroke: '#64748b' }}>
                {modelBreakdown.map((_, idx) => (
                  <Cell key={idx} fill={Object.values(MODEL_COLORS)[idx]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Queries by Model (14 days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dailyData.slice(-14)}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 11 }} />
              {MODELS.map(m => (
                <Line key={m} type="monotone" dataKey={m} stroke={MODEL_COLORS[m]} strokeWidth={2} dot={false} />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Model Performance Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #1e2a3a' }}>
                {['Model', 'Total Queries', 'Total Cost', 'Avg Tokens', 'Status'].map(h => (
                  <th key={h} className="text-left py-2 px-3 font-medium" style={{ color: '#64748b' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {modelBreakdown.map((m, i) => (
                <tr key={m.name} style={{ borderBottom: '1px solid #1e2a3a' }}>
                  <td className="py-3 px-3">
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full inline-block" style={{ background: Object.values(MODEL_COLORS)[i] }} />
                      {m.name}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-white">{m.queries.toLocaleString()}</td>
                  <td className="py-3 px-3 text-white">${m.cost.toLocaleString()}</td>
                  <td className="py-3 px-3 text-white">{m.avgTokens.toLocaleString()}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-1 rounded-full text-xs bg-emerald-900/50 text-emerald-400">Active</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const PromptsTab = () => (
  <div>
    <SectionHeader title="Prompt Explorer" subtitle="Recent queries across departments and models" />
    <div style={cardStyle} className="rounded-xl p-5">
      <div className="flex gap-3 mb-4 flex-wrap">
        <input type="text" placeholder="Search prompts..." readOnly
          className="flex-1 min-w-[160px] px-4 py-2 rounded-lg text-sm text-white placeholder-slate-500 outline-none"
          style={{ background: '#0a0f1e', border: '1px solid #1e2a3a' }} />
        <select className="px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#0a0f1e', border: '1px solid #1e2a3a' }}>
          <option>All Departments</option>
          {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
        </select>
        <select className="px-3 py-2 rounded-lg text-sm text-white outline-none" style={{ background: '#0a0f1e', border: '1px solid #1e2a3a' }}>
          <option>All Models</option>
          {MODELS.map(m => <option key={m}>{m}</option>)}
        </select>
      </div>
      <div className="space-y-3">
        {promptExamples.map((p, i) => (
          <div key={i} style={{ background: '#0a0f1e', border: '1px solid #1e2a3a' }} className="rounded-lg p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm text-white mb-2">&ldquo;{p.prompt}&rdquo;</p>
                <div className="flex flex-wrap items-center gap-3 text-xs" style={{ color: '#64748b' }}>
                  <span className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full inline-block" style={{ background: MODEL_COLORS[p.model] }} />
                    {p.model}
                  </span>
                  <span>{p.dept}</span>
                  <span>{p.tokens} tokens</span>
                  <span>{p.time}</span>
                </div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${p.sentiment === 'positive' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-blue-900/50 text-blue-400'}`}>
                {p.sentiment}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const ProductivityTab = () => {
  const productivityData = DEPARTMENTS.map(d => ({
    name: d,
    timeSaved: Math.floor(Math.random() * 200 + 50),
    tasksAutomated: Math.floor(Math.random() * 500 + 100),
    adoptionRate: Math.floor(Math.random() * 40 + 60),
  }));
  return (
    <div>
      <SectionHeader title="Productivity Metrics" subtitle="Estimated time savings and automation impact" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Hrs Saved / Month" value="4,820" change="+23%" icon="⏱️" />
        <StatCard label="Tasks Automated" value="12,340" change="+31%" icon="🤖" />
        <StatCard label="Avg Adoption Rate" value="74%" change="+8%" icon="📈" />
        <StatCard label="ROI Estimate" value="3.4x" change="+0.6x" icon="💹" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Hours Saved by Department</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={productivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="timeSaved" fill="#6366f1" name="Hours Saved" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>AI Adoption Rate by Department</h3>
          <div className="space-y-4 pt-2">
            {productivityData.map(d => (
              <div key={d.name}>
                <div className="flex justify-between text-sm mb-1">
                  <span style={{ color: '#94a3b8' }}>{d.name}</span>
                  <span className="text-white font-medium">{d.adoptionRate}%</span>
                </div>
                <div className="h-2 rounded-full" style={{ background: '#1e2a3a' }}>
                  <div className="h-2 rounded-full transition-all" style={{ width: `${d.adoptionRate}%`, background: 'linear-gradient(90deg, #6366f1, #818cf8)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const SentimentTab = () => {
  const sentimentData = [
    { label: 'Positive', value: 68, color: '#10b981' },
    { label: 'Neutral', value: 24, color: '#f59e0b' },
    { label: 'Negative', value: 8, color: '#ef4444' },
  ];
  const qualityTrend = dailyData.slice(-14).map(d => ({
    date: d.date,
    quality: parseFloat((Math.random() * 0.5 + 4.2).toFixed(1)),
    satisfaction: parseFloat((Math.random() * 0.5 + 3.8).toFixed(1)),
  }));
  return (
    <div>
      <SectionHeader title="Sentiment & Quality" subtitle="Response quality scores and user satisfaction metrics" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Avg Satisfaction" value="4.3/5" change="+0.2" icon="⭐" />
        <StatCard label="Positive Sentiment" value="68%" change="+5%" icon="😊" />
        <StatCard label="Quality Score" value="4.5/5" change="+0.1" icon="✅" />
        <StatCard label="Flagged Responses" value="142" change="-12%" icon="🚩" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Sentiment Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={sentimentData} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={80}
                label={({ label, value }: { label: string; value: number }) => `${label}: ${value}%`}
                labelLine={{ stroke: '#64748b' }}>
                {sentimentData.map((entry, idx) => <Cell key={idx} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Quality Score Trend (14 days)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={qualityTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis domain={[3, 5]} tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 11 }} />
              <Line type="monotone" dataKey="quality" stroke="#6366f1" strokeWidth={2} dot={false} name="Quality" />
              <Line type="monotone" dataKey="satisfaction" stroke="#22d3ee" strokeWidth={2} dot={false} name="Satisfaction" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

const CostsTab = () => {
  const costByModel = modelBreakdown.map(m => ({ name: m.name, cost: m.cost }));
  return (
    <div>
      <SectionHeader title="Cost & Billing" subtitle="Spending breakdown by model, department, and time period" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="MTD Spend" value="$14,280" change="+9%" icon="📅" />
        <StatCard label="Projected Monthly" value="$15,100" change="+9%" icon="📊" />
        <StatCard label="Cost / 1K Queries" value="$1.12" change="-3%" icon="📉" />
        <StatCard label="Budget Remaining" value="$5,720" icon="🏦" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Cost by Model</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={costByModel}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis tick={{ fill: '#64748b', fontSize: 10 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val: number) => [`$${val}`, 'Cost']} />
              <Bar dataKey="cost" radius={[4, 4, 0, 0]}>
                {costByModel.map((_, i) => <Cell key={i} fill={Object.values(MODEL_COLORS)[i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div style={cardStyle} className="rounded-xl p-5">
          <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Cost by Department</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={deptUsage} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
              <XAxis type="number" tick={{ fill: '#64748b', fontSize: 10 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: '#94a3b8', fontSize: 10 }} width={70} />
              <Tooltip contentStyle={tooltipStyle} formatter={(val: number) => [`$${val}`, 'Cost']} />
              <Bar dataKey="cost" fill="#22d3ee" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4" style={{ color: '#94a3b8' }}>Department Billing Details</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: '1px solid #1e2a3a' }}>
                {['Department', 'Queries', 'Cost (MTD)', 'Avg Cost/Query', 'Budget Used'].map(h => (
                  <th key={h} className="text-left py-2 px-3 font-medium" style={{ color: '#64748b' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deptUsage.map(d => {
                const pct = Math.min(Math.floor((d.cost / 2500) * 100), 100);
                return (
                  <tr key={d.name} style={{ borderBottom: '1px solid #1e2a3a' }}>
                    <td className="py-3 px-3 text-white">{d.name}</td>
                    <td className="py-3 px-3 text-white">{d.queries.toLocaleString()}</td>
                    <td className="py-3 px-3 text-white">${d.cost.toLocaleString()}</td>
                    <td className="py-3 px-3" style={{ color: '#94a3b8' }}>${(d.cost / d.queries).toFixed(3)}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full" style={{ background: '#1e2a3a' }}>
                          <div className="h-2 rounded-full" style={{ width: `${pct}%`, background: '#6366f1' }} />
                        </div>
                        <span className="text-xs" style={{ color: '#64748b' }}>{pct}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const SettingsTab = () => (
  <div>
    <SectionHeader title="Settings & API Config" subtitle="Manage API keys, rate limits, and model preferences" />
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4 text-white">API Configuration</h3>
        <div className="space-y-3">
          {[
            { label: 'OpenAI API Key', value: 'sk-••••••••••••••••••••••', status: 'active' },
            { label: 'Anthropic API Key', value: 'sk-ant-••••••••••••••••', status: 'active' },
            { label: 'Google AI API Key', value: 'AIza••••••••••••••••••', status: 'active' },
            { label: 'Meta Llama Endpoint', value: 'https://api.llama.com', status: 'inactive' },
          ].map(k => (
            <div key={k.label} className="flex items-center justify-between p-3 rounded-lg" style={{ background: '#0a0f1e', border: '1px solid #1e2a3a' }}>
              <div>
                <p className="text-sm text-white">{k.label}</p>
                <p className="text-xs mt-0.5 font-mono" style={{ color: '#64748b' }}>{k.value}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${k.status === 'active' ? 'bg-emerald-900/50 text-emerald-400' : 'bg-gray-800 text-gray-500'}`}>
                {k.status}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={cardStyle} className="rounded-xl p-5">
        <h3 className="text-sm font-medium mb-4 text-white">Rate Limits & Usage Caps</h3>
        <div className="space-y-5">
          {[
            { label: 'Daily Query Limit', value: '50,000 queries', pct: 72 },
            { label: 'Monthly Budget Cap', value: '$20,000', pct: 71 },
            { label: 'Token Rate Limit', value: '4M tokens/min', pct: 45 },
            { label: 'Concurrent Requests', value: '100 requests', pct: 38 },
          ].map(r => (
            <div key={r.label}>
              <div className="flex justify-between text-sm mb-1.5">
                <span style={{ color: '#94a3b8' }}>{r.label}</span>
                <span className="text-white font-medium">{r.value}</span>
              </div>
              <div className="h-2 rounded-full" style={{ background: '#1e2a3a' }}>
                <div className="h-2 rounded-full" style={{ width: `${r.pct}%`, background: r.pct > 80 ? '#ef4444' : r.pct > 60 ? '#f59e0b' : '#6366f1' }} />
              </div>
              <p className="text-xs mt-1" style={{ color: '#64748b' }}>{r.pct}% utilized</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default function InterQuestDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const renderTab = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />;
      case 'usage': return <UsageTab />;
      case 'prompts': return <PromptsTab />;
      case 'productivity': return <ProductivityTab />;
      case 'sentiment': return <SentimentTab />;
      case 'costs': return <CostsTab />;
      case 'settings': return <SettingsTab />;
      default: return <OverviewTab />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#0a0f1e' }}>
      <header style={{ background: '#0d1424', borderBottom: '1px solid #1e2a3a' }}
        className="px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm" style={{ background: '#6366f1' }}>IQ</div>
          <div>
            <h1 className="text-base font-semibold text-white">InterQuest</h1>
            <p className="text-xs" style={{ color: '#64748b' }}>AI Usage Analytics</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs px-3 py-1 rounded-full" style={{ background: '#111827', border: '1px solid #1e2a3a', color: '#94a3b8' }}>
            Last 30 days
          </div>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium" style={{ background: '#1e2a3a', color: '#94a3b8' }}>B</div>
        </div>
      </header>
      <div className="flex flex-1">
        <nav style={{ background: '#0d1424', borderRight: '1px solid #1e2a3a' }}
          className="w-56 p-4 hidden md:flex flex-col gap-1 sticky top-16 self-start h-[calc(100vh-64px)]">
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-left w-full transition-colors"
              style={{ background: activeTab === tab.id ? '#1e2a3a' : 'transparent', color: activeTab === tab.id ? '#818cf8' : '#64748b' }}>
              <span>{tab.icon}</span><span>{tab.label}</span>
            </button>
          ))}
          <div className="mt-auto pt-4" style={{ borderTop: '1px solid #1e2a3a' }}>
            <p className="text-xs px-3" style={{ color: '#334155' }}>InterQuest v1.0</p>
            <p className="text-xs px-3 mt-1" style={{ color: '#334155' }}>© 2026 Factory Build</p>
          </div>
        </nav>
        <main className="flex-1 p-6 overflow-auto">
          <div className="md:hidden flex gap-2 overflow-x-auto pb-4 mb-4">
            {TABS.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs"
                style={{ background: activeTab === tab.id ? '#6366f1' : '#111827', color: activeTab === tab.id ? 'white' : '#64748b', border: '1px solid #1e2a3a' }}>
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
          {renderTab()}
        </main>
      </div>
    </div>
  );
}
