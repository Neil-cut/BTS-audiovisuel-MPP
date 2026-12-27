/* js/data/banks_mon.js : Montage */

/* ---------- Montage : grammaire ---------- */
addB("mon",Bk("mon_gram","✂️","Raccords et grammaire du montage","Raccords, règles, transitions, rythme",[
Bq("Un faux raccord est :",["Une transition en fondu","Une incohérence de continuité entre deux plans","Un effet sonore","Un titre"],1,"Ex. : un verre plein puis vide sans raison.","Raccords"),
Bq("La règle des 30° :",["Interdit les fondus","Impose de varier d’au moins 30° l’angle entre deux plans du même sujet","Règle l’obturateur","Limite le volume"],1,"Elle évite le jump cut involontaire.","Règles"),
Bq("Un jump cut est :",["Une coupe très visible entre deux plans quasi identiques","Un fondu enchaîné","Un raccord dans l’axe parfait","Un effet sonore"],0,"Peut être involontaire ou assumé (Nouvelle Vague).","Raccords"),
Bq("Un raccord de regard :",["Relie un personnage qui regarde hors-champ et un plan de ce qu’il voit","Change la couleur","Allonge un plan","Supprime le son"],0,"Il crée un lien spatial et narratif.","Raccords"),
Bq("Un insert est :",["Un plan de détail sur un objet","Un fondu","Un son","Un générique"],0,"Il attire l’attention sur un élément précis.","Plans"),
Bq("Un fondu au noir signale souvent :",["Une fin de séquence ou une ellipse forte","Un dialogue","Un raccord dans le mouvement","Une erreur"],0,"Il marque une pause.","Transitions"),
Bq("Dans le montage parallèle, les deux actions :",["Sont toujours simultanées","Sont reliées par thème, sans simultanéité obligatoire","Sont dans le même lieu","N’ont aucun lien"],1,"Différence avec le montage alterné.","Montage"),
Bq("On coupe de préférence :",["Sur un mouvement, un geste ou un regard","Au milieu d’un silence","Toujours à la fin du plan","Sur une erreur"],0,"La coupe passe inaperçue.","Règles"),
Bq("Un plan de réaction montre :",["L’action principale","La réaction d’un personnage à un événement","Un paysage","Le générique"],1,"Il donne de l’émotion et du rythme.","Plans"),
Bq("Franchir l’axe des 180° sans précaution provoque :",["Une inversion des positions et une désorientation","Une meilleure continuité","Un gain de temps","Rien"],0,"Les personnages semblent changer de côté.","Règles")],
[
Bq("Selon Murch, l’émotion représente :",["10 %","23 %","51 %","100 %"],2,"Le critère le plus important d’une coupe.","Théorie"),
Bq("L’ASL désigne :",["La durée moyenne des plans","Le volume sonore","Un format","Un raccourci clavier"],0,"Average Shot Length.","Rythme"),
Bq("Un match cut :",["Relie deux plans par une analogie de forme, de mouvement ou de cadrage","Supprime un plan","Change la couleur","N’existe qu’en documentaire"],0,"Exemple célèbre : 2001, l’os et le satellite.","Raccords"),
Bq("Le « montage invisible » vise à :",["Faire oublier la coupe pour fluidifier le récit","Rendre le montage spectaculaire","Supprimer le son","Réduire le débit"],0,"Typique du cinéma classique.","Théorie"),
Bq("Le B-roll sert à :",["Illustrer et masquer des coupes","Régler l’obturateur","Mixer","Étalonner"],0,"Images d’illustration en complément de la parole.","Documentaire"),
Bq("Le room tone est :",["L’enregistrement du silence d’un lieu pour combler les trous","Un effet de réverbération","Une musique","Une LUT"],0,"Il évite les « trous » sonores entre deux prises.","Son"),
Bq("Dans un sujet de JT, le « off » est :",["La voix du journaliste sur des images","Un extrait d’interview","Un plateau","Un titre"],0,"La « synchro » est l’extrait d’interview avec son d’origine.","Reportage"),
Bq("Une « synchro » en reportage désigne :",["Un extrait d’interview avec le son d’origine","Un fondu","Un raccord de regard","Un générique"],0,"On voit et entend la personne.","Reportage"),
Bq("Un J-cut ou un L-cut servent surtout à :",["Fluidifier les transitions et les dialogues","Supprimer l’image","Augmenter le débit","Changer la fréquence"],0,"Le décalage image/son évite des coupes sèches.","Son"),
Bq("Un volet (wipe) :",["Remplace l’image par un balayage","Est un fondu au noir","Est un raccord invisible","Est une LUT"],0,"Effet de transition stylisé.","Transitions")]));

/* ---------- Montage : workflow, outils, finitions ---------- */
addB("mon",Bk("mon_flow","🎬","Workflow, outils et finitions","Chaîne de postproduction, Avid, étalonnage",[
Bq("Quel est l’ordre logique d’une postproduction ?",["Étalonnage → ingest → montage","Ingest → dérushage → montage → picture lock → étalonnage/mixage → export","Export → montage","Mixage → tournage → étalonnage"],1,"Le picture lock est le point de bascule.","Workflow"),
Bq("La conformation consiste à :",["Reconstituer le montage à partir des médias originaux en pleine qualité","Supprimer les rushes","Créer un générique","Ajouter de la musique"],0,"Passage de l’offline à l’online.","Workflow"),
Bq("L’offline est :",["Un montage avec des fichiers légers (proxys)","L’export final","L’étalonnage","Le mixage"],0,"On monte en basse définition.","Workflow"),
Bq("L’AAF est utilisé pour :",["Échanger une séquence (notamment vers Pro Tools)","Faire un fondu","Diffuser sur le web","Enregistrer du son"],0,"Il permet de transmettre pistes, médias et métadonnées.","Échanges"),
Bq("Un bin Avid est :",["Un chutier qui contient des clips, séquences et médias","Un disque","Un effet","Un codec"],0,"Il structure le projet.","Avid"),
Bq("Un sous-clip :",["Est un extrait nommé d’un rush","Est un export","Est une LUT","Est un effet"],0,"Pratique pour découper de longs rushes.","Organisation"),
Bq("Relinker des médias signifie :",["Les reconnecter quand ils sont hors ligne","Les supprimer","Les compresser","Les étalonner"],0,"Le logiciel ne trouve plus les fichiers.","Organisation"),
Bq("L’étalonnage primaire :",["Corrige l’image dans son ensemble","Ne cible qu’une couleur","Ajoute du son","Est un export"],0,"Balance, exposition, contraste, saturation.","Étalonnage"),
Bq("L’étalonnage secondaire :",["Est global","Cible une zone ou une couleur précise","Est un mixage","Est un format"],1,"Masques, fenêtres, qualificateurs.","Étalonnage"),
Bq("Un waveform mesure :",["La luminance de l’image","Le volume","Le bruit","La netteté"],0,"Il aide à contrôler l’exposition.","Étalonnage")],
[
Bq("Lift, Gamma, Gain agissent respectivement sur :",["Ombres, tons moyens, hautes lumières","Hautes lumières, ombres, tons moyens","Couleur, netteté, bruit","Son, image, texte"],0,"Les trois zones tonales d’une image.","Étalonnage"),
Bq("Le vectorscope affiche :",["La teinte et la saturation","La luminance seulement","Le son","La netteté"],0,"La « ligne de peau » est un repère classique.","Étalonnage"),
Bq("Une LUT est :",["Une table de conversion colorimétrique","Un codec","Un type de câble","Un titre"],0,"Ex. : Log vers Rec.709.","Étalonnage"),
Bq("Dans DaVinci Resolve, la page Fairlight sert à :",["L’audio","L’étalonnage","L’export seulement","La gestion des médias seulement"],0,"Mixage et montage son.","Resolve"),
Bq("Insert (splice-in) :",["Insère le plan en décalant la suite","Remplace sans décaler","Supprime","Duplique"],0,"Overwrite remplace sans décaler.","Outils"),
Bq("Sur Avid, Lift :",["Supprime en laissant un trou","Supprime et ferme le trou","Duplique","Mixe"],0,"Extract supprime et ferme le trou.","Avid"),
Bq("Un DCP est :",["Un package de diffusion pour cinéma numérique","Un codec de tournage","Un raccourci","Un type de disque"],0,"Digital Cinema Package.","Livraison"),
Bq("Pour ouvrir une sauvegarde de l’Attic copiée sur le bureau, on utilise :",["File > Open Bin avec All Files (*.*)","Un double-clic dans l’Attic","File > Import","Le dossier Other Bins directement"],0,"On travaille toujours sur la copie.","Avid"),
Bq("Une bonne pratique de versionnage est de :",["Dupliquer la séquence avant un gros changement (v01, v02…)","Ne jamais sauvegarder","Écraser les versions","Renommer les médias"],0,"Permet de revenir en arrière.","Organisation"),
Bq("Les stems servent à :",["Livrer des sous-mixages séparés (dialogues, musique, effets)","Compresser l’image","Étalonner","Changer la fréquence"],0,"Utiles pour les versions étrangères.","Livraison")]));
