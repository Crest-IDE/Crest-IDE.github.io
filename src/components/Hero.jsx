import { Download, Github, Cpu, Shield, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Release note */}
        <a
          href="https://github.com/Crest-IDE/Crest-IDE"
          target="_blank"
          rel="noreferrer"
          className="text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors mb-8"
        >
          Crest IDE v0.1-alpha is now live
        </a>

        {/* Hero Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-4xl leading-[1.08]">
          The desktop-grade IDE,{' '}
          <span className="text-brand">engineered for Android.</span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed">
          High-performance mobile development without compromises. Powered by{' '}
          <span className="text-slate-200 font-medium">Mythic-Editor</span>, native{' '}
          <span className="text-slate-200 font-medium">Jetpack Compose</span>, and a built-in{' '}
          <span className="text-slate-200 font-medium">Xt_Loader Linux environment</span>.
        </p>
        <div id="sandbox" className="scroll-mt-20 mt-6 max-w-2xl text-sm text-slate-400 leading-relaxed">
          <p>Xt_Loader is a ptrace-free chroot and bind-mount emulation engine for Android AArch64. It runs guest Linux programs without root, using in-process seccomp traps and a custom ELF loader. The engine targets Android 10+; run <code>xt_loader --probe</code> to check device compatibility.</p>
          <a href="https://github.com/Crest-IDE/Xt-Loader" target="_blank" rel="noreferrer" className="inline-block mt-3 text-brand hover:underline">Explore Xt_Loader and usage docs ↗</a>
        </div>

        {/* CTAs */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          <a
            href="/download/"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white text-slate-950 font-semibold text-sm hover:bg-slate-100 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download for Android</span>
            <span className="text-[11px] font-mono px-1.5 py-0.5 rounded bg-slate-200 text-slate-700">APK</span>
          </a>

          <a
            href="https://github.com/Crest-IDE/Crest-IDE"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-panel-border bg-panel/60 hover:bg-panel hover:border-slate-600 text-slate-200 font-medium text-sm transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>Star on GitHub</span>
          </a>
        </div>

        {/* Feature labels */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-slate-500" />
            <span>Mythic-Editor</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-slate-500" />
            <span>Xt_Loader Linux Environment</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-slate-500" />
            <span>Material 3 Native Compose</span>
          </div>
        </div>

        {/* Capability note */}
        <p className="mt-10 max-w-2xl text-sm text-slate-400 leading-relaxed">
          Runs entirely on-device with a ptrace-free Linux environment, a native Jetpack Compose UI, and the
          Jade-powered editor core — built for Android 10 and up.
        </p>
      </div>
    </section>
  );
}
