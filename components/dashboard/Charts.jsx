"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export const chartColors = {
  primary: "#3b4bdb",
  success: "#12b886",
  accent: "#ffb020",
  error: "#e03131",
  muted: "#9aa0bd",
};

const axis = { stroke: "currentColor", fontSize: 12, tickLine: false, axisLine: false, opacity: 0.6 };
const tooltipStyle = {
  contentStyle: {
    borderRadius: 10,
    border: "1px solid rgba(120,125,160,0.25)",
    background: "var(--color-base-100)",
    color: "var(--color-base-content)",
    fontSize: 13,
  },
};

export function BarStatChart({ data, xKey, bars }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.1} />
        <XAxis dataKey={xKey} {...axis} interval={0} tickFormatter={(v) => (v.length > 14 ? v.slice(0, 13) + "…" : v)} />
        <YAxis allowDecimals={false} {...axis} width={30} />
        <Tooltip {...tooltipStyle} cursor={{ fill: "currentColor", opacity: 0.05 }} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        {bars.map((bar) => (
          <Bar key={bar.key} dataKey={bar.key} name={bar.name} fill={bar.color} radius={[6, 6, 0, 0]} maxBarSize={36} />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function AreaStatChart({ data, xKey, dataKey, name, color = chartColors.primary, prefix = "" }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id={`fill-${dataKey}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.3} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" opacity={0.1} />
        <XAxis dataKey={xKey} {...axis} />
        <YAxis allowDecimals={false} {...axis} width={40} tickFormatter={(v) => `${prefix}${v}`} />
        <Tooltip {...tooltipStyle} formatter={(v) => [`${prefix}${v}`, name]} />
        <Area type="monotone" dataKey={dataKey} name={name} stroke={color} strokeWidth={2.5} fill={`url(#fill-${dataKey})`} />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({ data }) {
  const total = data.reduce((sum, d) => sum + d.value, 0);
  if (!total) {
    return <div className="grid h-full place-items-center text-sm text-base-content/50">No data yet</div>;
  }
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="85%" paddingAngle={3} stroke="none">
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip {...tooltipStyle} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
