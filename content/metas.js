// Meta-themes: a family of themes. Each lists the ids of its sub-themes
// (the `window.THEMES` keys). A meta with a single sub-theme opens it directly.
// A theme absent from every meta falls into "Autres" automatically.
window.METAS = [
  { id: "sport", name: "Sports et loisirs", emoji: "🏅", color: "#1d3f8f", themes: ["psg", "escrime", "chevaux", "formule1", "marine", "photographie"] },
  { id: "musique", name: "Musique et scène", emoji: "🎵", color: "#d63a95", themes: ["kpop", "piano", "metal", "rap-francais", "cirque"] },
  { id: "ecrans", name: "Jeux et écrans", emoji: "🖥️", color: "#6d45e8", themes: ["echecs", "esport", "minecraft", "jeuxvideo", "youtube", "series", "reseaux-sociaux", "twitch", "ia"] },
  { id: "sagas", name: "Fictions et mythes", emoji: "🪄", color: "#8a3ffc", themes: ["starwars", "harrypotter", "kpopdemonhunters", "mousquetaires", "julesverne", "lafontaine", "odyssee", "mythologie-grecque", "pirates"] },
  { id: "histoire", name: "Histoire et lieux", emoji: "🏰", color: "#7a4b2a", themes: ["revolution", "moyenage", "resistance", "cherbourg", "montpellier", "metro"] },
  { id: "comprendre", name: "Sciences et nature", emoji: "🔬", color: "#0f766e", themes: ["volcans", "dinosaures"] },
  { id: "quotidien", name: "Vie quotidienne", emoji: "🍳", color: "#c4561a", themes: ["cuisine", "fetes-hiver", "sneakers"] },
  { id: "arts", name: "Arts visuels", emoji: "✏️", color: "#e8740c", themes: ["manga", "dessin"] }
];
