import { useRef, useState } from 'react';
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
              <span className="link">On TCF’s site <ExtIcon /></span>
            </a>
          ))}
        </div>
        <p className="tiny dim">From <a href={SOURCES.tcfVolunteer.url} target="_blank" rel="noopener noreferrer">tcf.org.pk/volunteer-programmes</a>. Dates and eligibility change, so check TCF’s page before applying.</p>
      </div>
    </section>
  );
}

function SlideToConfirm({ label, onDone, disabled }: { label: string; onDone: () => void; disabled: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const drag = useRef<{ start: number; max: number } | null>(null);

  const finish = () => { setX(0); onDone(); play('pop'); };
  const down = (e: React.PointerEvent) => {
    if (disabled) return;
    const max = track.current!.clientWidth - 56;
    drag.current = { start: e.clientX - x, max };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };
  const moveP = (e: React.PointerEvent) => {
    if (!drag.current) return;
    setX(Math.max(0, Math.min(drag.current.max, e.clientX - drag.current.start)));
  };
  const up = () => {
    if (!drag.current) return;
    const done = x > drag.current.max * 0.85;
    drag.current = null;
    if (done) finish(); else setX(0);
  };

  return (
    <div className={`slide ${disabled ? 'is-disabled' : ''}`} ref={track}>
      <span className="slide__label" style={{ opacity: 1 - x / 200 }}>{label}</span>
      <button
        type="button"
        className="slide__knob"
        style={{ transform: `translateX(${x}px)`, transition: drag.current ? 'none' : undefined }}
        onPointerDown={down}
        onPointerMove={moveP}
        onPointerUp={up}
        onPointerCancel={up}
        onClick={(e) => { if (e.detail === 0 && !disabled) finish(); }}
        onKeyDown={(e) => { if ((e.key === 'Enter' || e.key === ' ') && !disabled) { e.preventDefault(); finish(); } }}
        disabled={disabled}
        aria-label={`${label}. Press Enter to continue.`}
      >→</button>
    </div>
  );
}

export default function Donate() {
  const [cause, setCause] = useState(DONATE.causes[0].id);
  const [freq, setFreq] = useState<'once' | 'monthly'>('once');
  const [digits, setDigits] = useState('5000');
  const [screen, setScreen] = useState<'amount' | 'review'>('amount');

  const value = Number(digits || '0');
  const causeObj = DONATE.causes.find((c) => c.id === cause)!;

  const press = (k: string) => {
    play('tick');
    if (k === 'del') return setDigits((d) => d.slice(0, -1));
    setDigits((d) => (d === '0' ? k : d + k).replace(/^0+/, '').slice(0, 8));
  };

  return (
    <section className="donate" id="donate" aria-labelledby="donate-title">
      <div className="container donate__grid">
        <div className="donate__intro">
          <p className="kicker"><span className="mono">08</span> Donate</p>
          <h2 id="donate-title" className="h2">Keep a child in <em className="serif">school.</em></h2>
          <p>Plan your gift here, then complete it on TCF’s official website. <strong>This concept site never takes payments</strong> and shows no bank details.</p>
          <div className="notice" role="note">
            Unofficial student concept by Rayyan Ahmed. Not affiliated with The Citizens Foundation. Payment happens only on <a href={DONATE.officialUrl} target="_blank" rel="noopener noreferrer">tcf.org.pk</a>.
          </div>
          <div className="ref">
            <p className="mono dim">What a gift can do · TCF UK’s figures</p>
            <ul>
              {DONATE.ukReference.map((r) => <li key={r.gbp}><b>£{r.gbp.toLocaleString('en-GB')}</b><span>{r.text}</span></li>)}
            </ul>
            <p className="tiny dim">TCF Pakistan doesn’t publish rupee costs per child, so no rupee conversion is shown. Source: <a href={SOURCES.tcfUk.url} target="_blank" rel="noopener noreferrer">tcf-uk.org</a>.</p>
          </div>
        </div>

        <div className="phone" aria-live="polite">
          <div className="phone__notch" aria-hidden="true" />
          {screen === 'amount' ? (
            <div className="phone__screen">
              <div className="phone__bar">
                <span className="circle circle--dark" aria-hidden="true">✦</span>
                <span>Plan a gift</span>
                <span className="circle circle--dark" aria-hidden="true">TCF</span>
              </div>
              <div className="seg" role="radiogroup" aria-label="Frequency">
                <span className="seg__pill" style={{ transform: `translateX(${freq === 'once' ? 0 : 100}%)` }} aria-hidden="true" />
                {(['once', 'monthly'] as const).map((f) => (
                  <button key={f} type="button" role="radio" aria-checked={freq === f} onClick={() => { setFreq(f); play('tick'); }}>
                    {f === 'once' ? 'Give once' : 'Monthly'}
                  </button>
                ))}
              </div>
              <p className="to-chip"><span className="to-chip__av" aria-hidden="true">✓</span> To TCF · {causeObj.name}</p>
              <output className="amount" aria-label={`Amount: ${pkr(value)} rupees`}>
                <span className="amount__cur">Rs</span>
                {pkr(value).split('').map((c, i) => <span key={`${i}-${c}`} className="amount__d">{c}</span>)}
              </output>
              <p className="amount__sub">{freq === 'monthly' ? `Rs ${pkr(value * 12)} over a year` : 'One-time gift'}</p>
              <div className="hscroll" role="radiogroup" aria-label="Cause">
                {DONATE.causes.map((c) => (
                  <button key={c.id} type="button" role="radio" aria-checked={cause === c.id} className={`dchip ${cause === c.id ? 'is-active' : ''}`} onClick={() => { setCause(c.id); play('tick'); }}>{c.name}</button>
                ))}
              </div>
              <div className="hscroll" aria-label="Preset amounts">
                {DONATE.presets.map((v) => (
                  <button key={v} type="button" className={`dchip dchip--amt ${value === v ? 'is-active' : ''}`} onClick={() => { setDigits(String(v)); play('tick'); }}>Rs {pkr(v)}</button>
                ))}
              </div>
              <div className="keypad" aria-label="Keypad: type a custom amount">
                {['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', 'del'].map((k) => (
                  <button key={k} type="button" onClick={() => press(k)} aria-label={k === 'del' ? 'Delete digit' : k}>{k === 'del' ? '⌫' : k}</button>
                ))}
              </div>
              <SlideToConfirm label={value > 0 ? `Slide to review Rs ${pkr(value)}` : 'Enter an amount'} disabled={value <= 0} onDone={() => setScreen('review')} />
            </div>
          ) : (
            <div className="phone__screen phone__screen--done">
              <span className="check" aria-hidden="true">✓</span>
              <p className="amount amount--sm"><span className="amount__cur">Rs</span>{pkr(value)}</p>
              <p className="dim">{freq === 'monthly' ? 'Every month' : 'One-time'} · for {causeObj.name}</p>
              <dl className="review">
                <div><dt>To</dt><dd>The Citizens Foundation</dd></div>
                <div><dt>For</dt><dd>{causeObj.name}</dd></div>
                <div><dt>Frequency</dt><dd>{freq === 'once' ? 'One-time' : 'Monthly'}</dd></div>
                <div><dt>Pay on</dt><dd>tcf.org.pk</dd></div>
              </dl>
              <p className="tiny dim">On TCF’s page, choose the same cause, frequency and amount. This site can’t pass your choices on and never sees your payment.</p>
              <a className="pill pill--sun pill--block" href={DONATE.officialUrl} target="_blank" rel="noopener noreferrer" onClick={() => play('pop')} data-testid="official-donate">
                Continue to TCF’s official donate page <ExtIcon />
              </a>
              <div className="chapters">
                <p className="mono dim">Giving from abroad</p>
                <ul>
                  {DONATE.chapters.map((c) => <li key={c.name}><a href={c.url} target="_blank" rel="noopener noreferrer">{c.name} <ExtIcon /></a></li>)}
                </ul>
              </div>
              <button type="button" className="pill pill--ghost-dark" onClick={() => setScreen('amount')}>← Edit gift</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
