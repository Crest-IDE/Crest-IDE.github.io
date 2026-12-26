import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Download from './components/Download';
import CrestLogo from './components/CrestLogo';

export default function App() {
  return (
    <div className="min-h-screen bg-canvas text-slate-100 flex flex-col selection:bg-brand/20 selection:text-brand">
      <Navbar />
      <main className="flex-1">
        {/^\/download\/?$/.test(window.location.pathname) ? <Download /> : <Hero />}
      </main>

      {/* Footer */}
      <footer className="border-t border-panel-border py-8 bg-canvas">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex items-center gap-2.5">
            <CrestLogo className="w-5 h-5" />
            <span>© {new Date().getFullYear()} Crest Editor Dev. Built for mobile coders.</span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com/Crest-Editor-Dev" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">
              GitHub
            </a>
            <a href="https://github.com/Crest-Editor-Dev/Crest-Editor/blob/main/LICENSE" target="_blank" rel="noreferrer" className="hover:text-slate-200 transition-colors">
              License (GPL-3.0)
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
