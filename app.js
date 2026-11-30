(function () {
  var LEVELS = [
    { id: "apprenti", name: "Facile", hint: "CM1, CM2, 6e", n: 1 },
    { id: "compagnon", name: "Moyen", hint: "5e, 4e, 3e", n: 2 },
    { id: "maitre", name: "Difficile", hint: "Lycée et adultes", n: 3 },
    { id: "grand-scribe", name: "Expert", hint: "Niveau championnat", n: 4 }
  ];
  var LEVEL_COLORS = { 1: "#1f9d57", 2: "#2f6bff", 3: "#e68a00", 4: "#c1347a" };
  var app = document.getElementById("app");
  var state = { level: Progress.pref("level", "apprenti"), game: null, theme: null, streak: 0 };

  var ICONS = {
    back: "<svg class='ico' viewBox='0 0 24 24'><path d='M15 5l-7 7 7 7'/></svg>",
    search: "<svg class='ico' viewBox='0 0 24 24'><circle cx='11' cy='11' r='6.5'/><path d='M16 16l5 5'/></svg>",
    check: "<svg class='ico' viewBox='0 0 24 24'><path d='M5 12.5l4.5 4.5L19 7.5'/></svg>",
    cross: "<svg class='ico' viewBox='0 0 24 24'><path d='M6 6l12 12M18 6L6 18'/></svg>",
    logo: "<img src='icons/icon.svg' alt='' width='48' height='48'>",
  };

  function load(key, fallback) {
    try { return localStorage.getItem(key) || fallback; } catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ignore */ }
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }
  function calm() { return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches); }
  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }
  function shuffle(list) { return list.slice().sort(function () { return Math.random() - 0.5; }); }
  function level(id) { return LEVELS.filter(function (l) { return l.id === id; })[0]; }
  // ---------- Colour helpers: every solid colour gets a text colour with at least 4.5:1 contrast (WCAG AA) ----------
  var DARK_INK = "#1b1712";
  function rgb(h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); }
  function hex(c) { return "#" + c.map(function (v) { return ("0" + Math.round(v).toString(16)).slice(-2); }).join(""); }
  function lum(h) {
    var c = rgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mixBlack(h, k) { return hex(rgb(h).map(function (v) { return v * (1 - k); })); }
  // Returns { bg, on, edge }: the colour (darkened a little if neither white nor dark ink reaches 4.5:1), its text colour, its raised edge.
  function solid(color) {
    var bg = color;
    while (Math.max(ratio(bg, "#ffffff"), ratio(bg, DARK_INK)) < 4.5) bg = mixBlack(bg, 0.05);
    return { bg: bg, on: ratio(bg, "#ffffff") >= ratio(bg, DARK_INK) ? "#ffffff" : DARK_INK, edge: mixBlack(bg, 0.35) };
  }
  function famVars(color) { var s = solid(color); return "--t:" + s.bg + ";--on:" + s.on + ";--edge:" + s.edge + ";"; }
  function themeFamily(id) {
    var m = metas().filter(function (x) { return x.themes.indexOf(id) >= 0; })[0];
    return m || null;
  }
  // Pictograms (window.PICTOS / PICTOS_META, inline SVG) when available, else the emoji.
  function picto(set, id, emoji) {
    var svg = window[set] && window[set][id];
    return "<span class='pic' aria-hidden='true'>" + (svg || emoji) + "</span>";
  }

  // Renders a screen inside a common shell (top bar + animated container).
  function screen(opts, body) {
    var pill = opts.streak && state.streak > 0 ? "<span class='pill" + (opts.bump && !calm() ? " bump" : "") + "'>Série <b>" + state.streak + "</b></span>" : "";
    app.innerHTML =
      "<div class='screen" + (opts.cls ? " " + opts.cls : "") + "'" + (opts.fam ? " style='" + opts.fam + "'" : "") + "><div class='top'>" +
      (opts.back ? "<button class='back' id='back'>" + ICONS.back + "Retour</button>" : "<span></span>") + pill + "</div>" + body + "</div>";
    if (opts.back) document.getElementById("back").onclick = opts.back;
    window.scrollTo(0, 0);
    // Move focus to the page title so screen readers announce each new screen.
    var h = app.querySelector("h1");
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); }
  }

  function levelVars(n) { var s = solid(LEVEL_COLORS[n]); return "--lv:" + s.bg + ";--lvon:" + s.on + ";"; }

  function home() {
    var dots = function (n) {
      var s = "";
      for (var i = 1; i <= 4; i++) s += "<i class='" + (i <= n ? "on" : "") + "'></i>";
      return "<span class='dots'>" + s + "</span>";
    };
    screen({},
      "<div class='logo'>" + ICONS.logo + "<h1 class='name'><span>Motsquetaires</span></h1></div>" +
      "<p class='tagline'>Pourfendez les erreurs !</p><div class='home-meta'>" + playerChip() + "</div>" + rankStrip() +
      "<h2>Niveau</h2><div class='levels'>" +
      LEVELS.map(function (l) {
        return "<button class='level' style='" + levelVars(l.n) + "' data-level='" + l.id + "' aria-pressed='" + (l.id === state.level) + "'>" +
          "<span class='nm'>" + l.name + "</span>" + dots(l.n) + (l.id === state.level ? "<small class='lh'>" + esc(l.hint) + "</small>" : "") + "</button>";
      }).join("") + "</div>" +
      "<button class='btn primary block play' data-game='erreur'>Jouer !</button>" +
      "<nav class='legal' aria-label='Informations légales'><a href='privacy.html'>Confidentialité</a><a href='mentions.html'>Mentions légales</a></nav>");
    app.querySelectorAll("[data-level]").forEach(function (b) {
      b.onclick = function () { state.level = b.dataset.level; Progress.setPref("level", state.level); home(); };
    });
    app.querySelectorAll("[data-game]").forEach(function (b) {
      b.onclick = function () { state.game = "erreur"; state.streak = 0; state.count = 0; themeMenu(); };
    });
    document.getElementById("carnet").onclick = carnet;
    document.getElementById("players").onclick = playersScreen;
  }

  // Metas actually available: declared metas (existing themes only) plus a
  // fallback "Autres" for any theme no meta claims.
  function metas() {
    var themes = window.THEMES, claimed = {};
    var list = (window.METAS || []).map(function (m) {
      var ids = m.themes.filter(function (id) { return themes[id]; });
      ids.forEach(function (id) { claimed[id] = true; });
      return { id: m.id, name: m.name, emoji: m.emoji, color: m.color, themes: ids };
    }).filter(function (m) { return m.themes.length; });
    var rest = Object.keys(themes).filter(function (id) { return !claimed[id]; });
    if (rest.length) list.push({ id: "autres", name: "Autres", emoji: "✨", color: "#1b2a6b", themes: rest });
    return list;
  }

  function tile(attrs, color, pic, name, extra, i) {
    return "<button class='theme' style='" + famVars(color) + "--i:" + i + "' " + attrs + ">" + pic + "<span class='tn'>" + esc(name) + "</span>" +
      (extra ? "<span class='tc'>" + extra + "</span>" : "") + "</button>";
  }

  function themeMenu() {
    var all = metas();
    screen({ back: home },
      "<h1>Quel univers ?</h1>" +
      "<p class='sub'>Niveau " + level(state.level).name.toLowerCase() + "</p>" +
      "<div class='grid two spaced'>" +
      all.map(function (m, i) {
        return tile("data-meta='" + m.id + "'", m.color, picto("PICTOS_META", m.id, m.emoji), m.name, m.themes.length > 1 ? m.themes.length + " thèmes" : "", i);
      }).join("") +
      "<button class='theme surprise king' data-theme='*'>" + picto("", "", "🎲") + "<span class='st'><span class='tn'>Surprise</span><span class='tc'>Un thème au hasard</span></span></button></div>");
    app.querySelectorAll("[data-meta]").forEach(function (b) {
      b.onclick = function () {
        var m = all.filter(function (x) { return x.id === b.dataset.meta; })[0];
        state.metaOf = null; if (m.themes.length === 1) { state.theme = m.themes[0]; play(); } else subMenu(m);
      };
    });
    app.querySelector("[data-theme='*']").onclick = function () { state.theme = "*"; state.metaOf = null; play(); };
  }

  function subMenu(m) {
    var themes = window.THEMES;
    screen({ back: themeMenu, fam: famVars(m.color) },
      "<div class='band big'>" + picto("PICTOS_META", m.id, m.emoji) + "<div><h1>" + esc(m.name) + "</h1><p class='sub'>Niveau " + level(state.level).name.toLowerCase() + "</p></div></div>" +
      "<h2>Quel thème ?</h2><div class='grid two'>" +
      m.themes.map(function (k, i) {
        return tile("data-theme='" + k + "'", m.color, picto("PICTOS", k, themes[k].emoji), themes[k].name, "", i);
      }).join("") +
      "<button class='theme surprise' style='" + famVars(m.color) + "' data-theme='meta:" + m.id + "'>" + picto("", "", "🧭") + "<span class='st'><span class='tn'>Un peu de tout</span><span class='tc'>" + esc(m.name) + "</span></span></button></div>");
    app.querySelectorAll("[data-theme]").forEach(function (b) {
      b.onclick = function () { state.theme = b.dataset.theme; state.metaOf = m; play(); };
    });
  }

  function themesBack() { if (state.metaOf) subMenu(state.metaOf); else themeMenu(); }

  function themeKeys() {
    if (state.theme === "*") return Object.keys(window.THEMES);
    if (state.theme.indexOf("meta:") === 0) {
      var id = state.theme.slice(5);
      var m = metas().filter(function (x) { return x.id === id; })[0];
      return m ? m.themes : [];
    }
    return [state.theme];
  }

  function pool() {
    var keys = themeKeys();
    var items = [];
    keys.forEach(function (k) {
      (window.THEMES[k].erreurs || []).forEach(function (it) {
        if (it.level === state.level) items.push(it);
      });
    });
    return items;
  }

  var last = null;
  function play() {
    if (state.review) {
      if (!state.review.length) { state.review = null; carnet(); return; }
      last = state.review.shift();
      state.count++;
      state.game = "erreur";
      erreur(last);
      return;
    }
    var items = pool();
    if (items.length > 1) items = items.filter(function (it) { return it !== last; });
    if (!items.length) {
      screen({ back: themesBack }, "<div class='card'>Pas encore de contenu pour ce niveau.</div>");
      return;
    }
    last = pick(items);
    state.count++;
    erreur(last);
  }

  // ---------- Game: find the wrong word ----------
  // An item has either one fault (wrong, right, choices, rule) or several (faults: [{ wrong, right, choices, rule, type? }]).
  function faultsOf(item) {
    return item.faults || [{ wrong: item.wrong, right: item.right, choices: item.choices, rule: item.rule, type: item.type }];
  }

  // Context strip in the colour of the theme's family: picto, theme name, level, and the sentence counter of the game.
  function gameBand(item) {
    var th = window.THEMES[item._theme] || {};
    return "<div class='band ctx'>" + picto("PICTOS", item._theme, th.emoji || "✍️") + "<div class='ctx-text'><h1>" + esc(th.name || "Trouve l'erreur") + "</h1><p class='sub'>Niveau " +
      level(item.level).name.toLowerCase() + "</p></div>" + (state.count ? "<span class='count'>Phrase <b>" + state.count + "</b></span>" : "") + "</div>";
  }
  function famOf(item) { var f = themeFamily(item._theme); return famVars(f ? f.color : "#2144b8"); }

  function erreur(item) {
    var tokens = item.text.split(" ");
    var faults = faultsOf(item);
    var multi = faults.length > 1;
    var fixed = {};      // token index -> fault, once found
    var results = [];    // { fault, ok } in order of discovery
    var failed = false;
    function strip(t) { return t.replace(/^[^\p{L}]+|[^\p{L}]+$/gu, ""); }
    // Same, also without an elided article (l', d', qu'...) glued to the word: "l'estocade" matches "estocade".
    function stripEl(t) { return strip(t).replace(/^(?:[ldjmtsnc]|qu|lorsqu|puisqu|jusqu)['’]/i, ""); }
    function faultAt(i) {
      for (var k = 0; k < faults.length; k++) {
        if (results.some(function (r) { return r.fault === faults[k]; })) continue;
        if (strip(tokens[i]) === faults[k].wrong || stripEl(tokens[i]) === faults[k].wrong) return faults[k];
      }
      return null;
    }
    function remaining() { return faults.length - results.length; }

    function sentence(chosen, done) {
      return "<div class='card sentence' role='group' aria-label='Phrase'>" + tokens.map(function (t, i) {
        var f = fixed[i];
        var cls = "tok" + (i === chosen ? " chosen" : "") + (f ? " fixed" : "");
        var at = f ? t.indexOf(f.wrong) : -1;
        // Corrected word: the wrong form struck by a pen stroke, the right form written beside it in red ink.
        var inner = at < 0 ? esc(f ? t.replace(f.wrong, f.right) : t) :
          esc(t.slice(0, at)) + "<del class='was'>" + esc(f.wrong) + "</del><ins class='now'>" + esc(f.right) + "</ins>" + esc(t.slice(at + f.wrong.length));
        var label = f ? " aria-label='" + esc("Erreur « " + f.wrong + " » corrigée en « " + f.right + " »") + "'" : "";
        return "<button class='" + cls + "' data-i='" + i + "'" + label + (done || f ? " disabled" : "") + ">" + inner + "</button>";
      }).join("") + "</div>";
    }

    function intro() {
      return multi ? "Cette phrase contient " + faults.length + " erreurs. Touchez un mot fautif." : "Touchez le mot fautif.";
    }

    function render(chosen, hint, bad) {
      screen({ back: themesBack, streak: true, fam: famOf(item), cls: "play-screen" },
        gameBand(item) +
        "<p class='hint task" + (bad ? " bad" : "") + "' id='hint' role='status'>" + (bad ? ICONS.search : "") + "<span>" + (hint || intro()) + "</span></p>" + sentence(chosen) +
        "<div id='choices'></div>");
      app.querySelectorAll(".tok").forEach(function (el) {
        el.onclick = function () { onPick(+el.dataset.i, el); };
      });
    }

    // Two sword strokes cross the faulty word, which then splits in two and fades (about 1.5 s, decorative only).
    var slashTimer = null;
    function slash(el) {
      clearTimeout(slashTimer);
      app.querySelectorAll(".blade").forEach(function (n) { n.remove(); });
      app.querySelectorAll(".tok").forEach(function (t) { t.classList.remove("slashing", "slain"); });
      if (calm()) { el.classList.add("slain"); return; } // reduced motion: the word simply fades, struck through by CSS
      var word = esc(el.textContent);
      var line = function (cls, a, b) { return "<line class='" + cls + "' pathLength='1' x1='" + a[0] + "' y1='" + a[1] + "' x2='" + b[0] + "' y2='" + b[1] + "'/>"; };
      var d1 = [[-6, -8], [106, 108]], d2 = [[106, -8], [-6, 108]];
      var blade = document.createElement("span");
      blade.className = "blade"; blade.setAttribute("aria-hidden", "true");
      blade.innerHTML = "<span class='half a'>" + word + "</span><span class='half b'>" + word + "</span>" +
        "<svg viewBox='0 0 100 100' preserveAspectRatio='none'>" + line("glow s1", d1[0], d1[1]) + line("glow s2", d2[0], d2[1]) + line("edge s1", d1[0], d1[1]) + line("edge s2", d2[0], d2[1]) + line("point s1", d1[0], d1[1]) + line("point s2", d2[0], d2[1]) + "</svg>";
      el.appendChild(blade);
      el.classList.add("slashing");
      slashTimer = setTimeout(function () {
        blade.remove();
        el.classList.remove("slashing");
        el.classList.add("slain");
      }, 1560);
    }

    function onPick(i, el) {
      var f = faultAt(i);
      if (!f) {
        failed = true;
        el.classList.remove("nope"); void el.offsetWidth; el.classList.add("nope");
        var h = document.getElementById("hint");
        h.className = "hint task bad";
        h.innerHTML = ICONS.search + "<span>Ce mot est correct. Cherchez encore.</span>";
        setTimeout(function () { el.classList.remove("nope"); }, 400);
        return;
      }
      app.querySelectorAll(".tok").forEach(function (t) { t.classList.toggle("chosen", +t.dataset.i === i); });
      slash(el);
      var h2 = document.getElementById("hint");
      h2.className = "hint task";
      h2.innerHTML = "<span>Bien repéré. Quelle est la bonne graphie&nbsp;?</span>";
      var box = document.getElementById("choices");
      box.innerHTML = "<div class='grid choices'>" +
        shuffle(f.choices).map(function (c) { return "<button class='btn choice' data-c='" + esc(c) + "'>" + esc(c) + "</button>"; }).join("") + "</div>";
      box.scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "nearest" });
      box.querySelectorAll("[data-c]").forEach(function (b) {
        b.onclick = function () { onChoice(i, f, b.dataset.c); };
      });
    }

    function onChoice(i, f, c) {
      var ok = c === f.right;
      if (!ok) failed = true;
      results.push({ fault: f, ok: ok && !failed });
      fixed[i] = f;
      if (remaining() > 0) {
        render(null, (ok ? "Bien vu. " : "Presque ! C'était « " + f.right + " ». ") + (remaining() === 1 ? "Il reste une erreur." : "Il reste " + remaining() + " erreurs."), !ok);
        return;
      }
      finish();
    }

    // "Presque ! La bonne graphie était « x »." (several: "Les bonnes graphies étaient « x » et « y ».")
    function missed() {
      var w = results.filter(function (r) { return !r.ok; }).map(function (r) { return "« " + esc(r.fault.right) + " »"; });
      if (w.length < 2) return "Presque ! La bonne graphie était " + w[0] + ".";
      return "Presque ! Les bonnes graphies étaient " + w.slice(0, -1).join(", ") + " et " + w[w.length - 1] + ".";
    }

    function finish() {
      var allOk = !failed;
      state.streak = allOk ? state.streak + 1 : 0;
      var notes = results.map(function (r) {
        var ty = r.fault.type || item.type;
        return { key: ty || r.fault.rule, label: (ty && window.TYPE_LABELS && window.TYPE_LABELS[ty]) || r.fault.rule, ok: r.ok };
      });
      var xpBefore = Progress.load().xp;
      var earned = Progress.record({ kind: "erreur", item: item, ok: allOk, notes: notes });
      var verdict = allOk ? ICONS.check + "Touché !" : ICONS.cross + missed();
      var tips = faults.map(function (f) { return "<div class='tip'><span>" + esc(f.rule) + "</span></div>"; }).join("");
      screen({ back: themesBack, streak: true, bump: allOk, fam: famOf(item) },
        gameBand(item) +
        "<div class='verdict " + (allOk ? "good" : "bad") + "' id='verdict' tabindex='-1'>" + verdict + "</div>" +
        (allOk ? "" : "<p class='kind'>Pas de souci : cette règle est notée dans votre carnet, vous pourrez la réviser.</p>") +
        sentence(null, true) + gainCard(xpBefore) + wonBadges(earned) +
        "<h2>À retenir</h2>" + tips +
        "<div class='row'><button class='btn gold' id='next'>Phrase suivante</button><button class='btn' id='menu'>Menu</button></div>");
      if (allOk) sparkles();
      fillBar();
      document.getElementById("verdict").focus({ preventScroll: true });
      document.getElementById("next").onclick = play;
      document.getElementById("menu").onclick = home;
    }

    render(null);
  }

  // ---------- Progress: rank strip, carnet (badges, points to review), review ----------
  function rankStrip() {
    var p = Progress.load(), r = Progress.rankOf(p.xp);
    var pct = r.next ? Math.round((p.xp - r.from) / (r.to - r.from) * 100) : 100;
    var nWeak = Progress.weakList(window.THEMES).length;
    return "<button class='strip' id='carnet'><span class='strip-top'><span class='rk'><span class='star' aria-hidden='true'>★</span><b>" + esc(r.name) + "</b></span>" +
      "<span class='streak' aria-label='Série en cours : " + p.streak + "'>Série <b>" + p.streak + "</b></span></span>" +
      (p.xp > 0
        ? "<span class='bar'><i style='width:" + pct + "%'></i></span><span class='sub strip-sub'>" + p.xp + " points" + (r.next ? ", prochain rang : " + esc(r.next) : "") + (nWeak ? ", " + nWeak + " à réviser" : "") + "</span>"
        : "<span class='sub strip-sub welcome'>Votre premier mot vous attend.</span>") + "</button>";
  }

  // Result screen: points won and the rank bar, which fills from its previous level.
  function pctOf(xp) { var r = Progress.rankOf(xp); return r.next ? Math.round((xp - r.from) / (r.to - r.from) * 100) : 100; }
  var barTarget = 0;
  function gainCard(xpBefore) {
    var p = Progress.load(), r = Progress.rankOf(p.xp), before = Progress.rankOf(xpBefore);
    var start = before.name === r.name ? pctOf(xpBefore) : 0;
    barTarget = pctOf(p.xp);
    return "<div class='card gain'><div class='gain-top'><b>" + esc(r.name) + (before.name !== r.name ? " (nouveau rang !)" : "") + "</b><span>+" + (p.xp - xpBefore) + " points</span></div>" +
      "<span class='bar'><i id='gainBar' style='width:" + (calm() ? barTarget : start) + "%'></i></span></div>";
  }
  function fillBar() {
    var b = document.getElementById("gainBar");
    if (b) requestAnimationFrame(function () { requestAnimationFrame(function () { b.style.width = barTarget + "%"; }); });
  }
  // Badges won, shown in the page (not a toast): they pop in after the verdict.
  function wonBadges(list) {
    if (!list || !list.length) return "";
    return "<div class='won' role='status'>" + list.map(function (b) {
      return "<div class='medal on'><span class='bi' aria-hidden='true'>★</span><span><span class='label'>Badge gagné</span><b>" + esc(b.name) + "</b><small>" + esc(b.how) + "</small></span></div>";
    }).join("") + "</div>";
  }
  // A short rain of golden sparkles (about 1.8 s), never in reduced motion. Purely decorative.
  function sparkles() {
    if (calm()) return;
    var box = document.createElement("div");
    box.className = "sparkles"; box.setAttribute("aria-hidden", "true");
    var colors = ["#d9a94a", "#f3d27a", "#b8862b", "#fff1c1"], html = "";
    for (var i = 0; i < 34; i++) {
      var sz = 6 + Math.random() * 8;
      html += "<i class='spark" + (i % 3 === 0 ? " star" : "") + "' style='left:" + (Math.random() * 100).toFixed(1) + "%;--sz:" + sz.toFixed(1) + "px;--c:" + pick(colors) +
        ";--d:" + (1.1 + Math.random() * 0.7).toFixed(2) + "s;--dl:" + (Math.random() * 0.35).toFixed(2) + "s;--dx:" + ((Math.random() - 0.5) * 80).toFixed(0) + "px;--rot:" + ((Math.random() - 0.5) * 540).toFixed(0) + "deg'></i>";
    }
    box.innerHTML = html;
    document.body.appendChild(box);
    setTimeout(function () { box.remove(); }, 2200);
  }

  function startReview(keys) {
    var seen = {}, queue = [];
    keys.forEach(function (k) {
      shuffle(Progress.itemsFor(window.THEMES, k, state.level)).slice(0, 3).forEach(function (it) {
        if (!seen[it._id]) { seen[it._id] = 1; queue.push(it); }
      });
    });
    state.review = queue.slice(0, 8);
    state.streak = 0;
    state.count = 0;
    play();
  }

  function carnet() {
    var p = Progress.load(), r = Progress.rankOf(p.xp), weak = Progress.weakList(window.THEMES);
    var pct = r.next ? Math.round((p.xp - r.from) / (r.to - r.from) * 100) : 100;
    var stat = function (n, t) { return "<div class='stat'><b>" + n + "</b><small>" + t + "</small></div>"; };
    screen({ back: home },
      "<h1>Mon carnet</h1>" +
      "<div class='card rank'><b>" + esc(r.name) + "</b><span class='sub'>" + p.xp + " points" + (r.next ? ", prochain rang : " + esc(r.next) : ", rang maximal") + "</span><span class='bar'><i style='width:" + pct + "%'></i></span></div>" +
      "<div class='stats'>" + stat(p.played, "parties") + stat(p.found, "erreurs trouvées") + stat(p.bestStreak, "meilleure série") + "</div>" +
      "<h2>À réviser</h2>" +
      (weak.length
        ? "<button class='btn primary block' id='revAll'>Tout réviser</button><ul class='weak'>" + weak.slice(0, 8).map(function (x, i) {
          var names = Object.keys(x.w.themes).map(function (t) { return window.THEMES[t] ? window.THEMES[t].name : t; }).join(", ");
          return "<li><span><b>" + esc(x.w.label) + "</b><small>À revoir, " + x.w.count + " fois" + (names ? " : " + esc(names) : "") + "</small></span><button class='btn' data-w='" + i + "'>Réviser</button></li>";
        }).join("") + "</ul>"
        : "<p class='sub'>Rien à réviser pour l'instant. Continuez à jouer : les règles manquées apparaissent ici.</p>") +
      "<h2>Badges</h2><div class='badges'>" + Progress.BADGES.map(function (b) {
        var on = !!p.badges[b.id];
        return "<div class='medal " + (on ? "on" : "off") + "'><span class='bi' aria-hidden='true'>" + (on ? "★" : "☆") + "</span><b>" + esc(b.name) + "</b><small>" + esc(b.how) + "</small><span class='sr'>" + (on ? "Obtenu" : "À débloquer") + "</span></div>";
      }).join("") + "</div>");
    var all = document.getElementById("revAll");
    if (all) all.onclick = function () { startReview(weak.slice(0, 8).map(function (x) { return x.key; })); };
    app.querySelectorAll("[data-w]").forEach(function (b) {
      b.onclick = function () { startReview([weak[+b.dataset.w].key]); };
    });
  }

  // ---------- Several players on one device ----------
  function playerChip() {
    return "<button class='chip' id='players' aria-label='Changer de joueur'><span class='dot'></span>" + esc(Progress.current().name) + "<span class='chev'>&#9662;</span></button>";
  }

  function playersScreen() {
    var cur = Progress.current(), list = Progress.players();
    screen({ back: home },
      "<h1>Joueurs</h1><p class='sub'>Chaque joueur garde ses points, ses badges, ses règles à réviser et son niveau.</p>" +
      "<ul class='plist'>" + list.map(function (p) {
        return "<li class='" + (p.id === cur.id ? "on" : "") + "'><button class='pname' data-sw='" + p.id + "'>" + (p.id === cur.id ? "&#10003; " : "") + esc(p.name) + "</button>" +
          "<button class='btn' data-rn='" + p.id + "' aria-label='Renommer'>Renommer</button>" +
          (list.length > 1 ? "<button class='btn' data-rm='" + p.id + "' aria-label='Supprimer'>Supprimer</button>" : "") + "</li>";
      }).join("") + "</ul>" +
      "<h2>Nouveau joueur</h2><div class='row'><input class='field' id='newName' maxlength='20' placeholder='Prénom ou surnom' autocomplete='off'><button class='btn primary' id='addP'>Ajouter</button></div>");
    app.querySelectorAll("[data-sw]").forEach(function (b) {
      b.onclick = function () { Progress.switchTo(b.dataset.sw); state.level = Progress.pref("level", "apprenti"); home(); };
    });
    app.querySelectorAll("[data-rn]").forEach(function (b) {
      b.onclick = function () {
        var p = list.filter(function (x) { return x.id === b.dataset.rn; })[0];
        var n = window.prompt("Nouveau nom pour ce joueur :", p.name);
        if (n !== null) { Progress.renamePlayer(p.id, n); playersScreen(); }
      };
    });
    app.querySelectorAll("[data-rm]").forEach(function (b) {
      b.onclick = function () {
        var p = list.filter(function (x) { return x.id === b.dataset.rm; })[0];
        if (window.confirm("Supprimer le joueur « " + p.name + " » et toute sa progression ?")) {
          Progress.removePlayer(p.id); state.level = Progress.pref("level", "apprenti"); playersScreen();
        }
      };
    });
    document.getElementById("addP").onclick = function () {
      Progress.addPlayer(document.getElementById("newName").value);
      state.level = Progress.pref("level", "apprenti");
      home();
    };
  }

  Progress.annotate(window.THEMES);
  home();

  // Offline mode: the service worker caches the app after the first visit. Its URL carries the same
  // ?v=... suffix as the app files, so each release installs a new cache version.
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () {
      try {
        var tag = document.querySelector("script[src^='app.js']");
        var v = tag && (tag.getAttribute("src").split("?v=")[1] || "");
        navigator.serviceWorker.register("sw.js" + (v ? "?v=" + encodeURIComponent(v) : "")).catch(function () { /* offline mode is optional */ });
      } catch (e) { /* ignore */ }
    });
  }
})();
