import React, { useId } from 'react';

const coats = [
  { fur:'#f7dfac', shade:'#c89763', light:'#fff1d0', muzzle:'#fff0d1', scarf:'#b95169' },
  { fur:'#d48a45', shade:'#98502c', light:'#f4b568', muzzle:'#f8d397', scarf:'#547f89' },
  { fur:'#bcae9c', shade:'#6f6971', light:'#ded6c7', muzzle:'#fff1d7', scarf:'#b84e55' },
  { fur:'#b8754c', shade:'#75462f', light:'#dc9e6b', muzzle:'#f0c59a', scarf:'#80649d' },
  { fur:'#c48242', shade:'#874a29', light:'#eda860', muzzle:'#f6cf92', scarf:'#538774' },
];

// Original illustrations inspired by the five dogs in the supplied photos.
export default function CartoonDog({ index = 0, className = '' }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const c = coats[index];
  const fluffy = index < 2;
  const corgi = index === 2;
  const spaniel = index === 4;
  const outline = '#593b35';
  return <svg className={`cartoon-dog ${className}`} viewBox="0 0 160 110" aria-hidden="true">
    <defs>
      <linearGradient id={id+'coat'} x1="0" y1="0" x2=".8" y2="1">
        <stop stopColor={c.light}/><stop offset=".52" stopColor={c.fur}/><stop offset="1" stopColor={c.shade}/>
      </linearGradient>
      <linearGradient id={id+'face'} x1="0" y1="0" x2=".7" y2="1">
        <stop stopColor={c.light}/><stop offset="1" stopColor={c.fur}/>
      </linearGradient>
    </defs>
    <g stroke={outline} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round">
      <g className="dog-tail">
        {fluffy
          ? <path d="M48 67C26 74 17 63 19 48 20 34 33 26 43 31c12 5 14 18 7 26-4 5-11 6-16 3 6 0 10-5 8-10-3-6-11-5-13 1 0 10 8 15 19 12Z" fill={c.fur}/>
          : <path d="M46 66Q28 64 22 47 17 46 17 53q2 23 29 26Z" fill={c.fur}/>}
      </g>
      <g className="dog-leg back-leg">
        <path d="M53 75q-4 12-6 20l-7 3q-4 4 2 6h14q4-2 5-7l7-18Z" fill={c.shade}/>
      </g>
      <g className="dog-leg front-leg">
        <path d="M103 75l2 19-5 4q-3 5 3 6h13q4-2 3-7l-2-23Z" fill={c.shade}/>
      </g>
      {fluffy
        ? <path d="M41 67q-5-7 3-12 1-8 11-9 5-7 14-4 7-5 15 0 11-1 16 9 9 2 12 12 7 6 1 14-2 10-13 11-7 7-17 3-8 5-17 0-10 2-15-5-10-3-10-12Z" fill={`url(#${id}coat)`}/>
        : <path d={corgi
          ? 'M38 65q1-13 17-17 19-5 42 2l19 11-4 22q-25 7-57 2-17-3-17-20Z'
          : 'M39 66q0-16 18-20 19-7 40 2 15 3 20 17l-5 18q-19 7-42 5-24 2-31-13Z'} fill={`url(#${id}coat)`}/>}
      <g className="dog-leg near-back-leg">
        <path d={corgi || fluffy
          ? 'M52 77q-5 9-3 17l-6 4q-3 5 3 6h14q5-1 5-7l4-17'
          : 'M52 75q-5 12-2 21l-6 3q-3 5 3 5h13q5-1 5-7l5-19'} fill={c.fur}/>
        <path d="m50 100 1 3m5-4 1 4" fill="none" strokeWidth="1.3"/>
      </g>
      <g className="dog-leg near-front-leg">
        <path d="M96 76q-2 12 1 20l-4 3q-3 5 3 5h14q4-2 3-8l-2-20Z" fill={c.fur}/>
        <path d="m100 100 1 3m5-4 1 4" fill="none" strokeWidth="1.3"/>
      </g>
      <path d="M87 59q10-5 21-2l12 14-9 13q-14-5-25-17Z" fill={c.scarf}/>
      <path d="m91 65-11 13 10-1-1 7 13-13" fill={c.scarf}/>
      <g className="dog-head">
        {(fluffy || corgi) && <>
          <path d={corgi ? 'M97 39Q91 18 96 12q9-1 21 22Z' : 'M98 36q-5-16 1-19 7 0 17 17Z'} fill={c.fur}/>
          <path d={corgi ? 'M116 33q3-22 12-26 8 9 4 31Z' : 'M119 32q7-16 13-17 6 8 2 24Z'} fill={c.fur}/>
          <path d={corgi ? 'M100 19q3 2 11 15l-10 2Z' : 'M101 23l9 10-8 2Z'} fill="#d99887" strokeWidth="1"/>
          <path d="M125 31q1-9 5-12l1 14Z" fill="#d99887" strokeWidth="1"/>
        </>}
        <path d={fluffy
          ? 'M95 46q-5-8 3-13 2-8 11-7 6-6 14-2 8-3 14 4 8 1 10 9 8 5 5 13 5 7-1 13-2 9-12 10-8 7-17 3-10 4-17-3-10-2-11-11-5-7 1-16Z'
          : 'M95 42q4-14 18-16 16-4 27 9 7 8 7 18l6 6q4 6-4 11-8 7-21 7-17 1-27-8-9-8-6-27Z'} fill={`url(#${id}face)`}/>
        {!fluffy && !corgi && <path d={spaniel
          ? 'M109 32q-15-6-21 9-5 13 0 26 4 9 13 5 9-5 11-21 5-13-3-19Z'
          : 'M108 34q-13-5-19 9-6 10-4 20 2 10 12 10 11-2 15-19 3-14-4-20Z'} fill={c.shade}/>}
        {fluffy && <path d="M100 43q-4-9 2-12 8-3 13 3" fill={c.light} strokeWidth="1.7"/>}
        {corgi && <path d="M114 31q-5 12 2 23l-6 9q-10-5-12-14" fill={c.muzzle} strokeWidth="1.5"/>}
        <path d="M121 59q5-8 15-6 10-2 15 5 5 5 0 10-8 8-20 5-10-2-10-9Z" fill={c.muzzle} strokeWidth="1.5"/>
        <ellipse cx="129" cy="46" rx="5.3" ry="6.5" fill="#392b2a" strokeWidth="1"/>
        <circle cx="131" cy="43" r="1.7" fill="#fff3da" stroke="none"/>
        <path d="M123 37q5-3 10 0" fill="none" strokeWidth="1.6"/>
        <path d="M144 55q6-3 10 1 2 4-5 7-6-1-7-5Z" fill="#49312d" strokeWidth="1.4"/>
        <path d="M137 68q5 4 10 0" fill="none" strokeWidth="1.5"/>
        <ellipse cx="119" cy="58" rx="4" ry="2.5" fill="#d77b6d" opacity=".65" stroke="none"/>
      </g>
      {fluffy && <g fill="none" stroke={c.shade} strokeWidth="1.5" opacity=".8">
        <path d="M51 58q4-5 9-3m5-5q5-4 10-2m-22 25q4 5 9 4m14-11q4 5 9 3"/>
      </g>}
      {!fluffy && <path d="M48 59q6-6 14-5m10 1 6 2" stroke={c.light} fill="none" strokeWidth="2.5"/>}
    </g>
  </svg>;
}
