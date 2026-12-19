function parse(value, isFolder = false) {
  // -1 = original, 1 = edited, 0 = unknown. Do not strip "raw" from "draw".
  const original = /^(?:原图|原片|原照|原始|原版|未修|修前|修图前|处理前|前|originals?|orig|raw|before|unedited|source|src)$/;
  const english = /(^|[^a-z])(originals?|orig|raw|before|unedited|source|src|after|edits?|edited|retouch(?:ed)?|processed|modified|adjusted|enhanced|final|exports?|copy|ps|lr|lightroom)(?=$|[^a-z])/g;
  const chinese = /修图前|修图后|处理前|处理后|原图|原片|原照|原始|原版|未修|修前|修后|精修[图片]?|已修图?|修图|修片|修订|调色|成片|修改|副本|拷贝|导出/g;

    let role = 0;
    function mark(tag) {
      role = original.test(tag) ? -1 : 1;
      return ' ';
    }
    const clean = value.normalize('NFKC')
      .replace(/([a-z])([A-Z][a-z])/g, '$1 $2').toLowerCase()
      .replace(/^img[_ -]e(\d+)$/, 'img $1 edited')
      .replace(chinese, mark)
      .replace(english, (_, prefix, tag) => prefix + mark(tag))
      .replace(/(^|[\s_.\d-])([前后])(?=$|[\s_.\d-])/g, (_, prefix, tag) => prefix + mark(tag));
    // Albums "01" and "1" can be unrelated even if their filenames coincide.
    if (isFolder) {
      const key = role ? clean.replace(/^[\s._-]+|[\s._-]+$/g, '') : value.normalize('NFKC').toLowerCase();
      return { role, key };
    }
    const key = clean.replace(/[^\p{L}\p{N}]+/gu, ' ').trim()
      .replace(/(\p{L})(\d)/gu, '$1 $2').replace(/(\d)(\p{L})/gu, '$1 $2')
      .replace(/\d+/g, n => n.replace(/^0+(?=\d)/, ''));
    return { role, key };
  }

function photoMetadata(item) {
    const folders = (item.path || '').split(/[\\/]/).slice(0, -1).map(f => parse(f, true));
    const folder = JSON.stringify(folders.map(f => f.key).filter(Boolean));
    const stem = item.name.replace(/\.[^.]+$/, '').normalize('NFKC');
    const file = parse(stem);
    const role = file.role || folders.reduce((r, f) => f.role || r, 0);
    const raw = /\.(?:dng|cr[23]|nef|arw|orf|raf|rw2)$/i.test(item.name);
    return { item, folder, role, raw, key: file.key, stem };
}
// Keep the source objects untouched so the UI can reuse file handles and previews.
function matchPhotos(items, mode = 'auto') {
  const compare = new Intl.Collator('zh-CN', { numeric: true, sensitivity: 'base' }).compare;
  const byName = (a, b) => compare(a.name, b.name) || compare(a.path || '', b.path || '');
  const pairs = [];
  if (mode === 'order') {
    const files = items.slice().sort(byName);
    for (let i = 0; i < files.length; i += 2) {
      const b = files[i + 1] || null;
      pairs.push({ a: files[i], b, kind: b ? 'order' : 'single' });
    }
    return pairs;
  }

  const rows = items.map(photoMetadata);
  const natural = (a, b) => compare(a.folder, b.folder) || compare(a.key, b.key) || byName(a.item, b.item);
  rows.sort(natural);
  function pair(a, b, kind) {
    if (b && (a.role > b.role || (a.role === b.role && b.raw && !a.raw))) [a, b] = [b, a];
    a.used = true;
    if (b) b.used = true;
    pairs.push({ a, b, kind });
  }
  function groups(keyFor) {
    const buckets = new Map();
    for (const row of rows) {
      if (row.used) continue;
      const key = keyFor(row);
      if (key == null) continue;
      const id = JSON.stringify([row.folder, key]);
      if (!buckets.has(id)) buckets.set(id, []);
      buckets.get(id).push(row);
    }
    return buckets.values();
  }
  function adjacent(group, kind, keepSingle = false) {
    for (let i = 0; i + 1 < group.length; i += 2) pair(group[i], group[i + 1], kind);
    if (keepSingle && group.length % 2) pair(group[group.length - 1], null, 'single');
  }
  function opposite(group, kind) {
    const left = group.filter(r => r.role < 0);
    const right = group.filter(r => r.role > 0);
    for (let i = 0; i < Math.min(left.length, right.length); i++) pair(left[i], right[i], kind);
  }

  // Exact names take precedence over weaker clues such as a shared serial number.
  for (const group of groups(r => r.key)) {
    opposite(group, 'name');
    const known = group.filter(r => !r.used && r.role);
    const unknown = group.filter(r => !r.role);
    const count = Math.min(known.length, unknown.length);
    for (let i = 0; i < count; i++) pair(known[i], unknown[i], 'name');
    adjacent(unknown.slice(count), 'name');
  }
  // Treat "(1)" and numbered edits as copies only if the base name exists.
  for (const r of rows) {
    if (r.used) continue;
    const base = r.stem.replace(/(?:\s*\(\d+\)|(?:copy|edit(?:ed)?|副本|拷贝)[ _-]*\d+)$/i, '');
    if (base !== r.stem) r.alias = parse(base).key;
  }
  for (const group of groups(r => r.alias || r.key)) {
    const base = group.filter(r => !r.alias && r.role !== 1);
    const copies = group.filter(r => r.alias && r.role !== -1);
    for (let i = 0; i < Math.min(base.length, copies.length); i++) pair(base[i], copies[i], 'name');
  }
  for (const group of groups(r => r.key.match(/\d+/g)?.join('-'))) {
    if (group.length === 2 && group[0].role !== group[1].role) pair(group[0], group[1], 'name');
  }
  // Keep albums separate until only their odd files remain.
  for (const group of groups(() => '')) {
    opposite(group, 'order');
    adjacent(group.filter(r => !r.used), 'order');
  }
  adjacent(rows.filter(r => !r.used), 'order', true);
  return pairs.sort((p, q) => Number(!p.b) - Number(!q.b) || natural(p.a, q.a))
    .map(({ a, b, kind }) => ({ a: a.item, b: b ? b.item : null, kind }));
}

// A fixed grid makes comparisons independent of the export resolution.
const SIZE=32, cache=new WeakMap();
const nextFrame=()=>new Promise(resolve=>setTimeout(resolve,0));
async function getShape(item){
 if(cache.has(item))return cache.get(item);
 const img=new Image();
 img.src=item.url;
 try{
  await img.decode();
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=SIZE*4;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.imageSmoothingQuality='high';
  ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(img,0,0,canvas.width,canvas.height);
  const data=ctx.getImageData(0,0,canvas.width,canvas.height).data;
  const grid=new Float32Array(SIZE*SIZE);
  for(let y=0;y<canvas.height;y++)for(let x=0;x<canvas.width;x++){
   const i=(y*canvas.width+x)*4;
   grid[(y>>2)*SIZE+(x>>2)]+=(.299*data[i]+.587*data[i+1]+.114*data[i+2])/16;
  }
  const shape={grid,aspect:img.naturalWidth/img.naturalHeight,pixels:img.naturalWidth*img.naturalHeight};
  shape.coarse=previewGrid(grid,1);
  shape.inner=previewGrid(grid,.8);
  cache.set(item,shape);
  return shape;
 }catch{
  cache.set(item,null);return null;
 }finally{img.removeAttribute('src')}
}
function previewGrid(grid,scale){
 const out=new Float32Array(64);
 let total=0;
 for(let y=0;y<SIZE;y++)for(let x=0;x<SIZE;x++){
  const v=grid[Math.floor((y+.5-SIZE/2)*scale+SIZE/2)*SIZE+Math.floor((x+.5-SIZE/2)*scale+SIZE/2)];
  out[(y>>2)*8+(x>>2)]+=v;
  total+=v;
 }
 let norm=0;
 for(let i=0;i<64;i++){out[i]-=total/64;norm+=out[i]*out[i]}
 norm=Math.sqrt(norm)||1;
 for(let i=0;i<64;i++)out[i]/=norm;
 return out;
}
function dot(a,b){
 let sum=0;
 for(let i=0;i<64;i++)sum+=a[i]*b[i];
 return sum;
}
// Resample a possible crop of A and compare it with all of B. Mean removal
// and normalization handle different exposures. Edges reject similar palettes.
function compareCrop(a,b,w,h,x,y,step){
 const sx=w/SIZE,sy=h/SIZE;
 let u=0,v=0,uu=0,vv=0,uv=0,n=0,du=0,dv=0,duv=0;
 const prev=new Float32Array(SIZE);
 for(let j=1;j<SIZE-1;j+=step){
  const fy=y+(j+.5)*sy-.5,iy=Math.floor(fy),dy=fy-iy;
  let last=0;
  for(let i=1;i<SIZE-1;i+=step){
   const fx=x+(i+.5)*sx-.5,ix=Math.floor(fx),dx=fx-ix;
   const k=iy*SIZE+ix,l=j*SIZE+i;
   const top=a[k]+(a[k+1]-a[k])*dx,bt=a[k+SIZE]+(a[k+SIZE+1]-a[k+SIZE])*dx;
   const p=top+(bt-top)*dy,q=b[l];
   u+=p;v+=q;uu+=p*p;vv+=q*q;uv+=p*q;n++;
   if(i>1){
    const r=p-last,s=q-b[l-step];
    du+=r*r;dv+=s*s;duv+=r*s;
   }
   if(j>1){
    const r=p-prev[i],s=q-b[l-step*SIZE];
    du+=r*r;dv+=s*s;duv+=r*s;
   }
   prev[i]=p;last=p;
  }
 }
 const varA=uu-u*u/n,varB=vv-v*v/n;
 if(Math.min(varA,varB)<n*4)return 0;
 const tone=(uv-u*v/n)/Math.sqrt(varA*varB);
 const edges=duv/Math.sqrt(Math.max(du,n)*Math.max(dv,n));
 return Math.min(1,.36*tone+.64*edges);
}
function likeness(a,b){
 let best=compareCrop(a.grid,b.grid,SIZE,SIZE,0,0,1);
 if(best>=.975)return best;
 function search(src,dst){
  // Preserve the physical aspect ratio when testing centered and off-center crops.
  const aspect=dst.aspect/src.aspect;
  let max=-1,chosen;
  function probe(r,x,y,step){
   const w=r*Math.min(1,aspect),h=r/Math.max(1,aspect);
   if(w<14||h<14||r>SIZE||x<0||y<0||x+w>SIZE+.001||y+h>SIZE+.001)return;
   const result=compareCrop(src.grid,dst.grid,w,h,x,y,step);
   if(result>max){max=result;chosen={r,x,y,w,h}}
  }
  for(const r of [32,29,26,23,20]){
   const dx=SIZE-r*Math.min(1,aspect),dy=SIZE-r/Math.max(1,aspect);
   for(let i=0;i<=(dx<.1?0:2);i++)for(let j=0;j<=(dy<.1?0:2);j++)probe(r,dx*i/2,dy*j/2,3);
  }
  if(!chosen||max<.48)return;
  for(const d of [1.5,.75,.375]){
   const c=chosen;max=-1;
   for(const r of [c.r-d,c.r,c.r+d])for(const x of [c.x-d,c.x,c.x+d])for(const y of [c.y-d,c.y,c.y+d])probe(r,x,y,d>.5?2:1);
  }
  best=Math.max(best,max);
 }
 search(a,b);
 if(best<.975)search(b,a);
 return Math.max(0,best);
}
async function visualPairs(items,progress,signal){
 const separated=items.some(item=>item.source);
 if(separated&&items.some(item=>!['original','edited'].includes(item.source)))throw Error('图片来源未指定');
 const check=()=>{if(signal?.aborted)throw new DOMException('已取消','AbortError')};
 const photos=[...items].sort((a,b)=>Number(a.id)-Number(b.id));
 const shapes=[],neighbors=photos.map(()=>[]),edges=[],N=photos.length;
 let mark=performance.now();
 for(let i=0;i<N;i++){
  check();
  shapes.push(await getShape(photos[i]));
  if(i===N-1||performance.now()-mark>32){
   progress('读取图片',i+1,N);await nextFrame();mark=performance.now();
  }
 }
 // Keep only the best coarse candidates per photo, bounding deep comparisons.
 function propose(i,j,value){
  const list=neighbors[i];
  if(list.length===8&&value<=list[7].value)return;
  list.push({j,value});list.sort((a,b)=>b.value-a.value);if(list.length>8)list.pop();
 }
 for(let i=0;i<N;i++){
  check();
  const a=shapes[i];if(!a)continue;
  for(let j=i+1;j<N;j++){
   if(separated&&photos[i].source===photos[j].source)continue;
   const b=shapes[j];if(!b)continue;
   const value=Math.max(dot(a.coarse,b.coarse),dot(a.coarse,b.inner),dot(a.inner,b.coarse));
   propose(i,j,value);propose(j,i,value);
  }
  if(performance.now()-mark>25){progress('筛选候选',i+1,N);await nextFrame();mark=performance.now()}
 }
 const seen=new Set();
 for(let i=0;i<N;i++){
  check();
  for(let {j,value} of neighbors[i]){
   const key=Math.min(i,j)*N+Math.max(i,j);
   if(seen.has(key)||value<.22)continue;
   seen.add(key);
   const score=likeness(shapes[i],shapes[j]);
   if(score>=.52)edges.push({i,j,score});
  }
  if(performance.now()-mark>25){progress('比较画面',i+1,N);await nextFrame();mark=performance.now()}
 }
 edges.sort((a,b)=>b.score-a.score);
 const claimed=new Set(),result=[],choices=photos.map(()=>[]);
 for(const e of edges){choices[e.i].push(e);choices[e.j].push(e)}
 const roles=photos.map(photo=>separated?(photo.source==='original'?-1:1):photoMetadata(photo).role);
 for(const e of edges){
  let {i,j,score}=e;
  if(score<.61||claimed.has(i)||claimed.has(j))continue;
  const ambiguous=k=>choices[k].some(other=>other!==e&&other.score>score-.055);
  const review=score<.8||ambiguous(i)||ambiguous(j)||!!(roles[i]&&roles[i]===roles[j]);
  if(roles[i]>roles[j]||(roles[i]===roles[j]&&shapes[i].pixels<shapes[j].pixels))[i,j]=[j,i];
  claimed.add(i);claimed.add(j);
  result.push({a:photos[i],b:photos[j],kind:'visual',review,score});
 }
 const rest=photos.filter((_,i)=>!claimed.has(i));
 if(separated){
  for(const photo of rest){
   result.push({a:photo.source==='original'?photo:null,b:photo.source==='edited'?photo:null,kind:'single'});
  }
 }else for(const p of matchPhotos(rest)){
  result.push({...p,review:!!p.b});
 }
 const collate=new Intl.Collator('zh-CN',{numeric:true});
 const rank=p=>p.a&&p.b?0:p.a?1:2;
 return result.sort((p,q)=>rank(p)-rank(q)||collate.compare((p.a||p.b).path,(q.a||q.b).path));
}
