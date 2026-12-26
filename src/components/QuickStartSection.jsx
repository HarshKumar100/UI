import { useState } from 'react';
import { Check, Copy, Download, FolderTree } from 'lucide-react';
import { CONFIG_HIGHLIGHTS, GITHUB_URL, REPO_LAYOUT } from '../data/nightshiftData';

const INSTALL_COMMANDS = `# 1. Clone & install NightShift (includes Omega)
git clone https://github.com/HarshKumar100/NightShift.git
cd NightShift
npm install

# 2. Install Tirion CLI & authenticate Omega
npm install -g tirion
omega login google --api-key <YOUR_API_KEY>

# 3. Configure SonarCloud credentials in .env
cp .env.example .env
# Add SONAR_TOKEN, SONAR_PROJECT_KEY & OMEGA_BACKEND

# 4. Preview safely, then launch overnight
npm run dry-run   # preview what would happen, change nothing
npm start         # run live against your SonarCloud project`;

export default function QuickStartSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(INSTALL_COMMANDS);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="quickstart" className="border-t border-white/5 bg-[#050608] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left: Install & Run */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Install & Run
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Setup &amp; Run in Production.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Requires Node 20+, Tirion CLI, and an Omega API key. Add your SonarCloud credentials
              to <code className="text-zinc-200">.env</code>, preview with{' '}
              <code className="text-emerald-300">dry-run</code>, and launch with{' '}
              <code className="text-emerald-300">npm start</code>.
            </p>

            <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#080a0d]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <span className="font-mono text-xs text-zinc-500">bash / powershell</span>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md px-2.5 py-1 text-xs text-zinc-400 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-zinc-300">
                {INSTALL_COMMANDS}
              </pre>
            </div>

            {/* Repo Layout */}
            <div className="mt-6 rounded-2xl border border-white/[0.07] bg-zinc-950/70 p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <FolderTree className="h-4 w-4 text-emerald-400" />
                <span>Repository Layout</span>
              </div>
              <div className="mt-3 space-y-2">
                {REPO_LAYOUT.map((item) => (
                  <div key={item.path} className="flex flex-col gap-0.5 text-xs sm:flex-row sm:gap-3">
                    <code className="w-40 shrink-0 font-mono text-emerald-300">{item.path}</code>
                    <span className="text-zinc-400">{item.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: .env Config Table & Final CTA */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-950/80 p-6">
              <h3 className="text-lg font-semibold text-white">Key Configuration (.env)</h3>
              <p className="mt-1 text-xs text-zinc-400">
                Validated on startup. Refuses to boot if unsafe severities lack opt-in.
              </p>

              <div className="mt-5 divide-y divide-white/5">
                {CONFIG_HIGHLIGHTS.map((cfg) => (
                  <div key={cfg.key} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between gap-2">
                      <code className="font-mono text-xs font-medium text-emerald-300">
                        {cfg.key}
                      </code>
                      <span className="rounded bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                        {cfg.def}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-zinc-400">{cfg.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-6 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-base font-semibold text-white">Ready to audit NightShift?</h3>
                <p className="mt-1 text-xs text-zinc-400">
                  Clone the repo and run <code className="text-emerald-300">npm run dry-run</code>{' '}
                  before touching a single line.
                </p>
              </div>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-300 transition-all hover:bg-emerald-500/25 hover:text-white"
              >
                <Download className="h-4 w-4" />
                Download Agent Code
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
