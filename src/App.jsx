import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ProductDemo from './components/ProductDemo';

function Logo({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <circle cx="16" cy="16" r="15" fill="url(#logo-g)" />
      <path d="M10 16C10 12.5 12.5 10 16 10C18 10 20 11 21 13" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M22 16C22 19.5 19.5 22 16 22C14 22 12 21 11 19" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M20 13L22 13L22 11" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 19L10 19L10 21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <defs>
        <linearGradient id="logo-g" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3B82F6" /><stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const features = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M3 10c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7-7-3.13-7-7Z" />
        <path d="M10 3c3.87 0 7 3.13 7 7" strokeLinecap="round" strokeDasharray="3 3" />
        <circle cx="10" cy="10" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
    title: 'Unified workspace',
    desc: 'CRM, email, calendar and whatever else you use — synced into one place. No more CSV imports at 11pm.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 1L11.8 6.8L18 8L11.8 9.2L10 15L8.2 9.2L2 8L8.2 6.8L10 1Z" opacity="0.85" />
      </svg>
    ),
    title: 'AI that actually helps',
    desc: 'Ask questions in plain english. The AI pulls context from every connected system — not just one silo.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="6" width="4" height="10" rx="1" />
        <rect x="8" y="3" width="4" height="13" rx="1" />
        <rect x="14" y="8" width="4" height="8" rx="1" />
      </svg>
    ),
    title: 'Live pipeline',
    desc: 'Deals update in real-time as data flows in. Your pipeline is always current, never a snapshot from last Tuesday.',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="16" height="12" rx="2" />
        <path d="M2 6l8 5 8-5" />
      </svg>
    ),
    title: 'Outreach on autopilot',
    desc: 'AI drafts personalized follow-ups, tracks opens, and nudges you when a deal goes cold.',
  },
];

function FeatureCard({ icon, title, desc, index }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true, margin: '-60px' });
  const stagger = index === 0 ? 0 : 0.08 + index * 0.07;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.45, delay: stagger, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border-subtle)] card-hover hover:border-[#2D3455]"
    >
      <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-[15px] font-semibold text-[var(--text-primary)] mb-2">{title}</h3>
      <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{desc}</p>
    </motion.div>
  );
}

export default function App() {
  const featRef = useRef(null);
  const featVisible = useInView(featRef, { once: true, margin: '-80px' });

  return (
    <div className="min-h-screen bg-[var(--bg-base)]">
      {/* ambient gradient orbs — adds depth to the dark bg */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[400px] -left-[200px] w-[800px] h-[800px] rounded-full bg-blue-600/[0.04] blur-[120px]" />
        <div className="absolute top-[30%] -right-[300px] w-[600px] h-[600px] rounded-full bg-indigo-500/[0.03] blur-[100px]" />
      </div>

      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[var(--bg-base)]/80 border-b border-[var(--border-faint)]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Logo />
            <span className="font-semibold text-[17px] text-white tracking-[-0.01em]">SoftSync</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#" className="text-[14px] text-[var(--text-secondary)] hover:text-white transition-colors">Product</a>
            <a href="#" className="text-[14px] text-[var(--text-secondary)] hover:text-white transition-colors">Solutions</a>
            <a href="#" className="text-[14px] text-[var(--text-secondary)] hover:text-white transition-colors">Pricing</a>
            <a href="#" className="text-[14px] text-[var(--text-secondary)] hover:text-white transition-colors">Blog</a>
            <button className="px-4 py-2 bg-blue-600 text-white text-[14px] font-medium rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
              Start for free
            </button>
          </div>
        </div>
      </nav>

      {/* hero */}
      <section className="relative pt-28 pb-4 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-[13px] font-medium mb-6 border border-blue-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
              See the platform in action
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-[52px] leading-[1.08] font-semibold tracking-[-0.03em] text-white mb-5"
          >
            Finally synchronized.
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">No silos.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="text-[18px] text-[var(--text-secondary)] max-w-xl mx-auto leading-relaxed"
          >
            Connect your CRM, email, and tools into one workspace.
            Let AI surface what matters — then act on it.
          </motion.p>
        </div>
      </section>

      <ProductDemo />

      <section className="py-24 px-6 relative" ref={featRef}>
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={featVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.45 }}
            className="text-center mb-14"
          >
            <h2 className="text-[32px] font-semibold tracking-[-0.02em] text-white mb-3">
              One layer. Everything connected.
            </h2>
            <p className="text-[var(--text-secondary)] text-[17px]">
              Your stack, finally talking to itself.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="max-w-4xl mx-auto text-center py-16 px-8 rounded-3xl bg-gradient-to-br from-[#141B33] to-[#0F1325] border border-[var(--border-subtle)] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(99,102,241,0.08),transparent_60%)]" />
          <div className="relative">
            <h2 className="text-[30px] font-semibold text-white mb-4 tracking-[-0.02em]">
              Try it free for 14 days
            </h2>
            <p className="text-[var(--text-secondary)] text-[17px] mb-8 max-w-lg mx-auto">
              No credit card, no sales call. Just connect your tools and go.
            </p>
            <div className="flex items-center justify-center gap-4">
              <button className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-500 transition-colors cursor-pointer">
                Start for free
              </button>
              <button className="px-6 py-3 bg-white/5 text-white font-medium rounded-lg hover:bg-white/10 transition-colors cursor-pointer border border-white/10">
                Book a demo
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      <footer className="py-8 px-6 border-t border-[var(--border-faint)]">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Logo size={22} />
            <span className="font-semibold text-[14px] text-white">SoftSync</span>
          </div>
          <p className="text-[13px] text-[var(--text-muted)]">&copy; 2026 SoftSync AI</p>
        </div>
      </footer>
    </div>
  );
}
