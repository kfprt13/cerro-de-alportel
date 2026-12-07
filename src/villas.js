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

// Rendus de l'architecte (provisoires, en attendant les photos réalistes) : dossier public/archi
const archi = (cle, titres) => titres.map((titre, i) => {
  const n = String(i + 1).padStart(2, '0')
  return { src: `archi/${cle}_${n}.jpg`, mini: `archi/${cle}_${n}_mini.jpg`, titre, texte: "Rendu de l'architecte." }
})

export const ENSEMBLE = archi('ensemble', [
  "Les quatre villas vues d'en haut", 'Les deux bâtiments et leurs piscines', 'Les villas A et B depuis la voie',
  'Les villas C et D et leurs jardins', "L'ensemble depuis le bas du terrain", 'Les jardins en terrasses',
])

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
    statut: "Rendus de l'architecte. Photos réalistes à venir.",
    photos: archi('A', ["La villa A depuis l'allée", 'La piscine et la façade jardin', 'Les villas A et B vues du ciel', "L'arrivée", "L'entrée", 'La terrasse couverte']),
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
    statut: "Rendus de l'architecte. Photos réalistes à venir.",
    photos: archi('B', ['La villa B depuis la voie', 'La piscine et la façade', 'La terrasse et le jardin', 'Vue plongeante sur la villa', 'Le garage et la façade', 'La façade côté jardin']),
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
    statut: "Rendus de l'architecte. Photos réalistes à venir.",
    photos: archi('C', ['La façade jardin', "L'arrivée", 'La piscine', 'La façade et la terrasse', 'Le garage', 'Vue plongeante']),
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
    statut: 'Images réalistes générées avec assistance IA. Visite 3D en préparation.',
    photos: PHOTOS_D,
  },
]
