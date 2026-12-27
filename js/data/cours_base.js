/* js/data/cours_base.js : outils communs (les, CHAPTERS). À charger avant les autres cours_*.js */

const les=(t,b)=>[t,b+`<p style="text-align:center"><button class="btn p" onclick="toggleLes()">Passer au quiz →</button></p>`];

/* CHAPTERS[id] : chapitres du programme ; chaque chapitre regroupe des leçons (indices dans LESSONS[id]). Voir CONTEXT.md §4 */
const CHAPTERS={};
