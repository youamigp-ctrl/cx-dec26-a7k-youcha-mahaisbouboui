// Données du voyage — Cancún, 18 au 28 décembre 2026
// Vocabulaire québécois : déjeuner = matin, dîner = midi, souper = soir.

const TRIP = {
  start: "2026-12-18",
  end: "2026-12-28",
  hotel: "NYX Hotel Cancún — Sunset Suite",
};

// supp: (ancien champ, plus utilisé : voir HEALTH)
// dinner: souper du soir. cand=true → soir où un souper à la carte est possible (voir Restos → Mes soupers)
const DAYS = [
  {
    date: "2026-12-18", emoji: "✈️", title: "Arrivée à Cancún", short: "Arrivée · vol 13 h 10", travel: true, supp: "voyage",
    items: [
      { s: "10:10", txt: "Partir pour l'aéroport de Montréal (YUL)", sub: "Viser 3 h avant le vol international" },
      { s: "13:10", txt: "Vol AC 1882 Montréal → Cancún", sub: "Air Canada Rouge · 4 h 50 · repas payants à bord", key: true },
      { s: "18:00", txt: "Atterrissage à Cancún, aérogare 3" },
      { s: "18:15", e: "19:15", txt: "Immigration, douanes et bagages" },
      { s: "19:15", txt: "Sortir des portes : représentant MTS en polo rose et blanc + pantalon kaki, avec une pancarte", sub: "Montrer la confirmation (Gmail, favoris) ou une pièce d'identité avec photo", key: true, wa: "arrivee" },
      { s: "19:20", e: "19:50", txt: "Navette MTS vers la zone hôtelière" },
      { s: "20:00", txt: "Check-in au NYX, Sunset Suite", place: "NYX Hotel Cancun" },
      { s: "20:15", txt: "Guest Experience (lobby) : réserver TOUS les soupers à la carte", sub: "Voir Restos → Mes soupers. Si le bureau est fermé, y aller demain matin en premier.", key: true, link: "#restos/soupers" },
      { s: "20:30", txt: "Souper léger à l'hôtel, puis nuit complète de repos" },
    ],
    reminders: [
      "Passeports à portée de main (douanes)",
      "Quelques pesos ou dollars pour le pourboire du chauffeur de navette (non inclus)",
      "Ne montrer ni donner le bon de réservation à personne à l'intérieur de l'aéroport",
    ],
    tips: [
      "Après les douanes, des vendeurs de temps partagé vont t'aborder, parfois avec un badge MTS : ils ne sont PAS de MTS. Ne t'arrête pas, le vrai représentant est dehors, après les portes.",
      "Bagages compris dans la navette : 1 valise standard + 1 sac à main par personne. Un surplus peut être facturé au chauffeur.",
      "Chauffeur introuvable ? Écrire à MTS sur WhatsApp (+52 998 312 12 11), bouton ci-dessus.",
      "Le change à l'aéroport a un mauvais taux : ne change que le strict minimum.",
      "Même heure qu'à Montréal en décembre (UTC−5) : pas de décalage horaire.",
    ],
  },
  {
    date: "2026-12-19", emoji: "🌴", title: "100 % chill & détente", short: "Chill · plage", supp: "repos",
    items: [
      { s: "08:30", e: "10:00", txt: "Déjeuner tranquille face à la mer" },
      { s: "09:00", txt: "Si ce n'est pas fait : Guest Experience pour réserver les soupers", key: true, link: "#restos/soupers" },
      { s: "10:00", txt: "Navette du retour : confirmer l'heure de prise en charge avec le représentant MTS de l'hôtel", sub: "À faire au plus tard 24 h après l'arrivée. Pas de représentant ? Écrire à MTS sur WhatsApp. Préciser : vol AC 1885 à 18 h 55 (Expedia indique 18 h 30 par erreur).", key: true, wa: "retour" },
      { s: "10:00", e: "17:00", txt: "Plage de l'hôtel, piscine à débordement, repos" },
      { s: "18:10", txt: "Coucher de soleil (≈ 18 h 10)" },
    ],
    dinner: { cand: true },
    reminders: [
      "Demain, lever tôt : départ à 7 h 30 pour la plongée",
      "Préparer le sac de plongée : maillot, serviette, crème biodégradable, collation",
    ],
    tips: [
      "Premier jour au soleil : à l'ombre entre 11 h et 15 h, le soleil tape fort même en décembre.",
      "Tenue formelle pour les restos à la carte : pantalon long, chemise ou polo, chaussures fermées.",
    ],
  },
  {
    date: "2026-12-20", emoji: "🤿", title: "Plongée MUSA & La Isla", short: "Plongée · départ 7 h 30", supp: "plongee",
    items: [
      { s: "06:45", txt: "Déjeuner léger (rien de trop gras avant la plongée)" },
      { s: "07:30", txt: "Bus R-1/R-2 ou taxi vers le Sotavento Hotel (km 4)", place: "Hotel Sotavento Cancun" },
      { s: "08:00", e: "12:30", txt: "Baptême de plongée MUSA avec Solo Buceo", sub: "Pratique en piscine + 2 immersions : statues du MUSA et récif de Manchones", key: true },
      { s: "13:00", e: "16:00", txt: "Retour au NYX : dîner léger, douche et repos" },
      { s: "16:30", e: "19:00", txt: "La Isla Shopping Village : grande roue, canaux", sub: "Coucher de soleil ≈ 18 h 10", place: "La Isla Cancun" },
    ],
    dinner: { cand: true, note: "Option : Elephantai (resto à l'extérieur, peut coûter cher : à décider)" },
    reminders: [
      "Réservation Solo Buceo : Gmail (favoris)",
      "Ce soir : vérifier les billets Xcaret dans l'app Xcaret (tél. de Youcef)",
      "Ce soir : repérer l'arrêt (paradero) du Beach Palace pour la navette Xcaret de 7 h 25",
    ],
    tips: [
      "Bien boire avant et après la plongée.",
      "Un rhume ou des sinus bouchés ? Le dire au divemaster avant de plonger.",
      "Crème solaire biodégradable seulement (zone de récif protégée).",
      "Pas d'avion dans les 24 h après une plongée. Aucun souci, le vol est le 28.",
      "Coucher tôt : lever vers 6 h 30 demain.",
    ],
  },
  {
    date: "2026-12-21", emoji: "🦜", title: "Parc Xcaret", short: "Xcaret · navette 7 h 25", travel: true, supp: "excursion",
    items: [
      { s: "06:30", txt: "Lever, déjeuner rapide" },
      { s: "07:10", txt: "Marcher jusqu'au paradero (arrêt) du Beach Palace", place: "Beach Palace Cancun" },
      { s: "07:25", txt: "Prise en charge par la navette Xcaret", sub: "Billet dans l'app Xcaret · passeport exigé à l'entrée", key: true },
      { s: "09:00", txt: "Arrivée au parc : casiers et organisation" },
      { s: "09:00", e: "11:30", txt: "Faune & nature à la fraîche : volière, tortues, aquarium de récifs" },
      { s: "11:30", e: "12:30", txt: "Pavillon des papillons (Mariposario), au moment où ils sont le plus actifs" },
      { s: "12:30", e: "14:00", txt: "Rivière souterraine (Río Azul ou Río Maya), 45 min en gilet", sub: "Moins de monde : une partie des visiteurs mange à cette heure-là" },
      { s: "14:00", e: "15:00", txt: "Dîner dans un resto du parc (non inclus dans le billet)", sub: "Viser poisson ou végé : voir Phrases → Au resto" },
      { s: "15:00", e: "17:15", txt: "Village maya, cimetière coloré (Puente al Paraíso), plages et caletas à votre rythme" },
      { s: "17:30", txt: "Entrer au théâtre Gran Tlachco", sub: "Places au premier arrivé : section centrale, rangées du milieu", key: true },
      { s: "19:00", e: "21:00", txt: "Spectacle « México Espectacular »" },
      { s: "21:15", txt: "Navette retour vers Cancún", sub: "Confirmer l'heure et le point de rendez-vous du retour dès l'arrivée au parc" },
      { s: "22:30", txt: "Arrivée au NYX" },
    ],
    dinner: { cand: false, note: "Souper au parc, avant le spectacle (snack en entrant au théâtre)" },
    reminders: [
      "PASSEPORT : exigé sur le billet (« Present identification »)",
      "Repas et boissons NON inclus dans votre billet : carte + pesos",
      "Maillot, serviette, sandales d'eau, crème solaire biodégradable (les crèmes chimiques sont interdites dans le parc)",
    ],
    tips: [
      "Le spectacle est inclus dans le billet, pas de réservation séparée.",
      "Acheter boisson et collation AVANT d'entrer au théâtre, puis ne plus bouger.",
      "Le parc fait 80 hectares : suivre l'ordre de la journée évite de revenir sur ses pas.",
      "Au resto : « ¿Este plato lleva cerdo o vino? » (Ce plat contient-il du porc ou du vin ?)",
    ],
  },
  {
    date: "2026-12-22", emoji: "🏛️", title: "Musée Maya & préparation", short: "Musée Maya · repos", supp: "repos",
    items: [
      { s: "09:30", e: "10:30", txt: "Déjeuner à l'hôtel" },
      { s: "10:45", e: "12:30", txt: "Bus R-1 (5 min) → Musée Maya de Cancún + site de San Miguelito", sub: "≈ 90 MXN par personne à l'entrée · visite au frais", place: "Museo Maya de Cancun" },
      { s: "12:00", txt: "Secretoo : le solde à payer s'affiche vers midi", key: true },
      { s: "12:30", e: "19:00", txt: "Repos et piscine au NYX" },
      { s: "17:00", txt: "Secretoo : lire l'heure de prise en charge confirmée par Enrique, et le contacter (le bouton devient orange)", key: true },
      { s: "21:30", txt: "Coucher tôt (départ 5 h 30 demain)" },
    ],
    dinner: { cand: true, note: "Idéal : bar à sushis Umami tôt (sans réservation), puis dodo" },
    reminders: [
      "Sac de demain : pesos pour le solde du guide + taxe d'appareils 60 MXN × 2",
      "Maillot, serviette, t-shirt anti-UV, chapeau, lunettes, bouteille d'eau, collations",
      "Un peu de monnaie pour souvenirs et pourboire (facultatif)",
    ],
    tips: [
      "Au cénote, AUCUNE crème solaire, même biodégradable : mettre le t-shirt anti-UV.",
      "Accès rapide aux infos Secretoo : le raccourci sur l'écran d'accueil (tél. de Youcef).",
    ],
  },
  {
    date: "2026-12-23", emoji: "🛕", title: "Chichén Itzá, cénote & Valladolid", short: "Chichén Itzá · 5 h 30", travel: true, supp: "excursion",
    items: [
      { s: "05:00", txt: "Lever : collations dans le sac" },
      { s: "05:30", txt: "Prise en charge par Enrique devant le lobby du NYX", sub: "Heure à confirmer la veille dans l'espace client Secretoo", key: true },
      { s: "08:00", e: "10:30", txt: "Visite guidée de Chichén Itzá dès l'ouverture", sub: "Taxe appareils électroniques : 60 MXN par personne" },
      { s: "11:15", e: "13:30", txt: "Baignade au cénote Yokdzonot + dîner pesco-végé/halal de la coopérative maya" },
      { s: "14:00", e: "15:00", txt: "Valladolid : visite guidée et temps libre dans le centre colonial" },
      { s: "17:30", e: "18:00", txt: "Retour au NYX Hotel" },
    ],
    dinner: { cand: true, note: "Journée longue : un souper simple est sans doute préférable" },
    reminders: [
      "Payer le solde à Enrique en pesos",
      "Pas de crème solaire au cénote : t-shirt anti-UV",
      "Pourboire au guide (facultatif, en pesos)",
    ],
    tips: [
      "Beaucoup de vendeurs sur le site : « No, gracias » avec le sourire suffit.",
      "Peu d'ombre sur l'esplanade : chapeau et eau.",
      "Une réclamation ? À faire sur place au guide : après l'excursion, Secretoo ne peut plus intervenir.",
    ],
  },
  {
    date: "2026-12-24", emoji: "🎄", title: "Réveillon de Noël au NYX", short: "Repos · réveillon", supp: "repos",
    items: [
      { s: "09:00", e: "18:00", txt: "Journée 100 % confort : plage, piscine, cocktails sans alcool" },
      { s: "19:00", txt: "Réveillon organisé par l'hôtel", sub: "Heure et tenue à confirmer au Guest Experience", key: true },
    ],
    dinner: { cand: false, note: "Réveillon de l'hôtel" },
    reminders: [],
    tips: [
      "Buffet du réveillon : privilégier poisson, fruits de mer et végé. Demander pour les sauces (vin) et les desserts (gélatine, liqueur).",
      "« ¿Este plato lleva cerdo, vino o gelatina? »",
    ],
    ideas: [
      "Marcher pieds dans l'eau au lever du soleil (≈ 7 h 20)",
      "Massage ou spa de l'hôtel (réserver un peu d'avance)",
    ],
  },
  {
    date: "2026-12-25", emoji: "🎁", title: "Noël — repos total", short: "Repos total", supp: "repos",
    items: [
      { s: "09:00", e: "18:00", txt: "Journée 100 % confort : aucune excursion" },
    ],
    dinner: { cand: true },
    reminders: [
      "Pour demain : permis de conduire (voiture de golf) + pesos (1 100 MXN pour la voiture, ferry, dîner)",
    ],
    tips: [],
    ideas: [
      "Petit site maya El Rey (km 17,5, ≈ 1 h ; vérifier l'ouverture, c'est un jour férié)",
      "Kayak ou paddle si l'hôtel en prête",
    ],
  },
  {
    date: "2026-12-26", emoji: "🏝️", title: "Isla Mujeres", short: "Isla Mujeres · 9 h 30", travel: true, supp: "excursion",
    items: [
      { s: "09:30", txt: "Bus R-1 jusqu'à l'embarcadère de Playa Tortugas", place: "Ultramar Playa Tortugas Cancun" },
      { s: "10:00", e: "10:30", txt: "Traversée en ferry Ultramar", sub: "Billets au guichet du ponton" },
      { s: "10:30", txt: "Voiture de golf : agence sur Av. Rueda Medina", sub: "1 100 MXN pour 8 h · retour impératif à 18 h 30", key: true },
      { s: "10:45", e: "13:30", txt: "Tour de l'île : falaises de Punta Sur", place: "Punta Sur Isla Mujeres" },
      { s: "13:30", e: "17:45", txt: "Baignade, détente et dîner à Playa Norte", place: "Playa Norte Isla Mujeres" },
      { s: "18:00", e: "18:15", txt: "Coucher de soleil à Playa Norte (≈ 18 h 08)" },
      { s: "18:20", txt: "3 min en voiture de golf jusqu'à l'agence" },
      { s: "18:30", txt: "Rendre la voiture de golf, Av. Rueda Medina", key: true },
      { s: "18:45", e: "19:00", txt: "2 min de marche jusqu'au quai, ferry retour vers Cancún" },
      { s: "19:45", txt: "Retour au NYX (estimation)" },
    ],
    dinner: { cand: true, note: "Retour vers 19 h 45 : souper à la carte possible vers 20 h 30" },
    reminders: [
      "Permis de conduire pour la voiture de golf",
      "Pesos : voiture 1 100 MXN + ferry + dîner",
      "Maillot, serviette, crème biodégradable",
    ],
    tips: [
      "En arrivant, vérifier au guichet l'heure des derniers ferries du retour.",
      "Rues étroites et voitures de golf partout : rouler doucement.",
      "Dîner à Playa Norte : poisson grillé ou fruits de mer, demander « sin vino, sin cerdo ».",
    ],
  },
  {
    date: "2026-12-27", emoji: "🛍️", title: "Cancún Centro : Mercado 28 & Las Palapas", short: "Centro · bus 15 h 30", supp: "repos",
    items: [
      { s: "09:00", e: "15:00", txt: "Plage au NYX ou arrêt photo au mirador de Playa Delfines", place: "Playa Delfines Cancun" },
      { s: "15:30", txt: "Bus R-2 devant le NYX vers le centre-ville (25 min)" },
      { s: "16:00", e: "18:00", txt: "Mercado 28 : artisanat, vanille mexicaine, souvenirs", place: "Mercado 28 Cancun" },
      { s: "18:15", e: "20:30", txt: "Parque Las Palapas (10 min à pied) : ambiance familiale, marquesitas", place: "Parque Las Palapas Cancun" },
      { s: "20:45", txt: "Retour au NYX en bus R-2 (ou taxi)" },
    ],
    dinner: { cand: false, note: "Souper sur place à Las Palapas" },
    reminders: [
      "Pesos en petites coupures (marché, bus, street food)",
      "Ce soir : commencer les valises",
      "Revoir l'heure de la navette MTS confirmée le 19, et la noter dans Mes notes si ce n'est pas fait",
    ],
    tips: [
      "Mercado 28 : on négocie poliment. Commencer autour de la moitié du prix annoncé et rester souriant.",
      "Street food : « al pastor », « chorizo », « carnitas » = PORC. Viser marquesitas, esquites, elotes, tacos de pescado ou de camarón.",
      "Le dimanche soir, Las Palapas est plein de familles mexicaines, c'est l'ambiance recherchée.",
    ],
  },
  {
    date: "2026-12-28", emoji: "🧳", title: "Derniers instants & départ", short: "Départ · vol 18 h 55", travel: true, supp: "voyage",
    items: [
      { s: "09:00", e: "11:30", txt: "Dernier bain de mer et bagages" },
      { s: "12:00", txt: "Check-out", key: true },
      { s: "12:30", txt: "Navette MTS vers l'aéroport : heure confirmée le 19 avec MTS", sub: "12 h 30 n'est qu'une estimation de l'ancien planning. Être dans le hall 15 min avant l'heure confirmée, avec la confirmation ou une pièce d'identité.", key: true, wa: "retour" },
      { s: "18:55", txt: "Vol AC 1885 Cancún → Montréal, aérogare 3", key: true },
      { s: "23:10", txt: "Arrivée à Montréal (YUL)" },
    ],
    reminders: [
      "Passeports",
      "Manteaux d'hiver dans le bagage de cabine : il fera froid à 23 h à Montréal !",
      "Garder quelques pesos pour manger à l'aéroport",
    ],
    tips: [],
  },
];

// Avant le départ (affiché sur « Aujourd'hui » avant le 18 décembre)
const PRETRIP = [
  "Enregistrement en ligne Air Canada (ouvre 24 h avant : jeudi 17 déc., 13 h 10)",
  "Check-in en ligne au NYX (lien dans la confirmation, Gmail, autre compte)",
  "Passeports + permis de conduire (voiture de golf à Isla Mujeres)",
  "Pesos en liquide : solde Chichén + taxe 2 × 60 MXN, voiture de golf 1 100 MXN, ferry, bus, pourboires, marché",
  "Navette du retour : on confirme l'heure avec MTS le 19 déc. (déjà prévu dans le planning)",
  "Vérifier les billets Xcaret dans l'app Xcaret (tél. de Youcef)",
  "Raccourci Secretoo sur l'écran d'accueil (tél. de Youcef)",
  "Tenue formelle pour les restos : pantalon, chemise ou polo, chaussures fermées",
  "T-shirts anti-UV + crème solaire biodégradable",
  "Maillots, serviette pour les excursions, sandales d'eau",
  "Stock santé dans le bagage de cabine : Bio-K+, Krono Lytes, magnésium, safran affron, L-citrulline, L-théanine, Lindt 85 %, GABA + berbérine",
  "Bio-K+ : le 18, 1 capsule chacun au déjeuner + 1 avant le vol, puis 1 par jour du 19 au 28",
  "Captures d'écran des confirmations importantes (si pas de réseau)",
  "Installer cette app sur les 2 iPhone et l'ouvrir une fois en Wi-Fi",
  "Plan : réserver tous les soupers au Guest Experience dès l'arrivée (voir Restos → Mes soupers)",
];

// ---------- PROGRAMME SANTÉ / SUPPLÉMENTATION ----------
// Lui = Youcef · Elle = sa conjointe (sa routine GABA + berbérine reste inchangée).
// Rappel prudent, pas un avis médical.
const HEALTH = {
  // Déjeuner : 8 h 30 par défaut, sinon l'heure réelle du déjeuner ce jour-là
  morningDefault: "08:30",
  morningTimes: { "2026-12-18": "08:00", "2026-12-20": "06:45", "2026-12-21": "06:30", "2026-12-22": "09:30", "2026-12-23": "05:00", "2026-12-28": "09:00" },
  // Soir : 22 h par défaut (30 à 60 min avant le coucher)
  eveningDefault: "22:00",
  eveningTimes: { "2026-12-21": "22:45", "2026-12-22": "21:00", "2026-12-28": "23:59" },
  eveningNotes: {
    "2026-12-21": "Dès le retour de Xcaret (arrivée vers 22 h 30).",
    "2026-12-22": "Plus tôt ce soir : coucher à 21 h 30, départ à 5 h 30 demain.",
    "2026-12-28": "En rentrant à la maison (atterrissage à 23 h 10).",
  },
  // Formule énergie/focus (Lui) : L-citrulline 5 g + L-théanine 250 mg (1 capsule) dans un grand verre d'eau
  energy: {
    "2026-12-19": { t: "21:00", note: "Après le souper." },
    "2026-12-20": { t: "17:00", note: "Avant le souper (bien après la plongée)." },
    "2026-12-22": { t: "17:00", note: "Avant le souper." },
    "2026-12-24": { t: "17:30", note: "Entre 17 h et 18 h, avant le réveillon." },
    "2026-12-25": { t: "17:30", note: "Entre 17 h et 18 h, pour la soirée de Noël." },
    "2026-12-26": { t: "20:00", note: "De retour du ferry. Après une journée au soleil : boire un grand verre d'eau avant, et sauter si tu te sens à plat." },
    "2026-12-27": { t: "15:00", note: "Selon la dispo, par exemple avant de partir au centre-ville." },
  },
  noEnergy: {
    "2026-12-21": "Pas de formule énergie aujourd'hui (Xcaret).",
    "2026-12-23": "Pas de formule énergie aujourd'hui (Chichén Itzá).",
    "2026-12-28": "Pas de formule énergie aujourd'hui (vol de retour).",
  },
  // Krono Lytes Fizz : 1 comprimé chacun dans une bouteille d'eau (10 comprimés = 4 jours × 2 + 2 en réserve)
  lytes: {
    "2026-12-20": { t: "13:00", note: "Au retour de la plongée." },
    "2026-12-21": { t: "12:00", note: "À midi, pendant Xcaret." },
    "2026-12-23": { t: "11:30", note: "En fin de matinée, à Chichén Itzá." },
    "2026-12-26": { t: "14:00", note: "À Playa Norte." },
  },
  diveNote: { "2026-12-20": "Avant la plongée : seulement le Bio-K+, rien d'autre." },
};

// ---------- RESTAURANTS ----------
// Options pour la planification des soupers
const DINNER_OPTS = {
  "": { label: "— à décider —" },
  buffet: { label: "Buffet / resto sans réservation", formal: false },
  chianti: { label: "Chianti (italien)", formal: true, menu: "chianti", resa: true },
  teppan: { label: "Umami — table Teppanyaki", formal: true, menu: "umami", resa: true },
  sushi: { label: "Umami — bar à sushis", formal: true, menu: "umami", resa: false },
  elephantai: { label: "Elephantai (extérieur, payant)", formal: false },
  autre: { label: "Autre", formal: false },
};
// Proposition de départ : modifiable dans l'app (Restos → Mes soupers)
const DINNER_DEFAULT = {
  "2026-12-19": { r: "chianti", t: "19:30" },
  "2026-12-20": { r: "", t: "19:30" },
  "2026-12-22": { r: "sushi", t: "18:00" },
  "2026-12-23": { r: "buffet", t: "19:30" },
  "2026-12-25": { r: "teppan", t: "19:30" },
  "2026-12-26": { r: "chianti", t: "20:30" },
};

const RISK = {
  g: { cls: "g", label: "🟢 Sûr" },
  y: { cls: "y", label: "🟡 Alcool" },
  o: { cls: "o", label: "🟠 À vérifier" },
  go: { cls: "o", label: "🟢/🟠 À vérifier" },
  yo: { cls: "y", label: "🟡/🟠 Alcool + à vérifier" },
};

const MENUS = {
  chianti: {
    name: "Chianti",
    sub: "Italien · NYX",
    logistics: [
      "Réserver au Guest Experience (lobby). Pas OpenTable (réservé aux clients extérieurs).",
      "Tenue formelle : pantalon long, chemise ou polo, chaussures fermées. Pas de short ni de sandales.",
      "Service de 18 h à 23 h.",
      "Site du NYX : « 1 souper offert par tranche de 3 nuits » en tout-inclus.",
    ],
    paid: "La section « CHIANTI GOURMET » est entièrement payante (ex. Ravioli di Aragosta 1 280 MXN, Risotto ai Frutti di Mare 965 MXN, Fettuccine al Salmone 530 MXN). Granita alle Mandorle aussi (astérisque).",
    avoid: [
      ["Porc caché", "Parmigiana Pugliese (mortadelle), Orecchiette alla Boscaiola (guanciale), Spaghetti alla Carbonara, Fettuccine alla Amatriciana (pancetta), Pizza Quattro Stagioni (salami, prosciutto), Filetto di Maiale"],
      ["Viande / volaille", "Carpaccio di Manzo, Spaghetti con Ragout di Polpette, Lasagna alla Bolognese, Pollo in Salsa Alfredo, Cotoletta alla Milanese, Braciola alla Barese, Pappardelle del Bosco, Tagliata, Ossobucco, Abbacchio alla Romana"],
    ],
    sections: [
      { name: "Entrées & salades", items: [
        { n: "Fritto Misto Italiano", ty: "Pesco", r: "o", o: "Calamars, crevettes, anchois, courgettes frits, sauce pomodoro.", ask: "¿La freidora es solo para mariscos?" },
        { n: "Vongole in Padella", ty: "Pesco", r: "y", o: "Palourdes sautées au vin blanc, ail, persil, piment.", ask: "¿Se puede preparar sin vino?" },
        { n: "Calamari Ripieni alla Pugliese", ty: "Pesco", r: "g", o: "Encornets farcis aux tentacules, câpres, olives, tomates cerises." },
        { n: "Melanzane alla Parmigiana", ty: "Végé", r: "g", o: "Aubergines, mozzarella, parmesan, pomodoro. ⚠️ Ne pas confondre avec la Parmigiana PUGLIESE (porc)." },
        { n: "Minestrone della Nonna", ty: "Végé", r: "o", o: "Soupe de légumes et pâtes. Demander un bouillon de légumes.", ask: "¿El caldo es de verduras? Vegetable broth only?" },
        { n: "Vellutata di Zucca", ty: "Végé", r: "g", o: "Velouté de courge servi dans son pain maison." },
        { n: "Insalata Caprese", ty: "Végé", r: "g", o: "Mozzarella fraîche, tomates, basilic, pesto de pistache." },
        { n: "Insalata Lombarda", ty: "Végé", r: "y", o: "Gorgonzola, roquette, pignons, poires pochées au VIN ROUGE.", ask: "¿Sin las peras al vino, por favor?" },
        { n: "Insalata Caesar", ty: "Pesco", r: "o", o: "Romaine, croûtons, parmesan. Vérifier que la sauce est à base d'anchois, sans viande.", ask: "¿El aderezo César lleva carne o tocino?" },
      ]},
      { name: "Pâtes, risottos & pizzas", items: [
        { n: "Gnocchi al Pesto Siciliano", ty: "Pesco", r: "g", o: "Gnocchis maison, thon poêlé, pesto de pistache." },
        { n: "Fettuccine alla Arrabiata con Gamberoni", ty: "Pesco", r: "g", o: "Grosses crevettes, sauce tomate pimentée, persil, basilic." },
        { n: "Tortelli ai Quattro Formaggi", ty: "Végé", r: "g", o: "Pâtes farcies aux 4 fromages, sauce aurora (tomate-crème)." },
        { n: "Rigatoni alla Norma", ty: "Végé", r: "g", o: "Aubergines confites, pomodoro, basilic." },
        { n: "Spaghetti Cacio e Pepe", ty: "Végé", r: "g", o: "Crème de pecorino et poivre noir." },
        { n: "Risotto Carciofi e Funghi", ty: "Végé", r: "yo", o: "Champignons, artichauts. Souvent déglacé au vin blanc et cuit au bouillon.", ask: "¿Sin vino y con caldo de verduras?" },
        { n: "Pizza Margherita", ty: "Végé", r: "g", o: "Tomate, mozzarella, basilic." },
        { n: "Pizza Vegetariana", ty: "Végé", r: "g", o: "Légumes grillés à l'huile d'olive, mozzarella." },
        { n: "Pizza del Sarto", ty: "Pesco", r: "g", o: "Anchois, champignons, olives kalamata, tomates cerises, roquette." },
      ]},
      { name: "Poissons", items: [
        { n: "Pesce al Forno", ty: "Pesco", r: "g", o: "Poisson du jour au four, tomate, câpres, olives, polenta." },
        { n: "Salmone con Caponata di Verdure", ty: "Pesco", r: "g", o: "Saumon grillé, légumes rôtis, écrasé de pommes de terre au safran." },
        { n: "Tonno alla Griglia", ty: "Pesco", r: "y", o: "Thon grillé, purée de chou-fleur, RÉDUCTION DE VIN ROUGE.", ask: "¿Sin la reducción de vino tinto?" },
      ]},
      { name: "Desserts", items: [
        { n: "Tiramisú", ty: "", r: "y", o: "Peut contenir de la liqueur (Amaretto, Marsala).", ask: "¿El tiramisú lleva licor?" },
        { n: "Cannolo Siciliano", ty: "", r: "go", o: "Ricotta et chocolat dans une coque frite.", ask: "¿La masa se fríe en aceite vegetal?" },
        { n: "Pannacotta", ty: "", r: "o", o: "Gélatine, souvent animale.", ask: "¿Lleva gelatina?" },
        { n: "Brioche di Messina", ty: "", r: "g", o: "Brioche et glace vanille." },
        { n: "Affogato al Caffè", ty: "", r: "g", o: "Glace vanille noyée dans un espresso." },
      ]},
    ],
  },
  umami: {
    name: "Umami",
    sub: "Asiatique · Teppanyaki & sushis · NYX",
    logistics: [
      "Teppanyaki : réservation obligatoire au Guest Experience, séjour d'au moins 5 nuits.",
      "Bar à sushis : 1 souper (séjour d'au moins 3 nuits), SANS réservation, premier arrivé premier servi.",
      "Tenue formelle. Service de 18 h à 23 h. Pas OpenTable.",
      "Teppanyaki : la plaque est partagée avec le porc et le poulet. Demander qu'elle soit nettoyée avant votre cuisson.",
    ],
    paid: "",
    avoid: [
      ["Porc / poulet", "Gyoza (porc), Tori Kara Age (poulet frit), Tori Don (poulet teriyaki), Yakimeshi con Pollo"],
    ],
    sections: [
      { name: "Entrées & salades", items: [
        { n: "Edamame", ty: "Végé", r: "g", o: "Fèves de soja vapeur et sel." },
        { n: "Seaweed Salad", ty: "Végé", r: "g", o: "Algues marinées et sésame." },
        { n: "Akami Salad", ty: "Pesco", r: "g", o: "Thon saisi, laitues, avocat, vinaigrette balsamique au sésame." },
        { n: "Gyoza Vegetariana", ty: "Végé", r: "go", o: "Raviole aux légumes. Cuisson séparée des gyozas au porc ?", ask: "¿Se cocinan aparte de las gyozas de cerdo?" },
        { n: "Tako Sunomono", ty: "Pesco", r: "y", o: "Concombre, algues, nouilles, poulpe. Marinade au mirin (alcool).", ask: "¿Lleva mirin o sake?" },
        { n: "Agedashi-Tofu", ty: "Végé", r: "yo", o: "Tofu frit, bonite. Sauce tsuyu avec dashi et mirin.", ask: "¿La salsa lleva mirin?" },
      ]},
      { name: "Soupes & nouilles", items: [
        { n: "Miso Shiru", ty: "Pesco", r: "yo", o: "Soupe miso, tofu, algues. Bouillon dashi, parfois une larme de mirin ou de sake.", ask: "¿Lleva mirin o sake?" },
        { n: "Sou Udon", ty: "Pesco", r: "yo", o: "Nouilles udon dans un bouillon dashi/mirin.", ask: "¿El caldo lleva mirin o sake?" },
      ]},
      { name: "Fritures & brochettes", items: [
        { n: "Cheese Kushiage", ty: "Végé", r: "o", o: "Brochettes de manchego panées. Friteuse partagée avec le poulet ?", ask: "¿La freidora es compartida con pollo?" },
        { n: "Ebi Kushiage", ty: "Pesco", r: "o", o: "Brochettes de crevettes panées.", ask: "¿La freidora es compartida con pollo?" },
        { n: "Camarón Roca", ty: "Pesco", r: "o", o: "Crevettes tempura, mayo épicée.", ask: "¿La freidora es compartida con pollo?" },
      ]},
      { name: "Riz", items: [
        { n: "Kaisen Don", ty: "Pesco", r: "g", o: "Riz garni de sashimi de thon, saumon, poisson du jour." },
        { n: "Yakimeshi Vegetariano", ty: "Végé", r: "o", o: "Riz frit aux légumes et œuf, cuit sur la plaque teppan.", ask: "¿Puede limpiar la plancha antes?" },
        { n: "Yakimeshi con Camarón", ty: "Pesco", r: "o", o: "Riz frit aux crevettes. Préciser sans viande, plaque nettoyée.", ask: "¿Sin carne, y con la plancha limpia?" },
      ]},
      { name: "Sashimi & nigiri", items: [
        { n: "Sashimi Mixto", ty: "Pesco", r: "g", o: "Saumon, thon, poisson du jour (coupe fine ou épaisse)." },
        { n: "Nigiri Maguro", ty: "Pesco", r: "g", o: "Thon." },
        { n: "Nigiri Shiromi", ty: "Pesco", r: "g", o: "Poisson du jour." },
        { n: "Nigiri Tako", ty: "Pesco", r: "g", o: "Poulpe." },
        { n: "Nigiri Masago", ty: "Pesco", r: "g", o: "Œufs de poisson volant." },
        { n: "Nigiri Ikura", ty: "Pesco", r: "g", o: "Œufs de saumon." },
      ]},
      { name: "Temaki & makis", items: [
        { n: "Spicy Tuna Temaki", ty: "Pesco", r: "g", o: "Thon épicé, concombre, avocat." },
        { n: "Yasai Maki", ty: "Végé", r: "g", o: "Carotte, concombre, laitue, avocat." },
        { n: "Kaizoku Maki", ty: "Pesco", r: "g", o: "Crevette, saumon, thon, concombre, avocat, topping épicé." },
        { n: "Spicy Shake Maki", ty: "Pesco", r: "g", o: "Saumon épicé, avocat, concombre, sésame." },
        { n: "Ebi Tempura Temaki", ty: "Pesco", r: "o", o: "Crevette tempura : friteuse partagée ?", ask: "¿La freidora es compartida con pollo?" },
        { n: "Kanikama Maki", ty: "Pesco", r: "y", o: "Sauce anguille (mirin/sake) : demander sans.", ask: "Sin salsa de anguila, por favor." },
        { n: "Shakekawa Temaki", ty: "Pesco", r: "yo", o: "Peau de saumon frite + sauce anguille : demander sans.", ask: "Sin salsa de anguila, por favor." },
      ]},
      { name: "Desserts", items: [
        { n: "Mitsumame", ty: "", r: "g", o: "Fruits, litchis, agar-agar (100 % végétal, sans gélatine)." },
        { n: "Cheesecake de Matcha", ty: "", r: "o", o: "Gélatine animale ?", ask: "¿Lleva gelatina?" },
        { n: "Pastel de Yuzu", ty: "", r: "o", o: "Chocolat blanc et yuzu. Gélatine ?", ask: "¿Lleva gelatina?" },
      ]},
    ],
  },
};

// ---------- PHRASES ----------
const PHRASES = [
  { cat: "Au resto (halal)", items: [
    { fr: "Nous ne mangeons ni porc, ni viande, ni poulet : seulement poisson, fruits de mer et légumes.", es: "No comemos cerdo, ni carne, ni pollo. Solo pescado, mariscos y verduras." },
    { fr: "Sans alcool s'il vous plaît : est-ce que ce plat contient du vin, du saké ou du mirin ?", es: "Sin alcohol, por favor. ¿Este plato lleva vino, sake o mirin?" },
    { fr: "Le bouillon est-il de légumes ou de poulet ?", es: "¿El caldo es de verduras o de pollo?" },
    { fr: "La friteuse est-elle partagée avec le poulet ou le porc ?", es: "¿La freidora es compartida con pollo o cerdo?" },
    { fr: "Pouvez-vous nettoyer la plaque avant de cuire notre plat ?", es: "¿Puede limpiar la plancha antes de cocinar lo nuestro, por favor?" },
    { fr: "Sans sauce anguille, s'il vous plaît.", es: "Sin salsa de anguila, por favor." },
    { fr: "Ce dessert contient-il de la gélatine ?", es: "¿Este postre lleva gelatina?" },
    { fr: "Est-ce inclus dans le tout-inclus ?", es: "¿Está incluido en el todo incluido?" },
    { fr: "Nous sommes musulmans, c'est très important pour nous. Merci de votre aide !", es: "Somos musulmanes, es muy importante para nosotros. ¡Gracias por su ayuda!" },
    { fr: "Est-ce que ça contient du porc ?", es: "¿Tiene carne de cerdo?" },
  ]},
  { cat: "Guest Experience (réservations)", items: [
    { fr: "Nous voulons réserver tous nos soupers à la carte du séjour maintenant.", es: "Queremos reservar ahora todas nuestras cenas a la carta de la estancia.", en: "We'd like to book all our à la carte dinners for our stay now." },
    { fr: "Pour 10 nuits, à combien de soupers avons-nous droit au Chianti, au Teppanyaki et au bar à sushis ?", es: "Para 10 noches, ¿a cuántas cenas tenemos derecho en Chianti, en el Teppanyaki y en la barra de sushi?", en: "For 10 nights, how many dinners do we get at Chianti, at the Teppanyaki and at the sushi bar?" },
    { fr: "Ces quotas sont-ils séparés ou combinés ?", es: "¿Se cuentan por separado o juntos?", en: "Are these counted separately or together?" },
    { fr: "Pouvez-vous noter sur nos réservations : pas de porc, pas d'alcool en cuisine, pesco-végétarien ?", es: "¿Puede anotar en las reservas: sin cerdo, sin alcohol en la cocina, pescetarianos?", en: "Can you note on our bookings: no pork, no alcohol in cooking, pescatarian?" },
    { fr: "Le souper du 24 décembre est-il un événement spécial ? Faut-il réserver ? Quelle tenue ?", es: "¿La cena del 24 de diciembre es un evento especial? ¿Hay que reservar? ¿Qué código de vestimenta?", en: "Is the Dec 24 dinner a special event? Do we need to book? What's the dress code?" },
  ]},
  { cat: "Transport", items: [
    { fr: "Ce bus va-t-il au centre-ville ?", es: "¿Este camión va al centro?" },
    { fr: "Ce bus va-t-il à Playa Tortugas ?", es: "¿Este camión va a Playa Tortugas?" },
    { fr: "Pouvez-vous nous laisser au Mercado 28 ?", es: "¿Nos puede bajar en el Mercado 28, por favor?" },
    { fr: "Où est l'arrêt du Beach Palace ?", es: "¿Dónde está el paradero del Beach Palace?" },
    { fr: "Combien ça coûte jusqu'au NYX, zone hôtelière km 11,5 ?", es: "¿Cuánto cuesta al hotel NYX, zona hotelera kilómetro 11.5?" },
    { fr: "À quelle heure part le dernier ferry ?", es: "¿A qué hora sale el último ferry?" },
  ]},
  { cat: "Au marché", items: [
    { fr: "Combien ça coûte ?", es: "¿Cuánto cuesta?" },
    { fr: "Pouvez-vous me faire un rabais ?", es: "¿Me hace un descuento?" },
    { fr: "C'est un peu cher pour moi.", es: "Es un poco caro para mí." },
    { fr: "Je regarde seulement, merci.", es: "Solo estoy mirando, gracias." },
    { fr: "Non merci.", es: "No, gracias." },
  ]},
  { cat: "Politesse & dépannage", items: [
    { fr: "Merci, très gentil.", es: "Gracias, muy amable." },
    { fr: "Parlez-vous anglais ?", es: "¿Habla inglés?" },
    { fr: "Où sont les toilettes ?", es: "¿Dónde está el baño?" },
    { fr: "L'addition, s'il vous plaît.", es: "La cuenta, por favor." },
    { fr: "J'ai besoin d'un médecin.", es: "Necesito un médico." },
    { fr: "Où est la pharmacie la plus proche ?", es: "¿Dónde está la farmacia más cercana?" },
  ]},
];

// ---------- INFOS ----------
const INFOS = [
  { title: "✈️ Vols Air Canada Rouge", rows: [
    ["Aller · ven. 18 déc.", "AC 1882 · YUL 13 h 10 → CUN 18 h 00 (aérogare 3)"],
    ["Retour · lun. 28 déc.", "AC 1885 · CUN 18 h 55 (aérogare 3) → YUL 23 h 10"],
    ["Billets", "Gmail (favoris)"],
  ]},
  { title: "🏨 Hôtel", rows: [
    ["NYX Hotel Cancún", "Blvd Kukulcán Mz 52, km 11,5, Zona Hotelera · Sunset Suite · tout-inclus"],
    ["Confirmation", "Gmail (favoris, autre compte) · check-in en ligne possible"],
  ]},
  { title: "🚐 Navette aéroport (MTS)", rows: [
    ["Aller-retour", "Mexico Travel Solutions, navette express · via Expedia · payé"],
    ["WhatsApp", "+52 998 312 12 11"],
    ["Confirmation", "Gmail (favoris) · numéro de référence = numéro d'itinéraire Expedia"],
    ["À l'aéroport", "Après les portes : polo rose et blanc, pantalon kaki, pancarte. Ignorer les vendeurs à l'intérieur."],
    ["Retour", "Confirmer l'heure avec le représentant MTS du NYX dans les 24 h suivant l'arrivée (le 19). Dire : vol AC 1885 à 18 h 55 (Expedia indique 18 h 30)."],
    ["Jour du départ", "Être dans le hall 15 min avant l'heure confirmée"],
    ["Bagages", "1 valise standard + 1 sac à main par personne"],
    ["Pourboire", "Non inclus, à votre discrétion"],
  ]},
  { title: "🦜 Xcaret (21 déc.)", rows: [
    ["Billet", "App Xcaret (tél. de Youcef) · 2 adultes · payé"],
    ["Navette", "7 h 25 au paradero du Beach Palace"],
    ["Inclus ?", "Transport oui · repas et boissons NON · photo et assurance non"],
    ["À apporter", "Passeport (exigé), crème biodégradable"],
  ]},
  { title: "🤿 Plongée Solo Buceo (20 déc.)", rows: [
    ["Rendez-vous", "Sotavento Hotel, km 4 · 8 h 00"],
    ["Réservation", "Gmail (favoris)"],
  ]},
  { title: "🛕 Chichén Itzá · Secretoo (23 déc.)", rows: [
    ["Guide", "Enrique · avec transport · 2 adultes"],
    ["Accès", "Raccourci du tableau de bord Secretoo sur l'écran d'accueil (tél. de Youcef)"],
    ["La veille", "Solde affiché vers midi, heure confirmée en fin de journée, bouton de contact orange"],
    ["Sur place", "Solde en pesos au guide + taxe appareils 60 MXN/pers."],
  ]},
  { title: "💵 Argent liquide (pesos)", rows: [
    ["Chichén", "Solde du guide (connu la veille) + 2 × 60 MXN"],
    ["Isla Mujeres", "Voiture de golf 1 100 MXN + ferry + dîner"],
    ["Divers", "Bus R-1/R-2 (monnaie), Musée Maya ≈ 90 MXN/pers., marché, pourboires"],
  ]},
];

const GOOD_PRACTICES = [
  "Eau en bouteille seulement, y compris pour les brosses à dents.",
  "Crème solaire biodégradable (obligatoire à Xcaret et sur les récifs). Aucune crème dans les cénotes.",
  "Bus R-1 et R-2 : passent sans arrêt sur le boulevard Kukulcán, payer en pesos avec de la monnaie.",
  "Pourboires : petits montants en pesos, toujours facultatifs mais appréciés.",
  "Même fuseau horaire que Montréal en décembre (UTC−5).",
  "Coucher de soleil vers 18 h 10, lever vers 7 h 20.",
  "Restos à la carte : tenue formelle (pantalon, chemise ou polo, chaussures fermées).",
];

// Messages WhatsApp prêts à envoyer à MTS (+52 998 312 12 11)
const MTS_WA = "529983121211";
const WA_MSG = {
  arrivee: "Hola, acabamos de llegar al aeropuerto de Cancún (Terminal 3, vuelo AC 1882) y no encontramos a nuestro chofer de Mexico Travel Solutions. Reserva Expedia a nombre de: ",
  retour: "Hola, tenemos un traslado redondo con Mexico Travel Solutions (reserva Expedia). Quisiéramos confirmar la hora de recogida en el Hotel NYX Cancún el lunes 28 de diciembre para ir al aeropuerto. Nuestro vuelo es AC 1885 a las 18:55 (Terminal 3). ¡Gracias! Reserva a nombre de: ",
};
