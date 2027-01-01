import { useEffect } from 'react';
import Hero from './components/Hero';
import Download from './components/Download';
import CrestLogo from './components/CrestLogo';

const isDownloadPage = /^\/download\/?$/.test(window.location.pathname);

export default function App() {
  useEffect(() => {
    // Shared Crest navigation (shared/nav.js, bundled by Vite): rendered
    // outside the React root as a sticky header + mobile screen, identical
    // to the vendored copies on the Extensions site and Worker /cli page.
    if (window.CrestNav && !document.querySelector('.cn-nav')) {
      window.CrestNav.mount({
        brand: 'Crest IDE',
        tag: 'Android 8.0+',
        homeHref: '/',
        links: [
          { label: 'Home', href: '/' },
          { label: 'Download', href: '/download/' },
          { label: 'Extensions', href: 'https://crest-ide.github.io/Extensions-Registry/' },
          { label: 'Cext CLI', href: 'https://cpm-registry-api-staging.saishnotfound.workers.dev/cli' },
        ],
        github: 'https://github.com/Crest-IDE/Crest-IDE',
        cta: isDownloadPage ? { label: 'Get APK', href: '/download/' } : null,
        active: isDownloadPage ? '/download/' : '/',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-slate-100 flex flex-col selection:bg-brand/20 selection:text-brand">
      <main className="flex-1">
        {isDownloadPage ? <Download /> : <Hero />}
      </main>

      {/* Footer */}
      <footer className="border-t border-panel-border py-8 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2.5">
            <CrestLogo className="w-5 h-5" />
            <span>© {new Date().getFullYear()} Crest IDE. Built for mobile coders.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Crest-IDE" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">
              GitHub
            </a>
            <a href="https://github.com/Crest-IDE/Crest-IDE/blob/main/LICENSE" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">
              License (GPL-3.0)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
