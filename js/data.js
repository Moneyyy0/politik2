/*
 * Données de l'Assemblée nationale (XVIIe législature).
 * Source : https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif
 * Relevé du 14 octobre 2026. Les effectifs comprennent les membres et les apparentés.
 *
 * Les groupes sont rangés de gauche à droite. L'ordre et la couleur (plus foncée
 * aux extrémités) sont des choix éditoriaux : modifiez-les ici, le reste du site suit.
 */

var META = {
  totalSeats: 577,
  majority: 289,
  vacant: 3,
  source: "Assemblée nationale",
  sourceUrl: "https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif",
  date: "14 octobre 2026"
};

/* Légende des petits logos (survol). */
var BADGES = {
  president: {
    label: "Président de la République",
    title: "Président de la République",
    text: "Emmanuel Macron, issu du camp Renaissance. Élu au suffrage universel direct, il nomme le Premier ministre et préside le Conseil des ministres. Son mandat actuel se termine en 2027."
  },
  pm: {
    label: "Chef du gouvernement",
    title: "Chef du gouvernement",
    text: "Sébastien Lecornu (Renaissance), Premier ministre depuis septembre 2025, reconduit en octobre 2025. Il dirige le gouvernement, qui peut être renversé si 289 députés votent une motion de censure."
  }
};

var PARTIES = [
  { id: "lfi",  name: "La France insoumise",              short: "LFI",  group: "La France insoumise – Nouveau Front populaire",      seats: 70,  color: "#6b0c1d", side: "Gauche radicale" },
  { id: "gdr",  name: "Gauche démocrate et républicaine", short: "GDR",  group: "Gauche démocrate et républicaine (parti communiste)", seats: 17,  color: "#a4172c", side: "Gauche radicale" },
  { id: "eco",  name: "Écologiste et social",             short: "ÉCOS", group: "Écologiste et social (Les Écologistes)",              seats: 38,  color: "#cf4152", side: "Gauche écologiste" },
  { id: "ps",   name: "Parti socialiste et apparentés",   short: "PS",   group: "Socialistes et apparentés",                           seats: 68,  color: "#e57f8b", side: "Gauche" },
  { id: "liot", name: "LIOT",                             short: "LIOT", group: "Libertés, Indépendants, Outre-mer et Territoires",    seats: 23,  color: "#c9b3d6", side: "Centre, indépendants" },
  { id: "epr",  name: "Renaissance",                      short: "EPR",  group: "Ensemble pour la République",                         seats: 90,  color: "#a79fe3", side: "Centre", badges: ["president", "pm"] },
  { id: "dem",  name: "MoDem",                            short: "DEM",  group: "Les Démocrates",                                      seats: 37,  color: "#86a6ea", side: "Centre" },
  { id: "hor",  name: "Horizons et indépendants",         short: "HOR",  group: "Horizons & Indépendants",                             seats: 35,  color: "#5f8ede", side: "Centre droit" },
  { id: "lr",   name: "Les Républicains",                 short: "LR",   group: "Droite républicaine",                                 seats: 47,  color: "#3a67c2", side: "Droite" },
  { id: "udr",  name: "Union des droites",                short: "UDR",  group: "Union des droites pour la République",                seats: 17,  color: "#1f3d8c", side: "Droite radicale" },
  { id: "rn",   name: "Rassemblement national",           short: "RN",   group: "Rassemblement national",                              seats: 121, color: "#0e1f5c", side: "Droite radicale" },
  { id: "ni",   name: "Non-inscrits",                     short: "NI",   group: "Députés sans groupe parlementaire",                   seats: 11,  color: "#8f98a8", side: "Sans groupe", noGroup: true }
];
