// Our own drawing of DasKaka's handcart (thela). Wheels, bulb and steam are animated in CSS.
export default function ThelaArt() {
  const spokes = (cx, cy) => Array.from({ length: 12 }, (_, k) => { const a = (k * Math.PI) / 6; return <line key={k} x1={cx} y1={cy} x2={cx + Math.cos(a) * 40} y2={cy + Math.sin(a) * 40} />; });
    return (
    <svg className="th-svg" viewBox="0 0 420 380" role="img" aria-label="Illustration of DasKaka's handcart with a plate of khaman">
      <defs>
        <linearGradient id="thBody" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c8102e" /><stop offset="1" stopColor="#8a0c20" /></linearGradient>
        <linearGradient id="thWood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#c98a45" /><stop offset="1" stopColor="#8b5524" /></linearGradient>
        <radialGradient id="thGlow"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".95" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
      </defs>
      <ellipse cx="210" cy="352" rx="170" ry="12" fill="rgba(60,20,0,.18)" />
      {/* posts */}
      <g fill="#d9a43a"><rect x="58" y="60" width="9" height="170" rx="3" /><rect x="353" y="60" width="9" height="170" rx="3" /><circle cx="62.5" cy="56" r="8" /><circle cx="357.5" cy="56" r="8" /></g>
      {/* sign board */}
      <rect x="120" y="44" width="180" height="34" rx="6" fill="#8a0c20" stroke="#d9a43a" strokeWidth="3" />
      <ellipse cx="210" cy="40" rx="46" ry="20" fill="#c8102e" stroke="#d9a43a" strokeWidth="3" />
      <text x="210" y="45" textAnchor="middle" className="th-sign">1922</text>
      {/* awning: alternating red / cream stripes with a scalloped edge */}
      <path d="M40 78 L380 78 L392 104 L28 104 Z" fill="#b3122b" />
      {Array.from({ length: 10 }, (_, k) => { const x0 = 40 + k * 34, x1 = x0 + 34, b0 = 28 + k * 36.4, b1 = b0 + 36.4; return <path key={'s' + k} d={`M${x0} 78 L${x1} 78 L${b1} 104 L${b0} 104 Z`} fill={k % 2 ? '#fff4e0' : '#c8102e'} />; })}
      {Array.from({ length: 10 }, (_, k) => { const b0 = 28 + k * 36.4; return <path key={'c' + k} d={`M${b0} 104 a18.2 13 0 0 0 36.4 0 Z`} fill={k % 2 ? '#fff4e0' : '#c8102e'} />; })}
      <path d="M40 78 L380 78" stroke="#8a0c20" strokeWidth="4" />
      {/* marigold strings */}
      <g className="th-flowers" fill="#f4a72a">{[0, 1, 2, 3, 4].map((k) => <circle key={k} cx="80" cy={122 + k * 13} r="6" />)}{[0, 1, 2, 3].map((k) => <circle key={'b' + k} cx="96" cy={122 + k * 13} r="5.5" fill="#f7c04a" />)}</g>
      {/* bulb */}
      <line x1="330" y1="106" x2="330" y2="132" stroke="#5a3a1a" strokeWidth="2" />
      <circle className="th-glow" cx="330" cy="142" r="34" fill="url(#thGlow)" />
      <circle className="th-bulb" cx="330" cy="142" r="9" fill="#ffd86b" />
      {/* menu slate */}
      <rect x="300" y="160" width="44" height="54" rx="4" fill="#2b2420" stroke="#c98a45" strokeWidth="4" />
      <g stroke="#e9dccb" strokeWidth="2" opacity=".7"><line x1="308" y1="176" x2="336" y2="176" /><line x1="308" y1="186" x2="330" y2="186" /><line x1="308" y1="196" x2="334" y2="196" /></g>
      {/* counter top + food */}
      <rect x="44" y="222" width="332" height="12" rx="3" fill="url(#thWood)" />
      <ellipse cx="210" cy="220" rx="62" ry="9" fill="#e9e4dc" />
      <g fill="#f6c431" stroke="#d99b12" strokeWidth="1.2">
        {[[170, 196], [192, 190], [214, 194], [236, 190], [180, 206], [204, 204], [228, 206], [250, 202]].map(([x, y], k) => <rect key={k} x={x - 10} y={y} width="20" height="16" rx="3" />)}
      </g>
      <g fill="#2f7a3c">{[[176, 192], [210, 188], [242, 188], [196, 200]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="2.6" />)}</g>
      <g className="th-steam" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".7">
        <path d="M190 180 q-8 -12 0 -24 q8 -12 0 -24" /><path d="M214 176 q-8 -12 0 -24 q8 -12 0 -24" /><path d="M238 180 q-8 -12 0 -24 q8 -12 0 -24" />
      </g>
      <g fill="#cfd4d8" stroke="#9aa1a6" strokeWidth="1.5"><rect x="104" y="200" width="30" height="22" rx="3" /><rect x="282" y="202" width="26" height="20" rx="3" /></g>
      <g fill="#f6c431"><rect x="112" y="186" width="14" height="12" rx="2" /><rect x="114" y="176" width="12" height="10" rx="2" /></g>
      {/* cart body */}
      <rect x="56" y="234" width="308" height="74" rx="6" fill="url(#thBody)" stroke="#d9a43a" strokeWidth="4" />
      <g fill="none" stroke="#e2b04a" strokeWidth="2" opacity=".85">
        <path d="M90 292 v-18 h12 v-10 h10 v-8 l8 -8 l8 8 v8 h10 v10 h12 v18" /><path d="M150 292 h40" />
        <path d="M232 292 v-22 h14 v-12 l10 -10 l10 10 v12 h14 v22" /><path d="M296 292 h34" />
      </g>
      <rect x="40" y="300" width="22" height="8" rx="3" fill="#8b5524" /><rect x="358" y="300" width="30" height="8" rx="3" fill="#8b5524" />
      {/* wheels */}
      <g className="th-wheel" style={{ transformOrigin: '120px 316px' }} stroke="#5a3417" strokeWidth="4">
        <circle cx="120" cy="316" r="44" fill="none" stroke="#c98a45" strokeWidth="10" /><circle cx="120" cy="316" r="49" fill="none" stroke="#5a3417" strokeWidth="3" />
        {spokes(120, 316)}<circle cx="120" cy="316" r="8" fill="#d9a43a" stroke="#5a3417" strokeWidth="3" />
      </g>
      <g className="th-wheel" style={{ transformOrigin: '300px 316px' }} stroke="#5a3417" strokeWidth="4">
        <circle cx="300" cy="316" r="44" fill="none" stroke="#c98a45" strokeWidth="10" /><circle cx="300" cy="316" r="49" fill="none" stroke="#5a3417" strokeWidth="3" />
        {spokes(300, 316)}<circle cx="300" cy="316" r="8" fill="#d9a43a" stroke="#5a3417" strokeWidth="3" />
      </g>
    </svg>
  );
}
