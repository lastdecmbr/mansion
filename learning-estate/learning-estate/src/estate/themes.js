export const THEMES = {
  MATHEMATICS: {
    name: "the geometry manor", subtitle: "a study in patterns & infinity", icon: "✦", style: "modern geometry",
    sky: ["#bfe3ff", "#fff6e3"], ground: "#cfe4a8", path: "#f4e6c4", accent: "#4a6fb0", soft: "#e3eefc",
    walls: ["#fffaf0", "#dceafd", "#fff0b8"], trim: "#6b8fcf", roof: "#f4c75a", roof2: "#8fb0e8", glass: "#bfe0ff", lit: "#ffe59a",
    parts: ["the grand cube", "west prism wing", "east prism wing", "compass court", "abacus court", "golden-ratio tower", "symmetry tower", "axiom gate", "polygon pavilion", "vector pavilion", "infinity west", "infinity east", "set pavilion", "proof pavilion", "the apex spire"],
  },
  PHYSICS: {
    name: "the observatory", subtitle: "where the universe makes sense", icon: "☾", style: "celestial glasshouse",
    sky: ["#d5ccf7", "#fde9ee"], ground: "#c3ddc0", path: "#ebe4f4", accent: "#6552b5", soft: "#ece8fc",
    walls: ["#f7f5ff", "#e2dcfa", "#dcefff"], trim: "#8774cf", roof: "#a99be8", roof2: "#8fd0e8", glass: "#c4ecfb", lit: "#fff1a8",
    parts: ["the great dome", "west telescope", "east telescope", "prism lab", "wave lab", "orbit tower", "comet tower", "gravity gate", "optics house", "quantum house", "nebula west", "nebula east", "field pavilion", "energy pavilion", "the star mast"],
  },
  CHEMISTRY: {
    name: "the alchemist's house", subtitle: "matter, transformation & wonder", icon: "⚗", style: "coloured glass",
    sky: ["#c4efe6", "#fff0e6"], ground: "#d3e5ad", path: "#f8e3d0", accent: "#b4546c", soft: "#fde8ee",
    walls: ["#fff4ea", "#ffe1d6", "#def4ea"], trim: "#d98a78", roof: "#f29c9c", roof2: "#74c9b8", glass: "#c9f0e6", lit: "#ffd9a0",
    parts: ["the alembic hall", "beaker wing", "flask wing", "crucible court", "vial court", "distillery tower", "catalyst tower", "elixir porch", "crystal room", "pigment room", "reaction west", "reaction east", "mortar shed", "titration shed", "the great retort"],
  },
  BIOLOGY: {
    name: "the living conservatory", subtitle: "a quiet archive of life", icon: "❧", style: "botanical greenhouse",
    sky: ["#c9ecf5", "#f8f6dc"], ground: "#b9da8e", path: "#efe2bc", accent: "#4c7d48", soft: "#e8f3da",
    walls: ["#f6fbee", "#e2f1d4", "#fbf0d8"], trim: "#6f9e63", roof: "#a9dcc4", roof2: "#8cc47c", glass: "#d2f1e2", lit: "#fff0a6",
    parts: ["the palm house", "fern wing", "orchid wing", "lily court", "moss court", "canopy tower", "vine tower", "garden gate", "seed house", "butterfly house", "meadow west", "meadow east", "root shed", "pollen shed", "the tree lookout"],
  },
  ENGLISH: {
    name: "the old library", subtitle: "language, thought & expression", icon: "❦", style: "romantic library",
    sky: ["#ffd9cc", "#fff4dd"], ground: "#cbdc9f", path: "#f3dcc4", accent: "#a14c68", soft: "#fbe7ec",
    walls: ["#fbdccb", "#f6cfd4", "#fff0d2"], trim: "#b56b72", roof: "#a9708f", roof2: "#d98c80", glass: "#ffe3b0", lit: "#ffd36e",
    parts: ["the reading hall", "poetry wing", "novel wing", "letter court", "grammar court", "story tower", "sonnet tower", "library porch", "ink room", "essay room", "drama west", "fable east", "quill nook", "bookbindery", "the lantern tower"],
  },
  HISTORY: {
    name: "the classic manor", subtitle: "stories carved in warm stone", icon: "♜", style: "european classic",
    sky: ["#f6dfc0", "#fff6e6"], ground: "#c9d79a", path: "#eeddbb", accent: "#93602f", soft: "#f8ead2",
    walls: ["#f8e9cc", "#efd9b0", "#f3e2c4"], trim: "#a87d52", roof: "#c97d5d", roof2: "#8d9fb0", glass: "#d5e6ee", lit: "#ffdf8a",
  },
  TECH: {
    name: "the pixel loft", subtitle: "ideas compiled into rooms", icon: "⌘", style: "digital studio",
    sky: ["#c5e4ff", "#efeaff"], ground: "#bfe0cf", path: "#e4e9f5", accent: "#2f6f8f", soft: "#dff0f7",
    walls: ["#f4fbff", "#d8ecf8", "#e9e4fb"], trim: "#4f8aa8", roof: "#7cc6c0", roof2: "#b3a3ee", glass: "#cdeefd", lit: "#c9ffd9",
  },
  SAKURA: {
    name: "the sakura house", subtitle: "a quiet garden for new tongues", icon: "✿", style: "blossom pavilion",
    sky: ["#ffd8e4", "#fff3e8"], ground: "#c6dda2", path: "#f4e3d3", accent: "#b04a6f", soft: "#fde5ee",
    walls: ["#fffaf4", "#fde8e4", "#fff1dc"], trim: "#a86a5f", roof: "#e58aa6", roof2: "#7fa8a0", glass: "#fdeccf", lit: "#ffe0a0",
  },
};
// nama bangunan untuk rumah buatan sendiri
const PARTS = ["the main hall", "west wing", "east wing", "west court", "east court", "west tower", "east tower", "the front porch", "garden room", "tea room", "far west wing", "far east wing", "west cottage", "east cottage", "the high spire"];
for (const t of Object.values(THEMES)) t.parts ||= PARTS;
