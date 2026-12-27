/* js/data/banks_tes.js : TES */

/* ---------- TES : caméra et optique ---------- */
addB("tes",Bk("tes_cam","🎥","Caméra, optique et image","Capteur, objectifs, exposition vidéo",[
Bq("À cadrage et ouverture identiques, un capteur plus grand donne :",["Plus de profondeur de champ","Moins de profondeur de champ","Moins de lumière","Un débit plus faible"],1,"Un grand capteur nécessite une focale plus longue pour le même cadrage : la profondeur de champ diminue.","Capteur"),
Bq("L’ISO natif d’une caméra est :",["Le plus bas ISO disponible","La sensibilité où le bruit est le plus faible","Toujours 100","Toujours 800"],1,"C’est la sensibilité de base du capteur, sans amplification excessive.","Capteur"),
Bq("Quel diaphragme laisse passer le plus de lumière ?",["f/16","f/8","f/4","f/1,8"],3,"Plus le nombre f/ est petit, plus l’ouverture est grande.","Optique"),
Bq("Le T-stop mesure :",["La taille du capteur","La vitesse d’obturation","La transmission réelle de lumière de l’objectif","La focale"],2,"Il tient compte des pertes dans les lentilles, d’où son usage sur les objectifs cinéma.","Optique"),
Bq("Un filtre ND sert à :",["Changer la balance des blancs","Réduire la lumière sans changer l’ouverture ni la vitesse","Augmenter la netteté","Ajouter un effet de flou"],1,"Il permet de garder une grande ouverture en plein jour.","Optique"),
Bq("Un profil Log sert à :",["Réduire le fichier","Conserver un maximum de dynamique avec une courbe aplatie","Ajouter du contraste à l’image","Supprimer le bruit"],1,"L’image paraît terne et nécessite un étalonnage ou une LUT.","Capteur"),
Bq("Le flou de bougé en vidéo dépend surtout :",["De l’ISO","De la vitesse d’obturation (angle)","Du codec","Du débit audio"],1,"Plus l’obturateur est lent, plus le flou est important.","Exposition"),
Bq("La balance des blancs sert à :",["Régler la sensibilité","Rendre le blanc neutre selon la température de couleur de la lumière","Régler la netteté","Régler le volume"],1,"Elle compense la dominante chaude ou froide de la source.","Couleur"),
Bq("La monture d’un objectif détermine :",["La compatibilité mécanique avec la caméra","La résolution","Le débit","Le codec"],0,"PL, EF, E, MFT… Des bagues adaptatrices permettent certains montages.","Optique"),
Bq("Un zoom numérique :",["Améliore la netteté","Agrandit l’image en interpolant, avec perte de qualité","Utilise une focale plus longue","Réduit le bruit"],1,"Contrairement au zoom optique, il recadre et interpole l’image.","Optique")],
[
Bq("Une dynamique de 14 stops correspond à un rapport de luminosité de :",["14:1","196:1","≈ 16 000:1 (2¹⁴)","14 000:1 exactement"],2,"Chaque stop double la luminosité : 2¹⁴ = 16 384.","Capteur"),
Bq("Le rolling shutter provoque :",["Du bruit","Des déformations sur les mouvements rapides (effet gélatine)","Une perte de couleur","Un écho sonore"],1,"Les lignes du capteur sont lues successivement, pas simultanément.","Capteur"),
Bq("Le facteur de recadrage Super 35 vs plein format est d’environ :",["0,5","1,4 à 1,5","3","1 exactement"],1,"Un Super 35 a un champ plus étroit qu’un plein format à focale égale.","Capteur"),
Bq("Pour réduire le bruit sans changer l’exposition, on peut :",["Augmenter l’ISO","Ajouter de la lumière et baisser l’ISO","Fermer le diaphragme et monter l’ISO","Raccourcir la vitesse"],1,"Plus de lumière permet d’utiliser un ISO plus bas.","Exposition"),
Bq("Un objectif anamorphique :",["Agrandit l’image verticalement","Comprime l’image horizontalement (à désétirer) et donne des flares horizontaux","N’existe qu’en macro","N’a pas de diaphragme"],1,"On obtient un format large et un bokeh ovale caractéristique.","Optique"),
Bq("L’hyperfocale permet :",["De lire le timecode","D’avoir net de la moitié de la distance de mise au point jusqu’à l’infini","De supprimer le bruit","De réduire le débit"],1,"Réglage classique en paysage.","Optique"),
Bq("Les zébras sur une caméra signalent :",["Les zones surexposées au-delà d’un seuil","Le bruit","La netteté","Le niveau audio"],0,"Ils s’affichent sur les hautes lumières dépassant un seuil réglé.","Exposition"),
Bq("Le Rec.709 est :",["Un espace colorimétrique HD / SDR","Un codec audio","Un format de fichier","Une connectique"],0,"Référence de l’HD SDR.","Couleur"),
Bq("Quel est l’avantage d’un obturateur global ?",["Plus de dynamique","Aucun effet de rolling shutter","Un fichier plus léger","Moins de bruit"],1,"Tout le capteur est exposé simultanément.","Capteur"),
Bq("À 25 i/s, quelle vitesse limite le plus le flicker avec des lampes en 50 Hz ?",["1/50 s","1/60 s","1/100 s","1/48 s"],0,"1/50 s est un multiple de la période de 50 Hz ; 1/60 ou 1/48 peuvent faire apparaître des bandes.","Exposition")]));

/* ---------- TES : signal, codecs, stockage, audio ---------- */
addB("tes",Bk("tes_sig","💾","Signal, codecs, stockage et audio","Échantillonnage, débits, RAID, loudness",[
Bq("Le 4:2:0 signifie que la chrominance est :",["Pleine résolution","Divisée par 2 en horizontal et en vertical","Supprimée","Doublée"],1,"Format courant de diffusion (H.264 grand public).","Signal"),
Bq("Une image en 10 bits par composante offre :",["256 niveaux","1 024 niveaux","4 096 niveaux","65 536 niveaux"],1,"2¹⁰ = 1 024, soit moins de banding qu’en 8 bits (256).","Signal"),
Bq("Un débit de 80 Mb/s équivaut à :",["80 Mo/s","10 Mo/s","800 Mo/s","1 Mo/s"],1,"80 ÷ 8 = 10 Mo/s.","Débit"),
Bq("Un conteneur est :",["Un algorithme de compression","Une enveloppe qui regroupe vidéo, audio, timecode et métadonnées","Un type de câble","Un écran"],1,"MOV, MP4, MXF, MKV.","Fichiers"),
Bq("Le MXF est surtout utilisé :",["Pour le web","Dans le broadcast et sur Avid","Pour l’impression","Pour les photos"],1,"Standard d’échange et de stockage professionnel.","Fichiers"),
Bq("Un RAID 0 :",["Est une sauvegarde","Répartit les données (vitesse) sans aucune redondance","Copie les données à l’identique","Tolère 2 pannes"],1,"Si un disque tombe, tout est perdu.","Stockage"),
Bq("La règle 3-2-1 consiste à avoir :",["3 disques, 2 ordinateurs, 1 câble","3 copies, sur 2 supports, dont 1 hors site","3 sauvegardes sur le même disque","1 copie sur 3 supports"],1,"Elle protège des pannes, vols et sinistres.","Stockage"),
Bq("Thunderbolt 3 ou 4 offre jusqu’à :",["480 Mb/s","5 Gb/s","40 Gb/s","1 Tb/s"],2,"Interface rapide pour disques et stations de travail.","Stockage"),
Bq("Pourquoi vérifier une copie par checksum ?",["Pour la compresser","Pour garantir qu’elle est identique à l’original","Pour la renommer","Pour la crypter"],1,"Une copie corrompue peut passer inaperçue.","Stockage"),
Bq("Un codec H.264 est :",["Intra-frame uniquement","Inter-frame (GOP), léger mais plus lourd à décoder","Sans perte","Réservé au son"],1,"Il stocke des images I, P et B.","Fichiers")],
[
Bq("Le débit non compressé d’un 1080p25 en 4:2:2 10 bits est d’environ :",["1 Gb/s","100 Mb/s","10 Mb/s","10 Gb/s"],0,"1920 × 1080 × 25 × 20 bits ≈ 1,04 Gb/s.","Débit"),
Bq("Quel SDI faut-il au minimum pour du 1080p50 en 4:2:2 10 bits (≈ 2 Gb/s) ?",["SD-SDI","HD-SDI 1,5G","3G-SDI","Aucun n’y suffit"],2,"Le 3G-SDI transporte jusqu’à 2,97 Gb/s.","Signal"),
Bq("Le ProRes 4444 se distingue par :",["Un débit très faible","Le 4:4:4 et la possibilité d’un canal alpha","L’absence de couleur","L’audio 5.1"],1,"Utile pour les éléments avec transparence.","Fichiers"),
Bq("Inconvénient d’un GOP long au montage :",["Taille trop petite","Décodage plus lourd, accès image par image plus coûteux","Qualité parfaite","Aucun"],1,"Chaque image dépend d’autres images.","Fichiers"),
Bq("Le drop frame en 29,97 i/s :",["Supprime des images","Saute des numéros de timecode pour rester proche de l’heure réelle","Passe à 25 i/s","Supprime le son"],1,"Les numéros 00 et 01 sont sautés chaque minute, sauf aux minutes multiples de 10.","Timecode"),
Bq("À 48 kHz, la fréquence maximale reproductible est :",["12 kHz","24 kHz","48 kHz","96 kHz"],1,"Théorème de Nyquist : la moitié de la fréquence d’échantillonnage.","Audio"),
Bq("La dynamique théorique d’un son 24 bits est d’environ :",["48 dB","96 dB","144 dB","192 dB"],2,"≈ 6 dB par bit.","Audio"),
Bq("La crête réelle maximale en EBU R128 est :",["0 dBTP","−1 dBTP","−10 dBTP","−23 dBTP"],1,"Sans compter le niveau cible de −23 LUFS.","Audio"),
Bq("L’alimentation fantôme est de :",["5 V","12 V","24 V","48 V"],3,"Elle alimente les micros statiques via XLR.","Audio"),
Bq("Un RAID 5 :",["Tolère la panne d’un disque grâce à la parité","Ne tolère aucune panne","Est un miroir","Demande 1 seul disque"],0,"Il faut au moins 3 disques.","Stockage")]));
