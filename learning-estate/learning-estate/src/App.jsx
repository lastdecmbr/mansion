import { useEffect, useRef, useState } from "react";
import "./App.css";
import { CURRICULA } from "./data/curricula.js";
import { THEMES } from "./estate/themes.js";
import Mansion from "./estate/Mansion.jsx";
import HouseEditor from "./estate/HouseEditor.jsx";
import Landing from "./estate/Landing.jsx";
import FocusView, { clock } from "./estate/FocusView.jsx";
import Insights from "./estate/Insights.jsx";
import { useFocus } from "./estate/focus.js";
import { CUSTOM_KEY, readCustom, buildCourse } from "./estate/courses.js";

const STORAGE_KEY = "the-learning-estate-progress-v1";

const subjectNames = {
  MATHEMATICS: "Mathematics",
  PHYSICS: "Physics",
  CHEMISTRY: "Chemistry",
  BIOLOGY: "Biology",
  ENGLISH: "English",
};

const INTRO_KEY = "the-learning-estate-intro-seen";
const getTopicId = (subject, floor, topic) => `${subject}-${floor.number}-${topic.number}`;

/* Data rusak disalin ke cadangan dulu, supaya tidak tertimpa data kosong. */
function readProgress() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return {};
    const value = JSON.parse(raw);
    if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("bentuk data tidak sesuai");
    return value;
  } catch (error) {
    console.warn("Progress tidak terbaca, disalin ke cadangan.", error);
    try { if (raw !== null) localStorage.setItem(`${STORAGE_KEY}-backup-${Date.now()}`, raw); } catch { /* penyimpanan penuh */ }
    return {};
  }
}

export default function App() {
  const [progress, setProgress] = useState(readProgress);
  const [activeSubject, setActiveSubject] = useState("MATHEMATICS");
  const [expandedFloor, setExpandedFloor] = useState("MATHEMATICS-1");
  const [query, setQuery] = useState("");
  const [view, setView] = useState("estate");
  const [preview, setPreview] = useState(false);
  const [fresh, setFresh] = useState(null);
  const [notice, setNotice] = useState(null);
  const studyRef = useRef(null);
  const [custom, setCustom] = useState(readCustom);
  const [editor, setEditor] = useState(null);
  const [tab, setTab] = useState("estate");
  const focus = useFocus();
  // pengguna lama (sudah punya progress) langsung masuk
  const [landing, setLanding] = useState(() => !localStorage.getItem(INTRO_KEY) && !localStorage.getItem(STORAGE_KEY)?.includes("true"));

  useEffect(() => {
    try { localStorage.setItem(CUSTOM_KEY, JSON.stringify(custom)); }
    catch (error) { console.warn("Gagal menyimpan rumah", error); }
  }, [custom]);

  const courses = [...CURRICULA, ...custom];
  const themeOf = c => (c.style ? { ...THEMES[c.style], name: `${c.name} house`, art: c.style } : { ...THEMES[c.subject], art: c.subject });
  const nameOf = c => c.name || subjectNames[c.subject];

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }
    catch (error) { console.warn("Gagal menyimpan progress", error); }
  }, [progress]);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => setNotice(null), notice.big ? 4200 : 2200);
    return () => clearTimeout(timer);
  }, [notice]);
  useEffect(() => {
    if (!fresh) return;
    const timer = setTimeout(() => setFresh(null), 1600);
    return () => clearTimeout(timer);
  }, [fresh]);

  const isDone = (subject, floor, topic) => !!progress[getTopicId(subject, floor, topic)];
  const floorStats = (subject, floor) => {
    const done = floor.topics.filter(t => isDone(subject, floor, t)).length;
    return { done, total: floor.topics.length, percent: floor.topics.length ? Math.round(done / floor.topics.length * 100) : 0 };
  };
  const floorsOf = subject => courses.find(c => c.subject === subject).floors.map(f => floorStats(subject, f));
  const sum = list => {
    const done = list.reduce((a, f) => a + f.done, 0), total = list.reduce((a, f) => a + f.total, 0);
    return { done, total, percent: total ? Math.round(done / total * 100) : 0 };
  };

  const stats = Object.fromEntries(courses.map(c => [c.subject, floorsOf(c.subject)]));
  const overall = sum(Object.values(stats).flat());
  const current = courses.find(c => c.subject === activeSubject) || CURRICULA[0];
  const theme = themeOf(current);
  const currentFloors = stats[activeSubject];
  const currentStats = sum(currentFloors);
  const openIndex = current.floors.findIndex(f => expandedFloor === `${activeSubject}-${f.number}`);
  const completeParts = currentFloors.filter(f => f.done === f.total).length;

  const stage = overall.percent === 100 ? "fully restored" :
    overall.percent >= 75 ? "in full bloom" :
    overall.percent >= 40 ? "taking shape" :
    overall.percent >= 10 ? "waking up" : "waiting to be explored";

  function toggleTopic(subject, floor, topic) {
    const id = getTopicId(subject, floor, topic);
    const checking = !progress[id];
    setProgress(prev => ({ ...prev, [id]: !prev[id] }));
    setPreview(false);
    if (!checking) { setFresh(null); setNotice(null); return; }

    const floors = stats[subject];
    const course = courses.find(c => c.subject === subject);
    const t = themeOf(course);
    const index = course.floors.indexOf(floor);
    const n = floors[index].done + 1;
    setFresh({ floor: index, n });

    const before = sum(floors), after = before.done + 1;
    const crossed = [100, 75, 50, 25].find(m => before.done / before.total * 100 < m && after / before.total * 100 >= m);
    const part = t.parts[index];
    if (crossed === 100) setNotice({ big: true, title: "your mansion is complete!", text: `${t.name} stands finished.` });
    else if (n === floor.topics.length) setNotice({ big: true, title: `${part} is finished`, text: crossed ? `the roof is on, and ${nameOf(course)} reached ${crossed}%.` : "the roof is on. on to the next one." });
    else if (crossed) setNotice({ big: true, title: `${crossed}% of ${t.name}`, text: "a new milestone for your estate." });
    else setNotice({ title: `+1 piece for ${part}`, text: `${n} of ${floor.topics.length}` });
  }

  function enter() {
    try { localStorage.setItem(INTRO_KEY, "1"); } catch { /* penyimpanan penuh */ }
    setLanding(false); window.scrollTo(0, 0);
  }
  function saveHouse(form) {
    const course = buildCourse(editor.course, form);
    setCustom(list => (editor.course ? list.map(c => c.subject === course.subject ? course : c) : [...list, course]));
    setActiveSubject(course.subject); setExpandedFloor(`${course.subject}-${course.floors[0].number}`);
    setQuery(""); setFresh(null); setPreview(false); setView("estate"); setEditor(null);
    setNotice({ title: editor.course ? "house updated" : "your new house is ready", text: "check off a topic to start building." });
    requestAnimationFrame(() => studyRef.current?.scrollIntoView());
  }
  function deleteHouse() {
    setCustom(list => list.filter(c => c.subject !== editor.course.subject));
    setActiveSubject("MATHEMATICS"); setExpandedFloor("MATHEMATICS-1"); setEditor(null);
  }

  function chooseSubject(subject) {
    setActiveSubject(subject);
    setExpandedFloor(`${subject}-${courses.find(c => c.subject === subject).floors[0].number}`);
    setQuery(""); setFresh(null); setPreview(false); setView("estate");
    studyRef.current?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }

  const filteredFloors = current.floors.map((floor, index) => ({
    ...floor,
    index,
    topics: floor.topics.filter(topic => `${topic.title} ${topic.subtopics.join(" ")}`.toLowerCase().includes(query.toLowerCase())),
    source: floor,
  })).filter(floor => floor.topics.length);

  const shownFloors = preview ? currentFloors.map(f => ({ ...f, done: f.total })) : currentFloors;
  if (landing) return <Landing onStart={enter} onCreate={() => { enter(); setEditor({}); }} />;

  const houses = courses.map(c => ({ id: c.subject, name: nameOf(c) }));
  const openTab = next => { setTab(next); window.scrollTo(0, 0); };
  const themeVars = { "--accent": theme.accent, "--soft": theme.soft, "--sky": theme.sky[0], "--cream": theme.sky[1] };

  return (
    <main className="estate" style={themeVars}>
      <header className="topbar">
        <a className="wordmark" href="#" title="back to the welcome page" onClick={e => { e.preventDefault(); setLanding(true); window.scrollTo(0, 0); }}>🏡 THE LEARNING ESTATE</a>
        <span className="top-note">a personal archive of becoming</span>
      </header>

      {tab === "focus" && <FocusView focus={focus} houses={houses} />}
      {tab === "insights" && <Insights log={focus.live} houses={houses} />}

      {tab === "estate" && <>
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR KNOWLEDGE, YOUR ESTATE</p>
          <h1>{courses.length === 5 ? "five" : courses.length} houses. <em>one curious mind.</em></h1>
          <p className="hero-description">a place to build knowledge slowly, one room at a time.</p>
        </div>
        <div className="overall-panel">
          <div className="overall-heading">
            <div><span className="eyebrow">THE WHOLE ESTATE</span><h2>your progress</h2></div>
            <div className="overall-number">{overall.percent}<small>%</small></div>
          </div>
          <div className="progress-track"><i style={{ width: `${overall.percent}%` }} /></div>
          <div className="progress-meta"><span>{overall.done} of {overall.total} topics completed</span><span>{stage}</span></div>
        </div>
      </section>

      <section>
        <div className="section-heading"><div><span className="eyebrow">CHOOSE YOUR DESTINATION</span><h2>your houses</h2></div><button className="secondary" onClick={() => setEditor({})}>＋ new house</button></div>
        <div className="house-grid">
          {courses.map(c => {
            const t = themeOf(c);
            const s = sum(stats[c.subject]);
            return (
              <button key={c.subject} aria-pressed={activeSubject === c.subject} className={`house-card ${activeSubject === c.subject ? "selected" : ""}`}
                style={{ "--accent": t.accent, "--soft": t.soft }} onClick={() => chooseSubject(c.subject)}>
                <span className="house-art"><Mansion subject={t.art} t={t} floors={stats[c.subject]} id={`card-${c.subject}`} label={`${t.name}, ${s.percent}% built`} /></span>
                <span className="house-info">
                  <span className="house-style">{t.icon} {t.style}</span>
                  <strong>{nameOf(c)}</strong>
                  <span className="house-subtitle">{t.name}</span>
                  <span className="mini-track"><i style={{ width: `${s.percent}%` }} /></span>
                  <span className="house-meta">{s.done}/{s.total} topics <b>{s.percent}%</b></span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      <section className="study-section" ref={studyRef}>
        <div className="study-header">
          <div>
            <span className="eyebrow">NOW EXPLORING · {theme.style.toUpperCase()}</span>
            <h2>{nameOf(current)}</h2>
            <p>{theme.name}: {theme.subtitle}</p>
            {current.style && <button className="secondary" onClick={() => setEditor({ course: current })}>✎ edit house</button>}
          </div>
          <div className="subject-progress"><strong>{currentStats.percent}%</strong><span>{currentStats.done} / {currentStats.total} topics</span></div>
        </div>

        <div className="study-body">
          <div className="site">
            <div className="site-frame">
              <Mansion subject={theme.art} t={theme} floors={shownFloors} id="main" fresh={preview ? null : fresh}
                focus={view === "part" && openIndex >= 0 ? openIndex : null} selected={openIndex}
                onSelect={i => { setExpandedFloor(`${activeSubject}-${current.floors[i].number}`); setQuery(""); }}
                label={`${theme.name}: ${completeParts} of ${currentFloors.length} buildings finished`} />
              {preview && <span className="preview-flag">preview: finished mansion</span>}
              {notice && <div className={`notice ${notice.big ? "big" : ""}`} role="status"><b>{notice.big && "✨ "}{notice.title}</b><span>{notice.text}</span></div>}
            </div>
            <div className="site-bar">
              <span>{completeParts} of {currentFloors.length} buildings finished</span>
              <div>
                <button aria-pressed={view === "part"} disabled={openIndex < 0} onClick={() => setView(v => v === "part" ? "estate" : "part")}>{view === "part" ? "see whole estate" : "zoom to building"}</button>
                <button aria-pressed={preview} onClick={() => { setPreview(v => !v); setView("estate"); setNotice(null); }}>{preview ? "back to my progress" : "peek finished"}</button>
              </div>
            </div>
          </div>

          <div className="curriculum">
            <div className="floor-toolbar">
              <div><span className="eyebrow">THE FLOOR DIRECTORY</span><h3>explore the curriculum</h3></div>
              <input aria-label="Search topics" value={query} onChange={e => setQuery(e.target.value)} placeholder="find a topic..." />
            </div>
            <div className="floor-list">
              {filteredFloors.map(floor => {
                const s = currentFloors[floor.index];
                const key = `${activeSubject}-${floor.number}`;
                const open = expandedFloor === key || !!query;
                return (
                  <article className={`floor-card ${open ? "open" : ""} ${s.done === s.total ? "complete" : ""}`} key={key}>
                    <button className="floor-toggle" aria-expanded={open} onClick={() => setExpandedFloor(open && !query ? "" : key)}>
                      <span className="floor-index">{s.done === s.total ? "✓" : String(floor.number).padStart(2, "0")}</span>
                      <span className="floor-name"><strong>{floor.name}</strong><small>builds {theme.parts[floor.index]} · {s.done}/{s.total}</small></span>
                      <span className="floor-status"><span>{s.percent}%</span><i className="chevron">{open ? "−" : "+"}</i></span>
                    </button>
                    <div className="floor-progress"><i style={{ width: `${s.percent}%` }} /></div>
                    {open && <div className="topic-list">
                      {floor.topics.map(topic => {
                        const checked = isDone(activeSubject, floor, topic);
                        return (
                          <label className={`topic-row ${checked ? "done" : ""}`} key={topic.number}>
                            <input type="checkbox" checked={checked} onChange={() => toggleTopic(activeSubject, floor.source, topic)} />
                            <span className="custom-check">{checked ? "✓" : ""}</span>
                            <span className="topic-copy">
                              <span className="topic-title">{topic.title}</span>
                              {topic.subtopics?.length > 0 && <small>{topic.subtopics.join(" · ")}</small>}
                            </span>
                            <span className="topic-number">{String(topic.number).padStart(2, "0")}</span>
                          </label>
                        );
                      })}
                    </div>}
                  </article>
                );
              })}
              {filteredFloors.length === 0 && <p className="empty-state">no topic found in this house.</p>}
            </div>
          </div>
        </div>
      </section>

      </>}

      <nav className="tabs" aria-label="Menu">
        {[["estate", "🏡", "estate"], ["focus", "⏱️", focus.running ? clock(focus.left) : "focus"], ["insights", "📊", "insights"]].map(([key, icon, label]) =>
          <button key={key} aria-current={tab === key ? "page" : undefined} onClick={() => openTab(key)}><span aria-hidden="true">{icon}</span>{label}</button>)}
      </nav>

      {editor && <HouseEditor course={editor.course} onSave={saveHouse} onDelete={deleteHouse} onClose={() => setEditor(null)} />}

      <footer className="footer">
        <span>THE LEARNING ESTATE</span><span>built one topic at a time · your progress is saved on this device</span>
      </footer>
    </main>
  );
}
