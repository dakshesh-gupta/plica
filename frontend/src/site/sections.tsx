import { useEffect, useState } from 'react';
import { PlicaPanel } from '../panel/PlicaPanel';
import { TestPanel } from '../panel/TestPanel';
import { XRay } from '../panel/XRay';
import { ApiContext, usePlicaState } from '../panel/hooks';
import { Icon, Logo } from '../panel/icons';
import { Btn } from '../panel/ui';
import { DeletionProof, useSeededEngine } from './components';
import { Burst, ReceiptMachine, Receipto, Wave } from './art';
import { go } from './router';
import { SITE } from './site.config';


/* 1 ─ Hero ─────────────────────────────────────────────── */
export function Hero({ onVideo }: { onVideo: () => void }) {
  return (
    <section className="hero band band--pink" id="top">
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <p className="wordmark" aria-hidden="true">plica</p>
          <h1>Every AI answer comes with a receipt.</h1>
          <p className="lede">Plica gives the AI chat tools you already use a memory you control. See which memories were supplied to every answer, and delete one with proof that Plica will not supply it again.</p>
          <div className="hero__btns">
            <a className="pill pill--solid pill--lg" href="#/demo">Try the demo</a>
            <button className="pill pill--lg" onClick={onVideo}><Icon name="play" size={15} /> Watch the 3-minute demo</button>
            <a className="pill pill--lg" href={SITE.links.install} target="_blank" rel="noreferrer">Install the extension <Icon name="ext" size={14} /></a>
          </div>
          <p className="hero__note">A Manifest V3 browser extension, built for {SITE.hackathon}.</p>
        </div>
        <div className="hero__art">
          <ReceiptMachine />
          <Burst color="#f8ca45" className="hero__burst">signed!</Burst>
        </div>
      </div>
      <Wave fill="#f8ca45" />
    </section>
  );
}

/* 2 ─ Problem ───────────────────────────────────────────── */
export function Problem() {
  return (
    <section className="sec band band--mustard" id="problem">
      <div className="wrap">
        <div className="split">
          <div>
            <h2 className="quote">“AI assistants remember things about me, but I can’t see, limit, or truly delete what they remember.”</h2>
            <p className="lede">Plica answers with a receipt for each reply. Here is one for a dinner question.</p>
          </div>
          <div className="slipwrap">
            <div className="slip">
              <header><Logo size={20} /><b>Receipt</b><span className="anch"><Icon name="check" size={12} /> Anchored</span></header>
              <p className="slip__q">“Dinner ideas for tonight”</p>
              <ul>
                <li><b>I’m vegetarian</b><em>supplied to the model</em></li>
                <li><b>Prefers short answers</b><em>supplied to the model</em></li>
                <li className="off"><b>Project X</b><em>excluded · out of scope: work</em></li>
              </ul>
              <div className="slip__ladder"><span className="on">Recorded</span><span className="on">Hash verified</span><span className="on">Signature verified</span><span>Execution attested · not available</span></div>
              <code>0x9f3a…c41e · Base Sepolia (simulated)</code>
            </div>
          </div>
        </div>
        <div className="trio">
          {[
            ['eye', 'See', 'Which of my facts did that answer actually use? Today there is no way to tell.', 'blue'],
            ['lock', 'Limit', 'Work context should not leak into a dinner question. Scope and expiry should be mine to set.', 'teal'],
            ['trash', 'Delete', '“Deleted” usually means hidden. There is no proof the memory will not be used again.', 'orange'],
          ].map(([i, t, d, c]) => (
            <article className={`card card--${c}`} key={t}>
              <span className="card__ic"><Icon name={i as 'eye'} size={26} /></span>
              <div><h3>{t}</h3><p>{d}</p></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3 ─ How it works ──────────────────────────────────────── */
export function How() {
  const [active, setActive] = useState(1);
  useEffect(() => { const t = setInterval(() => setActive((a) => (a + 1) % 3), 4200); return () => clearInterval(t); }, []);
  const steps = [
    { n: '1', title: <>Approve what’s remembered</>, body: 'Plica shows the memories it wants to add to your prompt. Only the ones you approve are inserted.', vis: (
      <div className="mock mock--approve"><b>Plica wants to add 2 memories</b><label><i className="chk" /> I’m vegetarian <em>personal</em></label><label><i className="chk" /> Prefers short answers <em>style</em></label><div><span className="btnx btnx--p">Approve (2)</span><span className="btnx">Skip</span></div></div>) },
    { n: '2', title: <>Every answer gets a signed receipt</>, body: 'A receipt records the prompt, the memories supplied (by commitment, never by content) and the answer hash. It is signed and anchored.', vis: (
      <div className="mock mock--receipt"><span className="anch"><Icon name="check" size={12} /> Anchored</span><code>rcpt_7f21a9c0</code><code>prompt 0x41be…9a</code><code>memories 0x9f3a… · 0xd1c0…</code><code>answer 0xe07c…52</code><code>sig ecdsa-p256 ✓</code></div>) },
    { n: '3', title: <>Forget destroys the key</>, body: 'Deleting crypto-shreds the memory: its key is destroyed, so the ciphertext is permanently unreadable. A tombstone keeps the audit trail without exposing content.', vis: (
      <div className="mock mock--shred"><Icon name="key" size={28} /><div className="shred"><i /><i /><i /><i /><i /></div><b>Key unavailable</b><small>this memory was forgotten</small></div>) },
  ];
  return (
    <section className="sec band band--mustard" id="how">
      <div className="wrap">
        <h2 className="h2 h2--c">Three steps. You hold the keys.</h2>
        <div className="steps">
          {steps.map((s, i) => (
            <article key={s.n} className={`glass step${active === i ? ' is-active' : ''}`} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} tabIndex={0}>
              <div className="step__vis">{s.vis}</div>
              <span className="step__n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 4 ─ Memory X-ray ──────────────────────────────────────── */
export function XraySection() {
  const { engine, reset } = useSeededEngine('Give me dinner ideas for tonight');
  const state = usePlicaState(engine ?? ({ getState: () => new Promise(() => undefined), subscribe: () => () => undefined } as never));
  return (
    <section className="sec band band--teal" id="xray">
      <div className="wrap">
        <h2 className="h2">See exactly what shaped the answer.</h2>
        <p className="lede lede--c">Left: the answer captured from the chat page, with matching phrases highlighted. Right: memories <b>used</b>, <b>excluded</b> (with the reason) and <b>available</b> but unused. The label is honest: “supplied to the model”, not “caused this sentence”.</p>
        <div className="frame">
          <div className="frame__bar"><i /><i /><i /><span>Live X-ray · demo data, real cryptography</span><Btn small onClick={reset}>Reset</Btn></div>
          <div className="plica-panel plica-panel--inline frame__body">
            {engine && state ? (
              <ApiContext.Provider value={engine}>
                <XRay runs={state.runs} memories={state.memories} api={engine} />
              </ApiContext.Provider>
            ) : <div className="pl-skel" style={{ padding: 24 }}><span /><span /><span /></div>}
          </div>
        </div>
        <p className="hint">Hover a highlight or a green card to link them. Try “Forget” on a card, then open the Proof section.</p>
      </div>
    </section>
  );
}

/* 5 ─ Proof ─────────────────────────────────────────────── */
export function Proof() {
  return (
    <section className="sec band band--blue" id="proof">
      <div className="wrap proof__head">
        <h2 className="h2">Proof, not promises.</h2>
        <Burst color="#f28ac4" className="proof__burst">run it live</Burst>
      </div>
      <div className="wrap">
        <h3 className="h3">Deletion proof: receipts A and B</h3>
        <div><DeletionProof /></div>

        <h3 className="h3" style={{ marginTop: 72 }}>Five tests, pass or fail</h3>
        <div className="frame frame--narrow">
          <div className="frame__bar"><i /><i /><i /><span>Verification tests · live</span></div>
          <div className="plica-panel plica-panel--inline frame__body"><TestPanel /></div>
        </div>

        <div className="checkcta">
          <Receipto className="checkcta__art" />
          <div>
            <h3>Check a receipt yourself</h3>
            <p>Paste one, edit a single character of the answer, and watch hash verification flip to Failed. No request is made to Plica’s server.</p>
            <a className="pill pill--solid pill--lg" href="#/verify">Verify a receipt</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 6 ─ Honest limits ─────────────────────────────────────── */
export function Limits() {
  const yes = [
    ['A receipt existed at a given time', 'On-chain anchor'],
    ['The recorded answer was not altered', 'Hash check against the receipt'],
    ['The receipt came from the user’s key', 'Signature check; says nothing about truth of content'],
    ['Deleted memory is unreadable in Plica', 'Via key destruction; ciphertext may persist but is useless'],
    ['The extension reads only the supported site', 'If host permissions are scoped'],
  ];
  const no = [
    ['Which model or settings produced the answer', 'Page-reported only; unverified'],
    ['The chat provider did not keep a memory after it was inserted', 'Provider logs and built-in memory are outside Plica'],
    ['Tags and access patterns are fully private', 'Mostly: only roots on-chain; timing metadata still visible'],
  ];
  return (
    <section className="sec band band--cream" id="limits">
      <div className="wrap">
        <h2 className="h2">Plica claims only what it can prove.</h2>
        <p className="callout"><Icon name="alert" size={18} /> Plica will not supply a deleted memory again. It cannot erase copies already held by the chat provider, and it cannot prove which model answered. Switch off the provider’s built-in memory.</p>
        <div className="duo">
          <div className="lim lim--yes">
            <h3><Icon name="check" size={16} /> Guaranteed</h3>
            <ul>{yes.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul>
          </div>
          <div className="lim lim--no">
            <h3><Icon name="x" size={16} /> Not guaranteed</h3>
            <ul>{no.map(([a, b]) => <li key={a}><b>{a}</b><small>{b}</small></li>)}</ul>
            <p className="lim__note">A signature proves who signed, not that the content is true.</p>
          </div>
        </div>
        <h3 className="h3" style={{ marginTop: 56 }}>Assurance ladder</h3>
        <div className="ladder">
          {[
            ['Recorded', 'A receipt exists', 'Something was logged', 'Ships', true],
            ['Hash verified', 'Recomputed hashes match', 'The text wasn’t altered after the fact', 'Ships', true],
            ['Signature verified', 'Signature matches the signer’s key', 'The record came from that key holder', 'Ships', true],
            ['Execution attested', 'A TEE certificate or provider signature', 'The run happened as described', 'Roadmap. Not possible from an extension alone', false],
          ].map(([a, b, c, d, ok]) => (
            <div key={a as string} className={`rung ${ok ? 'rung--on' : 'rung--off'}`}>
              <span className="rung__dot">{ok ? <Icon name="check" size={13} /> : <Icon name="lock" size={12} />}</span>
              <b>{a as string}</b><small>{b as string}</small><em>{c as string}</em><span className="rung__st">{d as string}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 7 ─ Under the hood ────────────────────────────────────── */
function Node({ x, y, w = 250, h = 62, title, sub, hl }: { x: number; y: number; w?: number; h?: number; title: string; sub: string; hl?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="14" className={hl ? 'ar-node ar-node--hl' : 'ar-node'} />
      <text x={x + w / 2} y={y + 26} textAnchor="middle" className="ar-t">{title}</text>
      <text x={x + w / 2} y={y + 45} textAnchor="middle" className="ar-s">{sub}</text>
    </g>
  );
}
export function Hood() {
  return (
    <section className="sec band band--pink" id="hood">
      <div className="wrap">
        <h2 className="h2">Only hashes and roots go on-chain. Content stays encrypted.</h2>
        <div className="arch">
          <div className="arch__scroll">
            <svg viewBox="0 0 900 470" role="img" aria-label="Plica architecture: wallet and DID, Plica extension, AI chat site; key management, off-chain storage, EVM L2 contracts; side panel and independent verifiers">
              <defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#141210" /></marker></defs>
              <g className="ar-l" markerEnd="url(#ah)">
                <path d="M272 62 H318" /><path d="M582 62 H628" />
                <path d="M450 150 H140 V196" /><path d="M450 150 H760 V196" /><path d="M450 124 V196" />
                <path d="M140 258 V332 " /><path d="M450 258 V332" /><path d="M760 258 V332" />
              </g>
              <Node x={22} y={32} w={250} title="User wallet + DID" sub="did:pkh, ENS, session keys" />
              <Node x={322} y={32} w={260} title="Plica extension" sub="Content script, side panel" hl />
              <Node x={632} y={32} w={250} title="AI chat site" sub="One supported site first" />
              <Node x={22} y={196} w={250} title="Key management" sub="Lit threshold keys · AES-GCM fallback" />
              <Node x={322} y={196} w={260} title="Off-chain storage" sub="IPFS or Arweave · manifests, logs, ciphertext" />
              <Node x={632} y={196} w={250} title="EVM L2 contracts" sub="Registry, Vault, Policy · hashes and roots only" />
              <Node x={22} y={332} w={560} h={70} title="Side panel and verification explorer" sub="Memory X-ray, Verify button, test panel, Coach" />
              <Node x={632} y={332} w={250} h={70} title="Independent verifiers" sub="Check receipts themselves" />
              <text x="450" y="446" textAnchor="middle" className="ar-s">Prompts reach the chat site only after you approve the memories to insert. The model itself is outside Plica’s control.</text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 8 ─ Final call to action ─────────────────────────────── */
export function Links() {
  return (
    <section className="sec band band--cream" id="links">
      <div className="wrap bento">
        <div className="bento__main">
          <h2>Ask. Approve.<br />Verify. Forget.</h2>
          <button className="pill pill--solid pill--lg" onClick={() => go('/demo')}>Try the demo</button>
        </div>
        <div className="bento__art">
          <Receipto />
          <Burst color="#7fa0ee" className="bento__burst">yours!</Burst>
        </div>
        <div className="bento__tile bento__tile--orange"><Icon name="lock" size={22} /> Encrypted under keys you own</div>
        <div className="bento__tile bento__tile--blue"><Icon name="shield" size={22} /> Signed receipt per answer</div>
        <div className="bento__tile bento__tile--teal"><Icon name="key" size={22} /> Forget destroys the key</div>
      </div>
    </section>
  );
}
