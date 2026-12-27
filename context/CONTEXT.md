# CONTEXT : site de révision BTS Audiovisuel (Montage & Post-production)

> À joindre au début d'une conversation avec MAP.md (carte à jour, générée par `python3 tools/mapgen.py`) et uniquement les fichiers concernés par la demande (voir §7).

## 1. Principes
- Site statique : HTML + CSS + JavaScript pur, sans framework, sans module ES, sans serveur (ouverture directe de `index.html`).
- Tout est global : chaque fichier JS déclare des `const`, `let` et `function` partagés par les suivants. L'ordre des balises `<script>` de `index.html` est donc contraignant (voir MAP.md, liste « JS (ordre) »).
- Langue : français. Contenu rédigé en registre soutenu.
- `tools/bundle.py` assemble le tout dans `dist/bts-single.html` (publication uniquement). `dist/` et `bundle.py` ne sont jamais à envoyer ni à modifier.
- `MAP.md` est généré par `tools/mapgen.py` : ne jamais le modifier à la main.

## 2. Arborescence
- `index.html` : ids principaux `intro`, `lvl`, `start`, `logo`, `nav`, `theme`, `main`.
- `css/` (ordre de chargement) : base · layout · components · intro · fx · onepiece · zelda · panther · revision · responsive (toujours en dernier).
- `js/data/` : contenu pédagogique (subjects, quiz_plus, courses, cours_base et cours_<matière>, banks_info1, banks_info2, banks_attic, banks_base, banks_<matière>, phy_cours, phy_qcm, eco, cineclub, docs).
- `js/core/` : state (état + sauvegarde), utils (petites fonctions), fx (sons, fond animé, toasts, confettis, éléments One Piece).
- `js/ui/` : nav (barre latérale, glisser-déposer), home (tableau de bord), subject (page d'une matière).
- `js/features/` : un fichier par onglet (cours, exercices, quiz, situations, banks, devoirs, cine, revision, docs) les extras de thèmes (zelda, panther) et le panneau « Confort » (`confort.js`) et les effets sonores d'interface (`sons.js`) ; ces deux fichiers se chargent après panther.js et avant app.js, dans l'ordre `sons.js` puis `confort.js` (balises à ajouter dans index.html).
- `docs/` : documents PDF du site (fiches et exercices), un fichier par document, nommés `<id de la matière>-<sujet>.pdf` (ex. `phy-optique-fiche-express.pdf`). Ils sont listés dans `js/data/docs.js`.
- `js/app.js` : démarrage (thème, sélecteur de thème, accueil, premier affichage).
- `js/features/banks.js` porte l’interface (`banks`, `openBank`, `bs`) ; les données (objet `BANKS`) sont dans `js/data/banks_info1.js`, `banks_info2.js`, `banks_attic.js` et `banks_<matière>.js` (aides dans `banks_base.js`).

## 3. Contrat entre fichiers (noms à ne pas renommer)
- État : `st` (objet sauvegardé sous la clé localStorage `btsapp`), `save()`, variables de navigation `cur` (matière ou `"home"`) et `sub` (quiz/bk/rev/sit), plus la variable d'onglet `tab` (cours/exo/dev/…) déclarée côté navigation (à vérifier dans le code si besoin : MAP.md ne la liste pas dans `state.js`).
- Champs de `st` : `g` (devoirs), `b` (meilleurs quiz), `n` (notes et réponses libres), `bk` (progression des banques, clé = id banque + n° de niveau), `xp`, `ach` (succès), `snd`, `theme`, `order` (ordre des matières), `sr` (répétition espacée), `srInit`, `rvc`, `cc` (cases « vu » du ciné-club, clé = date de la séance).
- Utilitaires : `$(id)`, `esc()`, `avg(id)`, `fmt()`, `lv()`.
- Données : `S` (matières), `SO()` (matières triées), `COURS`, `LESSONS`, `CHAPTERS`, `BANKS`, `QUIZ`, `CINECLUB`. Aides de saisie : `Qz(q,o,a,e)` (quiz rapide), `Bq(q,o,c,e,section)` (question de banque), `Bk(id,icône,nom,description,niveau1,niveau2)`, `addB(idMatière,banque)`, `les(titre,html)`.
- Effets : `sfx.ok/ko/win/click…`, `tone()`, `noi()`, `toast()`, `fxAch()`, `fxDone()`, `fxPulse()`, `fxWanted()`, `fxEnter()`, `confetti()`, `crack()`, constantes `REDUCE`, `OP()` (thème One Piece), `ZL()` (thème Zelda).
- Révision : `srRec(clé,réussi)` (appelée par quiz.js et banks.js), `srKeyB`, `srKeyQ`, `srDue(s)`.
- Navigation : `go()` redessine la page courante ; chaque onglet expose une fonction (`cours(s)`, `exo(s)`, `dev(s)`, `quiz(s)`, `banks(s)`, `rev(s)`, `sit(s)`, `cine()`) qui remplit `#sb` ou `#sub`. `exoGo(u)` ouvre l'exercice choisi depuis l'accueil de S'entraîner (`EXO`).
- Détails à joindre seulement si la demande les touche : `CONTEXT_LECTEUR.md` (lecteur de cours), `CONTEXT_QUIZ.md` (quiz et banques), `CONTEXT_SONS.md` (sons, confort, fond). `JOURNAL.md` : historique, à ne pas joindre.

## 4. Formats de données
- Matière : `{id, n, i, c (couleur), quiz:[{q,o:[…],a:indexBonneRéponse,e}], sit:{t,k:[motsClés],m}}`. Les matières `phy` et `eco` sont ajoutées par `S.push` dans phy_cours.js et eco.js (quiz rapide de `phy` dans phy_qcm.js). `quiz_plus.js` (`QUIZ`, 12 questions par matière) remplace `S[i].quiz`.
- `COURS[id]` : `[["Titre",["point 1","point 2"]], …]`.
- `LESSONS[id]` : `["Titre","<html>"]` ou liste de ces paires (plusieurs chapitres). Dans `cours_<matière>.js`, `les(titre,html)` ajoute à la fin un paragraphe avec le bouton « Passer au quiz » ; le lecteur le retire et le remplace par le sien sur la dernière page.
- Pagination du lecteur : un chapitre est découpé à chaque `<h3>` ; une page de moins de 700 caractères est fusionnée avec la précédente. Tout nouveau chapitre doit donc être structuré en `<h3>` (texte avant le premier `<h3>` = début de la première page). Les tableaux larges se placent dans `<div style="overflow-x:auto">`.
- `CHAPTERS[id]` (déclaré dans `cours_base.js`) : chapitres du programme, `[{t:"📚 1. Titre",d:"description",l:[indices dans LESSONS[id]]}, …]`. Une leçon ne figurant dans aucun chapitre est rangée automatiquement dans « Autres leçons ». Toutes les matières de `cours_<matière>.js` (tes, img, ana, mon, adobe, ang, fr) en possèdent désormais, ainsi que phy et eco (fin de `phy_cours.js` et de `eco.js`). Les chapitres de `ana` suivent les rubriques du référentiel « Culture audiovisuelle et artistique » (pas de liste numérotée officielle) ; ceux des autres matières sont des propositions validées par l'utilisateur (ceux d'Image fixe sont à valider).
- Onglet Cours : une seule page, sans sous-onglets. Si la matière a des `CHAPTERS` : section « 📚 Chapitres du programme » (un volet repliable `.acc` par chapitre, ses leçons dessous ; le lecteur ne navigue qu'entre les leçons du chapitre), puis section « 🗂️ Ressources » (« Toutes les leçons en vrac » et « Aide-mémoire »). Sans `CHAPTERS` : volet « Leçons » seul. Les listes de leçons du lecteur sont dans `RDR.sets` (clés `c0`, `c1`…, `a`, `c`). État de la vue : `CV={s (matière), o (volet ouvert ou null)}` ; fonctions `crsList(id,n)`, `crsStyle()`, `crsToggle(id)`, `cours(s)` dans cours.js. Les `COURS[id]` (fiches courtes) s'affichent dans le volet « 🧠 Aide-mémoire » ; les `LESSONS` s'ouvrent dans le lecteur.
- `BANKS[id]` : `[{id, i, n, d, levels:[{n, q:[{q,o,c,e,s}]}]}]` ; `c` = index de la bonne réponse ; l'`id` d'une banque est unique et sert à la sauvegarde (ne jamais le renommer sans migrer `st.bk` et `st.sr`). Banques actuelles : info (banks_info1.js, banks_info2.js), attic (banks_attic.js) ; tes_cam, tes_sig, img_b, ana_b, mon_gram, mon_flow, adobe_b, ang_b, fr_b, fr_figures, fr_humcour (banks_<matière>.js) ; phy_b, phy_ds1 (phy_qcm.js) ; eco_b (eco.js). `phy_ds1` reprend l'énoncé du DS 1 d'optique en QCM (niveau 1 : exercice 1, niveau 2 : exercice 2) ; chaque question rappelle ses données.
- `CINECLUB` (`js/data/cineclub.js`) : programme 2026-2027, une entrée par séance `{d (date), t (titre), r (réalisateur), x (description sans spoil)}`.
- Tableaux de vocabulaire et de révision : dans une leçon, un tableau `<table>` à deux colonnes (`<th>` + lignes de deux `<td>`) active la feuille blanche (§3). Les leçons d'anglais, de français (figures de style, programme, filmographie), de montage (formats, raccourcis Avid) et de physique (DS 1) en contiennent.
- Organisation des leçons ajoutées en octobre 2026 : `LESSONS.ang` 6 leçons (5 compréhension orale, 6 « Women at work »), 5 chapitres ; `LESSONS.fr` 10 leçons (5 à 8 : analyse littéraire, procédés, figures de style, histoire littéraire ; 9 humanisme ; 10 courtoisie littéraire), 7 chapitres (chapitre 7 : indices 8 et 9) ; `LESSONS.mon` 12 entrées (indice 0 : Avid Attic ; 1 à 11 numérotées, dont 7 à 11 pour Avid : formats, séquences, audio, raccourcis, export), 6 chapitres ; `LESSONS.phy` 7 leçons (la 7 est le DS 1 corrigé, rangée dans le chapitre 1) ; `LESSONS.img` contient deux leçons « Histoire de l'art : Mémoires » (leçons 6 et 7, chapitre 4).
- Leçons ajoutées le 2026-10-28 d'après les cahiers de l'utilisateur : `LESSONS.tes` passe de 6 à 11 leçons (7 signal vidéo analogique, 8 luminance et chrominance, 9 barres de couleur, oscilloscope et vecteurscope, 10 caméra, objectif et exposition, 11 évaluation des équipements) et `CHAPTERS.tes` de 4 à 6 chapitres (chapitre 5 : indices 6 à 8 ; chapitre 6 : indices 9 et 10). `LESSONS.eco` passe de 6 à 7 leçons (7 : histoire de la diffusion, exception culturelle, flux et stock ; rattachée au chapitre 1 « Le secteur audiovisuel », devenu `l:[0,1,6]`). Dates et calculs erronés des cahiers corrigés (ORTF 1964, YouTube 2005, CNC 1946, 575 lignes actives, f/1,4, ISO 100, calcul de Y), avec des notes « À vérifier » dans les leçons.
- Matières actuelles (9) : tes, img, ana, mon, adobe, ang, fr, phy, eco (voir MAP.md pour la liste exacte).

## 5. Thèmes
- Cinq thèmes : `dark`, `light`, `onepiece`, `zelda`, `panther` (attribut `data-theme` sur `<html>`). Liste et textes d'accueil dans `app.js` (`TH`, `TX`, `TS` ; fonctions `curTh`, `setTh`, `pick`) ; bouton de bascule `#theme`, sélecteur en fenêtre centrée.
- Lecteur de cours : la page de lecture `.rdp` n'utilise PAS la classe `.les` (qui porte les parchemins des thèmes) ; son style de base est dans components.css et chaque thème la restyle dans son propre css (bloc « lecteur de cours plein écran » en fin de `onepiece.css` : pont de bois + parchemin ; `zelda.css` : écorce + parchemin taché, couleurs triadiques des `<b>` ; `panther.css` : fond du lecteur `.rdr`). Les thèmes `dark` et `light` utilisent le style de base (feuille `var(--card)`).
- Les couleurs passent par des variables CSS (`--bg --card --tx --mu --bd --ac --ok --ko --pr`), redéfinies dans chaque thème (variables propres : `--cy --leather` pour Zelda, `--em` pour Panthère Rose, `--rdd --rdl` pour les fonds du lecteur sombre et clair). Toute règle propre à un thème est préfixée `[data-theme="x"]` et vit dans `css/<thème>.css`.
- One Piece : `OP()` dans fx.js, vocabulaire pirate (`JM`, `jar()`), navire animé, affiche WANTED, bérrys. Sons synthétisés dans l'objet `OPS` (fx.js), inspirés de l'anime : `gomu`, `logia`, `gura`, `room`, `haki`, `armament`, `slash`, `soru`, `puru`, `gacha`, `creak`, `cannon`, `eyepop`, `ding`, `run`, `wood`, `horn`, `paper`, `fanfare` ; `sfx.*` les expose tous. Branchements : bonne réponse = `ding`, mauvaise = `gura`, clic = `wood`, retour en haut = `gomu`, victoire = `fanfare` (`armament` + `ding`), changement de page = `soru` (`fxEnter`), succès = `armament`, niveau sans faute = `logia`, niveau très raté = `haki`, avis WANTED = `slash` puis `paper`, Pandaman = `eyepop` puis `run`, toasts = `puru`/`gacha`, bouton Démarrer = `cannon` et bascule vers le thème = `horn` puis `creak` (app.js), ouverture du lecteur de cours = `room` (cours.js).
- Zelda (« Forêt Kokiri », Ocarina of Time) : `zelda.js` redéfinit `sfx.ok`, `sfx.win` et `fxPulse`, observe les réponses fausses (classe `.opt.ko`) pour retirer des cœurs, et gère rubis, coffre, Z-targeting, Navi (fée qui suit le curseur), papillon, code Konami, « Hey ! Listen ! » à la bascule de thème. Il se charge après fx.js et avant app.js.
- Panthère Rose (jazz noir 1940 : rouge brique, rose, noir, crème, braise orange) : `panther.js` gère sons jazz, notes de musique, fumée de cigarette, vocabulaire d'enquête ; `panther.css` porte persiennes, grain de pellicule, silhouette de fedora, poursuite en arrière-plan (un voleur avec son sac), bouton de retour en haut en forme de chapeau. Il se charge après zelda.js et avant app.js. (Détail des fonctions : voir le fichier, MAP.md n'en liste aucune.)
- Fond du lecteur plein écran (`.rdr`) : One Piece (carte marine, rose des vents, vagues seigaiha, parchemin texturé) dans `onepiece.css` ; Zelda (motifs géométriques, anneau runique, montagnes brumeuses, lucioles animées sous `prefers-reduced-motion:no-preference`) dans `zelda.css` ; Panthère Rose dans `panther.css` (calques `::before` et `::after`) ; sombre (halos violet et bleu nuit, trame de table de montage, perforations, grain) et clair (repères éditoriaux, formes pastel) dans `base.css`, via les variables `--rdd` et `--rdl`. Les thèmes sombre et clair s'appliquent avec `data-theme` explicite ou, sans attribut, selon `prefers-color-scheme`. L'en-tête et le pied du lecteur sont volontairement fins et transparents (pas de bordures) pour libérer de l'espace de lecture.
- Ajouter un thème : valeur dans `TH`/`TX`/`TS` (app.js), fichier `css/<nom>.css` inséré dans index.html avant revision.css et responsive.css, variables redéfinies sous `:root[data-theme="<nom>"]`, éventuel `js/features/<nom>.js` chargé après fx.js et avant app.js.

## 6. Règles de travail pour Claude
1. Ne modifier que ce qui est demandé ; ne rien réécrire d'autre.
2. Livrer uniquement les fichiers modifiés, complets, prêts à remplacer les originaux. Deux fichiers : envoi séparé ; davantage : un seul zip. Indiquer le chemin exact de chaque fichier (`js/features/banks.js`, et non `banks.js`).
3. Ne pas deviner le contenu d'un fichier non fourni : le demander en citant son chemin, en s'appuyant sur MAP.md.
4. Conserver les noms existants (fonctions, ids HTML, classes CSS, clés de `st`, ids de banques et de matières).
5. Tout ajout visuel respecte les cinq thèmes et le mode `prefers-reduced-motion` (`REDUCE`).
6. Respecter l'ordre de chargement ; tout nouveau fichier reçoit sa balise dans index.html, à la bonne place.
7. Registre soutenu pour tous les textes visibles du site et pour les documents produits.
8. En fin de modification, rappeler de relancer `python3 tools/mapgen.py` pour actualiser MAP.md.

## 7. Quels fichiers joindre selon la demande
| Demande | Fichiers à joindre |
|---|---|
| Ajouter des questions de quiz rapide | `js/data/quiz_plus.js` (ou `subjects.js` pour les 3 questions d'origine) |
| Ajouter une banque ou des questions de banque | `js/data/banks_<id de la matière>.js` (tes, img, ana, mon, adobe, ang, fr) |
| Ajouter un cours ou un chapitre | `js/data/cours_<id de la matière>.js` (tes, img, ana, mon, adobe, ang, fr) |
| Lecteur de cours plein écran, liste des chapitres, aide-mémoire, bouton de retour depuis le quiz | `js/features/cours.js` + `css/components.css` + `css/responsive.css` (+ le CSS du thème concerné) |
| Fond du lecteur ou des thèmes sombre et clair | `css/base.css` (sombre, clair), `css/onepiece.css`, `css/zelda.css`, `css/panther.css` |
| Nouvelle matière | `js/data/eco.js` (modèle), `subjects.js` seulement si nécessaire |
| Feuille blanche (masquer une colonne de tableau) | `js/features/cours.js` |
| Cours de physique, corrigés de DS | `js/data/phy_cours.js` |
| QCM, quiz et DS blancs de physique | `js/data/phy_qcm.js` |
| Droit & économie | `js/data/eco.js` |
| Cours d'anglais, de français, de montage, d'image fixe | `js/data/cours_ang.js`, `cours_fr.js`, `cours_mon.js` ou `cours_img.js` |
| Interface d'un quiz ou d'une banque | `js/features/quiz.js` **et** `js/features/banks.js` (qui porte les fonctions partagées `qz*`) + `css/components.css` |
| Panneau Confort, réglages (largeur, interligne, fond calme, chrono, délai) | `js/features/confort.js` + `js/core/state.js` (`CF`) + `css/components.css` (+ `fx.js`, `zelda.js` pour le fond) |
| Répétition espacée, questions ratées | `js/features/revision.js` + `css/revision.css` |
| Ciné-club (programme ou onglet) | `js/data/cineclub.js` (séances) ou `js/features/cine.js` (interface) |
| Barre latérale, glisser-déposer | `js/ui/nav.js` + `css/layout.css` |
| Tableau de bord, page d'une matière | `js/ui/home.js` ou `js/ui/subject.js` |
| Sons, animations, fond, confettis | `js/core/fx.js` + `css/fx.css` |
| Thème One Piece, Zelda ou Panthère Rose | `css/<thème>.css` (+ `js/features/zelda.js` ou `js/features/panther.js`, `js/core/fx.js`, `js/app.js`) |
| Sélecteur de thème, écran d'accueil | `js/app.js` + `css/intro.css` |
| Adaptation mobile | `css/responsive.css` (+ le CSS du composant concerné) |
| Largeur et mise en page générales | `css/layout.css` + `css/components.css` + `css/responsive.css` (+ le CSS du thème concerné) |
| Changement de structure de page | `index.html` |

## 8. Journal
Voir `JOURNAL.md` : y ajouter une ligne datée après chaque modification.
