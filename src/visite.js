// Visite 3D de la villa : points de vue pièce par pièce + balade libre.
// Fichiers attendus (produits par la modélisation) dans public/modele/ :
//   villa_D.glb (et villa_D_leger.glb pour téléphone, facultatif), points_de_vue.json
// Les surfaces où l'on marche sont les objets dont le nom commence par « SOL ».
// Tant que ces fichiers n'existent pas, la section reste « En préparation »
// (en local, ajouter ?demo à l'adresse pour tester avec une maison d'essai).
const tactile = matchMedia('(pointer: coarse)').matches

export async function initVisite(cadre) {
  const demo = new URLSearchParams(location.search).has('demo')
  // Visite 360° (panoramas rendus) : prioritaire quand elle est là
  try {
    const r = await fetch('visite360/index.html', { method: 'HEAD', cache: 'no-cache' })
    if (r.ok) {
      cadre.innerHTML = `<iframe src="./visite360/index.html" title="Visite 360°" allow="fullscreen" loading="lazy"></iframe>
        <a class="visite-plein" href="./visite360/index.html" target="_blank" rel="noopener">⤢</a>`
      cadre.classList.add('pret', 'v360')
      return
    }
  } catch {}
  let points
  try {
    const r = await fetch('modele/points_de_vue.json', { cache: 'no-cache' })
    if (!r.ok) throw 0
    points = await r.json()
  } catch {
    if (!demo) return            // pas encore de modèle : on laisse « En préparation »
    points = POINTS_DEMO
  }

  cadre.innerHTML = `
    <button class="visite-lancer">Lancer la visite</button>
    <p class="visite-note">${tactile ? 'Glissez pour regarder autour de vous.' : 'Faites glisser pour regarder autour de vous.'}</p>`
  cadre.classList.add('pret')
  const intro = cadre.parentElement.querySelector('p')
  if (intro) intro.textContent = 'Promenez-vous dans la villa D, pièce par pièce ou librement, sur ordinateur comme sur téléphone.'
  cadre.querySelector('.visite-lancer').addEventListener('click', async () => (await import('./moteur.js')).demarrer(cadre, points, demo), { once: true })
}


// --- Maison d'essai (seulement avec ?demo, tant que le vrai modèle n'est pas là) ---
const POINTS_DEMO = [
  { id: 'sejour', nom: 'Séjour', niveau: -1, position: [-3, 1.6, 2], regard: [4, 1.4, -2] },
  { id: 'cuisine', nom: 'Cuisine', niveau: -1, position: [4, 1.6, 1.5], regard: [-2, 1.3, -1] },
  { id: 'terrasse', nom: 'Terrasse', niveau: -1, position: [0, 1.6, 7], regard: [0, 1.6, 0] },
]
