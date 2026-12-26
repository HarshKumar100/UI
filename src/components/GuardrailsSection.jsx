import { Lock, ShieldCheck, ShieldAlert, FileCheck2, RotateCcw, Gauge, Terminal } from 'lucide-react';

const ZIGZAG_GUARDRAILS = [
  {
    number: '01',
    tag: 'MAX_FILES_PER_FIX=1 • Prompt & Scope',
    title: 'Smallest possible change. Strictly one file.',
    description:
      'The fixer is instructed to make the minimal edit that clears the issue—never reformatting unrelated lines or renaming public symbols. If it touches any file outside the issue’s target path, the entire change is reverted and marked out-of-scope.',
    visual: 'scope',
  },
  {
    number: '02',
    tag: 'MINOR & MAJOR Default',
    title: 'Severity trust ladder that refuses unsafe edits.',
    description:
      'Only MINOR and MAJOR issues are in scope by default. CRITICAL and BLOCKER severities are refused outright at startup unless you explicitly set ALLOW_UNSAFE_SEVERITIES=true alongside ALLOWED_SEVERITIES.',
    visual: 'ladder',
  },
  {
    number: '03',
    tag: 'VERIFY_COMMAND • Auto-Revert',
    title: 'Behaviour is proven by your tests, not assumed.',
    description:
      'Your own test command runs after every single fix. A non-zero exit code triggers an immediate git-backed rollback, records the failure reason, and moves cleanly to the next issue—one bad fix never aborts the run.',
    visual: 'verify',
  },
  {
    number: '04',
    tag: 'Hard Budgets • audit.jsonl',
    title: 'Hard budget stops & append-only auditability.',
    description:
      'MAX_FIXES_PER_RUN and MAX_MINUTES_PER_RUN cap every overnight session. Every action, timestamp, and duration is written to an append-only audit.jsonl log—while tokens and secrets stay strictly in .env and are never logged.',
    visual: 'audit',
  },
];

function ScopeVisual() {
  return (
    <div className="relative flex h-full min-h-[290px] w-full items-center justify-center overflow-hidden bg-[#070b09] p-6 sm:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(16,185,129,0.16),transparent_60%)]" />
      <div className="relative w-full max-w-md space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 shadow-[0_0_30px_-10px_rgba(16,185,129,0.4)]">
          <div className="flex items-center gap-3">
            <FileCheck2 className="h-4 w-4 text-emerald-400" />
            <div>
              <p className="font-mono text-xs font-semibold text-white">sample-target/order-utils.mjs</p>
              <p className="text-[11px] text-emerald-300/80">Target file • 1 edit allowed</p>
            </div>
          </div>
          <span className="rounded-md bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
            IN SCOPE
          </span>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-rose-500/25 bg-rose-950/20 px-4 py-3 opacity-80">
          <div className="flex items-center gap-3">
            <ShieldAlert className="h-4 w-4 text-rose-400" />
            <div>
              <p className="font-mono text-xs text-zinc-300">src/auth/session-token.mjs</p>
              <p className="text-[11px] text-rose-300/80">Outside target • auto-reverted</p>
            </div>
          </div>
          <span className="rounded-md bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-300">
            BLOCKED
          </span>
        </div>

        <div className="flex items-center justify-between rounded-lg border border-white/5 bg-black/40 px-4 py-2 font-mono text-[11px] text-zinc-400">
          <span>--deny-tool</span>
          <span className="text-zinc-200">Bash, WebFetch, WebSearch</span>
        </div>
      </div>
    </div>
  );
}

function LadderVisual() {
  const levels = [
    { name: 'BLOCKER', status: 'LOCKED', allowed: false },
    { name: 'CRITICAL', status: 'LOCKED', allowed: false },
    { name: 'MAJOR', status: 'ALLOWED', allowed: true },
    { name: 'MINOR', status: 'ALLOWED', allowed: true },
  ];

  return (
    <div className="relative flex h-full min-h-[290px] w-full items-center justify-center overflow-hidden bg-[#07090d] p-6 sm:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_70%,rgba(16,185,129,0.14),transparent_60%)]" />
      <div className="relative w-full max-w-md space-y-2.5">
        {levels.map((lvl) => (
          <div
            key={lvl.name}
            className={`flex items-center justify-between rounded-xl border px-4 py-2.5 ${
              lvl.allowed
                ? 'border-emerald-500/30 bg-emerald-500/10'
                : 'border-white/10 bg-zinc-900/60 opacity-75'
            }`}
          >
            <div className="flex items-center gap-2.5">
              {lvl.allowed ? (
                <ShieldCheck className="h-4 w-4 text-emerald-400" />
              ) : (
                <Lock className="h-4 w-4 text-zinc-500" />
              )}
              <span className="font-mono text-xs font-semibold tracking-wide text-white">
                {lvl.name}
              </span>
            </div>
            <span
              className={`rounded px-2 py-0.5 font-mono text-[10px] font-semibold ${
                lvl.allowed
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-white/5 text-zinc-400'
              }`}
            >
              {lvl.status}
            </span>
          </div>
        ))}
        <p className="pt-1 text-center font-mono text-[11px] text-zinc-500">
          Requires ALLOW_UNSAFE_SEVERITIES=true to unlock upper tiers
        </p>
      </div>
    </div>
  );
}

function VerifyVisual() {
  return (
    <div className="relative flex h-full min-h-[290px] w-full items-center justify-center overflow-hidden bg-[#080a0c] p-6 sm:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_25%,rgba(16,185,129,0.14),transparent_65%)]" />
      <div className="relative w-full max-w-md space-y-3">
        <div className="rounded-xl border border-white/10 bg-black/60 p-4 font-mono text-xs">
          <div className="flex items-center gap-2 text-zinc-400">
            <Terminal className="h-3.5 w-3.5 text-emerald-400" />
            <span>VERIFY_COMMAND</span>
          </div>
          <p className="mt-2 text-emerald-300">$ node --test sample-target/test/order-utils.test.mjs</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5">
            <p className="font-mono text-[10px] font-semibold text-emerald-300">EXIT CODE 0</p>
            <p className="mt-1 text-xs font-medium text-white">Keep Fix & Checkpoint</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">Tests green (0.6s)</p>
          </div>
          <div className="rounded-xl border border-rose-500/25 bg-rose-950/20 p-3.5">
            <div className="flex items-center gap-1.5 text-rose-300">
              <RotateCcw className="h-3 w-3" />
              <p className="font-mono text-[10px] font-semibold">EXIT CODE ≠ 0</p>
            </div>
            <p className="mt-1 text-xs font-medium text-white">Git Rollback</p>
            <p className="mt-0.5 text-[11px] text-zinc-400">Log reason & continue</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function AuditVisual() {
  return (
    <div className="relative flex h-full min-h-[290px] w-full items-center justify-center overflow-hidden bg-[#06080a] p-6 sm:p-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(16,185,129,0.14),transparent_60%)]" />
      <div className="relative w-full max-w-md space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-xl border border-white/10 bg-zinc-900/70 p-3.5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Gauge className="h-3.5 w-3.5 text-emerald-400" />
              <span>Fix Budget</span>
            </div>
            <p className="mt-1.5 font-mono text-lg font-bold text-white">
              3 <span className="text-xs font-normal text-zinc-500">/ 3 max</span>
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-zinc-900/70 p-3.5">
            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Lock className="h-3.5 w-3.5 text-emerald-400" />
              <span>SONAR_TOKEN</span>
            </div>
            <p className="mt-1.5 font-mono text-sm font-semibold text-emerald-300">
              •••••••••••• (masked)
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-black/70 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-400">
          <p className="text-zinc-500">// runs/.../audit.jsonl (append-only)</p>
          <p className="mt-1 truncate text-emerald-300/90">
            {`{"key":"AXk9Q01","action":"fix","result":"verified","ms":612}`}
          </p>
          <p className="truncate text-zinc-300">
            {`{"key":"AXk9Q04","action":"guard","result":"skipped_severity"}`}
          </p>
        </div>
      </div>
    </div>
  );
}

function GuardrailVisual({ type }) {
  if (type === 'scope') return <ScopeVisual />;
  if (type === 'ladder') return <LadderVisual />;
  if (type === 'verify') return <VerifyVisual />;
  return <AuditVisual />;
}

export default function GuardrailsSection() {
  return (
    <section id="guardrails" className="border-t border-white/5 bg-[#040507] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Centered Header matching reference */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Safety Guardrails
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            HOW NIGHTSHIFT STAYS SAFE
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            On by default and hard to disable. Built for engineering leads who want overnight
            cleanup with complete control and visibility.
          </p>
        </div>

        {/* Alternating Zig-Zag Split Rows */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-white/10 bg-[#050608]">
          {ZIGZAG_GUARDRAILS.map((item, idx) => {
            const visualFirst = idx % 2 === 0;
            return (
              <div
                key={item.number}
                className="grid border-b border-white/10 last:border-b-0 lg:grid-cols-2"
              >
                {/* Visual Panel */}
                <div
                  className={`${
                    visualFirst ? 'lg:order-1 lg:border-r' : 'lg:order-2 lg:border-l'
                  } border-white/10`}
                >
                  <GuardrailVisual type={item.visual} />
                </div>

                {/* Copy Panel */}
                <div
                  className={`flex flex-col justify-center p-8 sm:p-12 lg:p-14 ${
                    visualFirst ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                      {item.tag}
                    </span>
                    <span className="font-mono text-xs tracking-widest text-zinc-500">
                      GUARDRAIL {item.number}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-[26px] sm:leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom centered control room tagline matching reference */}
        <div className="mt-14 text-center">
          <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
            Give your codebase an overnight control room.
          </h3>
          <p className="mt-2 text-sm text-zinc-400">
            Test it with <code className="text-emerald-300">npm run dry-run</code> — zero files
            modified until you say so.
          </p>
        </div>
      </div>
    </section>
  );
}
