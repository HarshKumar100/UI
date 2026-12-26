import { Download, Moon } from 'lucide-react';
import { GITHUB_URL } from '../data/nightshiftData';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#030305]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2.5 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Moon className="h-4 w-4" />
          </span>
          <span className="text-base font-semibold tracking-tight">
            NightShift <span className="text-emerald-400">Agent</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-sm text-zinc-400 md:flex">
          <a href="#pipeline" className="transition-colors hover:text-white">
            Pipeline
          </a>
          <a href="#guardrails" className="transition-colors hover:text-white">
            Guardrails
          </a>
          <a href="#demo" className="transition-colors hover:text-white">
            Demo Output
          </a>
          <a href="#quickstart" className="transition-colors hover:text-white">
            Quick Start
          </a>
        </nav>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-zinc-700/80 bg-zinc-900/90 px-4 py-2 text-xs font-medium text-white transition-all hover:border-emerald-500/60 hover:bg-zinc-800 hover:shadow-[0_0_20px_-4px_rgba(16,185,129,0.4)] sm:text-sm"
        >
          <Download className="h-3.5 w-3.5 text-emerald-400" />
          Download Agent Code
        </a>
      </div>
    </header>
  );
}
