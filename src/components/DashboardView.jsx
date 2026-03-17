import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const kpis = [
  { label: 'Total Revenue', target: 2380000, prefix: '$', suffix: '', fmt: 'currency', delta: '+12.5%', up: true },
  { label: 'Active Deals', target: 47, prefix: '', suffix: '', fmt: 'number', delta: '+8', up: true },
  { label: 'Win Rate', target: 68, prefix: '', suffix: '%', fmt: 'number', delta: '+3.2pp', up: true },
  { label: 'Avg Deal Size', target: 51800, prefix: '$', suffix: '', fmt: 'currency', delta: '-2.1%', up: false },
];

const revenue = [
  { mo: 'Jan', val: 182 },
  { mo: 'Feb', val: 214 },
  { mo: 'Mar', val: 198 },
  { mo: 'Apr', val: 305 },
  { mo: 'May', val: 278 },
  { mo: 'Jun', val: 336 },
  { mo: 'Jul', val: 292 },
  { mo: 'Aug', val: 384 },
  { mo: 'Sep', val: 351 },
  { mo: 'Oct', val: 397 },
  { mo: 'Nov', val: 372 },
  { mo: 'Dec', val: 418 },
];
const maxRev = Math.max(...revenue.map(r => r.val));

const reps = [
  { name: 'Filip Johnson', closed: '$1.2M', pct: 92 },
  { name: 'Sarah Chen', closed: '$893K', pct: 78 },
  { name: 'Marcus Lindberg', closed: '$671K', pct: 64 },
];

const channels = [
  { label: 'Outbound', pct: 42, color: '#3B82F6' },
  { label: 'Inbound', pct: 31, color: '#8B5CF6' },
  { label: 'Referral', pct: 18, color: '#10B981' },
  { label: 'Partner', pct: 9, color: '#F59E0B' },
];

function fmtVal(n, fmt, pre, suf) {
  if (fmt === 'currency') {
    if (n >= 1e6) return `${pre}${(n / 1e6).toFixed(1)}M${suf}`;
    if (n >= 1e3) return `${pre}${(n / 1e3).toFixed(0)}K${suf}`;
  }
  return `${pre}${Math.round(n)}${suf}`;
}

function Counter({ target, fmt, prefix, suffix }) {
  const [val, setVal] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    let t0;
    const dur = 1400;
    const tick = (ts) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / dur, 1);
      // cubic ease-out
      setVal(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target]);

  return <span>{fmtVal(val, fmt, prefix, suffix)}</span>;
}

function KpiCard({ d, i }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: 0.05 + i * 0.07 }}
      className="p-3.5 bg-white rounded-xl border border-gray-100"
    >
      <div className="text-[11px] text-gray-400 font-medium mb-1">{d.label}</div>
      <div className="text-[20px] font-semibold text-gray-900 tracking-tight leading-tight">
        <Counter target={d.target} fmt={d.fmt} prefix={d.prefix} suffix={d.suffix} />
      </div>
      <div className={`text-[11px] font-medium mt-1 flex items-center gap-1 ${d.up ? 'text-green-500' : 'text-red-400'}`}>
        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" className={d.up ? '' : 'rotate-180'}>
          <path d="M5 2L8 6H2L5 2Z" />
        </svg>
        {d.delta}
        <span className="text-gray-300 font-normal">vs prev</span>
      </div>
    </motion.div>
  );
}

export default function DashboardView() {
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3 border-b border-gray-100 bg-white flex items-center justify-between">
        <h3 className="text-[14px] font-semibold text-gray-800">Revenue Dashboard</h3>
        <div className="flex rounded-lg border border-gray-100 overflow-hidden">
          <button className="px-2.5 py-1 text-[11px] text-gray-400 hover:bg-gray-50 cursor-pointer">7D</button>
          <button className="px-2.5 py-1 text-[11px] bg-gray-900 text-white font-medium cursor-pointer">30D</button>
          <button className="px-2.5 py-1 text-[11px] text-gray-400 hover:bg-gray-50 cursor-pointer">90D</button>
          <button className="px-2.5 py-1 text-[11px] text-gray-400 hover:bg-gray-50 cursor-pointer">1Y</button>
        </div>
      </div>

      <div className="flex-1 p-4 overflow-y-auto space-y-4 demo-scroll">
        <div className="grid grid-cols-4 gap-3">
          {kpis.map((m, i) => <KpiCard key={m.label} d={m} i={i} />)}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.4 }}
          className="bg-white rounded-xl border border-gray-100 p-4"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-[13px] font-semibold text-gray-800">Monthly Revenue</div>
              <div className="text-[11px] text-gray-400">Past 12 months ($K)</div>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm bg-blue-500" />
              <span className="text-[10px] text-gray-400">Revenue</span>
            </div>
          </div>

          <div className="flex items-end gap-[6px] h-[130px] px-1">
            {revenue.map((d, i) => (
              <div key={d.mo} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  className="w-full rounded-t-[3px] bg-gradient-to-t from-blue-500 to-blue-400 relative group cursor-pointer min-w-[12px]"
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.val / maxRev) * 100}%` }}
                  transition={{ duration: 0.48, delay: 0.55 + i * 0.035, ease: 'easeOut' }}
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-gray-800 text-white rounded text-[8px] font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    ${d.val}K
                  </div>
                </motion.div>
                <span className="text-[8px] text-gray-400 leading-none">{d.mo}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.7 }}
            className="bg-white rounded-xl border border-gray-100 p-4"
          >
            <div className="text-[13px] font-semibold text-gray-800 mb-3">Top Performers</div>
            <div className="space-y-3">
              {reps.map((p, i) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-[7px] font-bold text-white shrink-0">
                    {p.name.split(' ').map(w => w[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-medium text-gray-700 truncate">{p.name}</span>
                      <span className="text-[11px] font-semibold text-gray-900 ml-2">{p.closed}</span>
                    </div>
                    <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${p.pct}%` }}
                        transition={{ duration: 0.7, delay: 0.9 + i * 0.08, ease: 'easeOut' }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.78 }}
            className="bg-white rounded-xl border border-gray-100 p-4"
          >
            <div className="text-[13px] font-semibold text-gray-800 mb-3">Deal Sources</div>
            <div className="space-y-3">
              {channels.map((c, i) => (
                <div key={c.label} className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background: c.color }} />
                  <span className="text-[11px] text-gray-600 w-16">{c.label}</span>
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${c.pct}%` }}
                      transition={{ duration: 0.7, delay: 0.95 + i * 0.06, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: c.color }}
                    />
                  </div>
                  <span className="text-[11px] font-medium text-gray-500 w-8 text-right">{c.pct}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
