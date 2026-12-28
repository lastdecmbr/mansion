import { useEffect, useState } from "react";

export const FOCUS_KEY = "the-learning-estate-focus-v1";
export const TIMER_KEY = "the-learning-estate-timer-v1";
export const MINUTES = { focus: 25, short: 5, long: 15 };

export const dayKey = (date = new Date()) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;

function read(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value && typeof value === "object" && !Array.isArray(value) ? value : fallback;
  } catch { return fallback; }
}
const write = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* penyimpanan penuh */ } };

/* Tambahkan rentang waktu ke catatan harian; dipecah kalau melewati tengah malam. */
export function addSpan(log, subject, from, to) {
  const next = { ...log };
  while (to - from >= 1000) {
    const d = new Date(from);
    const midnight = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1).getTime();
    const end = Math.min(to, midnight), key = dayKey(d);
    next[key] = { ...next[key], [subject]: (next[key]?.[subject] || 0) + Math.round((end - from) / 1000) };
    from = end;
  }
  return next;
}

const fresh = (phase = "focus", minutes = MINUTES, rounds = 0, subject = "GENERAL") =>
  ({ phase, minutes, rounds, subject, left: minutes[phase] * 60000, startedAt: null });

function beep(audio) {
  try {
    [0, .35, .7].forEach(at => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.frequency.value = 880; o.connect(g); g.connect(audio.destination);
      g.gain.setValueAtTime(.2, audio.currentTime + at);
      g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + at + .3);
      o.start(audio.currentTime + at); o.stop(audio.currentTime + at + .3);
    });
  } catch { /* suara tidak tersedia */ }
  navigator.vibrate?.([200, 100, 200]);
}

let audio;
/* Timer dihitung dari jam, jadi tetap akurat walau pindah tab atau refresh. */
export function useFocus() {
  const [timer, setTimer] = useState(() => { const t = read(TIMER_KEY, null); return t?.minutes ? t : fresh(); });
  const [log, setLog] = useState(() => read(FOCUS_KEY, {}));
  const [now, setNow] = useState(Date.now);
  const running = timer.startedAt !== null;
  const left = running ? Math.max(0, timer.startedAt + timer.left - now) : timer.left;

  useEffect(() => write(TIMER_KEY, timer), [timer]);
  useEffect(() => write(FOCUS_KEY, log), [log]);
  useEffect(() => {
    if (!running) return;
    const tick = () => setNow(Date.now());
    const id = setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", tick); };
  }, [running]);

  const record = until => {
    if (running && timer.phase === "focus") setLog(l => addSpan(l, timer.subject, timer.startedAt, until));
  };

  useEffect(() => {
    if (!running || left > 0) return;
    record(timer.startedAt + timer.left);
    const rounds = timer.phase === "focus" ? timer.rounds + 1 : timer.rounds;
    const phase = timer.phase !== "focus" ? "focus" : rounds % 4 === 0 ? "long" : "short";
    setTimer(fresh(phase, timer.minutes, rounds, timer.subject));
    if (audio) beep(audio);
  });

  const stopAt = () => Math.min(Date.now(), timer.startedAt + timer.left);
  return {
    timer, left, running, log,
    /* termasuk sesi yang sedang berjalan */
    live: running && timer.phase === "focus" ? addSpan(log, timer.subject, timer.startedAt, Math.min(now, timer.startedAt + timer.left)) : log,
    start() {
      try { audio ||= new AudioContext(); audio.resume(); } catch { /* tanpa suara */ }
      setNow(Date.now()); setTimer(t => ({ ...t, startedAt: Date.now() }));
    },
    pause() { const until = stopAt(); record(until); setTimer(t => ({ ...t, startedAt: null, left: t.left - (until - t.startedAt) })); },
    reset(phase = timer.phase, minutes = timer.minutes) { if (running) record(stopAt()); setTimer(fresh(phase, minutes, timer.rounds, timer.subject)); },
    setSubject(subject) {
      if (running) record(stopAt());
      setTimer(t => ({ ...t, subject, left: running ? t.left - (stopAt() - t.startedAt) : t.left, startedAt: running ? Date.now() : null }));
    },
  };
}
