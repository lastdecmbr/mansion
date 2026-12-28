import { useState } from "react";
import { THEMES } from "./themes.js";
import { MAX_FLOORS, parseOutline, toOutline } from "./courses.js";
import Mansion from "./Mansion.jsx";

export const SAMPLE = Array.from({ length: 8 }, () => ({ done: 9, total: 9 }));
const example = "Dasar-dasar\nHuruf dan bunyi\nSalam dan perkenalan\nAngka 1-100\n\nPercakapan\nMemesan makanan\nBertanya arah";

export default function HouseEditor({ course, onSave, onDelete, onClose }) {
  const [name, setName] = useState(course?.name || "");
  const [style, setStyle] = useState(course?.style || "SAKURA");
  const [outline, setOutline] = useState(course ? toOutline(course) : "");
  const [error, setError] = useState("");
  const [armed, setArmed] = useState(false);

  function submit(e) {
    e.preventDefault();
    const floors = parseOutline(outline);
    if (!name.trim()) return setError("beri nama rumahnya dulu ya.");
    if (!floors.length) return setError("tulis minimal satu bagian beserta topiknya.");
    if (floors.length > MAX_FLOORS) return setError(`maksimal ${MAX_FLOORS} bagian per rumah.`);
    const empty = floors.find(f => !f.topics.length);
    if (empty) return setError(`bagian "${empty.name}" belum punya topik.`);
    onSave({ name, style, outline });
  }

  return <div className="overlay">
    <form className="editor" role="dialog" aria-modal="true" aria-label="House editor" onSubmit={submit} onKeyDown={e => e.key === "Escape" && onClose()}>
      <button type="button" className="editor-close" aria-label="Close" onClick={onClose}>×</button>
      <h2>{course ? "edit your house" : "build your own house"}</h2>
      <label>house name<input autoFocus value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Japanese, Cooking, Coding" /></label>
      <span className="label">choose a mansion style</span>
      <div className="style-grid">
        {Object.entries(THEMES).map(([key, t]) => <button type="button" key={key} aria-pressed={style === key} style={{ "--accent": t.accent }} onClick={() => setStyle(key)}>
          <Mansion subject={key} t={t} floors={SAMPLE} id={`pick-${key}`} label={t.style} /><span>{t.style}</span>
        </button>)}
      </div>
      <label>what will you learn?<small>first line = part name, next lines = topics. leave an empty line between parts.</small>
        <textarea rows="9" value={outline} onChange={e => setOutline(e.target.value)} placeholder={example} /></label>
      {error && <p className="editor-error" role="alert">{error}</p>}
      <button className="primary">{course ? "save changes" : "start building"}</button>
      {course && <button type="button" className="danger" onClick={() => (armed ? onDelete() : setArmed(true))}>{armed ? "tap again to delete this house" : "delete this house"}</button>}
    </form>
  </div>;
}
