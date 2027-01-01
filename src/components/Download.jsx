import { useEffect, useRef, useState } from 'react';
import { Download as DownloadIcon, ArrowUpRight, ChevronDown } from 'lucide-react';

const releases = 'https://github.com/Crest-IDE/Crest-IDE/releases';
const fallback = {
  tag_name: 'Crest-IDE-v0.2.2',
  html_url: releases + '/tag/Crest-IDE-v0.2.2',
  assets: [{ name: 'Crest-IDE-Crest-IDE-v0.2.2.apk', size: 3259570,
    browser_download_url: releases + '/download/Crest-IDE-v0.2.2/Crest-IDE-Crest-IDE-v0.2.2.apk' }],
};

function validApks(release) {
  if (!release || !Array.isArray(release.assets)) return [];
  return release.assets.filter(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name) && asset.browser_download_url?.startsWith(releases + '/download/'));
}

function validRelease(release) {
  return release && typeof release.tag_name === 'string' &&
    typeof release.html_url === 'string' && release.html_url.startsWith(releases + '/tag/') &&
    Array.isArray(release.assets);
}

function formatDate(value) {
  const date = new Date(value);
  if (!Number.isFinite(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function ReleaseDownloads({ apks }) {
  return apks.map(asset => (
    <div key={asset.browser_download_url}>
      <a href={asset.browser_download_url} className="inline-flex items-center gap-2 rounded-lg bg-white text-slate-950 px-5 py-3 text-sm font-semibold hover:bg-slate-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
        <DownloadIcon className="w-4 h-4" aria-hidden="true" />
        {apks.length === 1 ? 'Download APK' : asset.name}
        {Number.isFinite(asset.size) && <span className="text-xs text-slate-600">{(asset.size / 1048576).toFixed(1)} MB</span>}
      </a>
      <p className="mt-2 text-xs text-slate-400 break-all">{asset.name}</p>
    </div>
  ));
}

export default function Download() {
  const [release, setRelease] = useState(fallback);
  const [older, setOlder] = useState([]);
  const [olderStatus, setOlderStatus] = useState('loading');
  const [olderOpen, setOlderOpen] = useState(false);
  const [installOpen, setInstallOpen] = useState(false);
  const olderPanelRef = useRef(null);
  const installPanelRef = useRef(null);

  useEffect(() => {
    if (olderPanelRef.current) {
      olderPanelRef.current.inert = !olderOpen;
      olderPanelRef.current.setAttribute('aria-hidden', String(!olderOpen));
    }
  }, [olderOpen]);
  useEffect(() => {
    if (installPanelRef.current) {
      installPanelRef.current.inert = !installOpen;
      installPanelRef.current.setAttribute('aria-hidden', String(!installOpen));
    }
  }, [installOpen]);
  const [status, setStatus] = useState('Checking for updates…');
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => controller.abort(), 8000);
    async function refresh() {
      try {
        const response = await fetch('https://api.github.com/repos/Crest-IDE/Crest-IDE/releases?per_page=100', { signal: controller.signal });
        if (!response.ok) throw new Error('Release unavailable');
        const data = await response.json();
        if (!Array.isArray(data) || !validRelease(data[0])) throw new Error('Invalid release');
        if (!active) return;
        setRelease(data[0]);
        setStatus('Latest release');
        setOlder(data.slice(1).filter(rel => validRelease(rel) && validApks(rel).length > 0));
        setOlderStatus('ready');
      } catch {
        if (active) {
          setStatus('Last verified release · update check unavailable');
          setOlderStatus('failed');
        }
      } finally { clearTimeout(timer); }
    }
    refresh();
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, []);
  const apks = validApks(release);

  const accordionButtonClass = 'flex w-full items-center justify-between gap-3 py-2.5 text-left font-medium text-slate-200 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand';
  const chevronClass = open => `w-5 h-5 flex-none text-slate-400 transition-transform duration-300 motion-reduce:transition-none ${open ? 'rotate-180' : ''}`;
  return (
    <section id="download" aria-labelledby="download-title" className="scroll-mt-20 border-t border-panel-border/60 px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto rounded-2xl border border-panel-border bg-panel/60 p-6 sm:p-10">
        <p className="text-brand text-xs font-mono mb-5">CREST IDE FOR ANDROID</p>
        <h1 id="download-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Download Crest IDE.</h1>
        <p className="mt-4 text-slate-400 max-w-xl leading-relaxed">Download the Android APK from our official GitHub releases and take your workspace with you.</p>
        <p role="status" className="mt-6 text-sm text-slate-400"><span className="text-slate-200 font-mono">{release.tag_name}</span> · {status}</p>
        <div className="mt-5 flex flex-col items-start gap-4">
          <ReleaseDownloads apks={apks} />
          {!apks.length && <p className="text-sm text-slate-300">This release has no APK attached. Browse releases for an available download.</p>}
          <a href={apks.length ? release.html_url : releases} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-brand hover:underline">{apks.length ? 'Release notes' : 'Browse releases'}<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>

        <div className="mt-10 pt-6 border-t border-panel-border text-sm text-slate-400">
          <h3>
            <button type="button" id="older-title" aria-expanded={olderOpen} aria-controls="older-panel" onClick={() => setOlderOpen(v => !v)} className={accordionButtonClass}>
              <span>Older versions{olderStatus === 'ready' ? ` (${older.length})` : ''}</span>
              <ChevronDown className={chevronClass(olderOpen)} aria-hidden="true" />
            </button>
          </h3>
          <div id="older-panel" role="region" aria-labelledby="older-title" ref={olderPanelRef} className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none" style={{ gridTemplateRows: olderOpen ? '1fr' : '0fr' }}>
          <div className="overflow-hidden">
          <div className="pt-3">
          {olderStatus === 'loading' && <p className="text-sm text-slate-400">Loading older versions…</p>}
          {olderStatus === 'failed' && (
            <p className="text-sm text-slate-400">
              Could not load older versions. <a href={releases} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-brand hover:underline">Browse all releases<ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" /></a>
            </p>
          )}
          {olderStatus === 'ready' && older.length === 0 && (
            <p className="text-sm text-slate-400">No older versions are available yet.</p>
          )}
          {older.length > 0 && (
            <>
              <ul className="flex flex-col">
                {older.map(rel => {
                  const relApks = validApks(rel);
                  const date = formatDate(rel.published_at);
                  return (
                    <li key={rel.tag_name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-b border-panel-border/60 last:border-b-0">
                      <div className="min-w-0">
                        <p className="font-mono text-sm text-slate-200 break-all">{rel.tag_name}</p>
                        {date && <p className="text-xs text-slate-400 mt-1">{date}</p>}
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        {relApks.map(asset => (
                          <a key={asset.browser_download_url} href={asset.browser_download_url} className="inline-flex items-center gap-1.5 rounded-lg border border-panel-border bg-panel px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-slate-500 hover:bg-panel-hover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand">
                            <DownloadIcon className="w-4 h-4" aria-hidden="true" />
                            {relApks.length === 1 ? 'Download APK' : asset.name}
                            {Number.isFinite(asset.size) && <span className="text-xs text-slate-500">{(asset.size / 1048576).toFixed(1)} MB</span>}
                          </a>
                        ))}
                        <a href={rel.html_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-brand hover:underline whitespace-nowrap">Release notes<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
          </div>
          </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-panel-border text-sm text-slate-400">
          <h3>
            <button type="button" id="install-title" aria-expanded={installOpen} aria-controls="install-panel" onClick={() => setInstallOpen(v => !v)} className={accordionButtonClass}>
              <span>Install in three steps</span>
              <ChevronDown className={chevronClass(installOpen)} aria-hidden="true" />
            </button>
          </h3>
          <div id="install-panel" role="region" aria-labelledby="install-title" ref={installPanelRef} className="grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none" style={{ gridTemplateRows: installOpen ? '1fr' : '0fr' }}>
            <div className="overflow-hidden">
              <ol className="list-decimal pl-5 space-y-2 pt-3">
                <li>Download the APK to your Android device.</li>
                <li>Open the file. If Android asks, allow installation from your browser or file manager.</li>
                <li>Finish installation and open Crest IDE.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
