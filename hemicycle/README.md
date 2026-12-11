# Hémicycle

Un site pour comprendre la politique avant les prochaines élections, avec une interface inspirée des menus de jeux de stratégie.

- **Élections** (page d'accueil) : compte à rebours avant la présidentielle 2027, fiches des candidats, comparaison de leurs mesures sur 8 thèmes, ou lecture du programme d'un seul candidat.
- **Assemblée** : l'hémicycle de l'Assemblée nationale, groupe par groupe, de la gauche à la droite.

Site statique : HTML, CSS et JavaScript, sans outil de build.

## Structure

```
index.html              page Élections (accueil)
assemblee.html          page Assemblée (hémicycle)
css/style.css           mise en forme commune
css/elections.css       mise en forme de la page Élections
js/elections-data.js    candidats, thèmes, mesures, dates (à modifier ici)
js/elections.js         affichage et interactions de la page Élections
js/data.js              groupes de l'Assemblée, effectifs, couleurs
js/app.js               dessin de l'hémicycle
```

## Voir le site en local

Ouvrir `index.html` dans un navigateur, ou lancer un petit serveur :

```
python3 -m http.server 8000
```

## Modifier la page Élections

Tout se passe dans `js/elections-data.js` :

- `ELECTION` : dates des deux tours (le compte à rebours s'adapte) et date de mise à jour.
- `AXES` : les 8 thèmes de comparaison.
- `CANDIDATES` : un bloc par candidat, dans l'ordre d'affichage (de la gauche vers la droite). Champs utiles : `name`, `party` (affiché entre parenthèses), `intro` (la phrase de présentation), `status`, `color`, et `content` (les mesures par thème).
- Dans les mesures, `**texte**` met un passage en évidence. Une phrase = une puce.
- `{ none: "..." }` affiche « pas de mesure trouvée » pour un thème sans information.
- `review` ajoute la mention « À relire » ; supprimer ce champ une fois la fiche vérifiée. `sources` liste les liens affichés dans le mode « Un seul candidat ».

Pour ajouter un candidat, copier un bloc existant, changer les valeurs, et le placer à la bonne position dans la liste.

## Mettre à jour les effectifs de l'Assemblée

Source : https://www2.assemblee-nationale.fr/instances/liste/groupes_politiques/effectif

Modifier `seats` pour chaque groupe dans `js/data.js`, puis `META.date` et `META.vacant`. Le total des sièges dessinés (groupes + non-inscrits) plus les sièges vacants doit faire 577.

## Publier sur GitHub Pages

1. Envoyer ces fichiers à la racine du dépôt (`index.html` doit être à la racine, pas dans un sous-dossier).
2. Dans le dépôt : Settings → Pages → « Deploy from a branch », branche `main`, dossier `/ (root)`.
3. Le site est disponible à `https://<utilisateur>.github.io/<dépôt>/`.

## Idées pour la suite

- Fiche détaillée d'un groupe ou d'un parti au clic.
- Sections Partis et Lexique (déjà annoncées dans le menu).
- Autres candidats (le dernier emplacement de la grille est réservé).
