import { useState } from "react";
import { THEMES } from "./themes.js";
import { MAX_FLOORS, cleanParts, toParts } from "./courses.js";
import Mansion from "./Mansion.jsx";

export const SAMPLE = Array.from({ length: 8 }, () => ({ done: 9, total: 9 }));
const blank = () => ({ name: "", topics: [""] });

export default function HouseEditor({ course, onSave, onDelete, onClose }) {
  const [name, setName] = useState(course?.name || "");
  const [style, setStyle] = useState(course?.style || "SAKURA");
  const [parts, setParts] = useState(() => (course ? toParts(course) : [blank()]));
  const [focus, setFocus] = useState("");
  const [error, setError] = useState("");
  const [armed, setArmed] = useState(false);

  function submit(e) {
    e.preventDefault();
    const floors = cleanParts(parts);
    if (!name.trim()) return setError("isi nama mansion dulu ya.");
    if (!floors.length) return setError("isi minimal satu topik dan satu subtopik.");
    if (floors.some(f => !f.name)) return setError("ada subtopik yang topiknya belum diberi nama.");
    const empty = floors.find(f => !f.topics.length);
    if (empty) return setError(`topik "${empty.name}" belum punya subtopik.`);
    onSave({ name, style, parts });
  }

  const change = (i, next) => setParts(list => list.map((p, k) => (k === i ? { ...p, ...next } : p)));
  function addSub(i, at) {
    const topics = [...parts[i].topics];
    topics.splice(at, 0, "");
    change(i, { topics });
    setFocus(`${i}-${at}`);
  }
  /* Enter di kolom isian tidak boleh langsung menyimpan form */
  const onEnter = fn => e => { if (e.key === "Enter") { e.preventDefault(); fn?.(); } };

  return <div className="overlay">
    <form className="editor" role="dialog" aria-modal="true" aria-label="House editor" onSubmit={submit} onKeyDown={e => e.key === "Escape" && onClose()}>
      <button type="button" className="editor-close" aria-label="Close" onClick={onClose}>×</button>
      <h2>{course ? "edit your house" : "build your own house"}</h2>
      <label>nama mansion<input autoFocus value={name} onKeyDown={onEnter()} onChange={e => setName(e.target.value)} placeholder="contoh: Bahasa Jepang" /></label>
      <span className="label">pilih gaya mansion</span>
      <div className="style-grid">
        {Object.entries(THEMES).map(([key, t]) => <button type="button" key={key} aria-pressed={style === key} style={{ "--accent": t.accent }} onClick={() => setStyle(key)}>
          <Mansion subject={key} t={t} floors={SAMPLE} id={`pick-${key}`} label={t.style} /><span>{t.style}</span>
        </button>)}
      </div>
      <span className="label">materi belajar<small>tiap topik jadi satu bangunan, tiap subtopik jadi satu centang.</small></span>
      {parts.map((part, i) => <fieldset className="part" key={i}>
        <legend>topik {i + 1}</legend>
        <input aria-label={`Nama topik ${i + 1}`} value={part.name} onKeyDown={onEnter()} onChange={e => change(i, { name: e.target.value })} placeholder={i ? "nama topik" : "contoh: Huruf"} />
        <div className="subs">
          {part.topics.map((sub, j) => <div className="sub" key={j}>
            <input aria-label={`Subtopik ${j + 1} dari topik ${i + 1}`} autoFocus={focus === `${i}-${j}`} value={sub} onKeyDown={onEnter(() => addSub(i, j + 1))} onChange={e => change(i, { topics: part.topics.map((t, k) => (k === j ? e.target.value : t)) })} placeholder={i || j ? "subtopik" : "contoh: Hiragana"} />
            {part.topics.length > 1 && <button type="button" aria-label={`Hapus subtopik ${j + 1} dari topik ${i + 1}`} onClick={() => { setFocus(""); change(i, { topics: part.topics.filter((_, k) => k !== j) }); }}>×</button>}
          </div>)}
        </div>
        <div className="part-actions">
          <button type="button" className="add-sub" onClick={() => addSub(i, part.topics.length)}>＋ subtopik</button>
          {parts.length > 1 && <button type="button" className="remove-part" onClick={() => { setFocus(""); setParts(list => list.filter((_, k) => k !== i)); }}>hapus topik</button>}
        </div>
      </fieldset>)}
      {parts.length < MAX_FLOORS && <button type="button" className="secondary add-part" onClick={() => setParts(list => [...list, blank()])}>＋ topik baru</button>}
      {error && <p className="editor-error" role="alert">{error}</p>}
      <button className="primary">{course ? "simpan perubahan" : "mulai membangun"}</button>
      {course && <button type="button" className="danger" onClick={() => (armed ? onDelete() : setArmed(true))}>{armed ? "ketuk lagi untuk menghapus" : "hapus mansion ini"}</button>}
    </form>
  </div>;
}
