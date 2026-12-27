/* js/data/cours_mon.js : Montage */

LESSONS.mon=[LESSONS.mon];

/* ============ Montage ============ */
COURS.mon.push(
["Workflow de postproduction",["Ingest → dérushage → montage image → picture lock → conformation → étalonnage / VFX → montage son et mixage → exports.","Offline (proxys) puis online (qualité finale).","Échanges : EDL, XML, AAF, OMF."]],
["Les raccords",["Mouvement, axe, regard, position, lumière, son. Faux raccord = erreur de continuité.","Règle des 180° (ne pas franchir l’axe) et des 30° (varier l’angle d’au moins 30° entre deux plans).","Couper sur le mouvement, le geste ou le regard."]],
["Rythme & narration",["Rythme = durée des plans + mouvements + son + sens.","Murch : émotion (51 %), histoire (23 %), rythme (10 %), regard (7 %), plan 2D (5 %), espace 3D (4 %).","Interview : plans de coupe, B-roll, L-cut."]],
["Outils d’édition",["Montage à 3 points : 3 marques sur 4 (In/Out source, In/Out record).","Insert (splice-in) décale la suite ; overwrite remplace ; lift laisse un trou ; extract le referme.","Trim : ripple (modifie la durée) et roll (déplace le point de coupe)."]],
["Étalonnage & finitions",["Primaire : correction globale (balance, exposition, contraste, saturation). Secondaire : zone ou couleur ciblée.","Lift (ombres) / Gamma (tons moyens) / Gain (hautes lumières).","LUT : table de conversion colorimétrique ; vérifier avec waveform et vectorscope."]]
);
LESSONS.mon.push(
les("📖 1. Le workflow de postproduction",`<h3>Les grandes étapes</h3><ol><li><b>Préparation</b> : ingest (déchargement vérifié), organisation, nommage, création de proxys, synchronisation son/image.</li><li><b>Dérushage</b> : visionner tous les rushes, annoter, poser des marqueurs, noter les meilleures prises.</li><li><b>Montage</b> : assemblage (ours), puis montage affiné, retours du réalisateur, versions successives.</li><li><b>Picture lock</b> : verrouillage de l’image. Plus de changement de durée, ce qui permet aux autres métiers de travailler.</li><li><b>Finitions</b> : conformation, étalonnage, effets visuels, habillage graphique, montage son (bruitages, musique), mixage.</li><li><b>Livraison</b> : master et exports (ProRes, H.264, DCP pour le cinéma, IMF pour les plateformes), sous-titres, rapports.</li></ol><h3>Offline / online</h3><p>L’<b>offline</b> est le montage en basse définition (proxys). L’<b>online</b> est la finition en qualité maximale. La <b>conformation</b> reconstruit le montage à partir des médias originaux.</p><h3>Échanges entre logiciels</h3><ul><li><b>EDL</b> : liste simple de coupes (une piste vidéo).</li><li><b>XML / AAF</b> : séquences plus riches (plusieurs pistes, effets simples). <b>AAF</b> est la norme d’échange avec Pro Tools. <b>OMF</b> : ancien format audio.</li></ul>`),
les("📖 2. Organisation et gestion des médias",`<h3>Un projet propre</h3><ul><li><b>Chutiers (bins)</b> : un par type (Rushes, Audio, Musique, Graphiques, Séquences). Nommage clair : <code>SC12_P03_T02</code> (scène, plan, prise).</li><li><b>Métadonnées et marqueurs</b> : commentaires, couleurs (labels), mots-clés.</li><li><b>Sous-clips</b> : extraits nommés d’un long rush, pratique en interview.</li><li><b>Versions</b> : dupliquer la séquence avant un gros changement (<code>Film_v01</code>, <code>v02</code>).</li></ul><h3>Médias</h3><ul><li><b>Média offline</b> : fichier introuvable (disque débranché, déplacé). On le <b>reconnecte (relink)</b>.</li><li><b>Transcoder</b>, <b>consolider</b> : copier uniquement les médias utilisés dans un dossier de projet.</li></ul><h3>Sauvegardes</h3><p>Avid : <b>Attic</b> (sauvegardes automatiques de bins). Premiere : sauvegarde automatique du projet. Toujours enregistrer régulièrement et copier le projet sur un deuxième support.</p>`),
les("📖 3. La grammaire du montage : raccords et transitions",`<h3>Les raccords</h3><ul><li><b>Dans le mouvement</b> : on coupe pendant le geste, qui se poursuit sur le plan suivant.</li><li><b>Dans l’axe</b> : deux plans de même axe, d’échelles différentes (attention à l’écart d’échelle).</li><li><b>De regard</b> : un personnage regarde hors-champ, le plan suivant montre ce qu’il voit.</li><li><b>De position, de lumière, de costume, de décor</b> : continuité des éléments (le verre est plein ou vide ?). Un défaut est un <b>faux raccord</b>.</li><li><b>De son</b> : continuité des ambiances.</li></ul><h3>Les règles</h3><ul><li><b>Règle des 180°</b> : on reste du même côté de l’axe d’action pour préserver l’orientation des personnages.</li><li><b>Règle des 30°</b> : entre deux plans du même sujet, changer l’angle d’au moins 30° (ou l’échelle) pour éviter un <i>jump cut</i> involontaire.</li></ul><h3>Les transitions</h3><ul><li><b>Cut</b> : invisible, la plus utilisée.</li><li><b>Fondu enchaîné</b> : passage du temps, douceur.</li><li><b>Fondu au noir / au blanc</b> : fin de séquence, ellipse forte.</li><li><b>Volet (wipe)</b> : effet stylisé.</li></ul><h3>Plans utiles</h3><ul><li><b>Plan de coupe (cutaway)</b> : masque une coupe ou illustre le propos.</li><li><b>Plan de réaction</b> : montre la réaction d’un personnage.</li><li><b>J-cut</b> : le son du plan suivant arrive avant l’image. <b>L-cut</b> : le son du plan sortant continue sur l’image suivante. Ils fluidifient les dialogues.</li></ul>`),
les("📖 4. Rythme, narration et types de programmes",`<h3>Qu’est-ce que le rythme ?</h3><p>Il naît de la <b>durée des plans</b>, des mouvements dans le plan, du son et de la musique, et de la densité d’information. On le mesure parfois par l’<b>ASL</b> (average shot length : durée moyenne des plans).</p><h3>Les six critères de Walter Murch</h3><p>Pour décider d’une coupe, par ordre d’importance :</p><ol><li><b>Émotion</b> (51 %)</li><li><b>Histoire</b> (23 %)</li><li><b>Rythme</b> (10 %)</li><li><b>Axe du regard</b> (7 %)</li><li><b>Plan à deux dimensions</b> (5 %)</li><li><b>Espace en trois dimensions</b> (4 %)</li></ol><p>Conséquence : mieux vaut un petit faux raccord qu’une coupe qui casse l’émotion.</p><h3>Selon le programme</h3><ul><li><b>Fiction</b> : continuité, jeu des acteurs, découpage.</li><li><b>Documentaire / interview</b> : plans de coupe, <b>B-roll</b>, L-cuts, restructurer la parole.</li><li><b>Sujet de journal TV</b> : <b>off</b> (voix du journaliste sur les images), <b>synchro</b> (extrait d’interview avec le son d’origine), durée très calibrée.</li><li><b>Clip / publicité</b> : montage sur la musique, rythme rapide, effets.</li><li><b>Bande-annonce</b> : condenser, créer l’attente.</li></ul>`),
les("📖 5. Outils d’édition (Avid, Premiere, Resolve)",`<h3>Le montage à trois points</h3><p>On définit trois marques parmi quatre : In et Out dans le rush source, In et Out dans la séquence. Le logiciel calcule la quatrième.</p><h3>Commandes de base</h3><ul><li><b>Insert / Splice-in</b> : insère et décale la suite (Premiere : <b>,</b>).</li><li><b>Overwrite</b> : remplace ce qui est dessous (Premiere : <b>.</b>).</li><li><b>Lift</b> : supprime en laissant un trou. <b>Extract</b> : supprime et ferme le trou (Avid).</li><li><b>Ripple trim</b> : modifie la durée du plan et décale la suite. <b>Roll trim</b> : déplace le point de coupe entre deux plans sans changer la durée totale.</li><li><b>Slip / Slide</b> : déplacer le contenu dans le plan / le plan dans la séquence.</li></ul><h3>Selon le logiciel</h3><ul><li><b>Avid Media Composer</b> : moniteurs Source / Record, bins, très utilisé en fiction, doc et TV, gestion de médias en MXF.</li><li><b>Adobe Premiere Pro</b> : panneau Projet, Lumetri Color, liens dynamiques avec After Effects et Audition.</li><li><b>DaVinci Resolve</b> : pages Media, Cut, Edit, Fusion (compositing), Color, Fairlight (audio), Deliver.</li></ul>`),
les("📖 6. Étalonnage, mixage et livraison",`<h3>Étalonnage</h3><ul><li><b>Primaire</b> : correction globale : équilibre des blancs, exposition, contraste, saturation. Outils : <b>Lift</b> (ombres), <b>Gamma</b> (tons moyens), <b>Gain</b> (hautes lumières).</li><li><b>Secondaire</b> : correction ciblée avec masques, fenêtres, qualificateurs de teinte.</li><li><b>Matching</b> : harmoniser les plans d’une même scène. <b>Look</b> : choix créatif final.</li><li><b>LUT</b> : table de conversion (ex. Log → Rec.709).</li><li>Toujours contrôler avec les <b>scopes</b> : waveform, vectorscope, parade.</li></ul><h3>Mixage</h3><p>Pistes : dialogues, musique, effets, ambiances. Les dialogues dominent. Une <b>tonalité de salle (room tone)</b> comble les silences. Contrôler le loudness (−23 LUFS en broadcast européen).</p><h3>Livraison</h3><ul><li><b>Master</b> sans perte ou en haute qualité (ProRes, DNxHR).</li><li>Diffusion : H.264 / H.265, résolution et fréquence adaptées.</li><li>Cinéma : <b>DCP</b>. Plateformes : <b>IMF</b> ou cahier des charges spécifique.</li><li>Fichiers annexes : sous-titres, audiodescription, rapports techniques, stems.</li></ul>`),
les("📖 7. Avid : conteneurs, formats et import",`<h3>Conteneur et codec : deux notions distinctes</h3><table><tr><th>Notion</th><th>Définition</th></tr>
<tr><td><b>Conteneur (wrapper)</b></td><td>Enveloppe qui contient les flux vidéo et audio. Exemples : MOV, MP4, MXF.</td></tr>
<tr><td><b>Codec</b></td><td>Méthode de compression des flux. Exemples : H.264, DNxHD, ProRes.</td></tr>
<tr><td><b>MXF</b></td><td>Format d’échange de médias pour la production professionnelle.</td></tr></table>
<p>Un même conteneur peut renfermer des codecs différents : c’est pourquoi on vérifie toujours <b>les deux</b> à l’import.</p>
<h3>Paramètres vidéo à connaître</h3><table><tr><th>Paramètre</th><th>Valeurs</th></tr>
<tr><td><b>PAR</b> (pixel aspect ratio)</td><td>1:1 pour les pixels carrés.</td></tr>
<tr><td><b>SD</b></td><td>720 × 480 (NTSC) ou 720 × 576 (PAL).</td></tr>
<tr><td><b>HD</b></td><td>1280 × 720 ou 1920 × 1080.</td></tr>
<tr><td><b>UHD</b></td><td>3840 × 2160.</td></tr>
<tr><td><b>Profondeur de couleur</b></td><td>8 bits ou 10 bits.</td></tr>
<tr><td><b>Espace colorimétrique</b></td><td>Rec. 709 (BT.709) : la norme de la HD.</td></tr>
<tr><td><b>Cadence</b></td><td>25 i/s (images par seconde) en télévision européenne ; 24 i/s pour le cinéma.</td></tr></table>
<h3>Formats audio</h3><ul><li><b>WAV et AIFF</b> : formats non compressés, à privilégier pour le montage.</li><li><b>MP3</b> : format compressé, à éviter pour un montage de haute qualité.</li><li>Choisir stéréo ou mono selon la source ; distinguer les <b>sons FX</b> et les <b>musiques</b>.</li></ul>
<h3>Importer des médias dans Avid</h3><ol><li>Ouvrir le projet, puis <b>File → Import</b>.</li><li>Sélectionner le média dans le <b>Source Browser</b>, puis cliquer sur <b>Import</b>.</li><li>Les clips arrivent dans un <b>bin</b> (dossier qui contient clips et séquences).</li><li><b>Batch import</b> : importer une liste de médias d’un seul coup.</li><li><b>Media Info</b> : affiche les informations techniques d’un média (codec, résolution, cadence).</li></ol>
<div class="note"><b>Après chaque import :</b> vérifier la conformité du média (cadence, résolution) avant de monter.</div>
<h3>À retenir</h3><ul><li>Conteneur = enveloppe ; codec = compression.</li><li>HD 1920 × 1080, UHD 3840 × 2160, Rec. 709, 25 i/s.</li><li>Audio de montage : WAV ou AIFF, pas MP3.</li><li>Import : File → Import, Source Browser, puis contrôle avec Media Info.</li></ul>`),
les("📖 8. Avid : séquences, transcodage, sauvegarde et relink",`<h3>Les séquences</h3><ul><li>Créer une séquence : <b>File → New → Sequence</b>, ou clic droit dans le bin → <b>New Sequence</b> (raccourci : Shift + Ctrl + N).</li><li><b>Dupliquer la séquence</b> avant un montage risqué : on garde une version de sauvegarde et on peut faire des tests sans perdre l’original.</li><li>Un montage <b>offline</b> se fait avec des médias de basse résolution (proxies) ; on reconnecte ensuite les originaux.</li></ul>
<h3>Consolidate et Transcode</h3><table><tr><th>Commande</th><th>Rôle</th></tr>
<tr><td><b>Consolidate</b></td><td>Copie sur un support les médias utilisés par une séquence.</td></tr>
<tr><td><b>Transcode</b></td><td>Convertit le média dans un autre codec.</td></tr></table>
<p>Accès : clic droit sur un média, puis <b>Consolidate/Transcode</b>. Trois intérêts du consolidate : copier sur un support pour le stocker, transférer sur un autre système, reconstruire le projet ailleurs. Pour une sauvegarde plus légère, on consolide <b>seulement la séquence</b>, pas tous les fichiers.</p>
<div class="note"><b>Prudence :</b> ne pas cocher « delete originals » lors d’une consolidation, sauf si la sauvegarde est vérifiée.</div>
<h3>Sauvegarde et archivage</h3><ul><li>Faire plusieurs bins de sauvegarde, en <b>plusieurs exemplaires</b>, sur des <b>supports différents</b>.</li><li>Les fichiers de sauvegarde portent un numéro de version (Bin.1, Bin.2…) : voir la leçon sur l’Avid Attic.</li><li>Pour restaurer un bin : <b>File → Open Bin</b>, sur la copie.</li></ul>
<h3>Relink et ALE</h3><table><tr><th>Notion</th><th>Définition</th></tr>
<tr><td><b>ALE</b> (Avid Log Exchange)</td><td>Fichier texte qui décrit les clips d’une séquence (nom de source, timecode, codec, piste).</td></tr>
<tr><td><b>Source relink</b></td><td>Relier les clips d’une séquence à leurs fichiers lorsque les médias ont été déplacés.</td></tr>
<tr><td><b>Média hors ligne (offline)</b></td><td>Média introuvable, affiché en <b>rouge</b> dans le bin ; le signaler ne suffit pas, il faut le relier.</td></tr>
<tr><td><b>Match frame</b></td><td>Retrouver, à partir d’une image de la séquence, l’image correspondante du clip source.</td></tr></table>
<p>Lors d’un relink, Avid compare le <b>nom du fichier source</b> et le <b>timecode</b>. Pour afficher une information de plus dans un bin : clic droit sur l’en-tête → <b>Add Column</b> (par exemple <b>Video Codec</b>).</p>
<h3>À retenir</h3><ul><li>Dupliquer la séquence avant un montage risqué.</li><li>Consolidate = copier les médias utilisés ; Transcode = changer de codec.</li><li>Sauvegardes multiples, sur supports différents.</li><li>Média rouge = offline : relink (nom du fichier + timecode).</li></ul>`),
les("📖 9. Avid : audio, niveaux et ducking",`<h3>Niveaux de mixage : repères notés</h3><table><tr><th>Élément</th><th>Niveau indicatif</th></tr>
<tr><td><b>Voix (dialogues)</b></td><td>Vers −12 dB</td></tr>
<tr><td><b>Ambiances</b></td><td>Vers −8 dB</td></tr>
<tr><td><b>Musiques</b></td><td>Vers −12 à −10 dB</td></tr>
<tr><td><b>Crête (pic)</b></td><td>Ne pas dépasser −1 dBFS</td></tr></table>
<p><b>Attention :</b> ces valeurs viennent de tes photos, en partie barrées ; confirme-les avec ton professeur avant de les apprendre. Avant l’export, vérifier le format audio : <b>PCM / WAV, 48 kHz</b>.</p>
<h3>Préparer la séquence audio</h3><ul><li>Désactiver (boutons verts) les pistes qui ne servent pas.</li><li><b>Audio Mixer</b> : curseurs de volume et de <b>panoramique</b> (placer un son à gauche ou à droite).</li><li>Pour faire varier un volume dans le temps : poser des <b>keyframes</b> sur la courbe de volume de la piste (A1, A2…).</li><li><b>Waveform</b> : affichage de la forme d’onde de la piste.</li></ul>
<h3>Le ducking</h3><p>Le <b>ducking</b> baisse automatiquement la musique quand les dialogues parlent. La <b>piste source</b> (les dialogues) déclenche l’effet ; la <b>piste cible</b> (la musique) est baissée.</p>
<table><tr><th>Paramètre</th><th>Valeur notée</th></tr>
<tr><td><b>Attenuation</b></td><td>−12 / −11 dB</td></tr>
<tr><td><b>Threshold (seuil)</b></td><td>−21 dB</td></tr>
<tr><td><b>Release (remontée)</b></td><td>2 ou 3 secondes</td></tr>
<tr><td><b>Hold time</b></td><td>8 images</td></tr></table>
<p>Une fois les réglages trouvés, les enregistrer sous un nom (<b>save settings</b>, par exemple « DUCKING NEW »). Les valeurs ci-dessus sont à vérifier sur ta photo originale.</p>
<h3>Effets audio</h3><ul><li><b>Audio Suite → Reverb</b> : ajoute une réverbération.</li><li><b>Effet téléphone</b> : voix « au téléphone ».</li><li><b>Panoramique</b> : positionner un son dans l’espace stéréo.</li><li>Une piste peut avoir un canal (mono) ou deux (stéréo).</li></ul>
<h3>À retenir</h3><ul><li>Dialogues d’abord, musique et ambiances en dessous, crête sous −1 dBFS.</li><li>Ducking : source = dialogues, cible = musique.</li><li>Export audio : PCM / WAV, 48 kHz.</li></ul>`),
les("📖 10. Avid : raccourcis clavier",`<h3>Comment utiliser cette fiche</h3><p>Cette liste est reprise de tes photos. Les raccourcis peuvent être <b>personnalisés</b> : menu <b>Settings → Keyboard</b>. Les lignes marquées « à vérifier » se contredisent d’une photo à l’autre : contrôle-les directement dans Avid avant de les apprendre. Le mode « feuille blanche » du lecteur te permet de masquer la colonne de gauche pour retrouver la touche, ou celle de droite pour retrouver la fonction.</p>
<h3>Fenêtres et projet</h3><table><tr><th>Raccourci</th><th>Fonction</th></tr>
<tr><td><b>Ctrl + 9</b></td><td>Fenêtre projet (Settings et Bins)</td></tr>
<tr><td><b>Ctrl + 4</b></td><td>Composer</td></tr>
<tr><td><b>Ctrl + 5</b></td><td>Media Creation</td></tr>
<tr><td><b>Ctrl + 1</b></td><td>Audio Tools</td></tr>
<tr><td><b>Ctrl + 3</b></td><td>Command palette</td></tr>
<tr><td><b>Ctrl + N</b></td><td>Nouveau bin</td></tr>
<tr><td><b>Shift + Ctrl + N</b></td><td>Nouvelle séquence dans un bin</td></tr>
<tr><td><b>Ctrl + S</b></td><td>Sauvegarder</td></tr>
<tr><td><b>Retour arrière</b></td><td>Effacer</td></tr>
<tr><td><b>G</b></td><td>Find bin</td></tr></table>
<h3>Marquer et naviguer</h3><table><tr><th>Raccourci</th><th>Fonction</th></tr>
<tr><td><b>I / O</b></td><td>Point d’entrée (In) / point de sortie (Out)</td></tr>
<tr><td><b>J / K / L</b></td><td>Arrière / pause / avant</td></tr>
<tr><td><b>↑ / ↓</b></td><td>Première image / dernière image</td></tr>
<tr><td><b>A / Z</b></td><td>Aller au point d’entrée / de sortie (à vérifier)</td></tr>
<tr><td><b>H</b></td><td>Ajouter un marqueur (à vérifier)</td></tr>
<tr><td><b>Q / S</b></td><td>Zoom avant / zoom arrière</td></tr></table>
<h3>Montage</h3><table><tr><th>Raccourci</th><th>Fonction</th></tr>
<tr><td><b>P</b></td><td>Add edit (coupe)</td></tr>
<tr><td><b>M</b></td><td>Extend</td></tr>
<tr><td><b>W</b></td><td>Lift (retirer en laissant un vide)</td></tr>
<tr><td><b>X</b></td><td>Extract (retirer en refermant le vide)</td></tr>
<tr><td><b>V</b> et <b>B</b></td><td>Insertion (splice) et superposition (overwrite) : l’attribution varie d’une photo à l’autre, à vérifier dans Avid</td></tr>
<tr><td><b>5</b></td><td>Match frame (à vérifier)</td></tr>
<tr><td><b>Ctrl + P</b></td><td>Nouvelle piste vidéo (à vérifier)</td></tr></table>
<h3>À retenir</h3><ul><li>Le clavier se personnalise dans Settings → Keyboard.</li><li>I / O pour marquer, J / K / L pour naviguer.</li><li>Lift laisse un vide, Extract le referme.</li></ul>`),
les("📖 11. Projet, export et méthode de travail",`<h3>Projet partagé et nommage</h3><ul><li>Un projet enregistré dans un dossier <b>partagé</b> est accessible depuis plusieurs postes (à vérifier : <i>Users → Public → Documents → Shared Avid Projects</i>).</li><li>Un <b>volume virtuel</b> est un espace de stockage logique : on y copie le contenu d’une carte sur le disque, puis on le <b>nomme proprement</b> (par exemple « J1C1 » et non « rush »).</li><li>Garder les fichiers de projet et leur sauvegarde sur des supports séparés.</li></ul>
<h3>Exporter un montage</h3><ul><li>Chemin : <b>Export → Media</b>, puis choix du codec et des pistes audio (stéréo ou mono).</li><li>Options notées : <b>Keep Markers</b> (conserver les marqueurs), <b>Render</b>, <b>Use same codec</b> (même codec que la source).</li><li>Espace colorimétrique : <b>Rec. 709</b>.</li><li>Pour un échange avec un logiciel de finition : <b>export AAF</b>.</li><li>Destination : disque ou dossier local.</li></ul>
<h3>Méthode : monter une interview (ITW)</h3><ol><li><b>Dérusher</b> : noter les mots-clés, le nom des intervenants et leur fonction.</li><li>Supprimer les <b>redites</b> et le <b>superflu</b> ; si un argument n’apparaît qu’une fois, le conserver.</li><li>Construire un plan : introduction, interview, conseils, fin.</li><li>Vérifier la <b>fluidité</b> (enchaînements, transitions) et la <b>précision</b> des arguments.</li></ol>
<div class="note"><b>Règle d’or :</b> le spectateur ne sait rien. Toujours expliquer <b>qui parle</b> et <b>de quoi</b>.</div>
<p>Ton exercice cité dans les notes (interview pour le FIPA, séquence d’environ trois minutes) donne l’ordre de grandeur : une séquence courte, dense, sans répétition. Les durées précises (par exemple pour les conseils) sont à confirmer.</p>
<h3>Fichiers internes d’Avid</h3><p>Les médias sont stockés en <b>MXF OP-Atom</b> ; la base de données associée porte l’extension <b>.mdb</b> (notée dans tes photos, à vérifier).</p>
<h3>À retenir</h3><ul><li>Nommer proprement les volumes copiés (J1C1).</li><li>Export : codec, pistes audio, Rec. 709 ; AAF pour la finition.</li><li>ITW : dérusher, supprimer les redites, expliquer qui parle.</li></ul>`)
);

CHAPTERS.mon=[
{t:"📚 1. Organisation du projet",d:"Workflow de postproduction, gestion des médias et Avid Attic.",l:[0,1,2]},
{t:"📚 2. Langage du montage",d:"Raccords, transitions, rythme et narration.",l:[3,4]},
{t:"📚 3. Outils et finitions",d:"Outils d’édition, étalonnage, mixage et livraison.",l:[5,6]},
{t:"📚 4. Avid : formats, import et sauvegarde",d:"Conteneurs, codecs, import, séquences, consolidation et relink.",l:[7,8]},
{t:"📚 5. Avid : audio et raccourcis",d:"Niveaux, ducking, raccourcis clavier.",l:[9,10]},
{t:"📚 6. Export et méthode de travail",d:"Projet partagé, export et montage d’interview.",l:[11]}
];
