/* Hémicycle — dessin de l'hémicycle, liste des groupes, fiche centrale et infobulles. */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var svg = document.getElementById("hemicycle");
  var readout = document.getElementById("readout");
  var roster = document.getElementById("roster");
  var tip = document.getElementById("tip");

  var groups = PARTIES.filter(function (p) { return !p.noGroup; });
  var drawn = PARTIES.reduce(function (a, p) { return a + p.seats; }, 0);

  /* ---- chiffres clés et pied de page ---- */
  document.getElementById("res-seats").textContent = META.totalSeats;
  document.getElementById("res-major").textContent = META.majority;
  document.getElementById("res-groups").textContent = groups.length;
  document.getElementById("foot-date").textContent = META.date;
  document.getElementById("foot-src").href = META.sourceUrl;
  document.getElementById("foot-vacant").textContent =
    META.vacant + " sièges sont vacants et ne sont pas dessinés.";

  /* ---- petits logos ---- */
  function starPoints(r, ri) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var rad = i % 2 ? ri : r;
      var a = -Math.PI / 2 + (i * Math.PI) / 5;
      pts.push((rad * Math.cos(a)).toFixed(2) + "," + (rad * Math.sin(a)).toFixed(2));
    }
    return pts.join(" ");
  }
  var STAR = starPoints(7.4, 3.1);

  function badgeInner(kind) {
    if (kind === "president") {
      return '<circle r="13" fill="#e9b44c"/><polygon points="' + STAR + '" fill="#131a2a"/>';
    }
    return '<circle r="13" fill="#2f3d5c"/>' +
      '<path d="M-7.5 -2.5L0 -8.5L7.5 -2.5Z" fill="#fff"/>' +
      '<rect x="-5.6" y="-1" width="2.4" height="7" fill="#fff"/>' +
      '<rect x="-1.2" y="-1" width="2.4" height="7" fill="#fff"/>' +
      '<rect x="3.2" y="-1" width="2.4" height="7" fill="#fff"/>' +
      '<rect x="-7.5" y="6.5" width="15" height="2" fill="#fff"/>';
  }
  function badgeSvg(kind, attrs) {
    return '<svg viewBox="-14 -14 28 28" aria-hidden="true" ' + (attrs || "") + '>' + badgeInner(kind) + '</svg>';
  }

  /* ---- géométrie de l'hémicycle ---- */
  var cx = 500, cy = 590;
  var rows = 12, rInner = 205, rOuter = 470, seatR = 9.2;
  var radii = [], sumR = 0, i, j;
  for (i = 0; i < rows; i++) {
    radii.push(rInner + (i * (rOuter - rInner)) / (rows - 1));
    sumR += radii[i];
  }
  var counts = radii.map(function (r) { return Math.round((drawn * r) / sumR); });
  var diff = drawn - counts.reduce(function (a, b) { return a + b; }, 0);
  counts[rows - 1] += diff;

  var seats = [];
  for (i = 0; i < rows; i++) {
    var n = counts[i];
    for (j = 0; j < n; j++) {
      var th = Math.PI - (Math.PI * j) / (n - 1);
      seats.push({ r: radii[i], th: th });
    }
  }
  /* De gauche à droite, puis du centre vers l'extérieur : chaque groupe forme un quartier. */
  seats.sort(function (a, b) { return b.th - a.th || a.r - b.r; });

  var seatsByParty = {};
  var labels = {};
  var cursor = 0;
  var gSeats = document.createElementNS(NS, "g");
  svg.appendChild(gSeats);

  PARTIES.forEach(function (p) {
    var list = (seatsByParty[p.id] = []);
    var sumTh = 0;
    for (var k = 0; k < p.seats; k++) {
      var s = seats[cursor++];
      sumTh += s.th;
      var c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", (cx + s.r * Math.cos(s.th)).toFixed(1));
      c.setAttribute("cy", (cy - s.r * Math.sin(s.th)).toFixed(1));
      c.setAttribute("r", seatR);
      c.setAttribute("fill", p.color);
      c.setAttribute("class", "seat");
      c.setAttribute("data-p", p.id);
      gSeats.appendChild(c);
      list.push(c);
    }
    p.meanTh = sumTh / p.seats;
  });

  /* Étiquettes (nombre de sièges + sigle) et logos autour de l'arc */
  PARTIES.forEach(function (p) {
    var th = p.meanTh, cos = Math.cos(th), sin = Math.sin(th);
    var g = document.createElementNS(NS, "g");
    g.setAttribute("class", "lbl");
    g.setAttribute("data-p", p.id);

    var num = document.createElementNS(NS, "text");
    num.setAttribute("class", "lbl-num");
    num.setAttribute("text-anchor", "middle");
    num.setAttribute("dominant-baseline", "middle");
    num.setAttribute("x", (cx + 512 * cos).toFixed(1));
    num.setAttribute("y", (cy - 512 * sin).toFixed(1));
    num.textContent = p.seats;
    g.appendChild(num);

    var nm = document.createElementNS(NS, "text");
    nm.setAttribute("class", "lbl-name");
    nm.setAttribute("text-anchor", "middle");
    nm.setAttribute("dominant-baseline", "middle");
    nm.setAttribute("x", (cx + 512 * cos).toFixed(1));
    nm.setAttribute("y", (cy - 512 * sin - 23).toFixed(1));
    nm.textContent = p.short;
    g.appendChild(nm);
    svg.appendChild(g);
    labels[p.id] = g;

    if (p.badges) {
      var bx = cx + 570 * cos, by = cy - 570 * sin;
      var tx = Math.sin(th), ty = Math.cos(th); /* tangente à l'arc */
      var m = p.badges.length;
      p.badges.forEach(function (kind, idx) {
        var off = (idx - (m - 1) / 2) * 32;
        var bg = document.createElementNS(NS, "g");
        bg.setAttribute("class", "badge");
        bg.setAttribute("data-tip", kind);
        bg.setAttribute("tabindex", "0");
        bg.setAttribute("role", "img");
        bg.setAttribute("aria-label", BADGES[kind].label);
        bg.setAttribute("transform", "translate(" + (bx + off * tx).toFixed(1) + " " + (by + off * ty).toFixed(1) + ")");
        bg.innerHTML = badgeInner(kind);
        svg.appendChild(bg);
      });
    }
  });

  /* ---- liste des groupes ---- */
  var cards = {};
  PARTIES.forEach(function (p) {
    var li = document.createElement("li");
    var badges = (p.badges || []).map(function (k) {
      return badgeSvg(k, 'data-tip="' + k + '" role="img" aria-label="' + BADGES[k].label + '"');
    }).join("");
    li.innerHTML =
      '<button class="card" type="button" data-p="' + p.id + '" style="--c:' + p.color + '">' +
        '<span class="swatch"></span>' +
        '<span class="c-main"><span class="c-name">' + p.name + badges + '</span>' +
        '<span class="c-sub">' + (p.noGroup ? p.group : p.group + " · " + p.side) + '</span></span>' +
        '<span class="c-seats">' + p.seats + '</span>' +
        '<span class="c-bar"><i style="width:' + ((p.seats / META.totalSeats) * 100 * 3).toFixed(1) + '%"></i></span>' +
      '</button>';
    roster.appendChild(li);
    cards[p.id] = li.firstChild;
  });

  /* ---- fiche centrale ---- */
  function renderReadout(id) {
    if (!id) {
      readout.innerHTML =
        '<p class="ro-kicker">Assemblée nationale</p>' +
        '<p class="ro-big"><b>' + META.totalSeats + '</b><span>sièges</span></p>' +
        '<p class="ro-note">Il faut ' + META.majority + ' voix pour voter une loi ou renverser un gouvernement.</p>';
      return;
    }
    var p = PARTIES.filter(function (x) { return x.id === id; })[0];
    var pct = ((p.seats / META.totalSeats) * 100).toFixed(1).replace(".", ",");
    var note, bar = "";
    if (p.noGroup) {
      note = "Ces députés ne siègent dans aucun groupe parlementaire.";
    } else if (p.seats >= META.majority) {
      note = "Ce groupe a la majorité absolue.";
    } else {
      note = "Il lui manque " + (META.majority - p.seats) + " sièges pour la majorité absolue.";
      bar = '<div class="ro-bar" style="--c:' + p.color + '"><i style="width:' + ((p.seats / META.majority) * 100).toFixed(1) + '%"></i></div>';
    }
    var badges = "";
    if (p.badges) {
      badges = '<div class="ro-badges">' + p.badges.map(function (k) {
        return '<span class="ro-badge">' + badgeSvg(k) + BADGES[k].label + '</span>';
      }).join("") + '</div>';
    }
    readout.innerHTML =
      '<p class="ro-kicker">' + p.side + '</p>' +
      '<h2 class="ro-name">' + p.name + '</h2>' +
      '<p class="ro-sub">' + p.group + '</p>' +
      '<p class="ro-big"><b>' + p.seats + '</b><span>' + pct + ' % de l\'Assemblée</span></p>' +
      bar + '<p class="ro-note">' + note + '</p>' + badges;
  }

  /* ---- état actif / verrouillé ---- */
  var current = null, locked = null;
  function show(id) {
    if (id === current) return;
    if (current) {
      seatsByParty[current].forEach(function (c) { c.classList.remove("on"); });
      labels[current].classList.remove("on");
      cards[current].classList.remove("is-active");
    }
    current = id;
    svg.classList.toggle("has-active", !!id);
    if (id) {
      seatsByParty[id].forEach(function (c) { c.classList.add("on"); });
      labels[id].classList.add("on");
      cards[id].classList.add("is-active");
    }
    renderReadout(id);
  }
  function toggleLock(id) {
    locked = locked === id ? null : id;
    show(locked);
  }

  svg.addEventListener("mouseover", function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains("seat")) show(t.getAttribute("data-p"));
  });
  svg.addEventListener("mouseleave", function () { show(locked); });
  svg.addEventListener("click", function (e) {
    var t = e.target;
    if (t.classList && t.classList.contains("seat")) toggleLock(t.getAttribute("data-p"));
    else if (!t.closest(".badge")) { locked = null; show(null); }
  });

  Object.keys(cards).forEach(function (id) {
    var b = cards[id];
    b.addEventListener("mouseenter", function () { show(id); });
    b.addEventListener("focus", function () { show(id); });
    b.addEventListener("mouseleave", function () { show(locked); });
    b.addEventListener("blur", function () { show(locked); });
    b.addEventListener("click", function () { toggleLock(id); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { locked = null; show(null); hideTip(); }
  });

  /* ---- infobulle des logos ---- */
  function showTip(target) {
    var b = BADGES[target.getAttribute("data-tip")];
    if (!b) return;
    tip.innerHTML = "<strong>" + b.title + "</strong>" + b.text;
    tip.hidden = false;
    var r = target.getBoundingClientRect();
    var w = tip.offsetWidth, h = tip.offsetHeight;
    var x = Math.max(8, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 8));
    var y = r.top - h - 10;
    if (y < 8) y = r.bottom + 10;
    tip.style.left = x + "px";
    tip.style.top = y + "px";
  }
  function hideTip() { tip.hidden = true; }

  function tipTarget(e) { return e.target.closest ? e.target.closest("[data-tip]") : null; }
  document.addEventListener("mouseover", function (e) { var t = tipTarget(e); if (t) showTip(t); });
  document.addEventListener("mouseout", function (e) { if (tipTarget(e)) hideTip(); });
  document.addEventListener("focusin", function (e) { var t = tipTarget(e); if (t) showTip(t); });
  document.addEventListener("focusout", function (e) { if (tipTarget(e)) hideTip(); });
  window.addEventListener("scroll", hideTip, { passive: true });

  renderReadout(null);
})();
