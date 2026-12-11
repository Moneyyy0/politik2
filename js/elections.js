/* Page Élections : sélection des candidats, thèmes, comparaison et fiches individuelles. */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* Icônes des thèmes (tracés simples, 24 x 24). */
  var ICONS = {
    logique:   '<circle cx="12" cy="12" r="9"/><path d="M15.6 8.4l-2.2 5.2-5 2 2.2-5.2z"/>',
    propriete: '<circle cx="8" cy="15.5" r="3.6"/><path d="M10.6 12.9L20 3.5M16.5 7l3 3M13.6 9.9l2 2"/>',
    loyers:    '<path d="M4 21V9.5L12 3l8 6.5V21z"/><path d="M9.5 21v-6h5v6"/>',
    fiscalite: '<path d="M17 7.5a6 6 0 1 0 0 9"/><path d="M5.5 10.5h8M5.5 13.5h8"/>',
    normes:    '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
    pouvoir:   '<path d="M3 8h15a3 3 0 0 1 3 3v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 8l11-4v4"/><circle cx="17" cy="14.5" r="1.2"/>',
    energie:   '<path d="M13 2.5L5 14h6l-1 7.5L19 10h-6z"/>',
    retraites: '<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>'
  };
  function icon(id) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[id] || "") + "</svg>";
  }

  /* Typographie française : espaces insécables avant « : ; ? ! % € » et dans les nombres. */
  function typo(s) {
    return s
      .replace(/«\s/g, "« ")
      .replace(/\s»/g, " »")
      .replace(/\s([:;?!%€])/g, " $1")
      .replace(/(\d) (?=\d{3}(?!\d))/g, "$1 ");
  }
  function esc(s) {
    return typo(String(s)).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  /* **texte** → mise en évidence */
  function fmt(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  }
  function vars(c) {
    return "--c:" + c.color + ";--cs:" + c.color + "55";
  }
  function axisById(id) { return AXES.filter(function (a) { return a.id === id; })[0]; }
  function candById(id) { return CANDIDATES.filter(function (c) { return c.id === id; })[0]; }

  var state = {
    mode: "compare",
    axis: AXES[0].id,
    sel: {},
    one: CANDIDATES[0].id
  };
  CANDIDATES.forEach(function (c) { state.sel[c.id] = true; });

  var elRoster = $("#roster");
  var elRail = $("#rail");
  var elPanel = $("#panel");
  var elQuick = $("#quick");
  var elNote = $("#roster-note");
  var btnCompare = $("#mode-compare");
  var btnSingle = $("#mode-single");

  /* ---------- Chiffres et dates ---------- */

  var MONTHS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function longDate(iso) {
    var p = iso.split("-");
    return parseInt(p[2], 10) + " " + MONTHS[parseInt(p[1], 10) - 1] + " " + p[0];
  }
  function parisToday() {
    try {
      return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Paris", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    } catch (e) {
      return new Date().toISOString().slice(0, 10);
    }
  }
  function daysUntil(iso) {
    return Math.round((Date.parse(iso + "T00:00:00Z") - Date.parse(parisToday() + "T00:00:00Z")) / 864e5);
  }

  $("#res-cands").textContent = CANDIDATES.length;
  $("#res-axes").textContent = AXES.length;
  $("#d1-date").textContent = longDate(ELECTION.firstRound);
  $("#d2-date").textContent = longDate(ELECTION.secondRound);
  $("#foot-date").textContent = ELECTION.updated;
  $("#foot-dates").href = ELECTION.datesUrl;

  (function countdown() {
    var n = daysUntil(ELECTION.firstRound);
    var k = $(".count-k");
    var out = $("#count-n");
    if (n > 0) {
      out.textContent = "J−" + n;
    } else if (n === 0) {
      out.textContent = "Jour J";
    } else {
      var m = daysUntil(ELECTION.secondRound);
      k.textContent = "Entre les deux tours";
      out.textContent = m > 0 ? "J−" + m : m === 0 ? "Jour J" : "Terminé";
      if (m > 0) k.textContent = "Avant le 2nd tour";
    }
  })();

  /* ---------- Fiches candidats ---------- */

  function renderRoster() {
    var html = CANDIDATES.map(function (c) {
      return (
        "<li>" +
        '<button class="cand" type="button" data-id="' + c.id + '" aria-pressed="true" style="' + vars(c) + '">' +
          '<span class="cand-in">' +
            '<span class="cand-top">' +
              '<span class="emblem" aria-hidden="true">' + esc(c.initials) + "</span>" +
              '<span class="cand-id"><span class="cand-name">' + esc(c.name) + "</span>" +
              '<span class="cand-party">(' + esc(c.party) + ")</span></span>" +
              '<span class="cand-check" aria-hidden="true"></span>' +
            "</span>" +
            '<span class="status tone-' + c.status.tone + '"><i></i>' + esc(c.status.label) + "</span>" +
            '<span class="cand-intro">' + esc(c.intro) + "</span>" +
            (c.review ? '<span class="chip-review">À relire</span>' : "") +
          "</span>" +
        "</button></li>"
      );
    }).join("");
    html += '<li><div class="cand-locked">Bientôt d\'autres candidats</div></li>';
    elRoster.innerHTML = html;
  }

  function syncRoster() {
    var btns = elRoster.querySelectorAll(".cand");
    for (var i = 0; i < btns.length; i++) {
      var id = btns[i].getAttribute("data-id");
      var on = state.mode === "compare" ? !!state.sel[id] : state.one === id;
      btns[i].setAttribute("aria-pressed", on ? "true" : "false");
    }
    elRoster.classList.toggle("single", state.mode === "single");
  }

  /* ---------- Thèmes ---------- */

  function renderRail() {
    elRail.innerHTML = AXES.map(function (a) {
      var on = a.id === state.axis;
      return (
        '<button type="button" role="tab" id="tab-' + a.id + '" data-axis="' + a.id + '" ' +
        'aria-selected="' + on + '" tabindex="' + (on ? 0 : -1) + '" aria-controls="panel" title="' + esc(a.label) + '">' +
        icon(a.id) + "<span>" + esc(a.short) + "</span></button>"
      );
    }).join("");
  }

  function syncRail() {
    var btns = elRail.querySelectorAll("[role=tab]");
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute("data-axis") === state.axis;
      btns[i].setAttribute("aria-selected", on ? "true" : "false");
      btns[i].setAttribute("tabindex", on ? "0" : "-1");
    }
  }

  /* ---------- Contenu ---------- */

  function measures(c, axisId) {
    var v = c.content[axisId];
    if (!v) return '<p class="none">Pas de mesure précise dans les sources consultées.</p>';
    if (v.none) return '<p class="none">' + esc(v.none) + "</p>";
    if (axisId === "logique") {
      return '<p class="doctrine">' + fmt(v[0]) + "</p>";
    }
    return '<ul class="measures">' + v.map(function (m) { return "<li>" + fmt(m) + "</li>"; }).join("") + "</ul>";
  }

  function partyLine(c) {
    return '<span class="res-name">' + esc(c.name) + '</span><span class="res-sub">(' + esc(c.party) + ")" +
      (c.scope ? " · " + esc(c.scope) : "") + "</span>";
  }

  function renderCompare() {
    var a = axisById(state.axis);
    var list = CANDIDATES.filter(function (c) { return state.sel[c.id]; });
    var head =
      '<div class="p-head"><h2>' + esc(a.label) + '</h2><p class="p-hint">' + esc(a.hint) + "</p></div>";
    if (!list.length) {
      return head + '<p class="empty">Aucun candidat sélectionné. Touche une fiche ci-dessus pour l\'ajouter à la comparaison.</p>';
    }
    var cards = list.map(function (c) {
      return (
        '<li class="res" style="' + vars(c) + '">' +
          '<div class="res-head"><span class="emblem sm" aria-hidden="true">' + esc(c.initials) + "</span>" +
          '<span class="res-id">' + partyLine(c) + "</span></div>" +
          '<div class="res-body">' + measures(c, a.id) + "</div>" +
          (c.review ? '<span class="res-flag">À relire</span>' : "") +
        "</li>"
      );
    }).join("");
    return head +
      (list.length > 1 ? '<p class="swipe-hint">Fais glisser les fiches pour comparer →</p>' : "") +
      '<ul class="results snap">' + cards + "</ul>";
  }

  function renderSingle() {
    var c = candById(state.one);
    var blocks = AXES.map(function (a) {
      return (
        '<section class="axis-block' + (a.id === "logique" ? " wide" : "") + '" style="' + vars(c) + '">' +
          '<h3 class="axis-title">' + icon(a.id) + esc(a.label) + "</h3>" +
          measures(c, a.id) +
        "</section>"
      );
    }).join("");
    var src = "";
    if (c.sources && c.sources.length) {
      src = '<details class="src"><summary>Sources</summary><ul>' +
        c.sources.map(function (s) {
          return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>";
        }).join("") + "</ul></details>";
    }
    return (
      '<div class="dossier-head" style="' + vars(c) + '">' +
        '<span class="emblem lg" aria-hidden="true">' + esc(c.initials) + "</span>" +
        '<div class="dossier-id">' +
          "<h2>" + esc(c.name) + " <span>(" + esc(c.party) + ")</span></h2>" +
          '<span class="status tone-' + c.status.tone + '"><i></i>' + esc(c.status.label) + "</span>" +
          '<p class="dossier-intro">' + esc(c.intro) + "</p>" +
          (c.review ? '<p class="dossier-review">À relire : ' + esc(c.review) + "</p>" : "") +
          src +
        "</div>" +
      "</div>" +
      '<div class="dossier-axes">' + blocks + "</div>"
    );
  }

  function renderPanel() {
    var single = state.mode === "single";
    elRail.hidden = single;
    elQuick.hidden = single;
    if (single) {
      elPanel.removeAttribute("role");
      elPanel.removeAttribute("aria-labelledby");
      elPanel.innerHTML = renderSingle();
    } else {
      elPanel.setAttribute("role", "tabpanel");
      elPanel.setAttribute("aria-labelledby", "tab-" + state.axis);
      elPanel.innerHTML = renderCompare();
    }
  }

  function setMode(m) {
    state.mode = m;
    btnCompare.setAttribute("aria-pressed", m === "compare" ? "true" : "false");
    btnSingle.setAttribute("aria-pressed", m === "single" ? "true" : "false");
    elNote.textContent = m === "compare"
      ? "Classés de la gauche vers la droite, comme dans l'hémicycle. Touche une fiche pour l'ajouter ou la retirer de la comparaison."
      : "Classés de la gauche vers la droite, comme dans l'hémicycle. Choisis un candidat pour lire toutes ses mesures.";
    syncRoster();
    renderPanel();
  }

  /* ---------- Événements ---------- */

  elRoster.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest(".cand") : null;
    if (!b) return;
    var id = b.getAttribute("data-id");
    if (state.mode === "compare") state.sel[id] = !state.sel[id];
    else state.one = id;
    syncRoster();
    renderPanel();
  });

  elRail.addEventListener("click", function (e) {
    var b = e.target.closest ? e.target.closest("[role=tab]") : null;
    if (!b) return;
    state.axis = b.getAttribute("data-axis");
    syncRail();
    renderPanel();
  });

  elRail.addEventListener("keydown", function (e) {
    var k = e.key;
    if (k !== "ArrowRight" && k !== "ArrowLeft" && k !== "Home" && k !== "End") return;
    var i = AXES.map(function (a) { return a.id; }).indexOf(state.axis);
    if (k === "ArrowRight") i = (i + 1) % AXES.length;
    if (k === "ArrowLeft") i = (i - 1 + AXES.length) % AXES.length;
    if (k === "Home") i = 0;
    if (k === "End") i = AXES.length - 1;
    state.axis = AXES[i].id;
    syncRail();
    renderPanel();
    var t = $("#tab-" + state.axis);
    if (t) t.focus();
    e.preventDefault();
  });

  btnCompare.addEventListener("click", function () { setMode("compare"); });
  btnSingle.addEventListener("click", function () { setMode("single"); });
  $("#sel-all").addEventListener("click", function () {
    CANDIDATES.forEach(function (c) { state.sel[c.id] = true; });
    syncRoster(); renderPanel();
  });
  $("#sel-none").addEventListener("click", function () {
    CANDIDATES.forEach(function (c) { state.sel[c.id] = false; });
    syncRoster(); renderPanel();
  });

  /* ---------- Démarrage ---------- */

  renderRoster();
  renderRail();
  setMode("compare");
})();
