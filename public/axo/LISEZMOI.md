# Axonométries des villas A, B, C et D

Axonométries d'étude **d'après les plans de l'architecte** : chaque niveau est coupé à 1 m au-dessus du plancher. Les murs, les ouvertures, les escaliers, la piscine et les terrasses viennent des plans vectoriels (PDF de l'architecte, au 1:100). Le mobilier est celui que l'architecte a dessiné, il reste indicatif. Toutes les images sont des rendus 3D (Blender, Cycles), sans IA générative.

Mention à afficher sous les images : « Rendus 3D d'étude d'après les plans de l'architecte, mobilier indicatif ».
La mention « Images générées avec assistance IA, non contractuelles » ne s'applique pas ici. Elle reste réservée aux images faites avec une IA.

La légende n'est pas dessinée dans les images : elle est à mettre en HTML à côté (voir plus bas).

## Fichiers

Toutes les images sont en WebP à fond transparent, recadrées, vue standard (azimut 45° + 27 × 10°, élévation 38°).

| Fichier | Contenu |
|---|---|
| `villa_A_rdc.webp`, `villa_A_etage.webp` | Villa A, rez-de-chaussée (320,50) et 1er étage (323,70) |
| `villa_B_rdc.webp`, `villa_B_etage.webp` | Villa B, rez-de-chaussée (320,50) et 1er étage (323,70) |
| `villa_C_entree.webp`, `villa_C_niveau-bas.webp` | Villa C, niveau d'entrée (317,00) et niveau bas (313,80) |
| `villa_D_entree.webp`, `villa_D_jardin.webp` | Villa D, niveau d'entrée (317,00) et niveau jardin (313,80) |
| `villa_X_eclate.webp` | Pour chaque villa, les deux niveaux superposés en éclaté avec les lignes de rappel (angles et escalier) |
| `*_mini.webp` | La même image en 900 px de large |

Les images pleines font 2000 px de large, les `_mini` 900 px.

La cave de A et B (cote 317,00 : garage et locaux techniques) n'est pas représentée.

## Visionneuses tournantes (optionnel)

`eclate/villa_A/` … `eclate/villa_D/` contiennent chacun une page autonome (`index.html`, sans dépendance). On peut l'intégrer en iframe ou s'en inspirer :

- le défilement sépare les deux niveaux ;
- on lit ensuite l'un puis l'autre : le niveau lu reste en couleur, l'autre passe en gris clair ;
- on fait tourner la maquette en glissant ou avec les flèches (36 vues).

Les calques sont `niv0/` (niveau bas) et `niv1/` (niveau haut), en WebP de 1600 × 1152. Les repères des lignes de rappel sont dans `reperes.js`. Les polices sont chargées depuis Google Fonts.

## Légende (à mettre en HTML, hors image)

Les images ne portent pas de numéros : ce sont des listes de pièces par niveau, à afficher à côté de l'image.

### Villa A
**Rez-de-chaussée** (cote 320,50, niveau d'entrée)
1. Hall d'entrée
2. Bureau
3. WC
4. Dégagement
5. Suite parentale
6. Dressing
7. Salle de bain de la suite
8. Séjour et salle à manger
9. Cuisine
10. Buanderie
11. Terrasse en bois
12. Piscine
13. Barbecue
14. Escalier vers l'étage et la cave

**1er étage** (cote 323,70)
1. Dégagement
2. Chambre 1
3. Chambre 2
4. Salle de bain 1
5. Salle de bain 2
6. Balcon (varanda)
7. Toit-terrasse aménagé

### Villa B
**Rez-de-chaussée** (cote 320,50, niveau d'entrée)
1. Hall d'entrée
2. Séjour et salle à manger
3. Cuisine
4. WC
5. Buanderie
6. Dégagement
7. Suite parentale
8. Dressing
9. Salle de bain de la suite
10. Terrasse en bois
11. Piscine
12. Barbecue
13. Escalier vers l'étage et la cave

**1er étage** (cote 323,70)
1. Hall d'étage
2. Dégagement
3. Salle polyvalente
4. Chambre 1
5. Chambre 2
6. Salle de bain 1
7. Salle de bain 2
8. Balcon (varanda)
9. Toit-terrasse aménagé

### Villa C
**Niveau d'entrée** (Piso 0, cote 317,00)
1. Hall d'entrée
2. Séjour et salle à manger
3. Cuisine
4. Suite parentale
5. Salle de bain de la suite
6. Dressing
7. WC de service
8. Sas
9. Buanderie
10. Local technique
11. Garage (2 voitures)
12. Balcon (varanda)
13. Terrasse et piscine
14. Escalier vers le niveau bas

**Niveau bas** (Piso -1, cote 313,80)
1. Salle polyvalente
2. Chambre 1
3. Chambre 2
4. Salle de bain 1
5. Salle de bain 2
6. Dégagement
7. Local des machines
8. Terrasse
9. Jardin

### Villa D
**Niveau d'entrée** (Piso 0, cote 317,00)
1. Hall d'entrée
2. Chambre 1
3. Chambre 2
4. Salle d'eau 1
5. Salle d'eau 2
6. Buanderie
7. Sas
8. Garage (2 voitures)
9. Local technique
10. Balcon (varanda)
11. Cour d'entrée
12. Escalier vers le niveau jardin

**Niveau jardin** (Piso -1, cote 313,80)
1. Séjour et salle à manger
2. Cuisine
3. Suite parentale
4. Dressing
5. Salle de bain de la suite
6. Hall bas (accès parking)
7. WC de service
8. Cellier
9. Terrasse en bois
10. Piscine à débordement
11. Jardin
12. Barbecue

Palette conseillée pour la légende : papier `#f6f2ea`, encre `#23211d`, gris `#6f6a60`, numéros en terre `#a5674a`, accent olive `#5d6447`. Titres en Cormorant Garamond, texte en Manrope.

Sources :
- scripts dans `15_axonometries/scripts/` (`donnees_plan.py`, `maquette_plan.py`, `tournant_D.py`, `eclate.py`, `export_site.py`) ;
- données de plan dans `15_axonometries/donnees/`.
