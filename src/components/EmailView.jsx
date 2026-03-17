import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const body = `Hi Sarah,

Quick follow-up on our chat last week about your team's data workflow.

I put together a short proposal around how SoftSync could help Vertex consolidate your tool stack — based on similar setups we've seen, teams typically cut manual data entry by ~60% in the first month.

Happy to walk through it on a quick call. Would Thursday at 2pm work?

Best,
Filip`;

export default function EmailView() {
  const [phase, setPhase] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  // stagger the fields appearing — gaps are uneven on purpose
  useEffect(() => {
    const t = [
      setTimeout(() => setPhase(1), 450),
      setTimeout(() => setPhase(2), 1100),
      setTimeout(() => setPhase(3), 1850),
      setTimeout(() => setPhase(4), 2650),
    ];
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (phase < 4 || charIdx >= body.length) return;
    const t = setTimeout(() => setCharIdx(i => i + 1), 15);
    return () => clearTimeout(t);
  }, [phase, charIdx]);

  return (
    <div className="flex flex-col h-full">
      <div className="px-5 py-3 border-b border-gray-100 bg-white flex items-center justify-between">
        <h3 className="text-[14px] font-semibold text-gray-800">Compose Email</h3>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 rounded-lg bg-gray-50 text-[12px] text-gray-500 border border-gray-100 cursor-pointer hover:bg-gray-100 transition-colors">
            Discard
          </button>
          <button className="px-3 py-1.5 rounded-lg bg-blue-600 text-[12px] text-white font-medium cursor-pointer hover:bg-blue-500 transition-colors flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 6l8-4v8l-8-4Z" fill="white" /></svg>
            Send
          </button>
        </div>
      </div>

      <div className="flex-1 p-5 overflow-y-auto demo-scroll">
        <div className="max-w-lg">
          <div className="flex items-center gap-3 py-2.5 border-b border-gray-100">
            <span className="text-[12px] text-gray-400 w-14 shrink-0">To:</span>
            {phase >= 1 ? (
              <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }} className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-blue-50 text-[12px] text-blue-700 font-medium flex items-center gap-1.5">
                  <span className="w-4 h-4 rounded-full bg-blue-200 text-[8px] flex items-center justify-center text-blue-700 font-bold">SC</span>
                  Sarah Chen
                </span>
                <span className="text-[12px] text-gray-400">sarah@vertexsolutions.com</span>
              </motion.div>
            ) : (
              <span className="text-[12px] text-gray-200">Recipient...</span>
            )}
          </div>

          <div className="flex items-center gap-3 py-2.5 border-b border-gray-100">
            <span className="text-[12px] text-gray-400 w-14 shrink-0">Cc:</span>
            {phase >= 1 ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="text-[12px] text-gray-300">
                Add recipients...
              </motion.span>
            ) : (
              <span className="text-[12px] text-gray-200">&mdash;</span>
            )}
          </div>

          <div className="flex items-center gap-3 py-2.5 border-b border-gray-100">
            <span className="text-[12px] text-gray-400 w-14 shrink-0">Subject:</span>
            {phase >= 2 ? (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="text-[13px] text-gray-800 font-medium">
                Re: Streamlining Vertex&apos;s data workflow
              </motion.span>
            ) : (
              <span className="text-[12px] text-gray-200">Subject line...</span>
            )}
          </div>

          {phase >= 3 && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 mt-4 mb-3 px-3 py-2 rounded-lg bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100/80 w-fit"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="#3B82F6"><path d="M8 1L9.2 5.8L14 7L9.2 8.2L8 13L6.8 8.2L2 7L6.8 5.8L8 1Z" /></svg>
              <span className="text-[11px] text-blue-600 font-medium">AI is drafting your email...</span>
              {phase < 4 && (
                <span className="flex gap-0.5 ml-1">
                  <span className="w-1 h-1 rounded-full bg-blue-400 typing-dot" />
                  <span className="w-1 h-1 rounded-full bg-blue-400 typing-dot" />
                  <span className="w-1 h-1 rounded-full bg-blue-400 typing-dot" />
                </span>
              )}
            </motion.div>
          )}

          {phase >= 4 && (
            <div className="mt-3 text-[13px] text-gray-700 leading-[1.7] whitespace-pre-line min-h-[180px]">
              {body.slice(0, charIdx)}
              {charIdx < body.length && <span className="cursor-blink text-blue-500 font-light">|</span>}
            </div>
          )}
        </div>
      </div>

      <div className="px-5 py-3 border-t border-gray-100 bg-white flex items-center gap-3">
        <button className="p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer text-gray-400" aria-label="Attach file">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 8.5l-5.5 5.5a3.5 3.5 0 01-5-5l6-6a2.5 2.5 0 013.5 3.5l-5.5 5.5a1.5 1.5 0 01-2-2l5-5" strokeLinecap="round" /></svg>
        </button>
        <button className="p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer text-gray-400" aria-label="Formatting">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M2 4h12M2 8h8M2 12h10" strokeLinecap="round" /></svg>
        </button>
        <button className="p-1.5 rounded-lg hover:bg-gray-50 cursor-pointer text-gray-400" aria-label="Templates">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="12" height="12" rx="2" /><path d="M5 5h6M5 8h4M5 11h5" strokeLinecap="round" /></svg>
        </button>
        <span className="ml-auto text-[11px] text-gray-300">
          {phase >= 4 && charIdx > 0 ? `${Math.min(charIdx, body.length)}/${body.length}` : ''}
        </span>
      </div>
    </div>
  );
}
