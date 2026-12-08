// Site : onglets (accueil, projet fini, avancement, visite 3D), trois langues, carrousel des villas, visionneuse.
import { VILLAS, CHANTIER } from './villas.js'
import { t, appliquer, changerLangue, langueCourante } from './i18n.js'

// --- Langue ---
document.querySelectorAll('.langues button').forEach(b => b.addEventListener('click', () => changerLangue(b.dataset.langue)))
appliquer()

// --- Visionneuse plein écran (partagée) ---
const dlg = document.getElementById('visionneuse')
const img = dlg.querySelector('img')
const legende = dlg.querySelector('figcaption')
let serie = [], courant = 0
function afficher(i) {
  courant = (i + serie.length) % serie.length
  const p = serie[courant]
  img.src = p.src
  img.alt = t(p.titre)
  legende.innerHTML = `<strong>${t(p.titre)}</strong> ${t(p.texte)}`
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
    b.innerHTML = `<img src="${p.mini}" alt="${t(p.titre)}" loading="lazy"><span>${t(p.titre)}</span>`
    b.addEventListener('click', () => ouvrir(photos, i))
    return b
  }))
}

// --- Photos réelles du chantier ---
function remplirChantier() {
  document.getElementById('galeries-chantier').replaceChildren(...CHANTIER.map(groupe => {
    const bloc = document.createElement('div')
    bloc.className = 'groupe-chantier'
    bloc.innerHTML = `<h3>${t(groupe.titre)}</h3>`
    const gal = document.createElement('div')
    gal.className = 'galerie galerie-chantier'
    remplirGalerie(gal, groupe.photos)
    bloc.appendChild(gal)
    return bloc
  }))
}
remplirChantier()

// --- Avancement en 3D (chargé à part : three.js est lourd) ---
let av3d = null
import('./avancement3d.js').then(m => m.initAvancement3D(document.getElementById('schema3d'), document.getElementById('etapes'), document.getElementById('schema-legende')).then(r => { av3d = r }))

// --- Carrousel de la villa ---
const car = document.getElementById('carrousel')
const piste = car.querySelector('.carrousel-piste')
const points = car.querySelector('.carrousel-points')
const legCar = car.querySelector('.carrousel-legende')
let photosVilla = [], indexCar = 0
function remplirCarrousel(photos) {
  photosVilla = photos
  piste.replaceChildren(...photos.map((p, i) => {
    const b = document.createElement('button')
    b.className = 'diapo'
    b.setAttribute('aria-label', t('carrousel.agrandir') + ' : ' + t(p.titre))
    b.innerHTML = `<img src="${p.src}" alt="${t(p.titre)}" ${i ? 'loading="lazy"' : ''}>`
    b.addEventListener('click', () => ouvrir(photos, i))
    return b
  }))
  points.replaceChildren(...photos.map((p, i) => {
    const b = document.createElement('button')
    b.innerHTML = `<img src="${p.mini}" alt="">`
    b.setAttribute('aria-label', t(p.titre))
    b.addEventListener('click', () => allerDiapo(i))
    return b
  }))
  allerDiapo(0, true)
}
function allerDiapo(i, direct = false) {
  indexCar = (i + photosVilla.length) % photosVilla.length
  piste.scrollTo({ left: indexCar * piste.clientWidth, behavior: direct ? 'instant' : 'smooth' })
  majCarrousel()
}
function majCarrousel() {
  const p = photosVilla[indexCar]
  legCar.innerHTML = p ? `<strong>${t(p.titre)}</strong> ${t(p.texte)} <span>${indexCar + 1} / ${photosVilla.length}</span>` : ''
  points.querySelectorAll('button').forEach((b, i) => b.classList.toggle('actif', i === indexCar))
  points.children[indexCar]?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
}
car.querySelector('.carrousel-prec').addEventListener('click', () => allerDiapo(indexCar - 1))
car.querySelector('.carrousel-suiv').addEventListener('click', () => allerDiapo(indexCar + 1))
// glissé au doigt : on suit la diapo arrêtée
let attente
piste.addEventListener('scroll', () => {
  clearTimeout(attente)
  attente = setTimeout(() => {
    const i = Math.round(piste.scrollLeft / piste.clientWidth)
    if (i !== indexCar) { indexCar = i; majCarrousel() }
  }, 80)
}, { passive: true })
car.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') allerDiapo(indexCar - 1)
  if (e.key === 'ArrowRight') allerDiapo(indexCar + 1)
})

// --- Onglets des villas ---
const onglets = document.getElementById('onglets')
let villaCourante = 'D'
function montrerVilla(id) {
  villaCourante = id
  const v = VILLAS.find(x => x.id === id)
  document.getElementById('villa-nom').textContent = t(v.nom)
  const etat = document.getElementById('villa-etat')
  etat.textContent = t(v.etat)
  etat.classList.toggle('construit', v.etat.startsWith('Gros'))
  document.getElementById('villa-resume').textContent = t(v.resume)
  document.getElementById('villa-fiche').innerHTML = v.fiche.map(([k, val]) => `<div><dt>${t(k)}</dt><dd>${t(val)}</dd></div>`).join('')
  document.getElementById('villa-statut').textContent = t(v.statut)
  remplirCarrousel(v.photos)
  dessinerAxo()
  onglets.querySelectorAll('button').forEach(b => {
    const actif = b.dataset.id === id
    b.classList.toggle('actif', actif)
    b.setAttribute('aria-selected', actif)
  })
}
function dessinerOnglets() {
  onglets.replaceChildren(...VILLAS.map(v => {
    const b = document.createElement('button')
    b.role = 'tab'
    b.dataset.id = v.id
    b.innerHTML = `<span class="lettre">${v.id}</span><span class="nom">${t(v.nom)}</span><span class="mini-etat ${v.etat.startsWith('Gros') ? 'construit' : ''}">${t(v.etat)}</span>`
    b.addEventListener('click', () => montrerVilla(v.id))
    return b
  }))
}
// --- Axonométries par niveau (rendus 3D d'étude) : éclaté, niveau haut, niveau bas ---
let AXO = null, axoVue = 'eclate'
const iL = () => ({ fr: 0, pt: 1, en: 2 })[langueCourante()]
fetch('./axo/pieces.json').then(r => r.json()).then(d => { AXO = d; dessinerAxo() }).catch(() => document.getElementById('axo').hidden = true)
const listeNiv = n => `<p class="niv">${n.titre[iL()]}</p><p class="cote">${n.cote[iL()]}</p><ol>` + n.pieces.map((p, i) => `<li><span>${i + 1}</span>${p[iL()]}</li>`).join('') + '</ol>'
function dessinerAxo() {
  if (!AXO) return
  const v = AXO[villaCourante], l = iL()
  const vues = [['eclate', t('axo.deux', 'Les deux niveaux')], ['haut', v.haut.titre[l]], ['bas', v.bas.titre[l]]]
  const choix = document.getElementById('axo-choix')
  choix.replaceChildren(...vues.map(([k, nom]) => {
    const b = document.createElement('button')
    b.role = 'tab'; b.textContent = nom
    b.classList.toggle('actif', k === axoVue); b.setAttribute('aria-selected', k === axoVue)
    b.addEventListener('click', () => { axoVue = k; dessinerAxo() })
    return b
  }))
  axoAfficher()
  const nomVue = vues.find(x => x[0] === axoVue)[1]
  document.getElementById('axo-haut').alt = document.getElementById('axo-bas').alt = `${t('axo.alt', 'Axonométrie')} · ${villaCourante} · ${nomVue}`
  const note = v.note ? `<p class="note">${v.note[l]}</p>` : ''
  document.getElementById('axo-legende').innerHTML = axoVue === 'eclate'
    ? `<div class="deux"><p class="cote">${t('axo.deux.p', "Niveau haut soulevé, relié au niveau bas par les lignes de rappel des angles et de l'escalier.")}</p><div class="bloc-niv">${listeNiv(v.haut)}</div><div class="bloc-niv">${listeNiv(v.bas)}</div></div>${note}`
    : listeNiv(v[axoVue]) + note
}

// Maquette tournante : 36 vues par niveau (calques 1600 x 1152), le niveau haut soulevé dans l'éclaté
const AXO_N = 36, AXO_W = 1600, AXO_H = 1152, AXO_HT = 1705, AXO_LEVE = AXO_HT - AXO_H
let axoAngle = 27
const axoReperes = {}, axoPrecharge = new Set()
const axoSrc = (k, i) => `./axo/eclate/villa_${villaCourante}/niv${k}/vue_${String(i).padStart(3, '0')}.webp`
function axoChargerReperes(id) {
  if (axoReperes[id]) return
  axoReperes[id] = 'charge'
  fetch(`./axo/eclate/villa_${id}/reperes.js`).then(r => r.text())
    .then(txt => { axoReperes[id] = JSON.parse(txt.replace(/^\s*const REPERES\s*=\s*/, '').replace(/;\s*$/, '')); if (id === villaCourante) axoAfficher() })
    .catch(() => { axoReperes[id] = null })
}
function axoPrecharger() {
  if (axoPrecharge.has(villaCourante)) return
  axoPrecharge.add(villaCourante)
  for (let k = 0; k < 2; k++) for (let i = 0; i < AXO_N; i++) new Image().src = axoSrc(k, i)
}
function axoAfficher() {
  const maq = document.getElementById('axo-maq'), bas = document.getElementById('axo-bas'), haut = document.getElementById('axo-haut'), svg = document.getElementById('axo-rappels')
  const eclate = axoVue === 'eclate'
  maq.style.aspectRatio = eclate ? `${AXO_W} / ${AXO_HT}` : `${AXO_W} / ${AXO_H}`
  maq.style.maxWidth = `calc(78vh * ${AXO_W} / ${eclate ? AXO_HT : AXO_H})`
  bas.src = axoSrc(0, axoAngle); haut.src = axoSrc(1, axoAngle)
  bas.hidden = axoVue === 'haut'; haut.hidden = axoVue === 'bas'
  for (const [img, top] of [[bas, eclate ? AXO_LEVE : 0], [haut, 0]]) {
    img.style.top = (eclate ? top / AXO_HT * 100 : 0) + '%'
    img.style.height = (eclate ? AXO_H / AXO_HT * 100 : 100) + '%'
  }
  document.getElementById('axo-angle').value = axoAngle
  axoChargerReperes(villaCourante)
  const R = axoReperes[villaCourante]
  svg.style.display = eclate && R && R !== 'charge' ? '' : 'none'
  if (!eclate || !R || R === 'charge') return
  const a = String(axoAngle).padStart(3, '0'), r0 = R.niv0[a], r1 = R.niv1[a]
  let l = ''
  for (const k of ['angles', 'escalier']) r0[k].forEach(([x0, y0], j) => {
    const [x1, y1] = r1[k][j]
    l += `<line x1="${x1 * AXO_W}" y1="${(1 - y1) * AXO_H}" x2="${x0 * AXO_W}" y2="${(1 - y0) * AXO_H + AXO_LEVE}" stroke="#a5674a" stroke-width="2.2" stroke-dasharray="${k === 'angles' ? '9 7' : '3 6'}" opacity="${k === 'angles' ? 0.85 : 0.6}"/>`
  })
  svg.innerHTML = l
}
function axoTourner(i) { axoAngle = ((i % AXO_N) + AXO_N) % AXO_N; axoAfficher() }
{
  const vue = document.getElementById('axo-maq'), curseur = document.getElementById('axo-angle')
  let x0 = null, a0 = 0
  vue.addEventListener('pointerenter', axoPrecharger)
  vue.addEventListener('pointerdown', e => { axoPrecharger(); x0 = e.clientX; a0 = axoAngle; vue.setPointerCapture(e.pointerId) })
  vue.addEventListener('pointermove', e => { if (x0 !== null) axoTourner(a0 - Math.round((e.clientX - x0) / (vue.clientWidth / AXO_N / 1.3))) })
  vue.addEventListener('pointerup', () => { x0 = null })
  vue.addEventListener('pointercancel', () => { x0 = null })
  curseur.addEventListener('focus', axoPrecharger)
  curseur.addEventListener('input', () => { axoPrecharger(); axoTourner(+curseur.value) })
}

dessinerOnglets()
montrerVilla('D')
addEventListener('resize', () => allerDiapo(indexCar, true))

// --- Visite 3D : ne s'affiche que lorsque le modèle est disponible (ou avec ?demo) ---
// Visite 360° retirée pour l'instant (pas au point) : la balade suffit
if (document.getElementById('visite-3d')) import('./visite.js').then(m => m.initVisite(document.getElementById('visite-3d'))).then(() => majCadres())

// --- Balade au scroll et visite 360° : pages à part, dans la langue du site ---
function majCadres() {
  const l = langueCourante()
  for (const [id, lien, url] of [['balade', 'balade-plein', './balade/index.html'], [null, null, './visite360/index.html']]) {
    const f = id ? document.getElementById(id) : document.querySelector('#visite-3d iframe')
    const a = lien ? document.getElementById(lien) : document.querySelector('#visite-3d .visite-plein')
    const u = `${url}?lang=${l}`
    if (f && !f.src.endsWith(u.slice(1))) f.src = u
    if (a) a.href = u
  }
}
majCadres()

// --- Changement de langue : on redessine ce qui vient des données ---
addEventListener('langue', () => {
  remplirChantier()
  dessinerOnglets()
  montrerVilla(villaCourante)
  av3d?.majLegende()
  majTitre()
  majCadres()
})

// --- Onglets du site : une page visible à la fois, choisie par l'adresse (#accueil, #projet, #avancement, #visite)
// #villa-A … #villa-D ouvre Le projet sur la villa voulue ; #contact et #situation descendent au bloc voulu.
const nav = document.querySelector('.nav')
const pages = [...document.querySelectorAll('.page')]
let pageCourante = null
function majTitre() {
  const lien = document.querySelector(`.nav a[data-page="${pageCourante}"]`)
  document.title = (pageCourante === 'accueil' ? t('titre.page', 'Cerro de Alportel · Quatre villas à reprendre en Algarve') : lien.textContent + ' · Cerro de Alportel')
}
function router() {
  const h = location.hash.slice(1)
  if (h === 'contact') { document.getElementById('contact').scrollIntoView({ behavior: 'smooth' }); return }
  if (h === 'situation') { location.replace('#accueil'); setTimeout(() => document.getElementById('situation').scrollIntoView(), 0); return }
  const villa = h.match(/^villa-([ABCD])$/)
  const nom = villa ? 'projet' : (pages.some(p => p.dataset.page === h) ? h : 'accueil')
  if (nom !== pageCourante) {
    pageCourante = nom
    pages.forEach(p => { p.hidden = p.dataset.page !== nom })
    document.querySelectorAll('.nav nav a[data-page]').forEach(a => a.classList.toggle('actif', a.dataset.page === nom))
    document.body.classList.toggle('sur-hero', nom === 'accueil')
    window.scrollTo({ top: 0, behavior: 'instant' })
    majTitre()
  }
  if (villa) montrerVilla(villa[1])
  else if (nom === 'projet') allerDiapo(indexCar, true)   // la piste n'avait pas de largeur tant que l'onglet était caché
  majNav()
}
// barre du haut : transparente sur la photo d'accueil, claire ailleurs
function majNav() { nav.classList.toggle('defile', pageCourante !== 'accueil' || scrollY > 40) }
addEventListener('scroll', majNav, { passive: true })
addEventListener('hashchange', router)
router()
