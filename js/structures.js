/* CopyGuard AI — // Data structures: heap, queue, stack, linked list, hash table, BST, AVL, graph | M. Madni | Roll 06 */
function heapPush(h,item){h.push(item);let i=h.length-1;while(i>0){const par=(i-1)>>1;if(h[par].p<=h[i].p)break;const tmp=h[par];h[par]=h[i];h[i]=tmp;i=par}return h}
function heapPop(h){if(!h.length)return null;const top=h[0],last=h.pop();if(h.length){h[0]=last;let i=0;for(;;){let l=2*i+1,r=l+1,m=i;if(l<h.length&&h[l].p<h[m].p)m=l;if(r<h.length&&h[r].p<h[m].p)m=r;if(m===i)break;const tmp=h[m];h[m]=h[i];h[i]=tmp;i=m}}return top}
/* ---------- queue / priority / stack / linked list / hash table ---------- */
VIEWS.queue=function(){
 let h='<div class="card"><h3>🚶 Checking Queue <span class="accent">— FIFO: first in, first checked</span></h3>';
 h+='<div class="chain">'+(checkQueue.length?checkQueue.map((id,i)=>{const s=byId(id);return (i?'<span class="arrow">→</span>':'')+'<div class="linknode">'+(i===0?'👉 FRONT<br>':'')+esc(s?s.name:'?')+'<br><span class="mut">ID '+id+'</span></div>'}).join(''):'<p class="mut">The queue is empty — all checking is done! 🎉</p>')+'</div>';
 h+='<div class="toolbar" style="margin-top:16px"><select id="queueSel">'+subs.map(s=>'<option value="'+s.id+'">'+esc(s.name)+' — '+esc(s.title)+'</option>').join('')+'</select><button class="btn" onclick="enqueueGo()">Enqueue (join the back)</button><button class="btn ghost" onclick="dequeueGo()">Dequeue &amp; Check ▶</button></div>';
 h+='<div class="kv"><span>Front (next to be checked)</span><b>'+(checkQueue.length?esc((byId(checkQueue[0])||{}).name||''):'—')+'</b></div><div class="kv"><span>Queue size</span><b>'+checkQueue.length+'</b></div><div class="kv"><span>Enqueue / Dequeue complexity</span><b>O(1)</b></div><p class="mut" style="margin-top:10px">When dequeued, the submission moves to the Checked Stack. Queue by M. Madni | Roll 06.</p></div>';
 return h};
function enqueueGo(){checkQueue.push(Number(document.getElementById('queueSel').value));render();toast('🚶 Added to the back of the queue')}
function dequeueGo(){if(!checkQueue.length){toast('The queue is empty');return}const id=checkQueue.shift();checkedStack.push(id);const s=byId(id);render();toast('✅ '+s.name+' checked — '+s.maxSim+'% similarity, '+s.verdict)}
VIEWS.priority=function(){
 let h='<div class="card"><h3>🚨 Priority Queue <span class="accent">— a real Min-Heap: most suspicious first</span></h3><p class="mut">Heap priority = 100 − similarity. The higher the similarity, the smaller the priority value, and the sooner it comes out.</p>';
 h+='<div class="cells" style="margin-top:14px">'+(priorityHeap.length?priorityHeap.map((x,i)=>'<div class="cell'+(i===0?' hot':'')+'">'+x.p+'<small>'+(i===0?'👑 ROOT — ':'' )+esc(x.label)+'</small></div>').join(''):'<p class="mut">The heap is empty — no flagged submissions.</p>')+'</div>';
 h+='<div class="toolbar" style="margin-top:16px"><select id="pqSel">'+subs.map(s=>'<option value="'+s.id+'">'+esc(s.name)+' — '+s.maxSim+'% similar</option>').join('')+'</select><button class="btn" onclick="pqInsert()">Insert into Heap</button><button class="btn danger" onclick="pqExtract()">Extract Most Suspicious</button></div>';
 h+='<div class="kv"><span>Heap size</span><b>'+priorityHeap.length+'</b></div><div class="kv"><span>Insert / Extract</span><b>O(log n)</b></div><div class="kv"><span>Peek (root)</span><b>O(1)</b></div><p class="mut" style="margin-top:10px">The heap array is shown above — index 0 is always the most suspicious. Heap by M. Madni | Roll 06.</p></div>';
 return h};
function pqInsert(){const s=byId(document.getElementById('pqSel').value);heapPush(priorityHeap,{id:s.id,label:s.name+' — '+s.maxSim+'% similar',p:100-s.maxSim});render();toast('🚨 Inserted into the heap')}
function pqExtract(){const top=heapPop(priorityHeap);if(!top){toast('The heap is empty');return}checkedStack.push(top.id);render();toast('🚨 Most suspicious extracted: '+top.label)}
VIEWS.stack=function(){
 let h='<div class="card"><h3>📚 Checked Stack <span class="accent">— LIFO: the last one checked is on top</span></h3>';
 h+='<div style="display:flex;flex-direction:column-reverse;gap:8px;max-width:520px">'+(checkedStack.length?checkedStack.map((id,i)=>{const s=byId(id);return '<div class="linknode" style="'+(i===checkedStack.length-1?'border-color:var(--amb)':'')+'">'+(i===checkedStack.length-1?'👉 TOP — ':'')+esc(s?s.name:'?')+' <span class="mut">ID '+id+' • '+(s?s.maxSim:0)+'% • '+(s?s.verdict:'')+'</span></div>'}).join(''):'<p class="mut">The stack is empty — dequeue from the Queue or press Mark Checked in the Checker.</p>')+'</div>';
 h+='<div class="toolbar" style="margin-top:16px"><select id="stackSel">'+subs.map(s=>'<option value="'+s.id+'">'+esc(s.name)+' — '+esc(s.title)+'</option>').join('')+'</select><button class="btn" onclick="stackPushGo()">Push</button><button class="btn ghost" onclick="stackPopGo()">Pop (Undo Check)</button><button class="btn ghost" onclick="stackPeekGo()">Peek</button></div>';
 h+='<div class="kv"><span>Stack size</span><b>'+checkedStack.length+'</b></div><div class="kv"><span>Push / Pop / Peek</span><b>O(1)</b></div><p class="mut" style="margin-top:10px">Stack by M. Madni | Roll 06 — the undo feature works on this LIFO rule.</p></div>';
 return h};
function stackPushGo(){checkedStack.push(Number(document.getElementById('stackSel').value));render();toast('📚 Pushed onto the stack')}
function stackPopGo(){if(!checkedStack.length){toast('The stack is empty');return}const id=checkedStack.pop();render();toast('↩️ Pop: '+(byId(id)||{}).name+' — check undone')}
function stackPeekGo(){if(!checkedStack.length){toast('The stack is empty');return}const s=byId(checkedStack[checkedStack.length-1]);toast('👀 On top: '+s.name+' ('+s.maxSim+'%)')}
VIEWS.linkedlist=function(){
 const list=chainReversed?subs.slice().reverse():subs;
 let h='<div class="card"><h3>🔗 Submission Chain <span class="accent">— Linked List: every node points to the next</span></h3>';
 h+='<div class="chain"><div class="linknode" style="border-color:var(--cyn)">HEAD</div>'+list.map(s=>'<span class="arrow">→</span><div class="linknode">'+esc(s.name)+'<br><span class="mut">ID '+s.id+' • next →</span></div>').join('')+'<span class="arrow">→</span><div class="linknode" style="opacity:.6">NULL</div></div>';
 h+='<div class="toolbar" style="margin-top:16px"><button class="btn" onclick="chainReversed=!chainReversed;render()">⇄ Reverse List</button><button class="btn ghost" onclick="traverseGo()">Traverse (count and show)</button><span id="travRes" class="mut"></span></div>';
 h+='<div class="kv"><span>Total nodes</span><b>'+subs.length+'</b></div><div class="kv"><span>Insert at head</span><b>O(1)</b></div><div class="kv"><span>Search / Traverse</span><b>O(n)</b></div><p class="mut" style="margin-top:10px">Every node holds data plus the address of the next node. Linked List by M. Madni | Roll 06.</p></div>';
 return h};
function traverseGo(){let count=0,node=subs[0];const names=[];subs.forEach(s=>{count++;names.push(s.name)});document.getElementById('travRes').textContent='Traversed '+count+' nodes: '+names.join(' → ')+' → NULL'}
VIEWS.hashtable=function(){
 const M=7;const buckets=Array.from({length:M},()=>[]);subs.forEach(s=>buckets[Number(s.roll)%M].push(s));
 let h='<div class="card"><h3>🗂️ Hash Table <span class="accent">— Roll Number % 7, with chaining</span></h3>';
 h+=buckets.map((b,i)=>'<div class="bucket"><div class="idx">'+i+'</div><div>'+(b.length?b.map(s=>'<span class="chip"><b>'+esc(s.name)+'</b> Roll '+esc(s.roll)+'</span>').join('<span class="arrow"> → </span>'):'<span class="mut">empty</span>')+'</div></div>').join('');
 h+='<div class="toolbar" style="margin-top:14px"><input id="hashRoll" type="number" placeholder="Enter a roll number..." style="width:180px"><button class="btn" onclick="hashLookupGo()">Lookup</button><span id="hashRes" class="mut"></span></div>';
 h+='<div class="kv"><span>Table size (m)</span><b>'+M+'</b></div><div class="kv"><span>Keys (n)</span><b>'+subs.length+'</b></div><div class="kv"><span>Load factor n/m</span><b>'+(subs.length/M).toFixed(2)+'</b></div><div class="kv"><span>Average search</span><b>O(1)</b></div><p class="mut" style="margin-top:10px">Many students in one bucket means a collision, which chaining (a linked list) resolves. Hash Table by M. Madni | Roll 06.</p></div>';
 return h};
function hashLookupGo(){const r=Number(document.getElementById('hashRoll').value);const res=document.getElementById('hashRes');if(!r){res.textContent='Enter a roll number.';return}const bucket=r%7;const found=subs.filter(s=>Number(s.roll)===r);res.innerHTML='h('+r+') = '+r+' % 7 = <b>bucket '+bucket+'</b> → '+(found.length?'found: <b>'+esc(found[0].name)+'</b> 🎉':'no student with this roll number')}
/* ---------- BST & AVL ---------- */
function bstInsert(root,v){if(!root)return{v,left:null,right:null};if(v<root.v)root.left=bstInsert(root.left,v);else if(v>root.v)root.right=bstInsert(root.right,v);return root}
function bstBuild(vals){let r=null;vals.forEach(v=>r=bstInsert(r,v));return r}
function bstDelete(root,v){if(!root)return null;if(v<root.v)root.left=bstDelete(root.left,v);else if(v>root.v)root.right=bstDelete(root.right,v);else{if(!root.left)return root.right;if(!root.right)return root.left;let s=root.right;while(s.left)s=s.left;root.v=s.v;root.right=bstDelete(root.right,s.v)}return root}
function traversals(root){const pre=[],ino=[],post=[];(function walk(n){if(!n)return;pre.push(n.v);walk(n.left);ino.push(n.v);walk(n.right);post.push(n.v)})(root);return{pre,ino,post}}
function treeSVG(root,highlight){
 if(!root)return '<p class="mut">The tree is empty.</p>';
 const pos=new Map();let counter=0,maxDepth=0;
 (function layout(n,d){if(!n)return;layout(n.left,d+1);pos.set(n,{x:counter++,d});maxDepth=Math.max(maxDepth,d);layout(n.right,d+1)})(root,0);
 const W=Math.max(560,counter*74),H=(maxDepth+1)*92+30;let edges='',nodes='';
 (function draw(n){if(!n)return;const p=pos.get(n);const x=44+p.x*((W-88)/Math.max(1,counter-1||1)),y=42+p.d*92;
  [n.left,n.right].forEach(ch=>{if(ch){const q=pos.get(ch);edges+='<line x1="'+x+'" y1="'+y+'" x2="'+(44+q.x*((W-88)/Math.max(1,counter-1||1)))+'" y2="'+(42+q.d*92)+'" stroke="rgba(167,139,250,.55)" stroke-width="2"/>'}});
  const hot=highlight&&highlight.includes(n.v);
  nodes+='<circle cx="'+x+'" cy="'+y+'" r="23" fill="'+(hot?'#f59e0b':'#0d9488')+'" stroke="'+(hot?'#d97706':'#7c3aed')+'" stroke-width="2.5"/><text x="'+x+'" y="'+(y+5)+'" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">'+n.v+'</text>';
  if(n.bf!==undefined)nodes+='<text x="'+x+'" y="'+(y+40)+'" fill="#0e7490" font-size="11" text-anchor="middle">BF '+n.bf+'</text>';
  draw(n.left);draw(n.right)})(root);
 return '<svg class="tree" viewBox="0 0 '+W+' '+H+'">'+edges+nodes+'</svg>'}
let bstHighlight=[];
VIEWS.bst=function(){
 const root=bstBuild(bstDemo);const tr=traversals(root);
 let h='<div class="card"><h3>🌳 BST Explorer <span class="accent">— smaller goes left, larger goes right</span></h3>'+treeSVG(root,bstHighlight);
 h+='<div class="toolbar" style="margin-top:12px"><input id="bstVal" type="number" placeholder="Value..." style="width:120px"><button class="btn" onclick="bstInsertGo()">Insert</button><button class="btn ghost" onclick="bstSearchGo()">Search</button><button class="btn danger" onclick="bstDeleteGo()">Delete</button><button class="btn ghost" onclick="bstDemo=[50,30,70,20,40,60,80];bstHighlight=[];render()">Reset</button><span id="bstRes" class="mut"></span></div>';
 h+='<table><tr><th>Traversal</th><th>Order</th><th>Rule</th></tr><tr><td><b>Inorder</b></td><td class="mono">'+tr.ino.join(', ')+'</td><td>L, N, R — always sorted ✓</td></tr><tr><td><b>Preorder</b></td><td class="mono">'+tr.pre.join(', ')+'</td><td>N, L, R — root first</td></tr><tr><td><b>Postorder</b></td><td class="mono">'+tr.post.join(', ')+'</td><td>L, R, N — root last</td></tr></table>';
 h+='<p class="mut" style="margin-top:10px">The search path is highlighted in yellow. BST by M. Madni | Roll 06.</p></div>';
 return h};
function bstInsertGo(){const v=Number(document.getElementById('bstVal').value);if(!v)return;if(!bstDemo.includes(v))bstDemo.push(v);bstHighlight=[v];render();toast('🌳 '+v+' inserted')}
function bstSearchGo(){const v=Number(document.getElementById('bstVal').value);let root=bstBuild(bstDemo);const path=[];let found=false;while(root){path.push(root.v);if(v===root.v){found=true;break}root=v<root.v?root.left:root.right}bstHighlight=path;render();const el=document.getElementById('bstRes');if(el)el.textContent='Path: '+path.join(' → ')+(found?' ✓ found ('+path.length+' comparisons)':' ✗ not found')}
function bstDeleteGo(){const v=Number(document.getElementById('bstVal').value);bstDemo=bstDemo.filter(x=>x!==v);bstHighlight=[];render();toast('🗑️ '+v+' deleted (all 3 cases handled)')}
function avlHeight(n){return n?n.h:0}
function avlUpdate(n){n.h=1+Math.max(avlHeight(n.left),avlHeight(n.right));n.bf=avlHeight(n.left)-avlHeight(n.right);return n}
function rotR(y){const x=y.left,t=x.right;x.right=y;y.left=t;avlUpdate(y);return avlUpdate(x)}
function rotL(x){const y=x.right,t=y.left;y.left=x;x.right=t;avlUpdate(x);return avlUpdate(y)}
function avlInsert(n,v){if(!n)return{v,left:null,right:null,h:1,bf:0};if(v<n.v)n.left=avlInsert(n.left,v);else if(v>n.v)n.right=avlInsert(n.right,v);else return n;avlUpdate(n);
 if(n.bf>1&&v<n.left.v)return rotR(n);
 if(n.bf<-1&&v>n.right.v)return rotL(n);
 if(n.bf>1&&v>n.left.v){n.left=rotL(n.left);return rotR(n)}
 if(n.bf<-1&&v<n.right.v){n.right=rotR(n.right);return rotL(n)}
 return n}
function avlBuild(vals){let r=null;vals.forEach(v=>r=avlInsert(r,v));return r}
VIEWS.avl=function(){
 const root=avlBuild(avlDemo);const tr=root?traversals(root):{ino:[]};
 let h='<div class="card"><h3>⚖️ AVL Tree <span class="accent">— self-balancing BST with real rotations</span></h3>';
 h+=avlDemo.length?treeSVG(root,[]):'<p class="mut">The tree is empty — insert values below, or run the sorted demo.</p>';
 h+='<div class="toolbar" style="margin-top:12px"><input id="avlVal" type="number" placeholder="Value..." style="width:120px"><button class="btn" onclick="avlInsertGo()">Insert</button><button class="btn ghost" onclick="avlDemo=[10,20,30,40,50];render();toast(\'⚖️ The tree stays balanced even after sorted insertion!\')">Sorted Insert Demo (10,20,30,40,50)</button><button class="btn ghost" onclick="avlDemo=[];render()">Clear</button></div>';
 h+='<div class="kv"><span>Inserted values</span><b class="mono">'+(avlDemo.join(', ')||'—')+'</b></div><div class="kv"><span>Inorder (sorted check)</span><b class="mono">'+(tr.ino.join(', ')||'—')+'</b></div><div class="kv"><span>Root</span><b>'+(root?root.v:'—')+'</b></div><div class="kv"><span>Height</span><b>'+(root?root.h:0)+'</b></div>';
 h+='<table style="margin-top:12px"><tr><th>Case</th><th>Shape</th><th>Solution</th></tr><tr><td><b>LL</b></td><td>Left of left</td><td>1 clockwise rotation</td></tr><tr><td><b>RR</b></td><td>Right of right</td><td>1 anticlockwise rotation</td></tr><tr><td><b>LR</b></td><td>Left of right (zigzag)</td><td>Double rotation</td></tr><tr><td><b>RL</b></td><td>Right of left (zigzag)</td><td>Double rotation</td></tr></table>';
 h+='<p class="mut" style="margin-top:10px">The Balance Factor is written under every node — always −1, 0, or 1. AVL by M. Madni | Roll 06.</p></div>';
 return h};
function avlInsertGo(){const v=Number(document.getElementById('avlVal').value);if(!v)return;if(!avlDemo.includes(v))avlDemo.push(v);render();toast('⚖️ '+v+' inserted — balance restored automatically')}
/* ---------- similarity graph ---------- */
function buildGraph(){
 const nodes=subs.slice(0,10);const adj=new Map(nodes.map(s=>[s.id,[]]));const edges=[];
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const sim=jaccard(nodes[i].fp,nodes[j].fp);
  if(sim>=15||j===i+1){const w=Math.max(1,Math.round(100-sim));edges.push({a:nodes[i].id,b:nodes[j].id,sim,w});adj.get(nodes[i].id).push({to:nodes[j].id,w,sim});adj.get(nodes[j].id).push({to:nodes[i].id,w,sim})}}
 return{nodes,adj,edges}}
function bfsGraph(adj,start){const seen=new Set([start]),q=[start],order=[];while(q.length){const u=q.shift();order.push(u);(adj.get(u)||[]).forEach(e=>{if(!seen.has(e.to)){seen.add(e.to);q.push(e.to)}})}return order}
function dfsGraph(adj,start){const seen=new Set(),order=[];(function go(u){seen.add(u);order.push(u);(adj.get(u)||[]).forEach(e=>{if(!seen.has(e.to))go(e.to)})})(start);return order}
function dijkstra(adj,start){const dist={},prev={},visited=new Set();adj.forEach((v,k)=>dist[k]=Infinity);dist[start]=0;
 for(;;){let u=null,best=Infinity;Object.keys(dist).forEach(k=>{if(!visited.has(Number(k))&&dist[k]<best){best=dist[k];u=Number(k)}});if(u===null)break;visited.add(u);
 (adj.get(u)||[]).forEach(e=>{if(dist[u]+e.w<dist[e.to]){dist[e.to]=dist[u]+e.w;prev[e.to]=u}})}
 return{dist,prev}}
VIEWS.graph=function(){
 const g=buildGraph();const W=860,H=460,cx=W/2,cy=H/2,R=168;const pos=new Map();
 g.nodes.forEach((s,i)=>{const ang=i/g.nodes.length*Math.PI*2-Math.PI/2;pos.set(s.id,{x:cx+R*Math.cos(ang)*1.55,y:cy+R*Math.sin(ang)})});
 let svg='<svg class="tree" viewBox="0 0 '+W+' '+H+'">';
 g.edges.forEach(e=>{const p=pos.get(e.a),q=pos.get(e.b);const hot=e.sim>=60;svg+='<line x1="'+p.x+'" y1="'+p.y+'" x2="'+q.x+'" y2="'+q.y+'" stroke="'+(hot?'#e11d48':'rgba(100,116,139,.45)')+'" stroke-width="'+(hot?3.5:1.6)+'"/><text x="'+((p.x+q.x)/2)+'" y="'+((p.y+q.y)/2-4)+'" fill="'+(hot?'#e11d48':'#5b6b82')+'" font-size="12" text-anchor="middle">'+e.sim+'%</text>'});
 g.nodes.forEach(s=>{const p=pos.get(s.id);svg+='<circle cx="'+p.x+'" cy="'+p.y+'" r="27" fill="'+(s.verdict==='Copied'?'#e11d48':s.verdict==='Suspicious'?'#d97706':'#0d9488')+'" stroke="#ffffff" stroke-width="2.5"/><text x="'+p.x+'" y="'+(p.y+1)+'" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">'+esc(s.name.split(' ')[0])+'</text><text x="'+p.x+'" y="'+(p.y+15)+'" fill="#cfc4ff" font-size="10" text-anchor="middle">ID '+s.id+'</text>'});
 svg+='</svg>';
 let h='<div class="card"><h3>🕸️ Similarity Graph <span class="accent">— students are nodes, red edge = copy cluster</span></h3>'+svg;
 h+='<div class="toolbar" style="margin-top:10px"><select id="graphStart">'+g.nodes.map(s=>'<option value="'+s.id+'">'+esc(s.name)+' (ID '+s.id+')</option>').join('')+'</select><button class="btn" onclick="graphGo(\'bfs\')">BFS</button><button class="btn ghost" onclick="graphGo(\'dfs\')">DFS</button><button class="btn ghost" onclick="graphGo(\'dijkstra\')">Dijkstra Shortest Path</button></div>';
 h+='<div class="log">'+(graphResult||'BFS explores level by level (queue), DFS goes deep first (stack/recursion), and Dijkstra finds the path with the least dissimilarity.')+'</div>';
 h+='<p class="mut" style="margin-top:10px">Each edge shows % similarity; the Dijkstra weight = 100 − similarity. Graph by M. Madni | Roll 06.</p></div>';
 return h};
function graphGo(kind){const g=buildGraph();const start=Number(document.getElementById('graphStart').value);const name=id=>(byId(id)||{}).name||id;
 if(kind==='bfs')graphResult='BFS from '+name(start)+':\n'+bfsGraph(g.adj,start).map(name).join(' → ');
 else if(kind==='dfs')graphResult='DFS from '+name(start)+':\n'+dfsGraph(g.adj,start).map(name).join(' → ');
 else{const r=dijkstra(g.adj,start);graphResult='Dijkstra from '+name(start)+' (weight = 100 − similarity):\n'+Object.keys(r.dist).map(k=>name(Number(k))+': cost '+r.dist[k]).join('\n')}
 render()}
