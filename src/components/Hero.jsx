import { Download } from 'lucide-react';
import { GITHUB_URL } from '../data/nightshiftData';

export default function Hero() {
  return (
    <section
      className="relative flex min-h-[calc(100vh-73px)] flex-col items-center justify-end overflow-hidden bg-[#020304] pb-16 pt-24 sm:pb-24"
    >
      {/* Full-bleed background image using robert.webp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-contain bg-top bg-no-repeat sm:bg-[length:auto_78%] md:bg-[length:auto_82%]"
        style={{
          backgroundImage: "url('/robert.webp')",
          backgroundPosition: 'center 10px',
        }}
      />

      {/* Seamless edge & bottom vignette so robert.webp blends into the dark canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_55%_at_50%_36%,transparent_38%,#030305_82%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#030305] via-[#030305]/80 to-transparent"
      />

      {/* Foreground Content overlaid cleanly like the reference */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-6xl sm:leading-[1.12]">
          <span className="text-emerald-400">NightShift</span> - Your code gets fixed while you sleep
        </h1>

        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          An overnight agent that scouts, ranks, fixes, and verifies SonarCloud issues one file at a
          time—leaving a morning report you can audit without handing AI the keys to your codebase.
        </p>

        <div className="mt-8">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#181b20]/90 px-7 py-3.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:bg-[#1f242b] hover:shadow-[0_0_24px_-4px_rgba(16,185,129,0.45)]"
          >
            <Download className="h-4 w-4 text-emerald-400" />
            Download Agent Code
          </a>
        </div>
      </div>
    </section>
  );
}
