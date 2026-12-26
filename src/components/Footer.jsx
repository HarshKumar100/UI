import { Moon, Download } from 'lucide-react';
import { GITHUB_URL } from '../data/nightshiftData';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 sm:flex-row">
        <div className="flex items-center gap-2.5 text-sm text-zinc-400">
          <Moon className="h-4 w-4 text-emerald-400" />
          <span>
            <strong className="font-medium text-white">NightShift Agent</strong> — Overnight
            SonarCloud tech-debt resolution with deterministic guardrails.
          </span>
        </div>

        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300"
        >
          <Download className="h-4 w-4" />
          Download Agent Code
        </a>
      </div>
    </footer>
  );
}
