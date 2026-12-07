// Page : vues d'ensemble, onglets des 4 villas, visionneuse plein écran, visite 3D
import { VILLAS, ENSEMBLE } from './villas.js'

// --- Visionneuse (partagée par toutes les galeries) ---
const dlg = document.getElementById('visionneuse')
const img = dlg.querySelector('img')
const legende = dlg.querySelector('figcaption')
let serie = [], courant = 0

function afficher(i) {
  courant = (i + serie.length) % serie.length
  const p = serie[courant]
  img.src = p.src
  img.alt = p.titre
  legende.innerHTML = `<strong>${p.titre}</strong> ${p.texte}`
}
function ouvrir(photos, i) { serie = photos; afficher(i); dlg.showModal() }

dlg.querySelector('.fermer').addEventListener('click', () => dlg.close())
dlg.querySelector('.prec').addEventListener('click', () => afficher(courant - 1))
dlg.querySelector('.suiv').addEventListener('click', () => afficher(courant + 1))
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close() })
document.addEventListener('keydown', e => {
  if (!dlg.open) return
  if (e.key === 'ArrowLeft') afficher(courant - 1)
  if (e.key === 'ArrowRight') afficher(courant + 1)
})

function remplirGalerie(el, photos) {
  el.replaceChildren(...photos.map((p, i) => {
    const b = document.createElement('button')
    b.className = 'vignette'
    b.innerHTML = `<img src="${p.mini}" alt="${p.titre}" loading="lazy"><span>${p.titre}</span>`
    b.addEventListener('click', () => ouvrir(photos, i))
    return b
  }))
}

// --- Vues d'ensemble ---
remplirGalerie(document.getElementById('galerie-ensemble'), ENSEMBLE)

// --- Onglets des villas ---
const onglets = document.getElementById('onglets')
function montrerVilla(id) {
  const v = VILLAS.find(x => x.id === id)
  document.getElementById('villa-nom').textContent = v.nom
  document.getElementById('villa-resume').textContent = v.resume
  document.getElementById('villa-fiche').innerHTML = v.fiche.map(([k, val]) => `<div><dt>${k}</dt><dd>${val}</dd></div>`).join('')
  document.getElementById('villa-statut').textContent = v.statut
  remplirGalerie(document.getElementById('galerie'), v.photos)
  onglets.querySelectorAll('button').forEach(b => {
    const actif = b.dataset.id === id
    b.classList.toggle('actif', actif)
    b.setAttribute('aria-selected', actif)
  })
  if (location.hash !== '#villa-' + id && location.hash.startsWith('#villa-')) history.replaceState(null, '', '#villa-' + id)
}
VILLAS.forEach(v => {
  const b = document.createElement('button')
  b.role = 'tab'
  b.dataset.id = v.id
  b.textContent = v.id
  b.setAttribute('aria-label', v.nom)
  b.addEventListener('click', () => montrerVilla(v.id))
  onglets.appendChild(b)
})
// la villa D (photos réalistes) s'ouvre par défaut ; #villa-A … #villa-D dans l'adresse ouvre la villa voulue
const demandee = location.hash.match(/^#villa-([ABCD])$/)
montrerVilla(demandee ? demandee[1] : 'D')
if (demandee) document.getElementById('villas').scrollIntoView()

// --- Visite 3D : ne s'affiche que lorsque le modèle est disponible (ou avec ?demo) ---
import('./visite.js').then(m => m.initVisite(document.getElementById('visite-3d')))

// --- Barre du haut : fond clair dès qu'on a quitté la photo d'ouverture ---
const nav = document.querySelector('.nav')
const hero = document.querySelector('.hero')
new IntersectionObserver(([e]) => nav.classList.toggle('defile', !e.isIntersecting), { rootMargin: '-64px 0px 0px 0px' }).observe(hero)
