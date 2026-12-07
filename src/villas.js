// Données des 4 villas. Sources : dossiers de licence Arkkia (déc. 2022), licence de construction
// n° 34/2024 (villas A et B), plan de propriété horizontale (villas C et D).
// Tout chiffre à vérifier est marqué « à confirmer » dans le commentaire.

export const PROJET = {
  terrain: '3 857 m²',          // terrain d'origine, divisé en deux parcelles
  parcelles: [
    { villas: 'A et B', surface: '1 913,50 m²' },
    { villas: 'C et D', surface: '1 943,50 m²' },
  ],
}

// Photos réalistes (IA) de la villa D : dossier public/photos
const PHOTOS_D = [
  ['01', 'Vue aérienne', 'La villa D, son jardin et sa piscine, au milieu des oliviers.'],
  ['02', "L'arrivée", "L'allée pavée et l'abri voiture sous le toit végétalisé."],
  ['03', 'Façade côté rue', "Le volume en bois de l'étage au-dessus du garage."],
  ['04', 'Le jardin', 'La façade jardin vue de biais, entre les deux oliviers.'],
  ['05', 'La façade jardin', 'La terrasse en bois et la piscine, face au couchant.'],
  ['06', 'La piscine à débordement', 'Le jardin méditerranéen et la piscine en fin de journée.'],
  ['07', 'La cuisine', "L'îlot en chêne, ouvert sur le séjour et les baies."],
  ['08', 'La salle à manger', 'La table face aux baies et aux collines.'],
  ['09', 'Le séjour', 'Le grand canapé, la lumière dorée et la vue sur la terrasse.'],
  ['10', 'La suite parentale', 'La fresque, le lit et la lumière du soir.'],
  ['11', 'Le dressing', 'Les penderies ouvertes éclairées par des LED chaudes.'],
  ['12', 'La salle de bain de la suite', 'La baignoire îlot devant le mur en chêne.'],
  ['13', 'La chambre 2', "À l'étage, la vue sur la vallée et les oliviers."],
  ['14', 'Le bureau', 'Un bureau en chêne face à la grande baie.'],
  ['15', 'La salle de sport', 'Équipée, ouverte sur le paysage.'],
].map(([n, titre, texte]) => ({ src: `photos/${n}.jpg`, mini: `photos/${n}_mini.jpg`, titre, texte }))

// Vues d'ensemble réalistes (IA, d'après le projet de l'architecte)
const rendu = (code, titre, texte) => ({ src: `photos/${code}.jpg`, mini: `photos/${code}_mini.jpg`, titre, texte })
export const ENSEMBLE = [
  rendu('E04', 'Les quatre villas vues du ciel', 'Le projet terminé : deux bâtiments, quatre villas, quatre piscines.'),
  rendu('E05', 'Les villas A et B depuis la voie', 'Le bâtiment du haut, tel que prévu par l\'architecte.'),
  rendu('E09', "Vue d'ensemble, C et D devant", 'Le bâtiment du bas au premier plan.'),
]

// Photos réelles du chantier (décembre 2026) : dossier public/chantier
const photo = (n, titre, texte = '') => ({ src: `chantier/c${String(n).padStart(2, '0')}.jpg`, mini: `chantier/c${String(n).padStart(2, '0')}_mini.jpg`, titre, texte })
export const CHANTIER = [
  { titre: 'Le bâtiment', photos: [
    photo(32, 'La structure achevée', 'Poteaux, planchers et toitures-terrasses coulés.'),
    photo(47, 'La façade côté vallée', 'Les deux niveaux et la galerie.'),
    photo(39, "L'arrivée sur le terrain", 'Le chemin d’accès et le bâtiment.'),
    photo(42, 'Le côté amont', 'Les murs en blocs coffrants et les ouvertures.'),
    photo(18, 'La galerie', 'Le long de la façade, face aux collines.'),
    photo(44, 'La galerie, de l’autre côté', ''),
    photo(29, 'Sous la galerie', ''),
  ] },
  { titre: "L'intérieur, brut", photos: [
    photo(17, 'Un grand volume traversant', ''),
    photo(1, 'Les murs en blocs coffrants isolants', ''),
    photo(27, 'Le niveau principal', ''),
    photo(31, 'Les baies sur la vue', ''),
    photo(13, 'Les parois isolantes', ''),
    photo(24, 'Les ouvertures', ''),
    photo(34, 'Un couloir', ''),
    photo(36, 'Une baie cadrée sur le paysage', ''),
    photo(40, 'Le niveau inférieur', ''),
    photo(43, 'Les planchers à poutrelles', ''),
    photo(45, 'La lumière du matin', ''),
    photo(37, 'Le séjour ouvert', ''),
    photo(33, 'Vers le terrain', ''),
  ] },
  { titre: 'La vue depuis les étages', photos: [
    photo(9, 'Les collines', 'Vue réelle depuis le bâtiment.'),
    photo(12, 'Le maquis et les oliviers', ''),
    photo(21, 'Vers le nord-ouest', ''),
    photo(23, 'La vallée', ''),
    photo(8, 'Le paysage au sud', ''),
    photo(19, 'Depuis une baie', ''),
  ] },
]

export const VILLAS = [
  {
    id: 'A', nom: 'Villa A',
    resume: "Maison jumelée avec la villa B, sur trois niveaux, piscine privée et grandes terrasses ouvertes sur la vallée.",
    fiche: [
      ['Type', 'Maison jumelée (avec la villa B)'],
      ['Niveaux', '3 (dont 1 semi-enterré)'],
      ['Surface construite', 'A + B : 704 m² au total'],
      ['Extérieurs', 'Piscine, terrasses, jardin'],
      ['Parcelle', 'A + B : 1 913,50 m²'],
    ],
    etat: 'À construire',   // confirmé par Kevin le 07/12 : bâtiment du haut, pas commencé
    statut: "Images générées avec assistance IA d'après le projet de l'architecte. Non contractuelles.",
    photos: [rendu('A14', 'Vue aérienne', 'La villa A et son jardin.'), rendu('A10', 'Façade et piscine', 'Depuis la rue.'), rendu('A12', 'Piscine et façade jardin', ''), rendu('A07', "L'entrée", ''), rendu('E05', 'Les villas A et B depuis la voie', '')],
  },
  {
    id: 'B', nom: 'Villa B',
    resume: 'La jumelle de la villa A : trois niveaux, piscine en bord de terrasse et vue sur les collines.',
    fiche: [
      ['Type', 'Maison jumelée (avec la villa A)'],
      ['Niveaux', '3 (dont 1 semi-enterré)'],
      ['Surface construite', 'A + B : 704 m² au total'],
      ['Extérieurs', 'Piscine, terrasses, jardin'],
      ['Parcelle', 'A + B : 1 913,50 m²'],
    ],
    etat: 'À construire',   // confirmé le 07/12
    statut: "Images générées avec assistance IA d'après le projet de l'architecte. Non contractuelles.",
    photos: [rendu('B12', 'Vue aérienne', ''), rendu('B08', 'Piscine et façade', ''), rendu('B09', 'Jardin et terrasse couverte', ''), rendu('B05', 'Arrivée côté rue', ''), rendu('E05', 'Les villas A et B depuis la voie', '')],
  },
  {
    id: 'C', nom: 'Villa C',
    resume: 'Un T3 de plain-pied côté vie : séjour, cuisine, suite et piscine au même niveau, deux chambres et une grande pièce modulable en dessous.',
    fiche: [
      ['Type', 'T3, mitoyenne avec la villa D'],
      ['Niveaux', '2'],
      ['Surface construite', '418,9 m²'],
      ['Surface habitable', '256,4 m²'],
      ['Extérieurs', '98,8 m² de balcons, 622 m² de jardin et terrasses, piscine'],
      ['Garage', '2 voitures (41,3 m²)'],
    ],
    etat: 'Gros œuvre achevé',   // confirmé par Kevin le 07/12 : bâtiment du bas
    statut: "Images générées avec assistance IA d'après le projet de l'architecte. Non contractuelles.",
    photos: [rendu('C10', 'Vue aérienne', ''), rendu('C06', 'La piscine', ''), rendu('C08', 'Façade jardin', ''), rendu('C04', 'Arrivée et garage', ''), rendu('E09', "Vue d'ensemble, C et D devant", '')],
  },
  {
    id: 'D', nom: 'Villa D',
    resume: "Un T3 où toute la vie se passe au niveau du jardin : séjour, cuisine et suite ouverts sur la terrasse et la piscine, deux chambres avec salle de bain à l'étage.",
    fiche: [
      ['Type', 'T3, mitoyenne avec la villa C'],
      ['Niveaux', '2'],
      ['Surface construite', '361,8 m²'],     // 780,70 m² (C + D) − 418,9 m² (C) ; à confirmer sur le plan de propriété horizontale
      ['Extérieurs', 'Jardin, terrasse en bois, piscine à débordement'],
      ['Stationnement', 'Garage et 2 places extérieures'],
    ],
    etat: 'Gros œuvre achevé',   // confirmé par Kevin le 07/12 : bâtiment du bas
    statut: "Images générées avec assistance IA d'après le projet de l'architecte. Non contractuelles.",
    photos: [...PHOTOS_D, rendu('E09', "Vue d'ensemble, C et D devant", '')],
  },
]
