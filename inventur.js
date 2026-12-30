// inventur.js · MIRROR Werk, Fixes aus Review
export const DATEIEN=[
 ["index.html","9-Slot Übersicht","solide, Cube Writer fehlt"],
 ["mirror.debug.html","Datenmonitor","Duration Einheit angleichen"],
 ["mirror.html","Einzelspiegel","einfach, trägt"],
 ["id.html","3 Spiegel Prüfung","gut verständlich"],
 ["mix.html","MIX alternierend","Leer/Duplikat offen"],
 ["README.md","Beschreibung","technisch zu allgemein"]];
export function aktiverSlot(roh){const t=String(roh??"").trim();return /^\d+$/.test(t)&&+t>=1&&+t<=9?+t:null}
export function dauer(roh){const n=Number(roh);return roh===null||roh===""||!Number.isFinite(n)||n<0?"UNKNOWN":n+" s"}
export const spiegel=a=>[...a].reverse();
export function mix(A,B){let m=[];for(let i=0;i<Math.max(A.length,B.length);i++){if(A[i])m.push({von:"A",wert:A[i]});if(B[i])m.push({von:"B",wert:B[i]})}return m}
