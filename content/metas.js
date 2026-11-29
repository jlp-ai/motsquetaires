// Meta-themes: a family of themes. Each lists the ids of its sub-themes
// (the `window.THEMES` keys). A meta with a single sub-theme opens it directly.
// A theme absent from every meta falls into "Autres" automatically.
window.METAS = [
  { id: "sport", name: "Sports et loisirs", emoji: "🏅", color: "#1d3f8f", themes: ["psg", "escrime", "chevaux", "formule1", "photographie"] },
  { id: "musique", name: "Musique", emoji: "🎵", color: "#d63a95", themes: ["kpop", "piano", "metal", "rap-francais"] },
  { id: "jeux", name: "Jeux", emoji: "♟️", color: "#4a5568", themes: ["echecs", "esport", "minecraft"] },
  { id: "ecrans", name: "Écrans", emoji: "🖥️", color: "#6d45e8", themes: ["jeuxvideo", "youtube", "series", "reseaux-sociaux", "twitch"] },
  { id: "sagas", name: "Fictions et sagas", emoji: "🪄", color: "#8a3ffc", themes: ["starwars", "harrypotter", "kpopdemonhunters", "mousquetaires", "julesverne"] },
  { id: "lecture", name: "Lecture et dessin", emoji: "✏️", color: "#e8740c", themes: ["manga", "dessin", "lafontaine"] },
  { id: "villes", name: "Villes de France", emoji: "📍", color: "#0b6e8f", themes: ["cherbourg", "montpellier"] },
  { id: "histoire", name: "Histoire", emoji: "🏰", color: "#7a4b2a", themes: ["revolution", "moyenage", "resistance"] },
  { id: "mythologie", name: "Mythologie", emoji: "🏛️", color: "#a15c2b", themes: ["odyssee", "mythologie-grecque"] },
  { id: "cuisine", name: "Cuisine", emoji: "🍳", color: "#c4561a", themes: ["cuisine"] },
  { id: "comprendre", name: "Comprendre le monde", emoji: "🔬", color: "#0f766e", themes: ["volcans", "dinosaures"] },
  { id: "fetes", name: "Fêtes et traditions", emoji: "🎄", color: "#b3261e", themes: ["fetes-hiver"] },
  { id: "transports", name: "Transports", emoji: "🚇", color: "#3b5bdb", themes: ["metro"] },
  { id: "mer", name: "Mer et aventure", emoji: "⛵", color: "#1769aa", themes: ["marine", "pirates"] },
  { id: "arts", name: "Arts vivants", emoji: "🎪", color: "#c2185b", themes: ["cirque"] },
  { id: "style", name: "Mode et style", emoji: "👟", color: "#d9480f", themes: ["sneakers"] },
  { id: "numerique", name: "Numérique", emoji: "🤖", color: "#2a8f62", themes: ["ia"] }
];
