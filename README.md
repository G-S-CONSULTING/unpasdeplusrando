# Un Pas de Plus Rando

Maquette interactive du site de Marion, en français. Elle fonctionne en local et sur un hébergement statique, sans compilation, service externe, clé API ou compte Base44.

## Ouvrir la démo sur Mac

Décompresse le ZIP puis double-clique sur `index.html`. Conserve les trois pages HTML, les dossiers `assets` et `equipe`, les deux fichiers JavaScript et la feuille de style dans le même dossier. Un navigateur récent suffit. Pour montrer le site sans envoyer le dossier, utilise la version autonome `Un-Pas-de-Plus.html` fournie séparément, qui intègre aussi les images et les polices.

## Faire une visite avec Marion

1. Clique sur **Trouver ma rando**. Explore les fiches ou le calendrier, passe en janvier et choisis le circuit de Barbizon.
2. Ajoute la sortie à tes favoris avec le cœur. Clique sur **Réserver ma place**, sélectionne deux places et saisis un prénom fictif. Le total de la simulation est de 18 €.
3. Confirme la démo puis ouvre **Mon espace** pour consulter ou annuler la simulation. Sur téléphone, l’icône en forme de personne ouvre cet espace.
4. Essaie les filtres par lieu, niveau et distance. Pour retrouver le programme initial, clique sur **Réinitialiser**.
5. Pour repartir de zéro, ouvre **Mon espace** puis **Mes données locales** lorsque tu as des favoris ou des réservations.

## Préparer une démo sur GitHub Pages

1. Crée un dépôt dédié, par exemple `un-pas-de-plus-demo`.
2. Dépose le **contenu** du dossier décompressé dans le dépôt. Le fichier `index.html` doit apparaître à sa racine, au même niveau que les dossiers `assets` et `equipe`. Conserve la structure de ce dossier.
3. Dans les paramètres du dépôt, ouvre **Pages**. Choisis la publication à partir d’une branche, puis `main` (ou ta branche principale) et `/ (root)`. Enregistre.
4. Quand la publication est terminée, ouvre l’adresse proposée par GitHub et vérifie la démo avant de partager ce lien avec Marion.

Utilise l’adresse GitHub Pages pour la présentation. Laisse le domaine actuel et ses réglages chez IONOS intacts. Considère la démo comme publique dès que tu la mets en ligne. La consigne `noindex` ne protège pas l’accès. Ne dépose ni fichier clients, ni identifiants, ni clés Stripe dans le dépôt.

[Guide officiel de configuration de GitHub Pages](https://docs.github.com/fr/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Modifier la maquette

| Fichier | Contenu |
| --- | --- |
| `index.html` | Accueil, présentation, questions fréquentes, navigation, logo |
| `a-propos.html` | Histoire des deux sœurs, équipe, réseaux sociaux et lien vers les randonnées |
| `cgv.html` | Présentation des 19 articles de la Team Élite, avec sommaire et impression |
| `equipe/` | Portraits de la page À propos d’origine, enregistrés localement |
| `sorties.js` | Programme affiché, prix, lieux, places indicatives et textes des fiches |
| `style.css` | Couleurs, typographie, mise en page ordinateur et mobile |
| `app.js` | Calendrier, filtres, favoris, simulations et brouillon de contact |
| `assets/images/` | Huit illustrations au format WebP |
| `assets/fonts/` | DM Sans, Manrope, Fraunces et leurs licences SIL Open Font License |
| `assets/icone.svg` | Icône de l’onglet du navigateur |

Pour ajouter une sortie, duplique une fiche dans `sorties.js`, donne-lui un identifiant unique et garde la liste dans l’ordre chronologique. Les dates suivent le format `AAAA-MM-JJ` et les horaires l’heure locale de Paris. Pour cette maquette, prévois une seule sortie par date. Le champ `image` correspond au nom de l’image dans `assets/images/`, sans l’extension `.webp`. Le marqueur `example: true` identifie une sortie fictive. Pour modifier la version du dépôt, travaille sur les fichiers sources. L’HTML autonome livré à part reste un instantané.

## Contenu et limites

- Le programme est figé au 25 décembre 2026. Les trois premières sorties reprennent les informations principales publiées sur [Un Pas de Plus Rando](https://unpasdeplusrando.com/). Les trois suivantes sont fictives. Les descriptions, les disponibilités et certaines durées sont indicatives. Marion devra valider les détails, les points de départ et les textes avant toute utilisation réelle.
- Les huit illustrations de randonnée ont été générées pour cette présentation. Elles illustrent une ambiance de randonnée. Remplace-les par les photos autorisées du groupe si tu le souhaites.
- Les portraits de Marion, Julia et Nayka et les liens sociaux sont issus de la [page de présentation publique](https://unpasdeplusrando.com/a-propos). Confirme avec l’équipe que les portraits peuvent être diffusés sur la nouvelle adresse avant de les publier.
- Aucune inscription réelle, authentification, opération Stripe ou connexion à une base de données. Le formulaire de contact prépare un brouillon local. Il n’envoie rien.
- Seuls les identifiants de sorties favorites ou réservées et les nombres de places sont enregistrés dans le navigateur, sous la clé `un-pas-de-plus-demo-v1`. Les prénoms et messages ne sont pas enregistrés par le site. Si le navigateur bloque le stockage, l’état reste en mémoire le temps de la visite. La version locale et celle de GitHub Pages ne se synchronisent pas.
- Pour une mise en service réelle, il restera notamment à connecter les comptes, les inscriptions, les capacités et les paiements à un serveur et à préparer les contenus légaux avec la responsable du site.

## Version 2 • Mettre à jour la première démo

Pour un dépôt contenant déjà la première version, envoie à la racine les fichiers `index.html`, `a-propos.html`, `cgv.html`, `app.js`, `style.css`, `README.md` et le nouveau dossier `equipe` avec ses deux images. Aucun changement de domaine, de configuration GitHub Pages ou de données de randonnées n’est nécessaire. Les deux nouvelles pages s’ouvrent directement aux adresses relatives `a-propos.html` et `cgv.html`.

## Conditions de vente à valider

Cette synthèse du 25 décembre 2026 adapte les 19 thèmes des [conditions du site d’origine](https://unpasdeplusrando.com/cgv) réservées aux prestations payantes Team Élite. Ce texte de démonstration reformule et abrège les dispositions. Il n’est pas destiné à recueillir une acceptation contractuelle. Une mention explicite reste visible sur la page et lors de l’impression.

Avant d’accepter de vraies commandes, faire confirmer par Marion, avec un professionnel du droit si nécessaire, les points suivants.

- Activités concernées, identité de l’organisateur et coordonnées professionnelles complètes, y compris adresse et téléphone. Les coordonnées privées ne sont pas recopiées dans la démonstration.
- Assurance pour les activités annoncées, éventuels transports et séjours, modalités de paiement et de confirmation. Vérifier la dénomination de l’assureur sur l’attestation.
- Barème et retenues en cas d’annulation, de report, de refus de départ ou d’exclusion. Les clauses d’exonération et de non-remboursement du site d’origine n’ont pas été reconduites à l’identique.
- Coordonnées exactes du médiateur de la consommation, délai de réclamation et droits des participants.
- Autorisation de diffusion des images distincte de l’inscription, information des personnes et règles de conservation des données du futur service.

### Repères

- [Fiche de Service Public sur les conditions de vente](https://entreprendre.service-public.gouv.fr/vosdroits/F33527)
- [Consommation, article L. 221-28, 12° sur les loisirs datés](https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044563170/)
- [Information sur le médiateur](https://www.economie.gouv.fr/mediation-conso/vous-etes-un-consommateur/quel-mediateur-saisir)
- [Clauses abusives](https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006069565/LEGISCTA000032807194/)
- [Droit à l’image](https://www.service-public.gouv.fr/particuliers/vosdroits/F32103)
