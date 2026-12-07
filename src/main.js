// Galerie de la villa D et visionneuse plein écran
const PHOTOS = [
  ['01', 'Vue aérienne', "La villa D, son jardin et sa piscine, au milieu des oliviers."],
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
]

const galerie = document.getElementById('galerie')
PHOTOS.forEach(([n, titre], i) => {
  const b = document.createElement('button')
  b.className = 'vignette'
  b.innerHTML = `<img src="photos/${n}_mini.jpg" alt="${titre}" loading="lazy"><span>${titre}</span>`
  b.addEventListener('click', () => ouvrir(i))
  galerie.appendChild(b)
})

const dlg = document.getElementById('visionneuse')
const img = dlg.querySelector('img')
const legende = dlg.querySelector('figcaption')
let courant = 0

function afficher(i) {
  courant = (i + PHOTOS.length) % PHOTOS.length
  const [n, titre, texte] = PHOTOS[courant]
  img.src = `photos/${n}.jpg`
  img.alt = titre
  legende.innerHTML = `<strong>${titre}</strong> ${texte}`
}
function ouvrir(i) { afficher(i); dlg.showModal() }

dlg.querySelector('.fermer').addEventListener('click', () => dlg.close())
dlg.querySelector('.prec').addEventListener('click', () => afficher(courant - 1))
dlg.querySelector('.suiv').addEventListener('click', () => afficher(courant + 1))
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() })
document.addEventListener('keydown', e => {
  if (!dlg.open) return
  if (e.key === 'ArrowLeft') afficher(courant - 1)
  if (e.key === 'ArrowRight') afficher(courant + 1)
})

// Visite 3D : ne s'affiche que lorsque le modèle est disponible (ou avec ?demo)
import('./visite.js').then(m => m.initVisite(document.getElementById('visite-3d')))

// Barre du haut : fond clair dès qu'on a quitté la photo d'ouverture
const nav = document.querySelector('.nav')
const hero = document.querySelector('.hero')
new IntersectionObserver(([e]) => nav.classList.toggle('defile', !e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' }).observe(hero)
