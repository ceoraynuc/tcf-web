import { useState } from 'react';
import { DONATE, INVOLVED, SOURCES } from '../data/site';
import { play } from '../lib/sound';
import { ExtIcon } from './Brand';

const pkr = (n: number) => n.toLocaleString('en-US');

export function GetInvolved() {
  return (
    <section className="involved" id="involved" aria-labelledby="inv-title">
      <div className="container">
        <p className="kicker"><span className="mono">07</span> Get involved</p>
        <h2 id="inv-title" className="h2">Give your <em className="serif">time.</em></h2>
        <div className="involved__grid">
          {INVOLVED.map((v, i) => (
            <a key={v.name} href={v.url} target="_blank" rel="noopener noreferrer" className="icard">
              <span className="mono dim">0{i + 1}</span>
              <strong>{v.name}</strong>
              <span className="icard__text">{v.text}</span>
              <span className="link">tcf.org.pk <ExtIcon /></span>
            </a>
          ))}
        </div>
        <a className="tiny dim" href={SOURCES.tcfVolunteer.url} target="_blank" rel="noopener noreferrer">Source: tcf.org.pk/volunteer-programmes ↗</a>
      </div>
    </section>
  );
}

const ICON: Record<string, JSX.Element> = {
  general: <path d="M4 10l8-5 8 5M6 10v8h12v-8M10 18v-4h4v4" />,
  classroom: <path d="M4 5h16v10H4zM8 19h8M12 15v4" />,
  child: <path d="M12 8a3 3 0 1 0 0-.01M7 20c0-3 2-6 5-6s5 3 5 6" />,
  k10: <path d="M3 9l9-4 9 4-9 4zM7 11v4c3 2 7 2 10 0v-4" />,
};

export default function Donate() {
  const [cause, setCause] = useState(DONATE.causes[0].id);
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [amount, setAmount] = useState(5000);
  const [custom, setCustom] = useState('');

  const pickPreset = (v: number) => { setAmount(v); setCustom(''); play('tick'); };
  const onCustom = (s: string) => {
    const d = s.replace(/\D/g, '').slice(0, 8);
    setCustom(d);
    setAmount(Number(d || 0));
  };

  return (
    <section className="donate" id="donate" aria-labelledby="donate-title">
      <div className="container">
        <p className="kicker"><span className="mono">08</span> Donate</p>
        <h2 id="donate-title" className="h2">Keep a child in <em className="serif">school.</em></h2>

        <div className="gift">
          <div className="gift__left">
            <div className="seg" role="radiogroup" aria-label="Frequency">
              <span className="seg__pill" style={{ transform: `translateX(${freq === 'once' ? 0 : 100}%)` }} aria-hidden="true" />
              {(['once', 'monthly'] as const).map((f) => (
                <button key={f} type="button" role="radio" aria-checked={freq === f} onClick={() => { setFreq(f); play('tick'); }}>
                  {f === 'once' ? 'Once' : 'Monthly'}
                </button>
              ))}
            </div>
            <output className="gift__amount" aria-live="polite" aria-label={`Amount: ${pkr(amount)} rupees ${freq === 'monthly' ? 'per month' : ''}`}>
              <span className="gift__cur">Rs</span>{pkr(amount)}{freq === 'monthly' && <span className="gift__per">/mo</span>}
            </output>
            <div className="gift__presets" role="group" aria-label="Preset amounts">
              {DONATE.presets.map((v) => (
                <button key={v} type="button" className={`dchip ${amount === v && !custom ? 'is-active' : ''}`} aria-pressed={amount === v && !custom} onClick={() => pickPreset(v)}>Rs {pkr(v)}</button>
              ))}
            </div>
            <label className="gift__custom">
              <span className="mono dim">Other</span>
              <span className="gift__input"><b>Rs</b><input inputMode="numeric" placeholder="Amount" value={custom} onChange={(e) => onCustom(e.target.value)} aria-label="Custom amount in rupees" /></span>
            </label>
          </div>

          <div className="gift__right">
            <p className="mono dim">Cause</p>
            <div className="causes" role="radiogroup" aria-label="Cause">
              {DONATE.causes.map((c) => (
                <button key={c.id} type="button" role="radio" aria-checked={cause === c.id} className={`cause ${cause === c.id ? 'is-active' : ''}`} onClick={() => { setCause(c.id); play('tick'); }}>
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICON[c.id]}</svg>
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
            <a className={`pill pill--green pill--lg pill--block ${amount > 0 ? '' : 'is-off'}`} href={DONATE.officialUrl} target="_blank" rel="noopener noreferrer" onClick={() => play('pop')} data-testid="official-donate">
              Continue on tcf.org.pk <ExtIcon />
            </a>
            <p className="tiny dim gift__hint">Pick the same options there. No payments here.</p>
            <div className="chapters">
              {DONATE.chapters.slice(0, 3).map((c) => <a key={c.name} className="chip" href={c.url} target="_blank" rel="noopener noreferrer">{c.name} <ExtIcon /></a>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
