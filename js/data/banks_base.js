/* js/data/banks_base.js : aides Bq, Bk, addB. À charger avant les autres banques */

const Bq=(q,o,c,e,s)=>({q,o,c,e,s});
const Bk=(id,i,n,d,l1,l2)=>({id,i,n,d,levels:[{n:"Niveau 1",q:l1},{n:"Niveau 2",q:l2}]});
const addB=(sid,b)=>{(BANKS[sid]=BANKS[sid]||[]).push(b)};
