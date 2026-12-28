/* Mansion digambar dengan SVG. Tiap floor kurikulum = satu bangunan, tiap topik selesai = satu bagian baru. */

// [x tengah, garis tanah, lebar, tinggi tembok, jenis]
const SLOTS = [
  [500, 440, 170, 205, "main"], [350, 440, 118, 160, "wing"], [650, 440, 118, 160, "wing"],
  [325, 568, 124, 82, "court"], [675, 568, 124, 82, "court"],
  [232, 440, 92, 205, "tower"], [768, 440, 92, 205, "tower"], [500, 568, 140, 74, "porch"],
  [187, 568, 108, 72, "court"], [813, 568, 108, 72, "court"],
  [118, 440, 104, 132, "wing"], [882, 440, 104, 132, "wing"],
  [64, 568, 100, 78, "court"], [936, 568, 100, 78, "court"],
  [500, 440, 70, 308, "tower"],
];

/* proporsi [lebar, tinggi] per jenis bangunan, supaya siluet tiap rumah berbeda */
const SHAPE = {
  MATHEMATICS: {},
  PHYSICS: { tower: [0.72, 1.28], wing: [0.92, 0.78], court: [0.9, 0.9], main: [1.05, 0.92] },
  CHEMISTRY: { tower: [0.8, 1.02], wing: [1, 0.7], main: [0.82, 1.18] },
  BIOLOGY: { tower: [0.95, 0.72], wing: [1.12, 0.68], court: [1.02, 0.86], main: [1.3, 0.78] },
  ENGLISH: { tower: [0.78, 1.12], wing: [1, 0.86], main: [0.94, 1.02] },
  HISTORY: { tower: [0.9, 0.86], wing: [1.16, 0.82], main: [1.12, 0.94] },
  TECH: { tower: [1.05, 1.1], wing: [0.9, 1.08], court: [0.88, 1.05], main: [0.9, 1.12] },
  SAKURA: { tower: [0.82, 0.95], wing: [1.08, 0.62], court: [1, 0.82], main: [1.15, 0.7] },
};
const slotFor = (subject, i) => {
  const [x, base, w, h, kind] = SLOTS[i % SLOTS.length];
  const [sw, sh] = SHAPE[subject]?.[kind] || [1, 1];
  return [x, base, Math.round(w * sw), Math.round(h * sh), kind];
};

/* landmark khas, muncul saat bangunan utama selesai */
function Landmark({ subject, t, slot }) {
  const [x, base, w, h] = slot;
  const y = base - h;
  if (subject === "MATHEMATICS") return <g stroke={t.trim} strokeWidth="2.5">
    <circle cx={x} cy={y - 22} r="13" fill="#fff" /><path d={`M${x} ${y - 35}L${x + 11} ${y - 16}H${x - 11}z`} fill="none" />
    {[-1, 1].map(d => <g key={d}><rect x={x + d * 34 - 6} y={base - 58} width="12" height="52" fill="#fff" /><rect x={x + d * 34 - 10} y={base - 64} width="20" height="7" fill={t.roof} /></g>)}
  </g>;
  if (subject === "PHYSICS") return <g>
    <g transform={`rotate(-34 ${x + 22} ${y - 58})`}><rect x={x + 10} y={y - 68} width="74" height="20" rx="4" fill="#fff" stroke={t.trim} strokeWidth="2.5" /><rect x={x + 76} y={y - 72} width="16" height="28" rx="4" fill={t.roof2} stroke={t.trim} strokeWidth="2.5" /></g>
    <ellipse cx={x} cy={y - 24} rx={w * 0.72} ry="17" fill="none" stroke="#f4c75a" strokeWidth="3.5" transform={`rotate(-9 ${x} ${y - 24})`} />
  </g>;
  if (subject === "CHEMISTRY") return <g fill="none" strokeLinecap="round">
    {[-1, 1].map(d => <g key={d}><path d={`M${x + d * w / 2} ${base - 60}h${d * 30}q${d * 14} 0 ${d * 14} -14v-40q0 -14 ${d * 14} -14h${d * 14}`} stroke={t.trim} strokeWidth="11" /><path d={`M${x + d * w / 2} ${base - 60}h${d * 30}q${d * 14} 0 ${d * 14} -14v-40q0 -14 ${d * 14} -14h${d * 14}`} stroke="#c9f0e6" strokeWidth="6" /></g>)}
  </g>;
  if (subject === "BIOLOGY") return <g>
    {[-1, 1].map(d => <g key={d} transform={`translate(${x + d * (w / 2 + 14)} ${base})`}><path d="M0 0v-70" stroke="#96745a" strokeWidth="8" /><g fill="#86bd72" stroke="#6f9e63" strokeWidth="2"><circle cx="-14" cy="-74" r="20" /><circle cx="15" cy="-80" r="22" /><circle cx="0" cy="-102" r="22" /></g><g fill="#f59ca9"><circle cx="-10" cy="-82" r="4" /><circle cx="12" cy="-94" r="4" /><circle cx="18" cy="-70" r="4" /></g></g>)}
  </g>;
  if (subject === "HISTORY") return <g fill="#fff6df" stroke={t.trim} strokeWidth="2">
    {[-0.4, -0.22, 0.22, 0.4].map(k => <g key={k}><rect x={x + w * k - 5} y={base - 66} width="10" height="60" /><rect x={x + w * k - 8} y={base - 72} width="16" height="6" /></g>)}<circle cx={x} cy={y - 20} r="9" />
  </g>;
  if (subject === "TECH") return <g stroke={t.trim} strokeWidth="2.5">
    <path d={`M${x - w / 2} ${base - 40}h-28v-60M${x + w / 2} ${base - 40}h28v-60`} fill="none" />{[-1, 1].map(d => <circle key={d} cx={x + d * (w / 2 + 28)} cy={base - 108} r="10" fill="#c9ffd9" />)}
    <rect x={x - 28} y={y - 68} width="56" height="34" rx="6" fill="#fff" /><path d={`M${x - 14} ${y - 59}l-7 8 7 8M${x + 14} ${y - 59}l7 8 -7 8M${x + 4} ${y - 61}l-8 20`} fill="none" />
  </g>;
  if (subject === "SAKURA") return <g>
    <g fill="none" stroke="#d96f62" strokeWidth="7" strokeLinecap="round"><path d={`M${x - 36} ${base + 40}v-38M${x + 36} ${base + 40}v-38M${x - 50} ${base + 2}h100M${x - 40} ${base + 14}h80`} /></g>
    {[-1, 1].map(d => <g key={d} transform={`translate(${x + d * (w / 2 + 20)} ${base})`}><path d="M0 0v-62" stroke="#8a6a58" strokeWidth="8" /><g fill="#f9b8cc"><circle cx="-14" cy="-70" r="20" /><circle cx="16" cy="-74" r="21" /><circle cx="0" cy="-95" r="22" /></g></g>)}
  </g>;
  return <g>
    <circle cx={x} cy={y - 24} r="17" fill="#fffaf0" stroke={t.trim} strokeWidth="3.5" /><path d={`M${x} ${y - 35}v11l8 5`} fill="none" stroke={t.trim} strokeWidth="2.5" strokeLinecap="round" />
    {[-1, 1].map(d => <g key={d} stroke="#fff6e6" strokeWidth="1.5">{["#a9708f", "#7fa7c9", "#e2a14f", "#8fae7a"].map((c, i) => <rect key={c} x={x + d * 36 - 7 + i * 1.5} y={base - 20 - i * 12} width="16" height="12" rx="1.5" fill={c} />)}</g>)}
  </g>;
}

export function planPart(total) {
  const courses = Math.max(1, Math.min(14, total - 1, Math.max(2, Math.round(total * 0.4))));
  return { courses, rest: Math.max(0, total - courses - 1) };
}

function windowSpots(slot) {
  const [x, base, w, h, kind] = slot;
  const cols = kind === "tower" ? (w > 80 ? 2 : 1) : Math.min(4, Math.max(2, Math.floor((w - 12) / 34)));
  const porch = kind === "porch";
  const first = kind === "main" ? 72 : porch ? 30 : 22;
  const rows = porch ? 1 : Math.max(1, Math.min(3, Math.floor((h - first - 34) / 46) + 1));
  const spots = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < (porch ? 2 : cols); c++) {
      const cx = porch ? x + (c ? 1 : -1) * w * 0.31 : x - w / 2 + (w / cols) * (c + 0.5);
      spots.push([cx, base - first - 30 - r * 46]);
    }
  }
  return spots;
}

/* ---------- jendela ---------- */
function Window({ subject, t, x, y }) {
  const frame = { fill: t.lit, stroke: t.trim, strokeWidth: 2.5 };
  if (subject === "MATHEMATICS") return <g><rect x={x - 11} y={y} width="22" height="26" {...frame} /><path d={`M${x} ${y}v26M${x - 11} ${y + 13}h22`} stroke={t.trim} strokeWidth="1.5" /></g>;
  if (subject === "PHYSICS") return <g><circle cx={x} cy={y + 13} r="12" {...frame} /><ellipse cx={x} cy={y + 13} rx="12" ry="4.5" fill="none" stroke={t.trim} strokeWidth="1.3" /></g>;
  if (subject === "CHEMISTRY") {
    const tint = ["#ffd1dc", "#c9f0e6", "#ffe59a", "#d9d2ff"][Math.abs(Math.round(x + y)) % 4];
    return <g><path d={`M${x - 5} ${y}h10v9a11 11 0 1 1 -10 0z`} {...frame} fill={tint} /><path d={`M${x - 9} ${y + 19}q9 -5 18 0`} fill="none" stroke="#fff" strokeWidth="2.5" /></g>;
  }
  if (subject === "BIOLOGY") return <g><path d={`M${x - 11} ${y + 28}v-17q11 -17 22 0v17z`} {...frame} /><path d={`M${x} ${y + 2}v26M${x} ${y + 17}l-9 -7M${x} ${y + 17}l9 -7`} stroke={t.trim} strokeWidth="1.3" fill="none" /></g>;
  if (subject === "HISTORY") return <g><path d={`M${x - 9} ${y + 28}v-19a9 9 0 0 1 18 0v19z`} {...frame} /><path d={`M${x - 13} ${y + 30}h26M${x} ${y}v28`} stroke={t.trim} strokeWidth="2" /></g>;
  if (subject === "TECH") return <g><rect x={x - 13} y={y + 2} width="26" height="21" rx="4" {...frame} /><path d={`M${x - 7} ${y + 8}l5 4 -5 4M${x + 1} ${y + 17}h7`} stroke={t.trim} strokeWidth="2" fill="none" /></g>;
  if (subject === "SAKURA") return <g><circle cx={x} cy={y + 14} r="12.5" {...frame} /><path d={`M${x - 12} ${y + 14}h24M${x} ${y + 2}v24M${x - 7} ${y + 4}v20M${x + 7} ${y + 4}v20`} stroke={t.trim} strokeWidth="1.1" /></g>;
  return <g><path d={`M${x - 10} ${y + 27}v-18a10 10 0 0 1 20 0v18z`} {...frame} /><path d={`M${x} ${y}v27M${x - 10} ${y + 13}h20`} stroke={t.trim} strokeWidth="1.3" /><rect x={x - 14} y={y + 27} width="28" height="5" rx="1.5" fill={t.trim} /></g>;
}

/* ---------- atap: bentuk berbeda untuk tiap rumah ---------- */
function roofShape(subject, [x, base, w, h, kind]) {
  const y = base - h, l = x - w / 2, r = x + w / 2, tall = kind === "main" || kind === "tower";
  const rise = tall ? Math.min(70, w * 0.55) : 32;
  if (subject === "MATHEMATICS") {
    if (tall) return { body: `M${l - 8} ${y}L${x} ${y - rise}L${r + 8} ${y}z`, line: `M${x} ${y - rise}L${x} ${y}`, top: y - rise };
    return { body: `M${l - 7} ${y}v-13h${w + 14}v13z`, line: `M${l - 7} ${y - 7}h${w + 14}`, top: y - 13 };
  }
  if (subject === "PHYSICS") {
    const d = tall ? w * 0.5 : Math.min(34, w * 0.3);
    return { body: `M${l - 4} ${y}C${l - 4} ${y - d * 1.45} ${r + 4} ${y - d * 1.45} ${r + 4} ${y}z`, line: `M${x} ${y - d * 1.08}Q${x + w * 0.2} ${y - d * 0.8} ${x + w * 0.22} ${y}`, top: y - d * 1.09 };
  }
  if (subject === "CHEMISTRY") {
    if (tall) return { body: `M${l - 3} ${y}C${l - 14} ${y - rise * 0.8} ${x - 14} ${y - rise * 0.6} ${x - 9} ${y - rise}V${y - rise - 18}h18v18C${x + 14} ${y - rise * 0.6} ${r + 14} ${y - rise * 0.8} ${r + 3} ${y}z`, line: `M${x - 13} ${y - rise - 18}h26`, top: y - rise - 18 };
    return { body: `M${l - 7} ${y}l13 -26h${w - 12}l13 26z`, line: `M${l} ${y - 13}h${w}`, top: y - 26 };
  }
  if (subject === "BIOLOGY") {
    return { body: `M${l - 6} ${y}C${l} ${y - rise * 0.9} ${x - 12} ${y - rise * 0.8} ${x} ${y - rise * 1.15}C${x + 12} ${y - rise * 0.8} ${r} ${y - rise * 0.9} ${r + 6} ${y}z`,
      line: `M${x} ${y - rise * 1.15}V${y}M${x} ${y - rise * 1.1}Q${l + w * 0.2} ${y - rise * 0.6} ${l + w * 0.22} ${y}M${x} ${y - rise * 1.1}Q${r - w * 0.2} ${y - rise * 0.6} ${r - w * 0.22} ${y}`, top: y - rise * 1.15 };
  }
  if (subject === "HISTORY") {
    const d = tall ? rise * 0.75 : 24;
    return { body: `M${l - 10} ${y}L${x} ${y - d}L${r + 10} ${y}z`, line: `M${l + w * 0.12} ${y - 5}L${x} ${y - d + 9}L${r - w * 0.12} ${y - 5}`, top: y - d };
  }
  if (subject === "TECH") {
    const d = tall ? 42 : 26;
    return { body: `M${l - 5} ${y}v-${d * 0.45}L${r + 5} ${y - d}V${y}z`, line: `M${l + 8} ${y - d * 0.3}L${r - 8} ${y - d * 0.72}`, top: y - d };
  }
  if (subject === "SAKURA") {
    const d = tall ? rise : 30;
    return { body: `M${l - 22} ${y - 9}Q${l} ${y + 2} ${l + w * 0.14} ${y - 4}L${x - w * 0.2} ${y - d}H${x + w * 0.2}L${r - w * 0.14} ${y - 4}Q${r} ${y + 2} ${r + 22} ${y - 9}Q${r + 6} ${y + 9} ${r - 6} ${y + 4}H${l + 6}Q${l - 6} ${y + 9} ${l - 22} ${y - 9}z`, line: `M${x - w * 0.18} ${y - d + 6}H${x + w * 0.18}`, top: y - d };
  }
  const steep = tall ? rise * 1.35 : rise * 1.2;
  return { body: `M${l - 11} ${y + 3}Q${x - w * 0.18} ${y - steep * 0.35} ${x} ${y - steep}Q${x + w * 0.18} ${y - steep * 0.35} ${r + 11} ${y + 3}z`, line: `M${l + w * 0.14} ${y - 6}H${r - w * 0.14}`, top: y - steep };
}

function Finial({ subject, t, x, y }) {
  if (subject === "MATHEMATICS") return <path d={`M${x} ${y - 22}l9 11 -9 11 -9 -11z`} fill={t.roof2} stroke={t.trim} strokeWidth="2" />;
  if (subject === "PHYSICS") return <g><path d={`M${x} ${y}v-14`} stroke={t.trim} strokeWidth="2.5" /><circle cx={x} cy={y - 20} r="6" fill="#ffd86b" /><ellipse cx={x} cy={y - 20} rx="13" ry="4" fill="none" stroke={t.trim} strokeWidth="1.8" transform={`rotate(-22 ${x} ${y - 20})`} /></g>;
  if (subject === "CHEMISTRY") return <g fill="#fff" stroke={t.roof2} strokeWidth="2"><circle cx={x + 3} cy={y - 9} r="5" /><circle cx={x - 6} cy={y - 22} r="7" /><circle cx={x + 7} cy={y - 34} r="4" /></g>;
  if (subject === "BIOLOGY") return <g fill={t.roof2}><path d={`M${x} ${y}q-18 -6 -16 -22q17 2 16 22zM${x} ${y}q18 -8 17 -25q-18 3 -17 25z`} /></g>;
  if (subject === "HISTORY") return <g stroke={t.trim} strokeWidth="2" fill="#fff6df"><rect x={x - 7} y={y - 8} width="14" height="9" /><circle cx={x} cy={y - 15} r="7" /></g>;
  if (subject === "TECH") return <g fill="none" stroke={t.trim} strokeWidth="2.5"><path d={`M${x} ${y}v-16M${x - 9} ${y - 20}q9 -9 18 0M${x - 14} ${y - 27}q14 -14 28 0`} /><circle cx={x} cy={y - 17} r="3" fill="#ffd86b" /></g>;
  if (subject === "SAKURA") return <g fill="#f7a8c0">{[0, 72, 144, 216, 288].map(a => <ellipse key={a} cx={x} cy={y - 19} rx="4.5" ry="7" transform={`rotate(${a} ${x} ${y - 12})`} />)}<circle cx={x} cy={y - 12} r="3.5" fill="#ffe59a" /></g>;
  return <g><path d={`M${x} ${y}v-24`} stroke={t.trim} strokeWidth="2.5" /><path d={`M${x} ${y - 24}q11 -5 20 1v12q-9 -5 -20 0z`} fill="#f2b84b" /></g>;
}

/* ---------- hiasan kecil: satu per topik tambahan ---------- */
function Detail({ subject, t, i, x, y }) {
  const colors = ["#f59ca9", "#ffd35c", "#b7a5ee", "#ffb482", "#8fd0e8"];
  const c = colors[i % colors.length];
  const flower = <g><path d={`M${x} ${y}v-8`} stroke="#6f9e63" strokeWidth="2" /><g fill={c}>{[0, 1, 2, 3, 4].map(k => <circle key={k} cx={x + 4 * Math.cos(k * 1.256)} cy={y - 11 + 4 * Math.sin(k * 1.256)} r="3.4" />)}</g><circle cx={x} cy={y - 11} r="2.4" fill="#fff6c9" /></g>;
  if (i % 2) return flower;
  if (subject === "MATHEMATICS") return i % 4 ? <path d={`M${x - 7} ${y}l7 -18 7 18z`} fill="#8cbf7a" /> : <g><path d={`M${x} ${y}v-6`} stroke="#8a7a5a" strokeWidth="2" /><circle cx={x} cy={y - 12} r="7" fill="#9fcb86" /></g>;
  if (subject === "PHYSICS") return <g><path d={`M${x} ${y}v-15`} stroke={t.trim} strokeWidth="2" /><circle cx={x} cy={y - 18} r="5" fill="#fff1a8" stroke={t.trim} strokeWidth="1.5" /></g>;
  if (subject === "CHEMISTRY") return <g><path d={`M${x - 2.5} ${y - 17}h5v7l5 8q1 2 -2 2h-11q-3 0 -2 -2l5 -8z`} fill="#fff" stroke={t.trim} strokeWidth="1.5" /><path d={`M${x - 6} ${y - 4}h12l2 3h-16z`} fill={c} /></g>;
  if (subject === "BIOLOGY") return <g fill="#7fb86a"><ellipse cx={x - 4} cy={y - 7} rx="4" ry="9" transform={`rotate(-30 ${x - 4} ${y - 7})`} /><ellipse cx={x + 4} cy={y - 7} rx="4" ry="9" transform={`rotate(30 ${x + 4} ${y - 7})`} /><ellipse cx={x} cy={y - 10} rx="3.5" ry="10" fill="#9fce7f" /></g>;
  if (subject === "HISTORY") return <g fill="#fff6df" stroke={t.trim} strokeWidth="1.5"><path d={`M${x - 3} ${y}v-12h6v12z`} /><path d={`M${x - 7} ${y - 12}h14v-4h-14z`} /></g>;
  if (subject === "TECH") return <g><rect x={x - 6} y={y - 12} width="12" height="12" rx="2" fill={c} /><path d={`M${x} ${y - 12}v-6`} stroke={t.trim} strokeWidth="1.5" /><circle cx={x} cy={y - 18} r="2" fill={t.trim} /></g>;
  if (subject === "SAKURA") return <g><path d={`M${x} ${y}v-9`} stroke="#8a6a58" strokeWidth="2" /><ellipse cx={x} cy={y - 14} rx="6" ry="7" fill="#ffc9a8" stroke={t.trim} strokeWidth="1.3" /><path d={`M${x - 5} ${y - 21}h10`} stroke={t.trim} strokeWidth="2" /></g>;
  return <g stroke="#fff6e6" strokeWidth="1"><rect x={x - 8} y={y - 6} width="16" height="6" rx="1" fill="#a9708f" /><rect x={x - 7} y={y - 12} width="14" height="6" rx="1" fill="#7fa7c9" /><rect x={x - 6} y={y - 17} width="13" height="5" rx="1" fill="#e2a14f" /></g>;
}

function detailSpot(slot, i, count) {
  const [x, base, w] = slot;
  const perRow = Math.max(3, Math.floor(w / 15));
  const row = Math.floor(i / perRow);
  const inRow = Math.min(perRow, count - row * perRow);
  return [x - (inRow - 1) * 7.5 + (i % perRow) * 15 + (row % 2) * 4, base + 9 + (row % 4) * 8];
}

function Sparkle({ x, y }) {
  return <g className="sparkle" transform={`translate(${x} ${y})`}>
    {[0, 60, 120, 180, 240, 300].map(a => <g key={a} transform={`rotate(${a})`}><path className="spark" d="M0 -16l3 -8 -3 -8 -3 8z" /></g>)}
  </g>;
}

function Building({ subject, t, slot, index, done, total, fresh, onSelect, selected }) {
  const [x, base, w, h, kind] = slot;
  const { courses, rest } = planPart(total);
  const built = Math.min(done, courses);
  const wallH = (h * built) / courses;
  const spots = windowSpots(slot);
  const after = Math.max(0, Math.min(done - courses, rest));
  const windows = total > 0 && done >= total ? spots.length : Math.min(after, spots.length);
  const details = Math.max(0, after - spots.length);
  const detailTotal = Math.max(0, rest - spots.length);
  const complete = total > 0 && done >= total;
  const roof = roofShape(subject, slot);
  const color = t.walls[kind === "main" ? 0 : kind === "court" || kind === "porch" ? 2 : 1];
  const isFresh = step => fresh && done === step;
  const rounded = subject === "BIOLOGY" || subject === "CHEMISTRY";
  const l = x - w / 2;
  let spark = null;

  if (fresh && done > 0) {
    if (complete) spark = [x, roof.top];
    else if (done <= courses) spark = [x, base - wallH];
    else if (after <= spots.length) spark = [spots[after - 1][0], spots[after - 1][1] + 13];
    else spark = detailSpot(slot, details - 1, detailTotal);
  }

  return <g className={`building ${selected ? "selected" : ""}`} onClick={onSelect ? () => onSelect(index) : undefined}>
    {!complete && <g className="blueprint">
      <rect x={l} y={base - h} width={w} height={h} rx={rounded ? 8 : 2} />
      <path d={roof.body} />
    </g>}
    {built > 0 && <g>
      <rect className={fresh && done <= courses ? "rise" : ""} x={l} y={base - wallH} width={w} height={wallH} rx={rounded ? Math.min(8, wallH / 2) : 2} fill={color} stroke={t.trim} strokeWidth="2.5" />
      <rect x={x + w * 0.26} y={base - wallH + 1.5} width={w * 0.22} height={Math.max(0, wallH - 3)} fill={t.trim} opacity=".1" />
      {Array.from({ length: built - 1 }, (_, i) => <path key={i} d={`M${l + 5} ${base - (h / courses) * (i + 1)}h${w - 10}`} stroke={t.trim} strokeWidth="1" opacity=".22" />)}
      <rect x={l - 4} y={base - 6} width={w + 8} height="8" rx="2" fill={t.trim} />
      {built >= courses && (kind === "main" || kind === "porch") && <g className={isFresh(courses) ? "pop" : ""}>
        <path d={`M${x - 17} ${base}v-32a17 17 0 0 1 34 0v32z`} fill={t.trim} /><circle cx={x + 8} cy={base - 20} r="2.8" fill={t.lit} />
      </g>}
    </g>}
    {done > 0 && done < courses && <g className="scaffold">
      <path d={`M${l - 9} ${base}V${base - wallH - 22}M${l + w + 9} ${base}V${base - wallH - 22}M${l - 9} ${base - wallH - 12}H${l + w + 9}M${l - 9} ${base - wallH - 12}L${l + 14} ${base - wallH}M${l + w + 9} ${base - wallH - 12}L${l + w - 14} ${base - wallH}`} />
    </g>}
    {spots.slice(0, windows).map(([wx, wy], i) => <g key={i} className={isFresh(courses + i + 1) ? "light-up" : ""}><Window subject={subject} t={t} x={wx} y={wy} /></g>)}
    {complete && <g className={fresh ? "drop" : ""}>
      <path d={roof.body} fill={kind === "court" || kind === "wing" ? t.roof2 : t.roof} stroke={t.trim} strokeWidth="2.5" strokeLinejoin="round" opacity={subject === "BIOLOGY" || subject === "PHYSICS" ? 0.94 : 1} />
      <path d={roof.line} fill="none" stroke="#fff" strokeWidth="2.5" opacity=".75" />
      <rect x={l - 6} y={base - h - 3} width={w + 12} height="7" rx="3" fill={t.trim} />
      <Finial subject={subject} t={t} x={x} y={roof.top} />
      {subject === "BIOLOGY" && <path d={`M${l + 5} ${base}q-10 -${h * 0.3} 4 -${h * 0.5}t-2 -${h * 0.45}`} fill="none" stroke="#6f9e63" strokeWidth="3" strokeDasharray="1 7" strokeLinecap="round" />}
      {subject === "ENGLISH" && kind === "main" && <path d={`M${x - 48} ${base - 52}h96M${x - 48} ${base - 66}h96M${x - 44} ${base - 66}v14M${x - 26} ${base - 66}v14M${x + 26} ${base - 66}v14M${x + 44} ${base - 66}v14`} stroke={t.trim} strokeWidth="3" />}
    </g>}
    {Array.from({ length: details }, (_, i) => {
      const [dx, dy] = detailSpot(slot, i, detailTotal);
      return <g key={i} className={isFresh(courses + spots.length + i + 1) ? "pop" : ""}><Detail subject={subject} t={t} i={i + index} x={dx} y={dy} /></g>;
    })}
    {complete && kind === "main" && <g className={fresh ? "drop" : ""}><Landmark subject={subject} t={t} slot={slot} /></g>}
    {spark && <Sparkle key={done} x={spark[0]} y={spark[1]} />}
  </g>;
}

function Scenery({ subject, t, id }) {
  return <g>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.sky[0]} /><stop offset="1" stopColor={t.sky[1]} /></linearGradient></defs>
    <rect x="-600" y="-600" width="2200" height="1400" fill={`url(#${id})`} />
    {subject === "PHYSICS" ? <g fill="#fff"><circle cx="880" cy="90" r="34" fill="#fff6c4" /><circle cx="866" cy="80" r="30" fill={t.sky[0]} />{[[90, 70], [190, 150], [300, 60], [690, 55], [760, 190], [940, 200], [50, 230], [620, 130]].map(([a, b]) => <path key={a} d={`M${a} ${b - 8}l2.5 5.5 5.5 2.5 -5.5 2.5 -2.5 5.5 -2.5 -5.5 -5.5 -2.5 5.5 -2.5z`} />)}</g>
      : <circle cx="880" cy="90" r="36" fill="#ffe59a" />}
    <g fill="#fff" opacity=".85">{[[120, 110, 1], [740, 130, 0.8], [330, 70, 0.6]].map(([a, b, s]) => <path key={a} transform={`translate(${a} ${b}) scale(${s})`} d="M0 20a22 22 0 0 1 24 -22a30 30 0 0 1 54 -2a24 24 0 0 1 30 24z" />)}</g>
    <path d="M-600 420H-200Q80 320 330 400T760 380T1200 400H1600V800H-600z" fill={t.ground} opacity=".6" />
    <path d="M-600 432H-200Q250 405 500 428T1200 425H1600V900H-600z" fill={t.ground} />
    <path d="M470 440Q500 500 440 700H600Q520 500 530 440z" fill={t.path} />
  </g>;
}

/* floors: [{ done, total }] sesuai urutan floor di kurikulum */
export default function Mansion({ subject, t, floors, id, fresh, focus, selected, onSelect, label }) {
  const parts = floors.map((f, i) => ({ ...f, i, slot: slotFor(subject, i) }));
  // bangunan belakang digambar dulu
  const order = [...parts].sort((a, b) => a.slot[1] - b.slot[1] || b.slot[3] - a.slot[3]);
  const left = Math.min(...parts.map(p => p.slot[0] - p.slot[2] / 2)) - 30;
  const right = Math.max(...parts.map(p => p.slot[0] + p.slot[2] / 2)) + 30;
  const half = Math.max(500 - left, right - 500);
  const top = Math.min(...parts.map(p => p.slot[1] - p.slot[3])) - 120;
  let box = `${500 - half} ${top} ${half * 2} ${620 - top}`;
  if (focus != null && parts[focus]) {
    const [x, base, w, h] = parts[focus].slot;
    const height = h + 140, width = Math.max(w + 70, height * 1.5);
    box = `${x - width / 2} ${base - h - 90} ${width} ${height}`;
  }
  const all = floors.length > 0 && floors.every(f => f.total > 0 && f.done >= f.total);

  return <svg className="mansion" viewBox={box} preserveAspectRatio="xMidYMax meet" role="img" aria-label={label}>
    <Scenery subject={subject} t={t} id={`sky-${id}`} />
    {all && <path d="M80 330A420 300 0 0 1 920 330" fill="none" stroke="#ffd86b" strokeWidth="10" opacity=".7" />}
    {order.map(p => <Building key={p.i} subject={subject} t={t} slot={p.slot} index={p.i} done={p.done} total={p.total}
      fresh={fresh?.floor === p.i ? fresh.n : 0} selected={selected === p.i} onSelect={onSelect} />)}
  </svg>;
}
