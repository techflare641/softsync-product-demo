import { motion } from 'framer-motion';

const stages = [
  {
    name: 'Lead',
    color: '#3B82F6',
    total: 8,
    value: '$156K',
    deals: [
      { company: 'Rova Systems', contact: 'Sarah Chen', amount: '$23,400', initials: 'SC', age: 3 },
      { company: 'Planck AI', contact: 'Marcus Lindberg', amount: '$18,750', initials: 'ML', age: 7 },
      { company: 'Halo Commerce', contact: 'Emma Larsen', amount: '$41,200', initials: 'EL', age: 1 },
    ],
  },
  {
    name: 'Qualified',
    color: '#F59E0B',
    total: 5,
    value: '$234K',
    deals: [
      { company: 'Basepoint', contact: 'David Park', amount: '$67,500', initials: 'DP', age: 12 },
      { company: 'Greenleaf Inc', contact: 'Lisa Zhang', amount: '$89,000', initials: 'LZ', age: 5 },
    ],
  },
  {
    name: 'Proposal',
    color: '#8B5CF6',
    total: 3,
    value: '$187K',
    deals: [
      { company: 'Vertex Solutions', contact: 'James Liu', amount: '$120,000', initials: 'JL', age: 8, hot: true },
      { company: 'SyncLayer', contact: 'Anna Berg', amount: '$44,800', initials: 'AB', age: 3 },
    ],
  },
  {
    name: 'Closed Won',
    color: '#10B981',
    total: 12,
    value: '$892K',
    deals: [
      { company: 'Meridian', contact: 'Tom Bakke', amount: '$78,200', initials: 'TB', won: true },
      { company: 'Northwind Corp', contact: 'Kate Olsson', amount: '$156,000', initials: 'KO', won: true },
    ],
  },
];

function Card({ deal, color, enterDelay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.38, delay: enterDelay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`p-3 bg-white rounded-lg border cursor-pointer card-hover
        ${deal.hot ? 'border-purple-200 shadow-sm shadow-purple-50' : 'border-gray-100'}`}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-[12px] font-semibold text-gray-800">{deal.company}</span>
        <div
          className="w-5 h-5 rounded-full flex items-center justify-center text-[7px] font-bold text-white shrink-0"
          style={{ background: color }}
        >
          {deal.initials}
        </div>
      </div>
      <div className="text-[11px] text-gray-400 mb-2">{deal.contact}</div>
      <div className="flex items-center justify-between">
        <span className="text-[12px] font-semibold text-gray-700">{deal.amount}</span>
        {deal.age && <span className="text-[10px] text-gray-300">{deal.age}d</span>}
        {deal.won && (
          <span className="text-[10px] text-green-500 font-medium flex items-center gap-0.5">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M2.5 5.5l2 2 3.5-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Won
          </span>
        )}
      </div>
      {deal.hot && (
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.7, delay: enterDelay + 0.4, ease: 'easeOut' }}
          className="mt-2 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full"
        />
      )}
    </motion.div>
  );
}

export default function PipelineView() {
  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3 border-b border-gray-100 bg-white flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-[14px] font-semibold text-gray-800">Leads Pipeline</h3>
          <span className="px-2 py-0.5 rounded-full bg-gray-100 text-[11px] text-gray-500 font-medium">28 deals</span>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-gray-50 text-[12px] text-gray-500 border border-gray-100 hover:bg-gray-100 transition-colors cursor-pointer">
            Filter
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-[12px] text-white font-medium hover:bg-blue-500 transition-colors cursor-pointer">
            + Add deal
          </button>
        </div>
      </div>

      <div className="flex-1 flex gap-3 p-4 overflow-x-auto demo-scroll">
        {stages.map((stage, si) => (
          <motion.div
            key={stage.name}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: si * 0.08 + 0.05 }}
            className="flex-1 min-w-[170px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-2.5 px-1">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: stage.color }} />
                <span className="text-[12px] font-semibold text-gray-700">{stage.name}</span>
                <span className="text-[11px] text-gray-400">{stage.total}</span>
              </div>
              <span className="text-[11px] font-medium text-gray-400">{stage.value}</span>
            </div>

            <div className="h-1 bg-gray-100 rounded-full mb-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((stage.deals.length / stage.total) * 100, 100)}%` }}
                transition={{ duration: 0.7, delay: si * 0.08 + 0.25, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: stage.color }}
              />
            </div>

            <div className="space-y-2 flex-1">
              {stage.deals.map((deal, di) => (
                <Card
                  key={deal.company}
                  deal={deal}
                  color={stage.color}
                  enterDelay={si * 0.08 + di * 0.06 + 0.25}
                />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
