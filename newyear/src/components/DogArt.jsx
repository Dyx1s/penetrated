function Eye({ cx, cy, r = 2.4 }) {
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill="#241c18" />
      <circle cx={cx + 0.8} cy={cy - 0.8} r={0.7} fill="#fff" />
    </>
  );
}

function Pom({ id, fur, fluff, ear, inner }) {
  return (
    <svg viewBox="0 0 92 78" aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-fur`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor={fluff} />
          <stop offset="100%" stopColor={fur} />
        </radialGradient>
        <radialGradient id={`${id}-ear`} cx="50%" cy="20%" r="80%">
          <stop offset="0%" stopColor={inner} />
          <stop offset="100%" stopColor={ear} />
        </radialGradient>
      </defs>
      <ellipse className="dog-tail" cx="18" cy="28" rx="13" ry="12" fill={fluff} />
      <circle cx="14" cy="24" r="5" fill={fur} />
      <ellipse cx="40" cy="46" rx="26" ry="22" fill={`url(#${id}-fur)`} />
      <circle cx="24" cy="40" r="10" fill={fluff} />
      <circle cx="54" cy="40" r="11" fill={fluff} />
      <circle cx="38" cy="58" r="9" fill={fur} />
      <circle cx="60" cy="32" r="18" fill={fluff} />
      <path d="M47 21 L52 4 L61 19 Z" fill={`url(#${id}-ear)`} />
      <path d="M65 19 L75 3 L78 21 Z" fill={`url(#${id}-ear)`} />
      <path d="M51 18 L53 10 L57 18 Z" fill={inner} />
      <path d="M68 17 L72 9 L73 18 Z" fill={inner} />
      <ellipse cx="68" cy="38" rx="11" ry="8.5" fill="#fffaf5" />
      <Eye cx={55} cy={30} />
      <Eye cx={66} cy={30} />
      <ellipse cx="72" cy="37" rx="3.4" ry="2.5" fill="#241c18" />
      <path d="M68 41c2.2 2.2 6 2.2 8.2 0" fill="none" stroke="#6b4a40" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse className="dog-leg left" cx="30" cy="66" rx="5.5" ry="6.5" fill={fur} />
      <ellipse className="dog-leg right" cx="48" cy="66" rx="5.5" ry="6.5" fill={fur} />
    </svg>
  );
}

export function WhitePom() {
  return <Pom id="wp" fur="#efe6da" fluff="#fbf7f2" ear="#e7dccf" inner="#f3cfc6" />;
}

export function OrangePom() {
  return <Pom id="op" fur="#d9843c" fluff="#f0b56a" ear="#c56f2e" inner="#f0b59a" />;
}

export function Corgi() {
  return (
    <svg viewBox="0 0 118 76" aria-hidden="true">
      <ellipse cx="48" cy="48" rx="36" ry="13" fill="#9aa1ad" />
      <path d="M24 44c7-9 16-6 18 2-7 5-16 4-18-2z" fill="#3a4150" />
      <path d="M46 40c9-7 18-2 15 7-9 3-16 0-15-7z" fill="#5a6270" />
      <path d="M62 50c7-3 14 2 11 8-8 3-13-2-11-8z" fill="#2c3340" />
      <ellipse cx="46" cy="54" rx="22" ry="8" fill="#f7f3ee" />
      <ellipse cx="90" cy="42" rx="16" ry="14" fill="#f7f3ee" />
      <path d="M80 30c2 10 4 16 12 18 5-8 5-15 1-20z" fill="#7d8694" />
      <path d="M78 12 L86 30 L72 28 Z" fill="#3f4654" />
      <path d="M98 11 L106 30 L90 28 Z" fill="#525b6a" />
      <path d="M79 16 L84 28 L75 26 Z" fill="#efc0ba" />
      <path d="M98 15 L103 28 L93 26 Z" fill="#efc0ba" />
      <path d="M86 32 L91 50 L97 32 Z" fill="#f7f3ee" />
      <Eye cx={86} cy={38} r={2.2} />
      <Eye cx={96} cy={38} r={2.2} />
      <ellipse cx="103" cy="44" rx="3.2" ry="2.3" fill="#241c18" />
      <path d="M99 48c2 1.8 5.4 1.8 7.4 0" fill="none" stroke="#5a463e" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse className="dog-leg left" cx="28" cy="64" rx="6.5" ry="5.5" fill="#f4efe8" />
      <ellipse className="dog-leg right" cx="62" cy="64" rx="6.5" ry="5.5" fill="#efeae3" />
      <ellipse cx="16" cy="62" rx="5.5" ry="5" fill="#ddd6cc" />
      <ellipse cx="78" cy="62" rx="5.5" ry="5" fill="#e7e1d8" />
    </svg>
  );
}

export function TanDog() {
  return (
    <svg viewBox="0 0 112 80" aria-hidden="true">
      <defs>
        <linearGradient id="tan-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e2b27c" />
          <stop offset="100%" stopColor="#c48448" />
        </linearGradient>
      </defs>
      <path className="dog-tail" d="M20 38c-14 0-18 12-8 16 9-2 14-10 8-16z" fill="#d7a066" />
      <ellipse cx="46" cy="48" rx="30" ry="15" fill="url(#tan-coat)" />
      <ellipse cx="44" cy="44" rx="16" ry="8" fill="#efc48a" opacity="0.55" />
      <ellipse cx="58" cy="54" rx="13" ry="10" fill="#f7f1e8" />
      <ellipse cx="76" cy="34" rx="17" ry="15" fill="#d9a066" />
      <path d="M64 24c-14 6-18 26-8 34 5-8 10-20 12-28z" fill="#c07f42" />
      <path d="M66 30c-8 4-10 18-4 24 3-6 6-14 7-20z" fill="#e0b484" />
      <path d="M86 22c14 5 18 26 8 34-5-8-10-20-12-28z" fill="#b9783e" />
      <path d="M86 28c8 3 10 18 4 24-3-6-6-14-7-20z" fill="#d7a06a" />
      <path d="M74 20c5 7 6 14 4 20-7 2-14 0-16-6 2-8 6-13 12-14z" fill="#f8f3eb" />
      <ellipse cx="82" cy="40" rx="12" ry="9" fill="#f8f3eb" />
      <ellipse cx="86" cy="45" rx="8" ry="5" fill="#efe4d4" />
      <Eye cx={71} cy={32} r={2.8} />
      <Eye cx={82} cy={32} r={2.8} />
      <ellipse cx="88" cy="39" rx="3.4" ry="2.5" fill="#2a211c" />
      <path d="M83 44.5c2.2 1.8 6 1.8 8.2 0" fill="none" stroke="#6b5348" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse className="dog-leg left" cx="34" cy="66" rx="6" ry="6" fill="#f7f1e8" />
      <ellipse className="dog-leg right" cx="54" cy="66" rx="6" ry="6" fill="#f3ebe0" />
      <ellipse cx="24" cy="64" rx="5.2" ry="5" fill="#efe6da" />
      <ellipse cx="66" cy="64" rx="5.2" ry="5" fill="#f4ece2" />
    </svg>
  );
}

export function Spaniel() {
  return (
    <svg viewBox="0 0 108 82" aria-hidden="true">
      <path className="dog-tail" d="M16 32c-12 0-16 10-6 14 8-4 12-10 6-14z" fill="#a24a2c" />
      <ellipse cx="46" cy="48" rx="29" ry="17" fill="#b45332" />
      <ellipse cx="50" cy="56" rx="14" ry="10" fill="#f6efe8" />
      <circle cx="72" cy="34" r="16" fill="#b45332" />
      <path d="M58 24c-12 10-14 30-4 36 4-10 10-22 8-34z" fill="#8f3d24" />
      <path d="M86 24c12 10 14 30 4 36-4-10-10-22-8-34z" fill="#8f3d24" />
      <path d="M56 30c-6 8-6 18-2 24" fill="none" stroke="#c46a48" strokeWidth="3" strokeLinecap="round" />
      <path d="M88 30c6 8 6 18 2 24" fill="none" stroke="#c46a48" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="76" cy="40" rx="10" ry="8" fill="#c46a48" />
      <Eye cx={66} cy={32} />
      <Eye cx={78} cy={32} />
      <ellipse cx="82" cy="39" rx="3.5" ry="2.6" fill="#241c18" />
      <path d="M77 44c2.2 2 6.2 2 8.4 0" fill="none" stroke="#5c3a30" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="62" y="47" width="18" height="4.2" rx="2" fill="#6e1a2b" />
      <circle cx="71" cy="52.5" r="2.3" fill="#d4b06a" />
      <ellipse className="dog-leg left" cx="34" cy="68" rx="6" ry="7" fill="#f6efe8" />
      <ellipse className="dog-leg right" cx="56" cy="68" rx="6" ry="7" fill="#f0e6dc" />
    </svg>
  );
}

const ART = {
  whitePom: WhitePom,
  orangePom: OrangePom,
  corgi: Corgi,
  tanDog: TanDog,
  spaniel: Spaniel,
};

export default function DogArt({ kind }) {
  const Art = ART[kind];
  return Art ? <Art /> : null;
}
