import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// demo data — loosely based on the "which accounts haven't been contacted" scenario from the softsync app screenshot
const staleAccounts = [
  { name: 'Meridian Tech', last: '34 days ago', deal: '$45,200', risk: 'At Risk' },
  { name: 'Northwind Corp', last: '38 days ago', deal: '$78,000', risk: 'At Risk' },
  { name: 'Cascade Systems', last: '41 days ago', deal: '$31,500', risk: 'Dormant' },
  { name: 'Vertex Solutions', last: '52 days ago', deal: '$120,000', risk: 'Critical' },
];

const aiMsg1 = "I found 4 accounts with no contact in the last 30 days:";
const aiMsg2 = "Vertex Solutions should be the priority — highest deal value at $120K, and it's been over 7 weeks since anyone reached out. Want me to draft a re-engagement email?";

function Dots() {
  return (
    <div className="flex items-center gap-1 px-1 py-1">
      <div className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot" />
      <div className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot" />
      <div className="w-1.5 h-1.5 rounded-full bg-gray-400 typing-dot" />
    </div>
  );
}

function Typewriter({ text, speed = 25, onDone }) {
  const [pos, setPos] = useState(0);
  const firedRef = useRef(false);

  useEffect(() => {
    if (pos >= text.length) {
      if (!firedRef.current) { firedRef.current = true; onDone?.(); }
      return;
    }
    const t = setTimeout(() => setPos(p => p + 1), speed);
    return () => clearTimeout(t);
  }, [pos, text.length, speed]);

  return (
    <span>
      {text.slice(0, pos)}
      {pos < text.length && <span className="cursor-blink text-blue-500 font-light">|</span>}
    </span>
  );
}

const riskColors = {
  'At Risk': 'bg-amber-50 text-amber-600 border-amber-200',
  Dormant: 'bg-gray-50 text-gray-500 border-gray-200',
  Critical: 'bg-red-50 text-red-600 border-red-200',
};

function BotAvatar() {
  return (
    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shrink-0">
      <svg width="12" height="12" viewBox="0 0 16 16" fill="white">
        <path d="M8 1L9.2 5.8L14 7L9.2 8.2L8 13L6.8 8.2L2 7L6.8 5.8L8 1Z" />
      </svg>
    </div>
  );
}

export default function ChatView() {
  const [step, setStep] = useState(0);
  const scrollEl = useRef(null);

  // timing gaps are intentionally irregular — even spacing feels robotic
  useEffect(() => {
    const t = [
      setTimeout(() => setStep(1), 650),
      setTimeout(() => setStep(2), 1900),
      setTimeout(() => setStep(3), 3400),
    ];
    return () => t.forEach(clearTimeout);
  }, []);

  const scrollDown = useCallback(() => {
    requestAnimationFrame(() => {
      scrollEl.current?.scrollTo({ top: scrollEl.current.scrollHeight, behavior: 'smooth' });
    });
  }, []);

  useEffect(scrollDown, [step, scrollDown]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3 border-b border-gray-100 bg-white">
        <div className="flex items-center gap-2">
          <BotAvatar />
          <span className="text-[13px] font-medium text-gray-700">SoftSync AI Analyst</span>
          <span className="ml-auto text-[11px] text-green-500 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Online
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 demo-scroll" ref={scrollEl}>
        {/* welcome message — always visible */}
        <div className="flex gap-3">
          <BotAvatar />
          <p className="text-[13px] text-gray-500 leading-relaxed pt-1">
            Hi! I&apos;m your SoftSync AI Analyst. I surface insights from your CRM data, flag risks, and help you take action.
          </p>
        </div>

        <AnimatePresence>
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 8, x: 16 }}
              animate={{ opacity: 1, y: 0, x: 0 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="flex justify-end"
            >
              <div className="bg-gray-900 text-white px-4 py-2.5 rounded-2xl rounded-br-md text-[13px] max-w-[80%] leading-relaxed">
                Which accounts haven&apos;t been contacted in 30 days?
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <BotAvatar />
              <div className="bg-white border border-gray-100 rounded-2xl rounded-bl-md px-4 py-2.5">
                <Dots />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex gap-3"
            >
              <BotAvatar />
              <div className="flex-1 space-y-3 max-w-[92%]">
                <div className="text-[13px] text-gray-700 leading-relaxed">
                  <Typewriter
                    text={aiMsg1}
                    speed={24}
                    onDone={() => setTimeout(() => setStep(4), 280)}
                  />
                </div>

                {step >= 4 && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className="bg-white rounded-xl border border-gray-100 overflow-hidden"
                    onAnimationComplete={() => {
                      scrollDown();
                      setTimeout(() => setStep(5), 450);
                    }}
                  >
                    <table className="w-full text-[12px]">
                      <thead>
                        <tr className="bg-gray-50/80 text-gray-500">
                          <th className="text-left px-3 py-2 font-medium">Account</th>
                          <th className="text-left px-3 py-2 font-medium">Last Contact</th>
                          <th className="text-left px-3 py-2 font-medium">Deal Value</th>
                          <th className="text-left px-3 py-2 font-medium">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {staleAccounts.map((row, i) => (
                          <motion.tr
                            key={row.name}
                            initial={{ opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: i * 0.06 }}
                            className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                          >
                            <td className="px-3 py-2 font-medium text-gray-800">{row.name}</td>
                            <td className="px-3 py-2 text-gray-500">{row.last}</td>
                            <td className="px-3 py-2 text-gray-700 font-medium">{row.deal}</td>
                            <td className="px-3 py-2">
                              <span className={`inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium border ${riskColors[row.risk]}`}>
                                {row.risk}
                              </span>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}

                {step >= 5 && (
                  <div className="text-[13px] text-gray-700 leading-relaxed">
                    <Typewriter
                      text={aiMsg2}
                      speed={18}
                      onDone={() => setTimeout(() => setStep(6), 350)}
                    />
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= 6 && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="flex flex-wrap gap-2 pl-10"
            >
              {['Draft re-engagement email', 'Show pipeline health', 'Set follow-up reminders'].map((label, i) => (
                <motion.button
                  key={label}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25, delay: i * 0.08 }}
                  className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-[12px] text-gray-600 hover:border-blue-300 hover:text-blue-600 transition-colors cursor-pointer"
                >
                  {label}
                </motion.button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-4 py-3 border-t border-gray-100 bg-white">
        <div className="flex items-center gap-3 px-4 py-2.5 bg-gray-50 rounded-xl border border-gray-100">
          <span className="text-[13px] text-gray-300 flex-1">Find the right people for the right deal...</span>
          <div className="w-7 h-7 rounded-lg bg-blue-500 flex items-center justify-center cursor-pointer hover:bg-blue-600 transition-colors">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7 3l4 4-4 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
        <p className="mt-1.5 px-1 text-[10px] text-gray-300">
          Press Enter to send. Shift + Enter for new line. Use @ to mention teammates, records, or groups.
        </p>
      </div>
    </div>
  );
}
