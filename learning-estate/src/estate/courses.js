/* Rumah buatan sendiri. Nomor floor & topik tidak pernah dipakai ulang, supaya centang tidak tertukar. */
export const CUSTOM_KEY = "the-learning-estate-custom-v1";
export const MAX_FLOORS = 15;

export function readCustom() {
  let raw = null;
  try {
    raw = localStorage.getItem(CUSTOM_KEY);
    if (raw === null) return [];
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) throw new Error("bentuk data tidak sesuai");
    return value;
  } catch (error) {
    console.warn("Rumah buatan tidak terbaca, disalin ke cadangan.", error);
    try { if (raw !== null) localStorage.setItem(`${CUSTOM_KEY}-backup-${Date.now()}`, raw); } catch { /* penyimpanan penuh */ }
    return [];
  }
}

/* Blok dipisah baris kosong: baris pertama nama bagian, sisanya topik. */
export function parseOutline(text) {
  return text.split(/\n\s*\n/).map(block => block.split("\n").map(l => l.trim()).filter(Boolean))
    .filter(lines => lines.length)
    .map(([name, ...topics]) => ({ name, topics }));
}
export const toOutline = course => course.floors.map(f => [f.name, ...f.topics.map(t => t.title)].join("\n")).join("\n\n");

/* cocokkan berdasarkan nama dulu, lalu posisi (ganti nama tetap menyimpan centang) */
function match(next, old, nameOf, oldNameOf) {
  const used = new Set();
  const found = next.map(n => { const hit = old.find(o => !used.has(o) && oldNameOf(o) === nameOf(n)); if (hit) used.add(hit); return hit; });
  return found.map((hit, i) => {
    if (hit) return hit;
    const same = old[i];
    if (same && !used.has(same) && !next.some(n => nameOf(n) === oldNameOf(same))) { used.add(same); return same; }
    return undefined;
  });
}

export function buildCourse(existing, { name, style, outline }) {
  const parsed = parseOutline(outline);
  let nextFloor = existing?.nextFloor || 1, nextTopic = existing?.nextTopic || 1;
  const oldFloors = match(parsed, existing?.floors || [], f => f.name, f => f.name);
  const floors = parsed.map((floor, i) => {
    const old = oldFloors[i];
    const topics = match(floor.topics, old?.topics || [], t => t, t => t.title);
    return {
      number: old?.number ?? nextFloor++, name: floor.name,
      topics: floor.topics.map((title, j) => ({ number: topics[j]?.number ?? nextTopic++, title, subtopics: [] })),
    };
  });
  return { subject: existing?.subject || `CUSTOM-${Date.now().toString(36)}`, name: name.trim(), style, floors, nextFloor, nextTopic };
}
