import { useState } from 'react';
import { Icon } from '@iconify/react';
import { APP_BUILD, APP_VERSION, UPDATE_MANIFEST, type UpdateSimulate } from '../config/features';

// Dev/testing version + updates section, bottom of Profile. Mock manifest
// in config/features.ts; simulate toggle forces none/optional/forced for
// testing & debugging. Forced = blocking popup, optional = dismissible.
export default function AppUpdateDev({ toast }: { toast: (m: string) => void }) {
  const [simulate, setSimulate] = useState<UpdateSimulate>('none');
  const [popup, setPopup] = useState<null | 'optional' | 'forced'>(null);
  const [status, setStatus] = useState('');
  const check = () => {
    if (simulate === 'none') { setStatus('You are up to date'); toast('You are up to date'); return; }
    setStatus('Update available'); setPopup(simulate);
  };
  const updateNow = () => { setPopup(null); setStatus('Update started (demo)'); toast('Update started (demo)'); };
  return (
    <div className="bg-card border border-dashed border-border rounded-2xl p-4 space-y-3">
      <div className="flex items-center gap-2">
        <Icon icon="lucide:refresh-cw" className="text-primary text-lg shrink-0" />
        <h4 className="text-xs font-bold text-foreground flex-1">Version & Updates</h4>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">Dev / Testing</span>
      </div>
      <div className="text-[11px] text-muted-foreground space-y-1">
        <p>App version: <span className="font-bold text-foreground">{APP_VERSION}</span></p>
        <p>Build / channel: <span className="font-bold text-foreground">{APP_BUILD}</span></p>
        {status && <p className="font-semibold text-foreground">{status}</p>}
      </div>
      <div>
        <p className="text-[11px] font-bold text-muted-foreground mb-1.5">Simulate update</p>
        <div className="flex gap-1.5" role="group" aria-label="Simulate update">
          {(['none', 'optional', 'forced'] as UpdateSimulate[]).map(m => (
            <button key={m} onClick={() => setSimulate(m)} aria-pressed={simulate === m}
              className={`flex-1 text-[11px] font-bold px-2 py-2 rounded-full border cursor-pointer capitalize ${simulate === m ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border'}`}>
              {m === 'none' ? 'None' : m === 'optional' ? 'Optional' : 'Forced'}
            </button>
          ))}
        </div>
      </div>
      <button onClick={check}
        className="w-full bg-primary text-primary-foreground text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer hover:opacity-90">
        Check for updates
      </button>
      {popup && (
        <div className="fixed inset-0 z-[80] bg-black/50 flex items-center justify-center p-4 box-border"
          onClick={() => { if (popup === 'optional') setPopup(null); }}>
          <div role="dialog" aria-modal="true" aria-label="Update available"
            className="w-full max-w-[min(380px,calc(100vw-32px))] box-border bg-card border border-border rounded-3xl shadow-lg p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2">
              <Icon icon="lucide:download" className="text-primary text-xl shrink-0" />
              <h4 className="text-base font-heading font-bold text-foreground flex-1">Update available</h4>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${popup === 'forced' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'}`}>
                {popup === 'forced' ? 'Forced update' : 'Optional update'}
              </span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {APP_VERSION} → {UPDATE_MANIFEST.latestVersion}. {UPDATE_MANIFEST.notes}
            </p>
            {popup === 'forced' && (
              <p className="text-[11px] font-semibold text-destructive">This update is required to continue using the app.</p>
            )}
            <div className="flex gap-2">
              <button onClick={updateNow}
                className="flex-1 bg-primary text-primary-foreground text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer hover:opacity-90">
                Update now
              </button>
              {popup === 'optional' && (
                <button onClick={() => setPopup(null)}
                  className="flex-1 border border-border text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer">
                  Later
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
