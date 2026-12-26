import { Cpu, Terminal } from 'lucide-react';
import { PIPELINE_STEPS } from '../data/nightshiftData';

export default function PipelineSection() {
  return (
    <section id="pipeline" className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
            How It Works
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Nine deterministic steps. Zero blind faith.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            One bad issue never kills the run. Every failure is logged to an append-only audit log,
            reverted automatically, and the crew moves on to the next issue.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PIPELINE_STEPS.map((item) => (
            <div
              key={item.step}
              className="group rounded-2xl border border-white/[0.07] bg-zinc-950/70 p-6 transition-colors hover:border-emerald-500/30 hover:bg-zinc-900/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-emerald-400">
                  STEP {item.step}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/40 transition-colors group-hover:bg-emerald-400" />
              </div>
              <h3 className="mt-3 text-lg font-semibold text-white">{item.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Omega & Tirion Architecture Strip */}
        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0c0f] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <Cpu className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Omega Role Hosting</h3>
                <p className="font-mono text-xs text-zinc-500">@future-agi/omega@1.12.0</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Hosts the Scout, Fixer, and Verifier roles via{' '}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-emerald-300">
                omega chat --json
              </code>
              . If Omega is unavailable or no backend is configured, NightShift seamlessly runs its
              plain-JavaScript fallback and records the engine in the audit log.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#0a0c0f] p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                <Terminal className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">Tirion Headless Edits</h3>
                <p className="font-mono text-xs text-zinc-500">execFile • result-json</p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Executes live code edits headless with{' '}
              <code className="rounded bg-white/5 px-1.5 py-0.5 text-xs text-emerald-300">
                --deny-tool Bash WebFetch WebSearch
              </code>
              , ensuring the fixer can only read and edit the single file assigned to it.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
