import { dayKey } from "./focus.js";

export const duration = s => {
  const m = Math.floor(s / 60);
  return m < 60 ? `${m} mnt` : `${Math.floor(m / 60)} j ${m % 60} mnt`;
};
const total = day => Object.values(day || {}).reduce((a, b) => a + b, 0);
const ago = n => { const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() - n); return d; };

export default function Insights({ log, houses }) {
  const week = [6, 5, 4, 3, 2, 1, 0].map(n => { const d = ago(n); return { d, key: dayKey(d), s: total(log[dayKey(d)]) }; });
  const max = Math.max(60, ...week.map(x => x.s));
  const sum = week.reduce((a, x) => a + x.s, 0);
  let streak = 0;
  for (let n = week[6].s >= 60 ? 0 : 1; total(log[dayKey(ago(n))]) >= 60; n++) streak++;
  const per = {};
  week.forEach(x => Object.entries(log[x.key] || {}).forEach(([k, v]) => { per[k] = (per[k] || 0) + v; }));
  const names = Object.fromEntries(houses.map(h => [h.id, h.name]));
  const rows = Object.entries(per).filter(([, v]) => v >= 60).sort((a, b) => b[1] - a[1]);

  return <section className="panel insights">
    <h2>insights</h2>
    <div className="stats">
      <div><span>hari ini</span><strong>{duration(week[6].s)}</strong></div>
      <div><span>7 hari</span><strong>{duration(sum)}</strong></div>
      <div><span>berturut-turut</span><strong>{streak} hari</strong></div>
    </div>
    <h3>fokus per hari</h3>
    <ol className="bars">{week.map(x => <li key={x.key} aria-label={`${x.d.toLocaleDateString("id-ID", { weekday: "long" })}: ${duration(x.s)}`}>
      <small>{x.s >= 60 ? Math.floor(x.s / 60) : ""}</small>
      <span><i style={{ height: `${x.s / max * 100}%` }} /></span>
      <b>{x.d.toLocaleDateString("id-ID", { weekday: "short" })}</b>
    </li>)}</ol>
    <p className="hint">angka di atas batang dalam menit.</p>
    <h3>per rumah, 7 hari terakhir</h3>
    {rows.length ? <ul className="rows">{rows.map(([k, v]) => <li key={k}><span>{names[k] || (k === "GENERAL" ? "umum" : "rumah terhapus")}</span><b>{duration(v)}</b></li>)}</ul>
      : <p className="hint">belum ada catatan. mulai satu sesi di tab focus.</p>}
  </section>;
}
