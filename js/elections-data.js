/*
 * Données de la page Élections (présidentielle 2027).
 *
 * Comment modifier :
 *  - Chaque candidat a un bloc dans CANDIDATES. L'ordre du tableau est l'ordre d'affichage
 *    (de la gauche vers la droite, comme dans l'hémicycle).
 *  - Les mesures sont rangées par thème (clés de AXES). Une phrase = une puce.
 *  - **texte** met un passage en évidence.
 *  - { none: "..." } affiche « pas de mesure trouvée » pour un thème sans information.
 *
 * Contenu : les cinq premiers candidats (Mélenchon, Glucksmann/PS, Attal, Lisnard, Le Pen) reprennent le
 * tableau de synthèse fourni pour le site. Pour Édouard Philippe et Marine Tondelier, les mesures
 * ont été relevées sur leurs sites de campagne et dans la presse (sources dans leur fiche) :
 * ces deux fiches portent la mention « À relire ».
 */

var ELECTION = {
  name: "Présidentielle 2027",
  firstRound: "2027-04-18",
  secondRound: "2027-05-02",
  datesUrl: "https://www.info.gouv.fr/actualite/presidentielle-2027-date-a-retenir-et-informations-cles",
  updated: "11 décembre 2026"
};

var AXES = [
  { id: "logique",   label: "Logique générale",            short: "Logique",         hint: "L'idée directrice de chaque candidat" },
  { id: "propriete", label: "Accès à la propriété",        short: "Propriété",       hint: "Acheter son logement" },
  { id: "loyers",    label: "Loyers et parc locatif",      short: "Loyers",          hint: "Louer, se loger, logement social" },
  { id: "fiscalite", label: "Fiscalité et patrimoine",     short: "Fiscalité",       hint: "Impôts, héritage, immobilier" },
  { id: "normes",    label: "Normes, DPE et construction", short: "Normes",          hint: "Rénover et construire" },
  { id: "pouvoir",   label: "Pouvoir d'achat et travail",  short: "Pouvoir d'achat", hint: "Salaires, prix, emploi" },
  { id: "energie",   label: "Énergie",                     short: "Énergie",         hint: "Électricité, nucléaire, renouvelables" },
  { id: "retraites", label: "Retraites",                   short: "Retraites",       hint: "Âge de départ et financement" }
];

var CANDIDATES = [

  /* ---------------------------------------------------------------- */
  {
    id: "lfi",
    name: "Jean-Luc Mélenchon",
    party: "LFI",
    initials: "JM",
    color: "#e5384f",
    status: { label: "Candidat déclaré", tone: "ok" },
    intro: "Fondateur de La France insoumise. Troisième de la présidentielle de 2022 avec près de 22 % des voix, il se présente pour la quatrième fois (candidature annoncée le 3 mai 2026).",
    content: {
      logique: [
        "**Sortir le logement de la spéculation** par une planification publique massive et une forte redistribution"
      ],
      propriete: [
        "Développement de **l'accession sociale** et du **foncier solidaire** (dissociation du terrain et du bâti)"
      ],
      loyers: [
        "**Gel puis généralisation de l'encadrement des loyers**",
        "**200 000 logements publics par an** (400 000 abordables)",
        "Quota de **30 % de logements sociaux**",
        "Limitation stricte des locations touristiques (60 jours/an)"
      ],
      fiscalite: [
        "**Plafonnement de l'héritage à 5 logements** (réquisition au-delà)",
        "**Taxe foncière progressive**",
        "Surtaxation des logements vacants et suppression des niches fiscales locatives / meublés touristiques"
      ],
      normes: [
        "Plan de **700 000 rénovations énergétiques par an** avec **zéro reste à charge**",
        "Maintien des normes écologiques et réquisition / mobilisation des logements vacants"
      ],
      pouvoir: [
        "Hausse significative du SMIC",
        "Blocage des prix sur les biens de première nécessité",
        "Indexation des salaires et plan massif d'investissement public"
      ],
      energie: [
        "**100 % d'énergies renouvelables d'ici 2060**",
        "**Arrêt des nouveaux réacteurs EPR2**, non-prolongation des centrales au-delà de 60 ans et abandon du projet Cigéo",
        "**Pôle public de l'énergie** (EDF, Engie, barrages) et **tarifs réglementés pour tous** avec gratuité des premiers kWh"
      ],
      retraites: [
        "**Abrogation de la réforme de 2023** : retour immédiat à **62 ans**, puis passage à **60 ans à taux plein** avec **40 annuités**",
        "Revalorisation des petites pensions au niveau du SMIC et maintien intégral de la répartition"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "eco",
    name: "Marine Tondelier",
    party: "Les Écologistes",
    initials: "MT",
    color: "#3fbf7f",
    status: { label: "Candidature en suspens", tone: "warn" },
    intro: "À la tête des Écologistes. Les adhérents votent du 10 au 13 décembre sur un accord avec LFI : s'il est approuvé, elle renonce à se présenter et soutient Jean-Luc Mélenchon.",
    review: "Mesures relevées dans le projet 2027 des Écologistes et dans la presse, pas dans le tableau de synthèse. À relire et à mettre à jour après le vote.",
    sources: [
      { label: "MonVote2027 : positions de Marine Tondelier", url: "https://monvote2027.fr/candidat/tondelier" },
      { label: "Votons 2027 : programme", url: "https://votons-2027.fr/candidats/tondelier/programme" },
      { label: "ECOinfos : énergie (3 juillet 2026)", url: "https://www.les-energies-renouvelables.eu/article/actualites/energies/tondelier-veut-atteindre-100-de-renouvelables-sans-nucleaire-1096/" },
      { label: "ULYS : propositions logement des candidats", url: "https://www.ulys.immo/presidentielle-2027-immobilier-propositions-candidats/" }
    ],
    content: {
      logique: [
        "**Une « prospérité écologique »** : encadrement des loyers et des prix, fiscalité rétablie sur les grandes fortunes, SMIC relevé, sortie des énergies fossiles"
      ],
      propriete: { none: "Pas de mesure précise sur l'accession à la propriété dans les sources consultées." },
      loyers: [
        "**Généraliser, améliorer et pérenniser l'encadrement des loyers**, y compris dans toutes les villes universitaires",
        "Relancer la construction et la rénovation de logements locatifs sociaux ; renforcement des obligations de logement social",
        "Droit de réquisition contre les logements vacants et limitation des locations touristiques",
        "Abrogation de la loi Kasbarian, jugée criminalisante pour les locataires",
        "Encadrement des prix d'un panier de biens essentiels, dont le logement"
      ],
      fiscalite: [
        "**Rétablir l'ISF**, avec une composante climatique, et **taxe Zucman de 2 %** au-delà de 100 millions d'euros de patrimoine",
        "Élargissement de l'exit tax",
        "**Barème de succession progressif**, avec des tranches pour le 1 % le plus riche (au-delà de 4 M€) et le 0,1 % (au-delà de 13 M€)",
        "Suppression progressive des niches fiscales favorisant les énergies fossiles"
      ],
      normes: [
        "**Maintien du calendrier de rénovation des logements énergivores**, objectif de **500 000 rénovations par an**",
        "Renforcement de la trajectoire du **ZAN** (limitation de l'artificialisation des sols)",
        "Priorité au parc existant pour la construction"
      ],
      pouvoir: [
        "**SMIC à 2 000 € brut par mois dès 2027**",
        "Écart de salaire limité à 1 pour 20 entre dirigeants et salaire médian, avec des aides publiques conditionnées",
        "RSA remplacé par une « garantie d'autonomie » à 50 % du SMIC net ; AAH augmentée de 250 €"
      ],
      energie: [
        "**Planifier la sortie du nucléaire** : arrêt des projets EPR2 et SMR, fermeture progressive du parc sur une vingtaine d'années",
        "**Mix 100 % renouvelable**, présenté comme la solution la moins coûteuse et la plus résiliente",
        "Prêt à taux zéro de la Caisse des dépôts couvrant jusqu'à 60 % du coût des projets renouvelables ; 10 000 communautés énergétiques citoyennes",
        "Sortie progressive des énergies fossiles et arrêt immédiat des importations de gaz, d'uranium et d'engrais russes et biélorusses"
      ],
      retraites: [
        "**Abrogation de la réforme de 2023** : retour immédiat à **62 ans**, avec l'objectif de **60 ans**",
        "Refus de toute évolution vers la capitalisation, en particulier la retraite à points"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "ps",
    name: "Raphaël Glucksmann",
    party: "PS et Place publique",
    scope: "Programme du PS",
    initials: "RG",
    color: "#f08aa6",
    status: { label: "Désigné à la primaire", tone: "info" },
    intro: "Chef de file de Place publique, désigné en octobre 2026 par une primaire de la gauche sociale-démocrate. Le PS le soutient : pour la première fois depuis 1969, il n'a pas de candidat issu de ses rangs. Les mesures ci-dessous sont celles du PS.",
    content: {
      logique: [
        "**Réguler le marché et protéger les ménages** face au coût du logement et de la vie"
      ],
      propriete: [
        "Développement du **Bail Réel Solidaire (BRS)** pour dissocier le foncier du bâti et abaisser le prix d'achat"
      ],
      loyers: [
        "« **Bouclier logement** » plafonnant la charge à 30 % des revenus",
        "Généralisation et renforcement de **l'encadrement des loyers**",
        "Maintien des aides au logement et investissement dans le parc social et intermédiaire"
      ],
      fiscalite: [
        "Hausse de l'imposition du capital et assujettissement aux cotisations sociales de certains compléments des hauts revenus (dividendes, actions gratuites)",
        "Taxe foncière ou fiscalité plus progressive"
      ],
      normes: [
        "Maintien des exigences environnementales",
        "**Prime climat unique** avec préfinancement public jusqu'à 100 % pour les ménages modestes et TVA à 5,5 % sur la rénovation"
      ],
      pouvoir: [
        "Revalorisation des salaires via les négociations collectives",
        "Minimum jeunesse",
        "TVA réduite sur les produits alimentaires de base non transformés et généralisation des titres-restaurant"
      ],
      energie: [
        "**Mix complémentaire nucléaire et renouvelables** : **prolongation des réacteurs existants jusqu'à 60 ans** (sous contrôle de l'ASN) et lancement d'un **programme ciblé de nouveaux EPR2** (jusqu'à 8 unités, soumis à une évaluation des coûts par la Cour des comptes)",
        "**Doublement au moins des capacités d'énergies renouvelables d'ici 2035**",
        "Encadrement des prix de l'électricité (hausse limitée à l'inflation) et pôle public de l'énergie"
      ],
      retraites: [
        "**Abrogation de la réforme de 2023** et retour de l'âge légal à **62 ans** (43 annuités, modulées selon la pénibilité et les carrières longues)",
        "Défense du système par répartition et revalorisation des pensions"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "epr",
    name: "Gabriel Attal",
    party: "Renaissance",
    initials: "GA",
    color: "#b08cf0",
    status: { label: "Candidat déclaré", tone: "ok" },
    intro: "Ancien Premier ministre (janvier à septembre 2024) et figure de Renaissance, le parti d'Emmanuel Macron, qui ne peut pas se représenter. Candidature officialisée le 22 mai 2026.",
    content: {
      logique: [
        "**Relancer l'offre et co-financer l'accès** via des outils publics et privés sans rompre le cadre réglementaire"
      ],
      propriete: [
        "Création d'une **banque nationale d'investissement pour le logement** finançant jusqu'à 50 % du prix d'achat en échange d'une participation",
        "PTZ et vente facilitée du parc social aux locataires",
        "Alignement fiscal des donations grands-parents / petits-enfants"
      ],
      loyers: [
        "Généralisation de la **garantie Visale** à tous les locataires (notamment étudiants et jeunes actifs) pour couvrir les impayés",
        "Création d'un **statut du bailleur privé**"
      ],
      fiscalite: [
        "Fiscalité incitative pour les bailleurs privés de longue durée (révision du dispositif actuel) et allègement des droits sur les donations familiales pour l'achat"
      ],
      normes: [
        "Loi de programmation pluriannuelle du logement",
        "Accélération des recours (un seul recours, jugement sous 18 mois)",
        "Stabilisation de MaPrimeRénov' avec rénovation par étapes",
        "Droit à la climatisation en copropriété"
      ],
      pouvoir: [
        "Priorité à la baisse des charges sur le travail",
        "Soutien à l'emploi et incitations à l'investissement productif et à la transition énergétique (géoénergie, etc.)"
      ],
      energie: [
        "Plan « **Messmer II** » combinant nucléaire et renouvelables : sécurisation de **14 nouveaux réacteurs EPR**",
        "Hausse de 10 % de l'électrification des usages d'ici 2028",
        "Doublement des fonds pour la géoénergie",
        "Objectif d'un **prix de l'électricité autour de 75 €/MWh** (moins de 50 €/MWh pour les industriels exposés)"
      ],
      retraites: [
        "**Suppression de la notion d'âge légal fixe** au profit de la seule **durée de cotisation** (avec décote/surcote renforcée pour favoriser le libre choix)",
        "Introduction d'un **pilier de capitalisation** (épargne retraite ouverte à tous, 1 000 € abondés par l'État à la naissance et fléchage de 50 % de l'intéressement vers un PER)"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "hor",
    name: "Édouard Philippe",
    party: "Horizons",
    initials: "ÉP",
    color: "#46b8dc",
    status: { label: "Candidat déclaré", tone: "ok" },
    intro: "Ancien Premier ministre (2017-2020) et fondateur d'Horizons. Il a annoncé sa candidature dès septembre 2024.",
    review: "Mesures relevées sur le site de campagne du candidat (pages Logement, Énergie, Retraites, Travail, Finances publiques), pas dans le tableau de synthèse. À relire.",
    sources: [
      { label: "Programme : Logement", url: "https://www.edouardphilippe.fr/programme/logement" },
      { label: "Programme : Énergie", url: "https://www.edouardphilippe.fr/programme/energie" },
      { label: "Programme : Retraites", url: "https://www.edouardphilippe.fr/programme/retraites" },
      { label: "Programme : Travail et salaires", url: "https://www.edouardphilippe.fr/programme/travail" },
      { label: "Programme : Finances publiques", url: "https://www.edouardphilippe.fr/programme/comptes-publics" },
      { label: "ULYS : propositions logement des candidats", url: "https://www.ulys.immo/presidentielle-2027-immobilier-propositions-candidats/" }
    ],
    content: {
      logique: [
        "**Libérer la construction et responsabiliser les maires** : moratoire sur les normes, fiscalité locative allégée, réforme du logement social, sans nouvel impôt"
      ],
      propriete: [
        "**Suppression des droits de mutation** pour l'achat de la première résidence principale des **moins de 35 ans** (gain annoncé : 7 000 € pour un appartement de 100 000 €)",
        "Pérennisation du PTZ et création d'un **PTZ « famille »** à chaque naissance",
        "Pérennisation de la défiscalisation des donations aux enfants et petits-enfants pour un premier achat ; incitation des seniors propriétaires à vendre la nue-propriété de leur logement"
      ],
      loyers: [
        "**Encadrement des loyers laissé à la décision des maires**",
        "Procédures raccourcies et sanctions renforcées contre les mauvais payeurs",
        "**Suppression de la réduction de loyer de solidarité (RLS)** en échange d'objectifs de production ; bailleurs sociaux regroupés en foncières de 100 000 logements",
        "Vente de logements sociaux à leurs locataires simplifiée et surloyer systématique en cas de dépassement des plafonds de ressources",
        "Incitations fiscales à construire du logement privé dans les communes de plus de 40 % de logements sociaux"
      ],
      fiscalite: [
        "**Prélèvement forfaitaire unique (« flat tax ») sur les revenus de la location longue durée**, avec un amortissement accéléré",
        "**Suppression de l'IFI pour les logements loués en longue durée**",
        "TVA sur les logements neufs affectée aux maires des communes concernées",
        "**Aucun nouvel impôt pendant cinq ans** et **50 milliards d'euros d'impôts de production en moins**"
      ],
      normes: [
        "**Moratoire de cinq ans sur les normes de construction et d'habitation** (dont les prochains paliers de la RE2020)",
        "**Moratoire sur l'interdiction de louer les passoires thermiques** pendant le quinquennat",
        "Aides à la rénovation énergétique distribuées par les maires",
        "Objectif de **4 millions de logements en dix ans**, avec des zones d'accélération du logement (normes simplifiées, fiscalité allégée)"
      ],
      pouvoir: [
        "**Heures travaillées au-delà de 35 h exonérées** d'impôt et de cotisations salariales",
        "Temps de travail fixé librement par accord d'entreprise ; plus de cotisations patronales au-delà de la 37e heure",
        "Indemnisation du chômage limitée à 12 mois pour les moins de 50 ans ; trois jours de carence pour les arrêts maladie, dans le privé comme dans le public",
        "Allocation de 350 € dès le premier enfant"
      ],
      energie: [
        "**8 EPR supplémentaires**, en plus des 6 déjà prévus (14 nouveaux réacteurs)",
        "Énergies renouvelables développées « aux côtés du nucléaire », là où elles sont efficaces",
        "Plan Messmer pour la géothermie et le biométhane ; fret ferroviaire porté à 20 % d'ici la fin du quinquennat",
        "Baisse du prix de l'électricité pour les industriels ; même aide pour un véhicule électrique d'occasion que pour un neuf"
      ],
      retraites: [
        "**Âge légal porté progressivement à 65 ans** et **durée de cotisation à 45 ans**, en moins de dix ans",
        "Départs anticipés maintenus (carrière longue, handicap, incapacité, invalidité) ; un Français sur trois pourrait partir avant 65 ans",
        "**Capitalisation collective** généralisée en complément de la répartition ; **PER ouvert à chaque Français**, avec 500 € versés par l'État dès le premier emploi",
        "Pas de hausse des cotisations des actifs, pas de baisse des pensions"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "lis",
    name: "David Lisnard",
    party: "Nouvelle Énergie",
    initials: "DL",
    color: "#ff8a3d",
    status: { label: "Candidat déclaré", tone: "ok" },
    intro: "Maire de Cannes et président de l'Association des maires de France. Il a quitté LR le 31 mars 2026 et se présente avec Nouvelle Énergie, son propre mouvement : une candidature portée hors de l'appareil d'un grand parti.",
    content: {
      logique: [
        "**Déréglementer et baisser la fiscalité** pour libérer la construction et l'investissement privé"
      ],
      propriete: [
        "Assouplissement de l'accès au crédit pour les jeunes actifs sans gros apport",
        "Possibilité de **débloquer une partie de l'épargne retraite** (par capitalisation) pour acheter sa résidence principale"
      ],
      loyers: [
        "Refus de l'encadrement des loyers",
        "**Suppression de l'article 55 de la loi SRU** (quotas de 20 à 25 % de logements sociaux)",
        "Accélération des expulsions de squatteurs"
      ],
      fiscalite: [
        "**Suppression des droits de mutation (« frais de notaire »), de l'Impôt sur la Fortune Immobilière (IFI)** et des droits de succession",
        "Flat tax de 25 % sur les loyers",
        "Coupes massives dans les dépenses publiques pour baisser les impôts de production"
      ],
      normes: [
        "**Suppression du DPE** et des interdictions de louer les passoires thermiques",
        "Décentralisation / assouplissement du **ZAN** (Zéro Artificialisation Nette)",
        "Objectif de 500 000 logements/an"
      ],
      pouvoir: [
        "Réduction drastique de la dépense publique pour rapprocher le salaire brut du salaire net et abaisser les prélèvements obligatoires"
      ],
      energie: [
        "**Priorité au nucléaire** (prolongation des réacteurs à 60 ans, construction de nouveaux EPR et mini-réacteurs, relance de la recherche sur le traitement des déchets)",
        "**Fin des subventions dérogatoires aux énergies renouvelables intermittentes** jugées non pilotables"
      ],
      retraites: [
        "**Âge légal relevé à 65 ans et 43,5 annuités** comme préalable",
        "Transition vers un **système mixte** associant un socle minimal par répartition (complété par un minimum vieillesse à 1 000 €) et une **part obligatoire de capitalisation** (visant à terme 25 à 40 % des pensions)",
        "Fin des régimes spéciaux"
      ]
    }
  },

  /* ---------------------------------------------------------------- */
  {
    id: "rn",
    name: "Marine Le Pen",
    party: "RN",
    initials: "ML",
    color: "#5b7cf5",
    status: { label: "Candidate déclarée", tone: "ok" },
    intro: "Figure du Rassemblement national, finaliste de la présidentielle en 2017 et en 2022. Candidate déclarée depuis le 7 juillet 2026. Condamnée en appel dans l'affaire des assistants parlementaires européens, elle a formé un pourvoi en cassation, qui suspend la peine.",
    content: {
      logique: [
        "**Lever les contraintes environnementales et sociales** tout en soutenant le pouvoir d'achat et les propriétaires"
      ],
      propriete: [
        "**Portabilité des crédits immobiliers** (conserver son taux en changeant de bien)",
        "Assouplissement des conditions d'octroi du crédit (durée allongée)",
        "Mobilisation du foncier public"
      ],
      loyers: [
        "Moins de contraintes réglementaires sur les loyers et accélération des procédures en cas d'impayés ou de squat",
        "**Suppression de la loi SRU**"
      ],
      fiscalite: [
        "**Remplacement de l'IFI par un impôt sur la fortune financière** (excluant la résidence principale)",
        "Exonération des plus-values immobilières après 15 ans de détention",
        "Maintien des avantages LMNP"
      ],
      normes: [
        "**Suppression des interdictions de location liées au DPE** (rendu purement indicatif)",
        "**Suppression du ZAN**",
        "Création d'un prêt à taux zéro « 100 % Rénov » (enveloppe annoncée de 20 Md€)"
      ],
      pouvoir: [
        "Baisse de la TVA sur l'énergie et les produits de première nécessité",
        "Incitations aux hausses de salaires exonérées de cotisations",
        "Protectionnisme ciblé sur les filières stratégiques"
      ],
      energie: [
        "**Relance massive du nucléaire** (prolongation du parc existant et construction de nouveaux EPR)",
        "**Moratoire / arrêt de l'éolien** et suppression des tarifs préférentiels de rachat de l'électricité intermittente",
        "Sortie des règles européennes de fixation des prix de l'électricité et baisse de la TVA sur l'énergie"
      ],
      retraites: [
        "**Abrogation de la réforme de 2023** : départ progressif entre **60 et 62 ans** selon l'âge d'entrée dans la vie active (taux plein à 60 ans pour 40 annuités si début avant 20 ans, jusqu'à 42 annuités après 23 ans)",
        "Indexation des pensions sur l'inflation et maintien du système par répartition"
      ]
    }
  }
];
