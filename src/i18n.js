// Trois langues : portugais, français, anglais.
// - Textes de la page : éléments marqués data-t="clé" (le français écrit dans le HTML sert de repli).
//   data-t-attr="aria-label:clé;alt:clé" pour les attributs.
// - Textes des données (villas.js) : la clé est la phrase française elle-même.
export const LANGUES = ['pt', 'fr', 'en']

const TR = {
  // --- barre du haut
  'nav.accueil': { pt: 'Início', en: 'Home' },
  'nav.projet': { pt: 'O projeto', en: 'The project' },
  'nav.avancement': { pt: 'A obra', en: 'Progress' },
  'nav.visite': { pt: 'Visita 3D', en: '3D tour' },
  'nav.contact': { pt: 'Contacto', en: 'Contact' },
  'nav.aria': { pt: 'Separadores do site', en: 'Site sections' },

  // --- accueil
  'hero.sur': { pt: 'São Brás de Alportel · Algarve', en: 'São Brás de Alportel · Algarve' },
  'hero.titre': { pt: 'Quatro moradias na colina do Cerro', en: 'Four villas on the hill of Cerro' },
  'hero.chapo': {
    pt: 'Dois edifícios, quatro moradias com piscina privada, entre sobreiros e oliveiras. Um projeto para retomar: a estrutura das duas primeiras moradias está concluída.',
    en: 'Two buildings, four villas with private pools, among cork oaks and olive trees. A project to take over: the structure of the first two villas is complete.',
  },
  'hero.b1': { pt: 'Descobrir o projeto', en: 'Discover the project' },
  'hero.b2': { pt: 'Ver o estado da obra', en: 'See the progress' },
  'hero.alt': { pt: 'As quatro moradias vistas do céu, projeto concluído', en: 'The four villas from above, finished project' },
  'mention.ia1': {
    pt: 'Imagem gerada com assistência de IA a partir do projeto do arquiteto, não contratual.',
    en: "AI-assisted image based on the architect's design, not contractual.",
  },
  'projet.titre': { pt: 'O projeto', en: 'The project' },
  'projet.p1': {
    pt: 'Quatro moradias contemporâneas desenhadas pelo atelier Arkkia, num terreno de 3 857 m² em suave declive, a norte de São Brás de Alportel. Dois edifícios de duas moradias, cada uma com entrada, jardim e piscina privada.',
    en: 'Four contemporary villas designed by the Arkkia studio, on a 3,857 m² gently sloping plot north of São Brás de Alportel. Two buildings of two villas, each with its own entrance, garden and private pool.',
  },
  'projet.p2': {
    pt: 'O primeiro edifício (moradias C e D) já está de pé: fundações, paredes, lajes e coberturas estão feitas. O segundo (moradias A e B) está por construir. O projeto dirige-se a um investidor ou construtor pronto a retomar a obra e a levá-la até aos acabamentos.',
    en: 'The first building (villas C and D) is standing: foundations, walls, floors and roofs are done. The second (villas A and B) is still to be built. The project is aimed at an investor or builder ready to take over the site and carry it through to completion.',
  },
  'chiffre.1': { pt: 'moradias com piscina privada, em dois edifícios', en: 'villas with private pools, in two buildings' },
  'chiffre.2': { pt: 'moradias com a estrutura concluída', en: 'villas with the structure complete' },
  'chiffre.3': { pt: 'moradias por construir, no mesmo projeto', en: 'villas still to be built, same project' },
  'chiffre.4': { pt: 'de terreno, em dois lotes', en: 'of land, in two plots' },
  'chiffre.5t': { pt: 'Licenças', en: 'Permits' },
  'chiffre.5': {
    pt: 'de construção emitidas e renovadas <em class="a-confirmer">(datas a confirmar)</em>',
    en: 'building permits issued and renewed <em class="a-confirmer">(dates to be confirmed)</em>',
  },
  'situation.titre': { pt: 'Onde fica o projeto', en: 'Where it is' },
  'situation.p': {
    pt: 'Na colina do Cerro, a norte de São Brás de Alportel: uma paisagem de sobreiros e olivais, sossegada, a 25 minutos do aeroporto de Faro e das praias.',
    en: 'On the hill of Cerro, north of São Brás de Alportel: a quiet landscape of cork oaks and olive groves, 25 minutes from Faro airport and the beaches.',
  },
  'situation.lien': { pt: 'Abrir o mapa ↗', en: 'Open the map ↗' },
  'carte.alt': { pt: 'Mapa: do aeroporto de Faro ao Cerro de Alportel, 25 min', en: 'Map: from Faro airport to Cerro de Alportel, 25 min' },
  'dist.aeroport': { pt: 'Aeroporto de Faro', en: 'Faro airport' },
  'dist.plages': { pt: 'Praias da costa', en: 'Beaches' },
  'film.src': { pt: './video/film_pt.mp4', en: './video/film_en.mp4' },
  'film.affiche': { pt: './video/film_affiche_pt.jpg', en: './video/film_affiche_en.jpg' },
  'film.titre': { pt: 'O filme do projeto', en: 'The project film' },
  'film.p': {
    pt: 'Do aeroporto de Faro à colina do Cerro, em 25 minutos. Imagens geradas com assistência de IA, não contratuais.',
    en: 'From Faro airport to the hill of Cerro, in 25 minutes. AI-assisted images, not contractual.',
  },
  'suite.1t': { pt: 'O projeto concluído', en: 'The finished project' },
  'suite.1': { pt: 'As quatro moradias em detalhe', en: 'The four villas in detail' },
  'suite.2t': { pt: 'A obra', en: 'Progress' },
  'suite.2': { pt: 'O que está feito, o que falta fazer', en: "What's done, what's left to do" },
  'suite.3t': { pt: 'Visita 3D', en: '3D tour' },
  'suite.3': { pt: 'Passear pela moradia D', en: 'Walk through villa D' },

  // --- projet fini
  'fini.titre': { pt: 'O projeto concluído', en: 'The finished project' },
  'fini.intro': {
    pt: 'O que serão as quatro moradias, segundo o projeto do arquiteto. Imagens geradas com assistência de IA, não contratuais.',
    en: "What the four villas will become, based on the architect's design. AI-assisted images, not contractual.",
  },
  'fini.choisir': { pt: 'Escolha uma moradia', en: 'Choose a villa' },
  'axo.titre': { pt: 'Os pisos em volume', en: 'The floors in 3D' },
  'axo.p': {
    pt: 'Cada piso cortado a um metro do chão, a partir das plantas do arquiteto: vêem-se as divisões, os vãos e a escada que os liga.',
    en: "Each floor cut one metre above the ground, from the architect's plans: rooms, openings and the stair that links them.",
  },
  'axo.deux': { pt: 'Os dois pisos', en: 'Both floors' },
  'axo.deux.p': { pt: 'Piso superior levantado, ligado ao inferior pelas linhas de chamada nos cantos e na escada.', en: 'Upper floor lifted, tied to the lower one by guide lines at the corners and the stair.' },
  'axo.glisser': { pt: 'Arraste a maqueta para a rodar', en: 'Drag the model to turn it' },
  'axo.rotation': { pt: 'Rotação', en: 'Rotation' },
  'axo.mention': { pt: 'Renderizações 3D de estudo a partir das plantas do arquiteto, mobiliário indicativo.', en: "3D study renders from the architect's plans, furniture indicative." },
  'axo.alt': { pt: 'Axonometria', en: 'Axonometric view' },
  'carrousel.prec': { pt: 'Foto anterior', en: 'Previous photo' },
  'carrousel.suiv': { pt: 'Foto seguinte', en: 'Next photo' },
  'carrousel.agrandir': { pt: 'Ampliar', en: 'Enlarge' },

  // --- avancement
  'av.titre': { pt: 'A obra', en: 'Progress' },
  'av.intro': {
    pt: 'O edifício das moradias C e D: o que está feito, onde está a obra hoje e o que falta fazer.',
    en: "The building of villas C and D: what's done, where the site stands today and what's left to do.",
  },
  'av.fait': { pt: 'Feito', en: 'Done' },
  'av.afaire': { pt: 'Por fazer', en: 'To do' },
  'av.aujourdhui': { pt: 'Hoje', en: 'Today' },
  'av.resume.fait': { pt: 'Estrutura concluída', en: 'Structure complete' },
  'av.resume.afaire': { pt: 'Até à entrega', en: 'Through to handover' },
  'av.fait.titre': { pt: 'O que está feito', en: "What's done" },
  'av.afaire.titre': { pt: 'O que falta fazer', en: "What's left to do" },
  'av.aide': {
    pt: 'Edifício das moradias C e D, segundo os projetos de licenciamento (moradia C em volume simplificado). Arraste para rodar.',
    en: 'Building of villas C and D, from the permit drawings (villa C as a simplified volume). Drag to rotate.',
  },
  'av.aria3d': { pt: 'O edifício das moradias C e D em 3D, etapa a etapa', en: 'The building of villas C and D in 3D, step by step' },
  'e1.t': { pt: 'Movimentação de terras', en: 'Earthworks' },
  'e1.p': { pt: 'O terreno está preparado e as plataformas das casas estão talhadas na encosta.', en: 'The ground is prepared and the house platforms are cut into the slope.' },
  'e2.t': { pt: 'Fundações', en: 'Foundations' },
  'e2.p': { pt: 'Sapatas e laje térrea em betão armado.', en: 'Reinforced concrete footings and ground slab.' },
  'e3.t': { pt: 'Paredes em blocos de cofragem isolantes', en: 'Insulated concrete form walls' },
  'e3.p': {
    pt: 'Os blocos servem de cofragem ao betão e ficam no lugar como isolamento: paredes portantes em betão armado, com isolamento contínuo.',
    en: 'The blocks act as formwork for the concrete and stay in place as insulation: load-bearing reinforced concrete walls, continuously insulated.',
  },
  'e4.t': { pt: 'Lajes e coberturas', en: 'Floors and roofs' },
  'e4.p': { pt: 'Lajes aligeiradas de vigotas e abobadilhas, coberturas planas betonadas. A estrutura está concluída.', en: 'Beam-and-block floors, cast flat roofs. The structure is complete.' },
  'e5.t': { pt: 'Estamos aqui', en: 'We are here' },
  'e5.p': { pt: 'A obra parou na fase de estrutura. O edifício está de pé, são, e pronto para as especialidades seguintes.', en: 'Work stopped at the structural stage. The building is standing, sound, and ready for the next trades.' },
  'e6.t': { pt: 'Impermeabilização e caixilharias', en: 'Waterproofing and windows' },
  'e6.p': { pt: 'Impermeabilização das coberturas e colocação das caixilharias exteriores: o edifício fica fechado e protegido.', en: 'Waterproofing the roofs and fitting the exterior windows and doors: the building is weathertight.' },
  'e7.t': { pt: 'Instalações e trabalhos interiores', en: 'Services and fit-out' },
  'e7.p': { pt: 'Eletricidade, canalização, aquecimento e climatização, divisórias, rebocos interiores e exteriores.', en: 'Electrics, plumbing, heating and air conditioning, partitions, interior and exterior render.' },
  'e8.t': { pt: 'Acabamentos', en: 'Finishes' },
  'e8.p': { pt: 'Pavimentos, cozinhas, casas de banho, pinturas.', en: 'Floors, kitchens, bathrooms, paintwork.' },
  'e9.t': { pt: 'Piscinas e exteriores', en: 'Pools and landscaping' },
  'e9.p': { pt: 'As quatro piscinas, os terraços, os jardins e os acessos.', en: 'The four pools, terraces, gardens and driveways.' },
  'av.note': { pt: 'O detalhe dos trabalhos em falta e o respetivo orçamento são enviados a pedido.', en: 'Details and costing of the remaining work are available on request.' },
  'leg.ici': { pt: 'A estrutura está concluída', en: 'The structure is complete' },
  'chantier.titre': { pt: 'A obra hoje', en: 'The site today' },
  'chantier.p': { pt: 'Fotos e vídeo reais do edifício das moradias C e D, sem retoques.', en: 'Real, unretouched photos and video of the building of villas C and D.' },

  // --- visite
  'balade.titre': { pt: 'O passeio', en: 'The walk-through' },
  'balade.p': { pt: 'Da vista aérea aos quartos, deslize para avançar pela moradia D concluída. A pequena planta mostra de onde cada imagem foi tirada.', en: 'From the aerial view to the bedrooms, scroll to move through the finished villa D. The small plan shows where each image is taken from.' },
  'balade.plein': { pt: 'Abrir em ecrã inteiro', en: 'Open full screen' },
  'balade.note': { pt: 'Imagens geradas com assistência de IA a partir do projeto do arquiteto, não contratuais.', en: 'AI-assisted images based on the architect\'s design, not contractual.' },
  'visite.titre360': { pt: 'Visita 360°', en: '360° tour' },
  'visite.titre': { pt: 'Visita 3D', en: '3D tour' },
  'visite.p': { pt: 'Entre na moradia D concluída: a sala de estar, a sala de jantar e a cozinha em 360°. Arraste para olhar à sua volta e clique nos círculos no chão para avançar. O resto da casa vem a seguir.', en: 'Step inside the finished villa D: the living room, dining room and kitchen in 360°. Drag to look around, click the circles on the floor to move. The rest of the house is coming.' },
  'visite.prep': { pt: 'Em preparação', en: 'In preparation' },

  // --- contact et pied de page
  'contact.titre': { pt: 'Receber o dossier', en: 'Request the file' },
  'contact.p': {
    pt: 'Plantas, licenças, estado detalhado da estrutura, estimativa dos trabalhos em falta: o dossier completo é enviado a pedido, e pode ser organizada uma visita ao terreno.',
    en: 'Plans, permits, a detailed report on the structure, an estimate of the remaining work: the full file is sent on request, and a site visit can be arranged.',
  },
  'contact.manque': { pt: 'Contactos a acrescentar (e-mail, telefone, WhatsApp).', en: 'Contact details to be added (email, phone, WhatsApp).' },
  'pied.mention': {
    pt: 'Fotos da obra: reais. Vistas do projeto concluído: imagens geradas com assistência de IA a partir do projeto do arquiteto, não contratuais.',
    en: "Site photos: real. Views of the finished project: AI-assisted images based on the architect's design, not contractual.",
  },
  'visionneuse.fermer': { pt: 'Fechar', en: 'Close' },
  'titre.page': { pt: 'Cerro de Alportel · Quatro moradias para retomar no Algarve', en: 'Cerro de Alportel · Four villas to take over in the Algarve' },

  // --- données des villas (clé = texte français)
  'Les quatre villas vues du ciel': { pt: 'As quatro moradias vistas do céu', en: 'The four villas from above' },
  'Le projet terminé : deux bâtiments, quatre villas, quatre piscines.': { pt: 'O projeto concluído: dois edifícios, quatro moradias, quatro piscinas.', en: 'The finished project: two buildings, four villas, four pools.' },
  'Les villas A et B depuis la voie': { pt: 'As moradias A e B vistas da rua', en: 'Villas A and B from the lane' },
  "Le bâtiment du haut, tel que prévu par l'architecte.": { pt: 'O edifício de cima, tal como previsto pelo arquiteto.', en: 'The upper building, as designed by the architect.' },
  "Vue d'ensemble, C et D devant": { pt: 'Vista geral, C e D à frente', en: 'Overall view, C and D in front' },
  'Le bâtiment du bas au premier plan.': { pt: 'O edifício de baixo em primeiro plano.', en: 'The lower building in the foreground.' },
  'Le bâtiment': { pt: 'O edifício', en: 'The building' },
  'La structure achevée': { pt: 'A estrutura concluída', en: 'The finished structure' },
  'Poteaux, planchers et toitures-terrasses coulés.': { pt: 'Pilares, lajes e coberturas planas betonadas.', en: 'Columns, floors and flat roofs cast.' },
  'La façade côté vallée': { pt: 'A fachada virada ao vale', en: 'The valley-side façade' },
  'Les deux niveaux et la galerie.': { pt: 'Os dois pisos e a galeria.', en: 'The two levels and the gallery.' },
  "L'arrivée sur le terrain": { pt: 'A chegada ao terreno', en: 'Arriving on the plot' },
  'Le chemin d’accès et le bâtiment.': { pt: 'O caminho de acesso e o edifício.', en: 'The access track and the building.' },
  'Le côté amont': { pt: 'O lado de cima', en: 'The uphill side' },
  'Les murs en blocs coffrants et les ouvertures.': { pt: 'As paredes em blocos de cofragem e os vãos.', en: 'The ICF walls and openings.' },
  'La galerie': { pt: 'A galeria', en: 'The gallery' },
  'Le long de la façade, face aux collines.': { pt: 'Ao longo da fachada, de frente para as colinas.', en: 'Along the façade, facing the hills.' },
  'La galerie, de l’autre côté': { pt: 'A galeria, do outro lado', en: 'The gallery, from the other side' },
  'Sous la galerie': { pt: 'Debaixo da galeria', en: 'Under the gallery' },
  "L'intérieur, brut": { pt: 'O interior, em bruto', en: 'The interior, unfinished' },
  'Un grand volume traversant': { pt: 'Um grande espaço passante', en: 'A large through space' },
  'Les murs en blocs coffrants isolants': { pt: 'As paredes em blocos de cofragem isolantes', en: 'The insulated concrete form walls' },
  'Le niveau principal': { pt: 'O piso principal', en: 'The main level' },
  'Les baies sur la vue': { pt: 'Os vãos virados para a vista', en: 'Openings onto the view' },
  'Les parois isolantes': { pt: 'As paredes isolantes', en: 'The insulating walls' },
  'Les ouvertures': { pt: 'Os vãos', en: 'The openings' },
  'Un couloir': { pt: 'Um corredor', en: 'A corridor' },
  'Une baie cadrée sur le paysage': { pt: 'Um vão enquadrado na paisagem', en: 'An opening framing the landscape' },
  'Le niveau inférieur': { pt: 'O piso inferior', en: 'The lower level' },
  'Les planchers à poutrelles': { pt: 'As lajes de vigotas', en: 'The beam-and-block floors' },
  'La lumière du matin': { pt: 'A luz da manhã', en: 'Morning light' },
  'Le séjour ouvert': { pt: 'A sala aberta', en: 'The open living area' },
  'Vers le terrain': { pt: 'Para o terreno', en: 'Towards the garden' },
  'La vue depuis les étages': { pt: 'A vista dos pisos', en: 'The view from the floors' },
  'Les collines': { pt: 'As colinas', en: 'The hills' },
  'Vue réelle depuis le bâtiment.': { pt: 'Vista real a partir do edifício.', en: 'Real view from the building.' },
  'Le maquis et les oliviers': { pt: 'O mato e as oliveiras', en: 'Scrubland and olive trees' },
  'Vers le nord-ouest': { pt: 'Para noroeste', en: 'Towards the north-west' },
  'La vallée': { pt: 'O vale', en: 'The valley' },
  'Le paysage au sud': { pt: 'A paisagem a sul', en: 'The landscape to the south' },
  'Depuis une baie': { pt: 'A partir de um vão', en: 'From an opening' },
  'Villa A': { pt: 'Moradia A', en: 'Villa A' }, 'Villa B': { pt: 'Moradia B', en: 'Villa B' },
  'Villa C': { pt: 'Moradia C', en: 'Villa C' }, 'Villa D': { pt: 'Moradia D', en: 'Villa D' },
  'Maison jumelée avec la villa B, sur trois niveaux, piscine privée et grandes terrasses ouvertes sur la vallée.': { pt: 'Moradia geminada com a moradia B, em três pisos, piscina privada e grandes terraços abertos para o vale.', en: 'Semi-detached with villa B, on three levels, with a private pool and large terraces open to the valley.' },
  'La jumelle de la villa A : trois niveaux, piscine en bord de terrasse et vue sur les collines.': { pt: 'A gémea da moradia A: três pisos, piscina junto ao terraço e vista para as colinas.', en: 'The twin of villa A: three levels, a pool by the terrace and views over the hills.' },
  'Un T3 de plain-pied côté vie : séjour, cuisine, suite et piscine au même niveau, deux chambres et une grande pièce modulable en dessous.': { pt: 'Um T3 com a zona de estar num só piso: sala, cozinha, suite e piscina ao mesmo nível, dois quartos e uma grande divisão polivalente no piso de baixo.', en: 'A three-bedroom home with single-level living: living room, kitchen, master suite and pool on one level, two bedrooms and a large flexible room below.' },
  "Un T3 où toute la vie se passe au niveau du jardin : séjour, cuisine et suite ouverts sur la terrasse et la piscine, deux chambres avec salle de bain à l'étage.": { pt: 'Um T3 onde toda a vida acontece ao nível do jardim: sala, cozinha e suite abertas para o terraço e a piscina, dois quartos com casa de banho no piso de cima.', en: 'A three-bedroom home where life happens at garden level: living room, kitchen and master suite open onto the terrace and pool, two bedrooms with bathroom upstairs.' },
  'À construire': { pt: 'Por construir', en: 'To be built' },
  'Gros œuvre achevé': { pt: 'Estrutura concluída', en: 'Structure complete' },
  "Images générées avec assistance IA d'après le projet de l'architecte. Non contractuelles.": { pt: 'Imagens geradas com assistência de IA a partir do projeto do arquiteto. Não contratuais.', en: "AI-assisted images based on the architect's design. Not contractual." },
  'Type': { pt: 'Tipologia', en: 'Type' },
  'Niveaux': { pt: 'Pisos', en: 'Levels' },
  'Surface construite': { pt: 'Área de construção', en: 'Built area' },
  'Surface habitable': { pt: 'Área habitável', en: 'Living area' },
  'Extérieurs': { pt: 'Exteriores', en: 'Outdoors' },
  'Parcelle': { pt: 'Lote', en: 'Plot' },
  'Garage': { pt: 'Garagem', en: 'Garage' },
  'Stationnement': { pt: 'Estacionamento', en: 'Parking' },
  'Maison jumelée (avec la villa B)': { pt: 'Moradia geminada (com a moradia B)', en: 'Semi-detached (with villa B)' },
  'Maison jumelée (avec la villa A)': { pt: 'Moradia geminada (com a moradia A)', en: 'Semi-detached (with villa A)' },
  '3 (dont 1 semi-enterré)': { pt: '3 (incluindo 1 semienterrado)', en: '3 (including 1 semi-basement)' },
  'A + B : 704 m² au total': { pt: 'A + B: 704 m² no total', en: 'A + B: 704 m² in total' },
  'Piscine, terrasses, jardin': { pt: 'Piscina, terraços, jardim', en: 'Pool, terraces, garden' },
  'A + B : 1 913,50 m²': { pt: 'A + B: 1 913,50 m²', en: 'A + B: 1,913.50 m²' },
  'T3, mitoyenne avec la villa D': { pt: 'T3, geminada com a moradia D', en: '3-bedroom, semi-detached with villa D' },
  'T3, mitoyenne avec la villa C': { pt: 'T3, geminada com a moradia C', en: '3-bedroom, semi-detached with villa C' },
  '418,9 m²': { en: '418.9 m²' }, '256,4 m²': { en: '256.4 m²' }, '361,8 m²': { en: '361.8 m²' },
  '98,8 m² de balcons, 622 m² de jardin et terrasses, piscine': { pt: '98,8 m² de varandas, 622 m² de jardim e terraços, piscina', en: '98.8 m² of balconies, 622 m² of garden and terraces, pool' },
  '2 voitures (41,3 m²)': { pt: '2 carros (41,3 m²)', en: '2 cars (41.3 m²)' },
  'Jardin, terrasse en bois, piscine à débordement': { pt: 'Jardim, terraço em madeira, piscina de transbordo', en: 'Garden, timber deck, infinity pool' },
  'Garage et 2 places extérieures': { pt: 'Garagem e 2 lugares exteriores', en: 'Garage and 2 outdoor spaces' },
  'Vue aérienne': { pt: 'Vista aérea', en: 'Aerial view' },
  'La villa A et son jardin.': { pt: 'A moradia A e o seu jardim.', en: 'Villa A and its garden.' },
  'Façade et piscine': { pt: 'Fachada e piscina', en: 'Façade and pool' },
  'Depuis la rue.': { pt: 'Vista da rua.', en: 'From the street.' },
  'Piscine et façade jardin': { pt: 'Piscina e fachada do jardim', en: 'Pool and garden façade' },
  "L'entrée": { pt: 'A entrada', en: 'The entrance' },
  'Piscine et façade': { pt: 'Piscina e fachada', en: 'Pool and façade' },
  'Jardin et terrasse couverte': { pt: 'Jardim e terraço coberto', en: 'Garden and covered terrace' },
  'Arrivée côté rue': { pt: 'Chegada pela rua', en: 'Street-side arrival' },
  'La piscine': { pt: 'A piscina', en: 'The pool' },
  'Façade jardin': { pt: 'Fachada do jardim', en: 'Garden façade' },
  'Arrivée et garage': { pt: 'Chegada e garagem', en: 'Arrival and garage' },
  'La villa D, son jardin et sa piscine, au milieu des oliviers.': { pt: 'A moradia D, o jardim e a piscina, entre as oliveiras.', en: 'Villa D, its garden and pool, among the olive trees.' },
  "L'arrivée": { pt: 'A chegada', en: 'The arrival' },
  "L'allée pavée et l'abri voiture sous le toit végétalisé.": { pt: 'O acesso empedrado e o telheiro sob a cobertura ajardinada.', en: 'The paved drive and the carport under the green roof.' },
  'Façade côté rue': { pt: 'Fachada da rua', en: 'Street façade' },
  "Le volume en bois de l'étage au-dessus du garage.": { pt: 'O volume em madeira do piso por cima da garagem.', en: 'The timber-clad upper volume above the garage.' },
  'Le jardin': { pt: 'O jardim', en: 'The garden' },
  'La façade jardin vue de biais, entre les deux oliviers.': { pt: 'A fachada do jardim vista de lado, entre as duas oliveiras.', en: 'The garden façade at an angle, between the two olive trees.' },
  'La façade jardin': { pt: 'A fachada do jardim', en: 'The garden façade' },
  'La terrasse en bois et la piscine, face au couchant.': { pt: 'O terraço em madeira e a piscina, virados ao poente.', en: 'The timber deck and pool, facing the sunset.' },
  'La piscine à débordement': { pt: 'A piscina de transbordo', en: 'The infinity pool' },
  'Le jardin méditerranéen et la piscine en fin de journée.': { pt: 'O jardim mediterrânico e a piscina ao fim do dia.', en: 'The Mediterranean garden and pool at the end of the day.' },
  'La cuisine': { pt: 'A cozinha', en: 'The kitchen' },
  "L'îlot en chêne, ouvert sur le séjour et les baies.": { pt: 'A ilha em carvalho, aberta para a sala e os envidraçados.', en: 'The oak island, open to the living room and glazing.' },
  'La salle à manger': { pt: 'A sala de jantar', en: 'The dining room' },
  'La table face aux baies et aux collines.': { pt: 'A mesa de frente para os envidraçados e as colinas.', en: 'The table facing the glazing and the hills.' },
  'Le séjour': { pt: 'A sala de estar', en: 'The living room' },
  'Le grand canapé, la lumière dorée et la vue sur la terrasse.': { pt: 'O grande sofá, a luz dourada e a vista para o terraço.', en: 'The large sofa, golden light and the view of the terrace.' },
  'La suite parentale': { pt: 'A suite principal', en: 'The master suite' },
  'La fresque, le lit et la lumière du soir.': { pt: 'O fresco, a cama e a luz do fim de tarde.', en: 'The mural, the bed and the evening light.' },
  'Le dressing': { pt: 'O closet', en: 'The dressing room' },
  'Les penderies ouvertes éclairées par des LED chaudes.': { pt: 'Os roupeiros abertos iluminados por LED quente.', en: 'Open wardrobes lit by warm LEDs.' },
  'La salle de bain de la suite': { pt: 'A casa de banho da suite', en: 'The en-suite bathroom' },
  'La baignoire îlot devant le mur en chêne.': { pt: 'A banheira de ilha diante da parede em carvalho.', en: 'The freestanding bath in front of the oak wall.' },
  'La chambre 2': { pt: 'O quarto 2', en: 'Bedroom 2' },
  "À l'étage, la vue sur la vallée et les oliviers.": { pt: 'No piso de cima, a vista para o vale e as oliveiras.', en: 'Upstairs, the view over the valley and olive trees.' },
  'Le bureau': { pt: 'O escritório', en: 'The study' },
  'Un bureau en chêne face à la grande baie.': { pt: 'Uma secretária em carvalho em frente ao grande envidraçado.', en: 'An oak desk facing the large window.' },
  'La salle de sport': { pt: 'O ginásio', en: 'The gym' },
  'Équipée, ouverte sur le paysage.': { pt: 'Equipado, aberto para a paisagem.', en: 'Fitted out, open to the landscape.' },
}

let langue = (() => {
  const q = new URLSearchParams(location.search).get('lang')
  if (LANGUES.includes(q)) return q
  const m = localStorage.getItem('langue')
  if (LANGUES.includes(m)) return m
  const n = (navigator.language || 'fr').slice(0, 2)
  return LANGUES.includes(n) ? n : 'en'
})()

export const langueCourante = () => langue
// traduit une clé ; en français, ou s'il manque une traduction, on garde le texte d'origine
export const t = (cle, fr = cle) => (langue === 'fr' ? fr : TR[cle]?.[langue] ?? fr)

export function appliquer(racine = document) {
  document.documentElement.lang = langue
  racine.querySelectorAll('[data-t]').forEach((el) => {
    if (el.dataset.fr === undefined) el.dataset.fr = el.innerHTML
    el.innerHTML = t(el.dataset.t, el.dataset.fr)
  })
  racine.querySelectorAll('[data-t-attr]').forEach((el) => {
    for (const paire of el.dataset.tAttr.split(';')) {
      const [attr, cle] = paire.split(':')
      const garde = 'fr' + attr.replace(/-./g, (x) => x[1].toUpperCase())
      if (el.dataset[garde] === undefined) el.dataset[garde] = el.getAttribute(attr) ?? ''
      el.setAttribute(attr, t(cle, el.dataset[garde]))
    }
  })
  document.querySelectorAll('.langues button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.langue === langue))
}

export function changerLangue(l) {
  if (!LANGUES.includes(l) || l === langue) return
  langue = l
  localStorage.setItem('langue', l)
  appliquer()
  dispatchEvent(new CustomEvent('langue', { detail: l }))
}
