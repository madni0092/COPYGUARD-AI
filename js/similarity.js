/* CopyGuard AI — // Similarity engine: normalization, shingling, djb2 hashing, Jaccard similarity | M. Madni | Roll 06 */
function normalizeWords(t){return String(t||'').toLowerCase().replace(/[^a-z0-9\s]/g,' ').split(/\s+/).filter(Boolean)}
function shinglesOf(t,k){k=k||SHINGLE_K;const w=normalizeWords(t);const out=[];for(let i=0;i+k<=w.length;i++)out.push(w.slice(i,i+k).join(' '));if(!out.length&&w.length)out.push(w.join(' '));return out}
function djb2(s){let h=5381;for(let i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h}
function fingerprint(t){const map=new Map();shinglesOf(t).forEach(sh=>map.set(djb2(sh),sh));return map}
function jaccard(a,b){if(!a.size&&!b.size)return 100;let inter=0;a.forEach((v,k)=>{if(b.has(k))inter++});const uni=a.size+b.size-inter;return uni?Math.round(inter/uni*1000)/10:0}
function verdictOf(sim){return sim>=60?'Copied':sim>=30?'Suspicious':'Original'}
function enrich(){subs.forEach(s=>{s.words=normalizeWords(s.text).length;s.fp=fingerprint(s.text)});subs.forEach(s=>{let best=0,bestId=null;subs.forEach(o=>{if(o.id!==s.id){const v=jaccard(s.fp,o.fp);if(v>best){best=v;bestId=o.id}}});s.maxSim=best;s.maxWith=bestId;s.verdict=verdictOf(best)})}
function pairs(){const out=[];for(let i=0;i<subs.length;i++)for(let j=i+1;j<subs.length;j++)out.push({a:subs[i],b:subs[j],sim:jaccard(subs[i].fp,subs[j].fp)});return out.sort((x,y)=>y.sim-x.sim)}
function byId(id){return subs.find(s=>s.id===Number(id))}
