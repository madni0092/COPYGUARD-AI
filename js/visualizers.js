/* CopyGuard AI — // Canvas charts and module views (dashboard, submissions, checker, fingerprint lab) | M. Madni | Roll 06 */
/* ---------- charts (in-file canvas) ---------- */
function drawBars(id,labels,values,color){const cv=document.getElementById(id);if(!cv||!cv.getContext)return;const ctx=cv.getContext('2d');const W=cv.width=cv.offsetWidth*2||640,H=cv.height=460;ctx.clearRect(0,0,W,H);const max=Math.max.apply(null,values.concat([1]));const bw=W/(labels.length*1.7);labels.forEach((lb,i)=>{const h=(H-90)*(values[i]/max);const x=30+i*(W-50)/labels.length;const g=ctx.createLinearGradient(0,H-60-h,0,H-60);g.addColorStop(0,color);g.addColorStop(1,'#6d28d9');ctx.fillStyle=g;ctx.beginPath();ctx.roundRect(x,H-60-h,bw,h,10);ctx.fill();ctx.fillStyle='#f3efff';ctx.font='bold 24px Arial';ctx.textAlign='center';ctx.fillText(values[i],x+bw/2,H-72-h);ctx.fillStyle='#5b6b82';ctx.font='20px Arial';ctx.fillText(lb,x+bw/2,H-26)})}
function drawDonut(id,parts){const cv=document.getElementById(id);if(!cv||!cv.getContext)return;const ctx=cv.getContext('2d');const W=cv.width=cv.offsetWidth*2||640,H=cv.height=460;ctx.clearRect(0,0,W,H);const total=parts.reduce((a,p)=>a+p.v,0)||1;let ang=-Math.PI/2;const cx=W/2,cy=H/2-16,r=Math.min(W,H)/2-72;parts.forEach(p=>{const sweep=p.v/total*Math.PI*2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,r,ang,ang+sweep);ctx.closePath();ctx.fillStyle=p.c;ctx.fill();ang+=sweep});ctx.beginPath();ctx.arc(cx,cy,r*0.56,0,Math.PI*2);ctx.fillStyle='#ffffff';ctx.fill();ctx.fillStyle='#1e293b';ctx.font='bold 34px Arial';ctx.textAlign='center';ctx.fillText(total,cx,cy+4);ctx.fillStyle='#5b6b82';ctx.font='20px Arial';ctx.fillText('submissions',cx,cy+34);let lx=26;ctx.textAlign='left';parts.forEach(p=>{ctx.fillStyle=p.c;ctx.fillRect(lx,H-38,20,20);ctx.fillStyle='#334155';ctx.font='20px Arial';ctx.fillText(p.l+' '+p.v,lx+28,H-20);lx+=ctx.measureText(p.l+' '+p.v).width+76})}
/* ---------- VIEWS ---------- */
const VIEWS={},AFTER={};
VIEWS.dashboard=function(){
 const ps=pairs();const flagged=subs.filter(s=>s.verdict!=='Original').length;
 const avgOrig=subs.length?Math.round(subs.reduce((a,s)=>a+(100-s.maxSim),0)/subs.length):0;
 const top=ps[0];
 let h='<div class="grid g4">';
 h+='<div class="card stat" style="--ac:#7c3aed"><div class="num">'+subs.length+'</div><div class="lbl">Total submissions scanned by CopyGuard AI</div></div>';
 h+='<div class="card stat" style="--ac:#e11d48"><div class="num">'+flagged+'</div><div class="lbl">Flagged (Suspicious + Copied) — must be reviewed</div></div>';
 h+='<div class="card stat" style="--ac:#16a34a"><div class="num">'+avgOrig+'%</div><div class="lbl">Average originality score of the class</div></div>';
 h+='<div class="card stat" style="--ac:#d97706"><div class="num">'+(top?top.sim+'%':'—')+'</div><div class="lbl">Highest similarity pair'+(top?': '+esc(top.a.name)+' ↔ '+esc(top.b.name):'')+'</div></div></div>';
 h+='<div class="grid g3" style="margin-top:16px">';
 h+='<div class="card"><h3>Similarity <span class="accent">Distribution</span></h3><canvas class="chart" id="chDist"></canvas><p class="mut">The range in which each submission has its highest similarity.</p></div>';
 h+='<div class="card"><h3>Verdict <span class="accent">Donut</span></h3><canvas class="chart" id="chDonut"></canvas><p class="mut">Original &lt; 30% • Suspicious 30–59% • Copied ≥ 60%</p></div>';
 h+='<div class="card"><h3>Submissions by <span class="accent">Subject</span></h3><canvas class="chart" id="chSubj"></canvas><p class="mut">Live dataset — add a new submission and the chart updates automatically.</p></div></div>';
 h+='<div class="card" style="margin-top:16px"><h3>🚨 Top Suspicious Pairs <span class="accent">(the most similar assignments)</span></h3><table><tr><th>Student A</th><th>Student B</th><th>Subject</th><th>Similarity</th><th>Verdict</th><th></th></tr>';
 ps.slice(0,6).forEach(p=>{h+='<tr><td><b>'+esc(p.a.name)+'</b> <span class="mut">Roll '+esc(p.a.roll)+'</span><br><span class="mut">'+esc(p.a.title)+'</span></td><td><b>'+esc(p.b.name)+'</b> <span class="mut">Roll '+esc(p.b.roll)+'</span><br><span class="mut">'+esc(p.b.title)+'</span></td><td>'+esc(p.a.subject)+'</td><td><b>'+p.sim+'%</b><div class="meter" style="width:130px;margin-top:5px"><div style="width:'+p.sim+'%"></div></div></td><td>'+badge(verdictOf(p.sim))+'</td><td><button class="btn small" onclick="openChecker('+p.a.id+','+p.b.id+')">Compare</button></td></tr>'});
 h+='</table><p class="mut" style="margin-top:10px">Engine: text → 3-word shingles → djb2 hash fingerprints → Jaccard similarity. Designed by <b>M. Madni | Roll 06</b>.</p></div>';
 return h};
AFTER.dashboard=function(){
 const ranges=[0,0,0,0];subs.forEach(s=>{if(s.maxSim<30)ranges[0]++;else if(s.maxSim<60)ranges[1]++;else if(s.maxSim<85)ranges[2]++;else ranges[3]++});
 drawBars('chDist',['0-29%','30-59%','60-84%','85%+'],ranges,'#0891b2');
 drawDonut('chDonut',[{l:'Original',v:subs.filter(s=>s.verdict==='Original').length,c:'#16a34a'},{l:'Suspicious',v:subs.filter(s=>s.verdict==='Suspicious').length,c:'#d97706'},{l:'Copied',v:subs.filter(s=>s.verdict==='Copied').length,c:'#e11d48'}]);
 const subj={};subs.forEach(s=>subj[s.subject]=(subj[s.subject]||0)+1);
 drawBars('chSubj',Object.keys(subj).map(k=>k.split(' ')[0]),Object.values(subj),'#db2777')};
function openChecker(a,b){checkA=a;checkB=b;checkedStack.push(a);go('checker')}
VIEWS.submissions=function(){
 const subjects=[...new Set(subs.map(s=>s.subject))];
 let h='<div class="card"><div class="toolbar"><input id="subSearch" placeholder="Search name / roll / title..." oninput="filterSubs()" style="min-width:230px">';
 h+='<select id="subSubject" onchange="filterSubs()"><option value="">All Subjects</option>'+subjects.map(s=>'<option>'+esc(s)+'</option>').join('')+'</select>';
 h+='<select id="subVerdict" onchange="filterSubs()"><option value="">All Verdicts</option><option>Original</option><option>Suspicious</option><option>Copied</option></select>';
 h+='<span class="sp"></span><button class="btn ghost" onclick="exportCSV()">⬇ Export CSV</button><button class="btn ghost" onclick="resetData()">↺ Reset Data</button><button class="btn" onclick="openAdd()">+ Add Submission</button></div>';
 h+='<div id="subTable">'+subTableHTML(subs)+'</div></div>';
 h+='<div class="card" style="margin-top:16px"><h3>🔎 Paste &amp; Analyze <span class="accent">— check any text for copying</span></h3><textarea id="pasteText" placeholder="Paste any assignment text here and CopyGuard AI will compare it against all submissions and report the similarity..."></textarea><div class="toolbar" style="margin-top:12px"><button class="btn" onclick="analyzePaste()">Analyze Text</button><span class="mut">Fingerprint engine by M. Madni | Roll 06</span></div><div id="pasteResult"></div></div>';
 return h};
function subTableHTML(list){
 if(!list.length)return '<p class="mut">No submission found. Try changing the search or filters.</p>';
 let h='<table><tr><th>ID</th><th>Student</th><th>Subject / Title</th><th>Words</th><th>Max Similarity</th><th>Verdict</th><th>Actions</th></tr>';
 list.forEach(s=>{const other=byId(s.maxWith);h+='<tr><td class="mono">'+s.id+'</td><td><b>'+esc(s.name)+'</b><br><span class="mut">Roll '+esc(s.roll)+' • '+esc(s.date)+'</span></td><td>'+esc(s.subject)+'<br><span class="mut">'+esc(s.title)+'</span></td><td>'+s.words+'</td><td><b>'+s.maxSim+'%</b>'+(other?'<br><span class="mut">with '+esc(other.name)+'</span>':'')+'</td><td>'+badge(s.verdict)+'</td><td style="white-space:nowrap"><button class="btn small ghost" onclick="fpId='+s.id+';go(\'fingerprint\')">Fingerprint</button> <button class="btn small ghost" onclick="openEdit('+s.id+')">Edit</button> <button class="btn small danger" onclick="delSub('+s.id+')">Delete</button></td></tr>'});
 return h+'</table>'}
function filterSubs(){const q=(document.getElementById('subSearch').value||'').toLowerCase();const sj=document.getElementById('subSubject').value;const vd=document.getElementById('subVerdict').value;
 const list=subs.filter(s=>(!q||(s.name+' '+s.roll+' '+s.title+' '+s.id).toLowerCase().includes(q))&&(!sj||s.subject===sj)&&(!vd||s.verdict===vd));
 document.getElementById('subTable').innerHTML=subTableHTML(list)}
function analyzePaste(){const t=document.getElementById('pasteText').value;const words=normalizeWords(t).length;const box=document.getElementById('pasteResult');
 if(words<6){box.innerHTML='<p class="mut" style="margin-top:10px">⚠️ Paste at least 6 words of text so a fingerprint can be built.</p>';return}
 const fp=fingerprint(t);const res=subs.map(s=>({s,sim:jaccard(fp,s.fp)})).sort((a,b)=>b.sim-a.sim).slice(0,5);
 let h='<h3 style="margin:14px 0 8px">Result — the most similar submissions</h3><table><tr><th>Student</th><th>Title</th><th>Similarity</th><th>Verdict</th></tr>';
 res.forEach(r=>{h+='<tr><td><b>'+esc(r.s.name)+'</b> <span class="mut">Roll '+esc(r.s.roll)+'</span></td><td>'+esc(r.s.title)+'</td><td><b>'+r.sim+'%</b></td><td>'+badge(verdictOf(r.sim))+'</td></tr>'});
 box.innerHTML=h+'</table>';toast('🛡️ Analysis complete — CopyGuard AI by M. Madni')}
function exportCSV(){const rows=[['ID','Student','Roll','Subject','Title','Date','Words','Max Similarity %','Verdict']].concat(subs.map(s=>[s.id,s.name,s.roll,s.subject,s.title,s.date,s.words,s.maxSim,s.verdict]));
 const csv=rows.map(r=>r.map(c=>'"'+String(c).replace(/"/g,'""')+'"').join(',')).join('\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='copyguard-ai-report-m-madni-roll06.csv';a.click();toast('⬇ CSV report downloaded')}
function resetData(){subs=JSON.parse(JSON.stringify(SEED));enrich();seedQueues();save();render();toast('↺ Data reset — the original 16 submissions are back')}
function openAdd(){document.getElementById('modalTitle').textContent='New Submission — M. Madni | Roll 06';['fId','fName','fRoll','fTitle','fText'].forEach(i=>document.getElementById(i).value='');document.getElementById('fDate').value=new Date().toISOString().slice(0,10);document.getElementById('modalWrap').classList.add('open')}
function openEdit(id){const s=byId(id);if(!s)return;document.getElementById('modalTitle').textContent='Edit Submission #'+id+' — M. Madni | Roll 06';document.getElementById('fId').value=s.id;document.getElementById('fName').value=s.name;document.getElementById('fRoll').value=s.roll;document.getElementById('fSubject').value=s.subject;document.getElementById('fDate').value=s.date;document.getElementById('fTitle').value=s.title;document.getElementById('fText').value=s.text;document.getElementById('modalWrap').classList.add('open')}
function closeModal(){document.getElementById('modalWrap').classList.remove('open')}
function saveSubmission(){const id=document.getElementById('fId').value;const name=document.getElementById('fName').value.trim();const roll=document.getElementById('fRoll').value.trim();const subject=document.getElementById('fSubject').value;const date=document.getElementById('fDate').value||new Date().toISOString().slice(0,10);const title=document.getElementById('fTitle').value.trim();const text=document.getElementById('fText').value.trim();
 if(!name||!roll||!title){toast('⚠️ Name, Roll Number, and Title are required');return}
 if(normalizeWords(text).length<12){toast('⚠️ The assignment text must be at least 12 words');return}
 if(id){const s=byId(id);Object.assign(s,{name,roll,subject,date,title,text});toast('✏️ Submission updated and similarity recalculated')}
 else{const nid=Math.max.apply(null,subs.map(s=>s.id).concat([100]))+1;subs.push({id:nid,name,roll,subject,date,title,text});checkQueue.push(nid);toast('🛡️ New submission added — dashboard, graph, and hash table all updated!')}
 enrich();seedQueues();save();closeModal();render()}
function delSub(id){subs=subs.filter(s=>s.id!==id);enrich();seedQueues();save();render();toast('🗑️ Submission deleted')}
VIEWS.checker=function(){
 const opts=sel=>subs.map(s=>'<option value="'+s.id+'"'+(s.id===sel?' selected':'')+'>'+esc(s.name)+' (Roll '+esc(s.roll)+') — '+esc(s.title)+'</option>').join('');
 const A=byId(checkA)||subs[0],B=byId(checkB)||subs[1];if(!A||!B)return '<div class="card"><p class="mut">At least 2 submissions are required.</p></div>';
 const sim=jaccard(A.fp,B.fp);const common=[];A.fp.forEach((sh,h)=>{if(B.fp.has(h))common.push(sh)});
 const hl=(s)=>{let t=esc(s.text);common.slice(0,14).forEach(sh=>{const re=new RegExp(sh.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'gi');t=t.replace(re,m=>'<mark>'+m+'</mark>')});return t};
 let h='<div class="card"><div class="toolbar"><select id="selA" onchange="checkA=Number(this.value);render()" style="max-width:340px">'+opts(A.id)+'</select><b style="color:var(--cyn)">VS</b><select id="selB" onchange="checkB=Number(this.value);render()" style="max-width:340px">'+opts(B.id)+'</select><span class="sp"></span><button class="btn" onclick="checkedStack.push(checkA);toast(\'📌 Pushed onto the checked stack\')">Mark Checked</button></div>';
 h+='<div style="text-align:center;padding:8px 0 4px"><div style="font-size:52px;font-weight:900">'+sim+'%</div><div class="mut">Jaccard Similarity — '+common.length+' common shingles found</div><div style="margin:12px auto;max-width:560px" class="meter"><div style="width:'+sim+'%"></div></div>'+badge(verdictOf(sim))+' <span class="mut">'+(sim>=60?'This looks like direct copying — report it to the teacher.':sim>=30?'Some part is similar — review it carefully.':'Both pieces of work look original.')+'</span></div></div>';
 h+='<div class="grid g2" style="margin-top:16px">';
 [A,B].forEach(s=>{h+='<div class="card"><h3>'+esc(s.name)+' <span class="mut" style="font-size:12px">Roll '+esc(s.roll)+' • '+esc(s.subject)+'</span></h3><p class="mut"><b style="color:#fff">'+esc(s.title)+'</b> • '+s.words+' words • '+s.fp.size+' fingerprints</p><p style="line-height:1.75;margin-top:10px;font-size:14px">'+hl(s)+'</p></div>'});
 h+='</div><div class="card" style="margin-top:16px"><h3>🧩 Common Shingles <span class="accent">(3-word pieces found in both)</span></h3>'+(common.length?common.map(c=>'<span class="chip hot">"'+esc(c)+'"</span>').join(''):'<p class="mut">No common shingle found — the work is completely different. 🎉</p>')+'<p class="mut" style="margin-top:10px">Checker engine by M. Madni | Roll 06 — the yellow highlight marks the parts common to both.</p></div>';
 return h};
VIEWS.fingerprint=function(){
 const s=byId(fpId)||subs[0];const words=normalizeWords(s.text);const sh=shinglesOf(s.text);
 const buckets=Array.from({length:7},()=>[]);s.fp.forEach((txt,h)=>buckets[h%7].push({h,txt}));
 let h='<div class="card"><div class="toolbar"><select onchange="fpId=Number(this.value);render()" style="max-width:380px">'+subs.map(x=>'<option value="'+x.id+'"'+(x.id===s.id?' selected':'')+'>'+esc(x.name)+' — '+esc(x.title)+'</option>').join('')+'</select><span class="badge b-info">'+words.length+' words</span><span class="badge b-info">'+sh.length+' shingles</span><span class="badge b-info">'+s.fp.size+' unique fingerprints</span></div>';
 h+='<h3>Step 1 — Normalize <span class="accent">(lowercase letters, punctuation removed)</span></h3><p class="mono" style="line-height:1.8">'+esc(words.join(' '))+'</p>';
 h+='<h3 style="margin-top:16px">Step 2 — 3-Word Shingles <span class="accent">(each piece is 3 words)</span></h3><div>'+sh.slice(0,24).map(x=>'<span class="chip">'+esc(x)+'</span>').join('')+(sh.length>24?'<span class="chip">+'+(sh.length-24)+' more…</span>':'')+'</div>';
 h+='<h3 style="margin-top:16px">Step 3 — djb2 Hash Fingerprints</h3><table><tr><th>Shingle</th><th>Hash Value</th><th>Bucket (hash % 7)</th></tr>'+[...s.fp.entries()].slice(0,10).map(e=>'<tr><td>"'+esc(e[1])+'"</td><td class="mono">'+e[0]+'</td><td><span class="badge b-info">'+(e[0]%7)+'</span></td></tr>').join('')+'</table></div>';
 h+='<div class="card" style="margin-top:16px"><h3>🗂️ Fingerprint Hash Table <span class="accent">(7 buckets, chaining)</span></h3>'+buckets.map((b,i)=>'<div class="bucket"><div class="idx">'+i+'</div><div>'+(b.length?b.map(x=>'<span class="chip" title="'+esc(x.txt)+'">'+x.h+'</span>').join('<span class="arrow"> → </span>'):'<span class="mut">empty</span>')+'</div></div>').join('');
 h+='<div class="toolbar" style="margin-top:14px"><input id="fpLookup" placeholder="Type a shingle, find its bucket... e.g. '+esc(sh[0]||'')+'" style="min-width:280px"><button class="btn" onclick="fpLookupGo()">Lookup</button><span id="fpLookupRes" class="mut"></span></div><p class="mut">Load factor = '+s.fp.size+' / 7 = '+(s.fp.size/7).toFixed(2)+' — chaining means collisions are never a problem. Lab by M. Madni | Roll 06.</p></div>';
 return h};
function fpLookupGo(){const q=document.getElementById('fpLookup').value.trim().toLowerCase();const res=document.getElementById('fpLookupRes');if(!q){res.textContent='Type a shingle first.';return}const h=djb2(q);res.innerHTML='hash("'+esc(q)+'") = <b>'+h+'</b> → bucket <b>'+(h%7)+'</b> — go straight there, O(1) average!'}
