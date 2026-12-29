// Original illustrations for Plica, drawn in SVG. Nothing here is loaded from the network.
import type { ReactNode } from 'react';

const INK = '#141210';
const C = Math.cos(Math.PI / 6);
type P3 = [number, number, number];
/** Isometric projection: x runs down-right, y runs down-left, z runs up. */
const pt = ([x, y, z]: P3) => `${((x - y) * C).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`;
const poly = (ps: P3[], fill: string, key?: string | number) => <polygon key={key} points={ps.map(pt).join(' ')} fill={fill} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />;

/** A box with its three visible faces: [top, left face, right face]. */
function Box({ at: [x, y, z], size: [w, d, h], c: [top, left, right] }: { at: P3; size: P3; c: [string, string, string] }) {
  return (
    <g>
      {poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], left)}
      {poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], right)}
      {poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], top)}
    </g>
  );
}
/** A flat panel lying on the left face (plane y = const) or the right face (plane x = const). */
const onLeft = (x: number, y: number, z: number, w: number, h: number, fill: string, key?: string | number) =>
  poly([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]], fill, key);
const onRight = (x: number, y: number, z: number, d: number, h: number, fill: string, key?: string | number) =>
  poly([[x, y, z], [x, y + d, z], [x, y + d, z + h], [x, y, z + h]], fill, key);

function Person({ x, y, shirt }: { x: number; y: number; shirt: string }) {
  return (
    <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round">
      <ellipse cx="2" cy="44" rx="16" ry="5" fill={INK} opacity=".18" stroke="none" />
      <path d="M-6 20 L-7 43 H-1 L1 28 L3 43 H9 L8 20Z" fill={INK} />
      <path d="M-8 2 Q1 -3 10 2 L8 22 H-6Z" fill={shirt} />
      <circle cx="1" cy="-9" r="7" fill="#f3c9a2" />
    </g>
  );
}

/** Hero: the receipt machine. It prints one receipt for every answer. */
export function ReceiptMachine() {
  return (
    <svg className="art art--machine" viewBox="-270 -350 540 520" role="img" aria-label="A friendly isometric robot printing a long receipt">
      <polygon points="-215,60 0,-62 225,60 10,185" fill={INK} opacity=".16" />
      {/* feet and legs */}
      <Box at={[-95, 15, -70]} size={[60, 70, 26]} c={['#9fe0d3', '#63bfae', '#46998a']} />
      <Box at={[35, -100, -70]} size={[60, 70, 26]} c={['#9fe0d3', '#63bfae', '#46998a']} />
      <Box at={[-80, 30, -44]} size={[30, 30, 44]} c={['#fff6dd', '#e8d9b4', '#c9b78c']} />
      <Box at={[50, -80, -44]} size={[30, 30, 44]} c={['#fff6dd', '#e8d9b4', '#c9b78c']} />
      {/* body */}
      <Box at={[-85, -85, 0]} size={[170, 170, 135]} c={['#ffe08a', '#f8ca45', '#e59a2b']} />
      {onLeft(-62, 85, 92, 124, 24, '#fff6dd')}
      {onLeft(-48, 85, 100, 96, 8, INK)}
      {[0, 1, 2].map((i) => onRight(85, 30 - i * 30, 32, 16, 16, ['#ff7a1a', '#f28ac4', '#7fa0ee'][i], i))}
      {onRight(85, -60, 68, 110, 40, '#fff6dd')}
      {[0, 1, 2, 3].map((i) => onRight(85, -48 + i * 24, 78, 12, 20 - (i % 2) * 8, INK, 'v' + i))}
      {/* paper receipt coming out of the slot */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        {poly([[-48, 85, 104], [48, 85, 104], [48, 120, 80], [-48, 120, 80]], '#fffdf5')}
        {poly([[-48, 120, 80], [48, 120, 80], [48, 130, -62], [36, 130, -50], [24, 130, -62], [12, 130, -50], [0, 130, -62], [-12, 130, -50], [-24, 130, -62], [-36, 130, -50], [-48, 130, -62]], '#fffdf5')}
      </g>
      <g stroke={INK} strokeWidth="4" strokeLinecap="round" fill="none">
        {[58, 40, 22].map((z, i) => <polyline key={z} points={`${pt([-34, 126, z])} ${pt([i === 1 ? 10 : 30, 126, z])}`} />)}
        <polyline points={`${pt([-22, 128, -14])} ${pt([-8, 128, -30])} ${pt([24, 128, 4])}`} stroke="#0f8a6d" strokeWidth="9" />
      </g>
      {/* neck and head */}
      <Box at={[-30, -30, 135]} size={[60, 60, 20]} c={['#c9b78c', '#a9986f', '#8b7b55']} />
      <Box at={[-60, -60, 155]} size={[120, 120, 90]} c={['#ffb3da', '#f28ac4', '#d0639f']} />
      {onLeft(-45, 60, 170, 90, 56, INK)}
      {[-26, 14].map((x) => onLeft(x, 60, 192, 14, 18, '#9fe0d3', x))}
      <polyline points={`${pt([-18, 60, 182])} ${pt([0, 60, 176])} ${pt([18, 60, 182])}`} fill="none" stroke="#9fe0d3" strokeWidth="4" strokeLinecap="round" />
      {onRight(60, -34, 180, 68, 40, '#fff6dd')}
      {onRight(60, -20, 190, 40, 20, '#7fa0ee')}
      {/* key antenna */}
      <g stroke={INK} strokeWidth="2.5" strokeLinejoin="round">
        <rect x="-4" y="-292" width="8" height="42" fill="#c9b78c" />
        <circle cx="0" cy="-312" r="22" fill="#ff7a1a" />
        <circle cx="0" cy="-312" r="8" fill="#fffdf5" />
        <path d="M20 -316 H66 V-297 H56 V-307 H48 V-299 H38 V-307 H20Z" fill="#ff7a1a" />
      </g>
      <Person x={-205} y={62} shirt="#63bfae" />
      <Person x={-168} y={86} shirt="#fffdf5" />
      <Person x={200} y={70} shirt="#7fa0ee" />
    </svg>
  );
}

/** A walking receipt, holding a key. */
export function Receipto({ className = '' }: { className?: string }) {
  return (
    <svg className={`art ${className}`} viewBox="0 0 220 250" aria-hidden="true">
      <g stroke={INK} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
        <path d="M80 185 L68 222 H44" fill="none" strokeWidth="7" /><path d="M130 185 L146 224 H170" fill="none" strokeWidth="7" />
        <path d="M55 22 L68 34 L81 22 L94 34 L107 22 L120 34 L133 22 L146 34 L159 22 V190 L146 178 L133 190 L120 178 L107 190 L94 178 L81 190 L68 178 L55 190Z" fill="#fffdf5" />
        <ellipse cx="88" cy="70" rx="9" ry="14" fill={INK} /><ellipse cx="126" cy="70" rx="9" ry="14" fill={INK} />
        <circle cx="91" cy="64" r="3.5" fill="#fff" stroke="none" /><circle cx="129" cy="64" r="3.5" fill="#fff" stroke="none" />
        <path d="M84 96 Q107 124 132 96Z" fill="#f28ac4" />
        <path d="M76 136 H138 M76 152 H118" fill="none" />
        <path d="M57 110 Q24 108 24 82" fill="none" strokeWidth="7" /><path d="M157 112 Q188 128 192 150" fill="none" strokeWidth="7" />
        <circle cx="24" cy="60" r="19" fill="#f8ca45" /><circle cx="24" cy="60" r="6" fill="#fffdf5" />
        <path d="M17 42 V4 H34 V13 H26 V20 H34 V29 H26 V42Z" fill="#f8ca45" />
      </g>
    </svg>
  );
}

export function Burst({ children, color = '#7fa0ee', className = '' }: { children: ReactNode; color?: string; className?: string }) {
  const points = Array.from({ length: 32 }, (_, i) => {
    const r = i % 2 ? 41 : 49;
    const a = (i / 32) * Math.PI * 2;
    return `${(50 + r * Math.cos(a)).toFixed(1)},${(50 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  return (
    <span className={`burst ${className}`}>
      <svg viewBox="0 0 100 100" aria-hidden="true"><polygon points={points} fill={color} stroke={INK} strokeWidth="2" strokeLinejoin="round" /></svg>
      <b>{children}</b>
    </span>
  );
}

export function Wave({ fill }: { fill: string }) {
  let d = 'M0 30';
  for (let x = 0; x < 1440; x += 120) d += ` Q${x + 30} 6 ${x + 60} 30 T${x + 120} 30`;
  return (
    <svg className="wave" viewBox="0 0 1440 48" preserveAspectRatio="none" aria-hidden="true">
      <path d={`${d} V48 H0Z`} fill={fill} />
      <path d={d} fill="none" stroke={INK} strokeWidth="3" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
