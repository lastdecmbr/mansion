import { THEMES } from "./themes.js";
import Mansion from "./Mansion.jsx";
import { SAMPLE } from "./HouseEditor.jsx";

export default function Landing({ onStart, onCreate }) {
  return <main className="landing">
    <section className="landing-hero">
      <p className="eyebrow">THE LEARNING ESTATE</p>
      <h1>build a mansion <em>with what you learn.</em></h1>
      <p>every topic you finish adds a wall, lights a window, or plants a flower.</p>
      <div className="landing-actions">
        <button className="primary" onClick={onStart}>enter your estate</button>
        <button className="secondary" onClick={onCreate}>build your own house</button>
      </div>
      <div className="landing-art"><Mansion subject="ENGLISH" t={THEMES.ENGLISH} floors={SAMPLE} id="landing" label="a finished mansion" /></div>
    </section>
    <ol className="steps">
      {[["1", "choose a house", "pick a subject, or write your own."], ["2", "learn a little", "check off one topic at a time."], ["3", "watch it grow", "rooms, roofs and gardens appear."]].map(([n, title, text]) =>
        <li key={n}><b>{n}</b><strong>{title}</strong><span>{text}</span></li>)}
    </ol>
    <h2>eight ways to build</h2>
    <div className="gallery">
      {Object.entries(THEMES).map(([key, t]) => <figure key={key}>
        <Mansion subject={key} t={t} floors={SAMPLE} id={`gallery-${key}`} label={t.name} />
        <figcaption><strong>{t.name}</strong><span>{t.style}</span></figcaption>
      </figure>)}
    </div>
    <button className="primary" onClick={onStart}>start building</button>
  </main>;
}
