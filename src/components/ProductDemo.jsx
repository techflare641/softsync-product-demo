import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import ChatView from './ChatView';
import PipelineView from './PipelineView';
import DashboardView from './DashboardView';
import EmailView from './EmailView';

const TABS = [
  { id: 'chat', label: 'AI Analyst', icon: '✦' },
  { id: 'pipeline', label: 'Pipeline', icon: '◫' },
  { id: 'email', label: 'Email', icon: '✉' },
  { id: 'dashboard', label: 'Dashboards', icon: '◔' },
];

const VIEW_MAP = { chat: ChatView, pipeline: PipelineView, email: EmailView, dashboard: DashboardView };

// sidebar nav — these mirror the real softsync app (see screenshot)
const sidebarNav = [
  { id: 'chat', label: 'Chat', icon: 'sparkle' },
  { id: 'search', label: 'Search', icon: 'search' },
  { id: 'notification', label: 'Notification', icon: 'bell' },
  { id: 'email', label: 'Email', icon: 'mail' },
  { id: 'dashboard', label: 'Dashboards', icon: 'chart' },
];

/*
 * SVG icons — hand-drawn to match softsync's style.
 * Could use lucide-react but didn't want the extra dep for ~10 icons.
 */
const ico = {
  sparkle: <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><path d="M8 1L9.2 5.8L14 7L9.2 8.2L8 13L6.8 8.2L2 7L6.8 5.8L8 1Z" /></svg>,
  search: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.5" /><path d="M10.5 10.5L14 14" strokeLinecap="round" /></svg>,
  bell: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 6.5C4 4 5.8 2 8 2s4 2 4 4.5V9l1.5 2H2.5L4 9V6.5Z" strokeLinejoin="round" /><path d="M6.5 12.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5" /></svg>,
  mail: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="1.5" y="3" width="13" height="10" rx="1.5" /><path d="M1.5 4.5L8 9l6.5-4.5" /></svg>,
  chart: <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="8" cy="8" r="6" /><path d="M8 2v6l4.2 3" strokeLinecap="round" /></svg>,
  grid: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3"><rect x="1" y="1" width="5" height="5" rx="1" /><rect x="8" y="1" width="5" height="5" rx="1" /><rect x="1" y="8" width="5" height="5" rx="1" /><rect x="8" y="8" width="5" height="5" rx="1" /></svg>,
  users: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.3"><circle cx="5" cy="4" r="2" /><path d="M1 12c0-2.2 1.8-4 4-4s4 1.8 4 4" /><circle cx="10.5" cy="4.5" r="1.5" /><path d="M11 8c1.4.4 2.5 1.8 2.5 3.5" strokeLinecap="round" /></svg>,
  cog: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="7" cy="7" r="2" /><path d="M7 1v1.5M7 11.5V13M1 7h1.5M11.5 7H13M2.8 2.8l1 1M10.2 10.2l1 1M11.2 2.8l-1 1M3.8 10.2l-1 1" strokeLinecap="round" /></svg>,
  addUser: <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2"><circle cx="5.5" cy="4" r="2.5" /><path d="M1 13c0-2.8 2-5 4.5-5s4.5 2.2 4.5 5" /><path d="M11 4v4M9 6h4" strokeLinecap="round" /></svg>,
};

function SyncLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15" fill="url(#sl)" />
      <path d="M10 16C10 12.5 12.5 10 16 10C18 10 20 11 21 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22 16C22 19.5 19.5 22 16 22C14 22 12 21 11 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 13L22 13L22 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 19L10 19L10 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="sl" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" /><stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const Chevron = ({ cls = '' }) => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={cls}>
    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

// maps top-level tab id → which sidebar nav item lights up
const tabToNav = { chat: 'chat', email: 'email', dashboard: 'dashboard' };

function Sidebar({ activeTab, onTabChange }) {
  const activeId = tabToNav[activeTab] || null;

  return (
    <div className="w-[200px] min-w-[200px] bg-white border-r border-gray-100 flex flex-col h-full select-none">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-50">
        <SyncLogo />
        <span className="font-semibold text-[14px] text-gray-900">SoftSync</span>
        <Chevron cls="ml-auto text-gray-400" />
      </div>

      <div className="px-2 py-2 space-y-0.5">
        {sidebarNav.map(item => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              onClick={() => { if (tabToNav[item.id]) onTabChange(tabToNav[item.id]); }}
              className={`w-full flex items-center gap-2.5 px-3 py-[6px] rounded-lg text-[13px] transition-all duration-150 cursor-pointer
                ${active ? 'bg-blue-50 text-blue-600 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}
            >
              <span className={active ? 'text-blue-500' : 'text-gray-400'}>{ico[item.icon]}</span>
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="px-2 py-2 border-t border-gray-50">
        <div className="flex items-center justify-between px-3 py-1">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">My groups</span>
          <Chevron cls="text-gray-300" />
        </div>

        {[
          { emoji: '🤑', name: 'Leads', pipelineActive: activeTab === 'pipeline' },
          { emoji: '🤝', name: 'Clients' },
        ].map(g => (
          <div key={g.name} className="mt-1">
            <div className="flex items-center gap-2 px-3 py-1.5">
              <span className="text-sm">{g.emoji}</span>
              <span className="text-[13px] font-medium text-gray-800">{g.name}</span>
            </div>
            <div className="ml-4 space-y-0.5">
              <button
                onClick={() => { if (g.name === 'Leads') onTabChange('pipeline'); }}
                className={`w-full flex items-center gap-2 px-3 py-1 rounded-md text-[12px] transition-all cursor-pointer
                  ${g.pipelineActive ? 'bg-blue-50 text-blue-600' : 'text-gray-500 hover:bg-gray-50'}`}
              >
                <span className={g.pipelineActive ? 'text-blue-400' : 'text-gray-300'}>{ico.grid}</span>
                Pipeline
              </button>
              <button className="w-full flex items-center gap-2 px-3 py-1 rounded-md text-[12px] text-gray-500 hover:bg-gray-50 cursor-pointer">
                <span className="text-gray-300">{ico.users}</span>
                All people
              </button>
            </div>
          </div>
        ))}

        <button className="flex items-center gap-1.5 px-3 py-1.5 mt-1 text-[12px] text-gray-400 hover:text-gray-600 cursor-pointer">
          + New Group
        </button>
      </div>

      <div className="px-2 py-2 border-t border-gray-50 flex-1">
        <div className="flex items-center justify-between px-3 py-1">
          <span className="text-[11px] font-medium text-gray-400 uppercase tracking-wider">Chat</span>
          <Chevron cls="text-gray-300" />
        </div>
        <p className="px-3 py-1.5 text-[11px] text-gray-300 italic">No chats yet</p>
      </div>

      <div className="border-t border-gray-100 px-3 py-3">
        <div className="text-[13px] font-medium text-gray-900">Filip Johnson</div>
        <div className="text-[11px] text-gray-400 mt-0.5">filip@softsync.ai</div>
        <div className="flex items-center gap-4 mt-2">
          <button className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-gray-600 cursor-pointer">
            {ico.cog} Settings
          </button>
          <button className="flex items-center gap-1 text-[11px] text-gray-400 hover:text-gray-600 cursor-pointer">
            {ico.addUser} Invite
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductDemo() {
  const [activeTab, setActiveTab] = useState('chat');
  const [revision, setRevision] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  const switchTab = (id) => {
    if (id === activeTab) return;
    setActiveTab(id);
    setRevision(r => r + 1);
  };

  const View = VIEW_MAP[activeTab];

  return (
    <section className="py-12 px-6 relative" ref={ref}>
      <div className="relative max-w-[1100px] mx-auto">
        {/* tab bar — styled for dark bg */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="flex items-center justify-center gap-1 mb-8"
        >
          {TABS.map(tab => (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id)}
              className={`relative px-5 py-2.5 rounded-xl text-[14px] font-medium transition-colors duration-150 cursor-pointer
                ${activeTab === tab.id ? 'text-blue-400' : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'}`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span className="text-[13px]">{tab.icon}</span>
                {tab.label}
              </span>
              {activeTab === tab.id && (
                <motion.div
                  layoutId="tab-pill"
                  className="absolute inset-0 bg-blue-500/10 rounded-xl border border-blue-500/20"
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.45 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* browser frame — white app on dark page = high contrast */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="mockup-glow rounded-2xl overflow-hidden bg-white border border-white/10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.05)]"
        >
          {/* chrome bar */}
          <div className="flex items-center gap-3 px-4 py-2.5 bg-[#F0F0F3] border-b border-gray-200/60">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]" />
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <div className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="flex items-center gap-2 px-4 py-1 bg-white rounded-lg border border-gray-200/80 text-[12px] text-gray-400 min-w-[260px] justify-center shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-green-500">
                  <path d="M6 1c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5Z" stroke="currentColor" strokeWidth="1" />
                  <path d="M4 6l1.5 1.5L8 4.5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                app.softsync.ai
              </div>
            </div>
            <div className="w-[52px]" />
          </div>

          <div className="flex h-[520px]">
            <Sidebar activeTab={activeTab} onTabChange={switchTab} />
            <div className="flex-1 overflow-hidden bg-[#FAFBFC]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${revision}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22, ease: 'easeInOut' }}
                  className="h-full"
                >
                  <View />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
