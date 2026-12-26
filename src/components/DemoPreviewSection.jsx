import { useState } from 'react';
import { Terminal, GitCompare, ShieldAlert } from 'lucide-react';
import { DEMO_OUTPUT, DIFF_OUTPUT, FAILURE_MATRIX } from '../data/nightshiftData';

const TABS = [
  { id: 'demo', label: 'npm run demo', icon: Terminal },
  { id: 'diff', label: 'git diff proof', icon: GitCompare },
  { id: 'failures', label: 'Failure Handling', icon: ShieldAlert },
];

export default function DemoPreviewSection() {
  const [activeTab, setActiveTab] = useState('demo');

  return (
    <section id="demo" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            See It Work First
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Prove it in dry-run & demo mode.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Start with <code className="text-emerald-300">npm run dry-run</code> to verify identical
            SHA-256 working-tree hashes, or run{' '}
            <code className="text-emerald-300">npm run demo</code> against the bundled sample files.
          </p>
        </div>

        {/* Interactive Terminal Card */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#080a0d] shadow-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-zinc-950 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-zinc-700" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/60" />
              <span className="ml-2 font-mono text-xs text-zinc-500">nightshift-cli</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {TABS.map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActiveTab(id)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30'
                        : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {activeTab === 'demo' && (
              <pre className="overflow-x-auto font-mono text-xs leading-6 text-zinc-300 sm:text-[13px]">
                {DEMO_OUTPUT}
              </pre>
            )}

            {activeTab === 'diff' && (
              <div>
                <p className="mb-4 text-xs text-zinc-400">
                  Three <code className="text-zinc-200">var</code> / unused-parameter issues fixed
                  and verified; CRITICAL & BLOCKER issues skipped up front by the severity
                  guardrail.
                </p>
                <pre className="overflow-x-auto font-mono text-xs leading-6 sm:text-[13px]">
                  {DIFF_OUTPUT.split('\n').map((line, i) => {
                    let cls = 'text-zinc-400';
                    if (line.startsWith('+') && !line.startsWith('+++')) cls = 'text-emerald-400';
                    else if (line.startsWith('-') && !line.startsWith('---')) cls = 'text-rose-400';
                    else if (line.startsWith('@@')) cls = 'text-sky-400';
                    return (
                      <div key={i} className={cls}>
                        {line || ' '}
                      </div>
                    );
                  })}
                </pre>
              </div>
            )}

            {activeTab === 'failures' && (
              <div className="divide-y divide-white/5">
                {FAILURE_MATRIX.map((row) => (
                  <div
                    key={row.situation}
                    className="grid gap-2 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-12 sm:gap-6"
                  >
                    <div className="font-medium text-white sm:col-span-5 text-sm">
                      {row.situation}
                    </div>
                    <div className="text-sm text-zinc-400 sm:col-span-7">{row.action}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
