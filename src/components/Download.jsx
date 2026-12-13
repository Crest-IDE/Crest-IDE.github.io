import { useEffect, useState } from 'react';
import { Download as DownloadIcon, ArrowUpRight } from 'lucide-react';

const releases = 'https://github.com/Crest-IDE/Crest-IDE/releases';
const fallback = {
  tag_name: 'Crest-IDE-v0.2.2',
  html_url: releases + '/tag/Crest-IDE-v0.2.2',
  assets: [{ name: 'Crest-IDE-Crest-IDE-v0.2.2.apk', size: 3259570,
    browser_download_url: releases + '/download/Crest-IDE-v0.2.2/Crest-IDE-Crest-IDE-v0.2.2.apk' }],
};

export default function Download() {
  const [release, setRelease] = useState(fallback);
  const [status, setStatus] = useState('Checking for updates…');
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timer = setTimeout(() => controller.abort(), 8000);
    async function refresh() {
      try {
        const response = await fetch('https://api.github.com/repos/Crest-IDE/Crest-IDE/releases/latest', { signal: controller.signal });
        if (!response.ok) throw new Error('Release unavailable');
        const data = await response.json();
        if (!Array.isArray(data.assets) || typeof data.tag_name !== 'string' || !data.html_url?.startsWith(releases + '/tag/')) throw new Error('Invalid release');
        if (active) { setRelease(data); setStatus('Latest release'); }
      } catch {
        if (active) setStatus('Last verified release · update check unavailable');
      } finally { clearTimeout(timer); }
    }
    refresh();
    return () => { active = false; clearTimeout(timer); controller.abort(); };
  }, []);
  const apks = release.assets.filter(asset => typeof asset.name === 'string' && /\.apk$/i.test(asset.name) && asset.browser_download_url?.startsWith(releases + '/download/'));
  return (
    <section id="download" aria-labelledby="download-title" className="scroll-mt-20 border-t border-panel-border/60 px-4 sm:px-6 py-16 md:py-24">
      <div className="max-w-5xl mx-auto rounded-2xl border border-panel-border bg-panel/60 p-6 sm:p-10">
        <p className="text-brand-cyan text-xs font-mono mb-5">CREST IDE FOR ANDROID</p>
        <h2 id="download-title" className="text-3xl sm:text-4xl font-bold tracking-tight text-white">Your next project starts here.</h2>
        <p className="mt-4 text-slate-400 max-w-xl leading-relaxed">Download the Android APK from our official GitHub releases and take your workspace with you.</p>
        <p role="status" className="mt-6 text-sm text-slate-400"><span className="text-slate-200 font-mono">{release.tag_name}</span> · {status}</p>
        <div className="mt-5 flex flex-col items-start gap-4">
          {apks.map(asset => (
            <div key={asset.browser_download_url}>
              <a href={asset.browser_download_url} className="inline-flex items-center gap-2 rounded-lg bg-white text-slate-950 px-5 py-3 text-sm font-semibold hover:bg-slate-200 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-cyan">
                <DownloadIcon className="w-4 h-4" aria-hidden="true" />
                {apks.length === 1 ? 'Download APK' : asset.name}
                {Number.isFinite(asset.size) && <span className="text-xs text-slate-600">{(asset.size / 1048576).toFixed(1)} MB</span>}
              </a>
              <p className="mt-2 text-xs text-slate-500 break-all">{asset.name}</p>
            </div>
          ))}
          {!apks.length && <p className="text-sm text-slate-300">This release has no APK attached. Browse releases for an available download.</p>}
          <a href={apks.length ? release.html_url : releases} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-brand-cyan hover:underline">{apks.length ? 'Release notes' : 'Browse releases'}<ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
        <div className="mt-8 pt-6 border-t border-panel-border text-sm text-slate-400">
          <h3 className="font-medium text-slate-200 mb-3">Install in three steps</h3>
          <ol className="list-decimal pl-5 space-y-2">
            <li>Download the APK to your Android device.</li>
            <li>Open the file. If Android asks, allow installation from your browser or file manager.</li>
            <li>Finish installation and open Crest IDE.</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
