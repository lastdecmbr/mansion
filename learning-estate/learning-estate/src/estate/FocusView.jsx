import { MINUTES } from "./focus.js";

export const clock = ms => { const s = Math.ceil(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
const PHASES = { focus: "fokus", short: "istirahat", long: "istirahat panjang" };

export default function FocusView({ focus, houses }) {
  const { timer, left, running } = focus;
  const done = 1 - left / (timer.minutes[timer.phase] * 60000);
  return <section className="panel focus-view">
    <h2>focus timer</h2>
    <div className="segmented">{Object.entries(PHASES).map(([key, label]) =>
      <button key={key} aria-pressed={timer.phase === key} onClick={() => key !== timer.phase && focus.reset(key)}>{label}</button>)}</div>
    <div className="dial" style={{ "--done": `${done * 360}deg` }}><div><strong role="timer">{clock(left)}</strong><span>sesi fokus selesai: {timer.rounds}</span></div></div>
    <div className="timer-actions">
      <button className="primary" onClick={running ? focus.pause : focus.start}>{running ? "jeda" : "mulai"}</button>
      <button className="secondary" onClick={() => focus.reset()}>ulang</button>
    </div>
    <label>belajar untuk
      <select value={timer.subject} onChange={e => focus.setSubject(e.target.value)}>
        <option value="GENERAL">umum</option>
        {houses.map(h => <option key={h.id} value={h.id}>{h.name}</option>)}
      </select>
    </label>
    <label>lama fokus
      <select value={timer.minutes.focus} disabled={running} onChange={e => focus.reset("focus", { ...MINUTES, focus: +e.target.value })}>
        {[15, 25, 45, 50].map(m => <option key={m} value={m}>{m} menit</option>)}
      </select>
    </label>
    <p className="hint">biarkan app terbuka supaya alarmnya berbunyi.</p>
  </section>;
}
