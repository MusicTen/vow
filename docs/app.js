const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const paths={
 globe:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
 moon:'M20.6 14.2A9 9 0 0 1 9.8 3.4 9 9 0 1 0 20.6 14.2ZM17 3v6m-3-3h6',
 sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19M12 7a5 5 0 1 1 0 10 5 5 0 1 1 0-10Z',
 panel:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM15 4v16',
 photo:'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 17l5-5 4 4 4-5 5 6M9 8.5a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z',
 sparkle:'M10 4Q11 12 19 13Q11 14 10 22Q9 14 1 13Q9 12 10 4ZM19 1v7m-3.5-3.5h7',
 check:'M5 12l4 4 10-10',
 split:'M12 2v20M9 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M8 10l-2 2 2 2m8-4 2 2-2 2',
 side:'M4 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1ZM15 4h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Z',
 folder:'M3 18V6a2 2 0 0 1 2-2h4l2.5 3H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2ZM3 10h18',
 plus:'M5 12h14M12 5v14',minus:'M5 12h14',knob:'M8 8l-4 4 4 4m8-8 4 4-4 4',swap:'M3 7h17l-4-4M21 17H4l4 4',
 fit:'M8 3H4a1 1 0 0 0-1 1v4m13-5h4a1 1 0 0 1 1 1v4M3 16v4a1 1 0 0 0 1 1h4m8 0h4a1 1 0 0 0 1-1v-4M7 8.5h10v7H7Z',
 keyboard:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM6 9h.2M10 9h.2M14 9h.2M18 9h.2M6 12h.2M10 12h.2M14 12h.2M18 12h.2M9 15h6',
 expand:'M9 3H4a1 1 0 0 0-1 1v5m12-6h5a1 1 0 0 1 1 1v5M3 15v5a1 1 0 0 0 1 1h5m6 0h5a1 1 0 0 0 1-1v-5',
 shrink:'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6',prev:'M15 6l-6 6 6 6',next:'M9 6l6 6-6 6',
 layers:'M12 3 2 8l10 5 10-5ZM2 12l10 5 10-5M2 16l10 5 10-5',
 shield:'M12 2c3 2 5 3 8 3v6q0 7-8 11-8-4-8-11V5q4 0 8-3ZM8.5 12l2.5 2.5 4.5-5',
 close:'M6 6l12 12M6 18 18 6',tune:'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M13 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
$$('[data-i]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.i)));
// Only bind text from the static interface. File names are always displayed verbatim.
const translations={
 '哇哦':'vow','婚纱照对比':'Wedding Photo Compare','切换到晨光主题':'Switch to Dawn','切换到夜幕主题':'Switch to Dusk',
 '快捷键与使用帮助':'Shortcuts & help','双文件夹配对或导入单个文件夹':'Match two folders or import one folder',
 '双文件夹配对':'Pair folders','导入图片':'Import photos','AI 示例':'AI demo','对比方式':'Comparison mode',
 '滑动对比':'Slider','并排对比':'Side by side','交换左右':'Swap sides','交换左右 (X)':'Swap sides (X)',
 '全屏对比':'Full screen','全屏对比 (F)':'Full screen (F)','展开图组':'Show gallery','对比画布':'Photo comparison',
 '修图后':'Edited','原图':'Original','原图显示比例':'Original image visibility','退出全屏':'Exit full screen',
 '图片尺寸':'Image dimensions','缩小':'Zoom out','缩放两张图片':'Zoom both images','放大':'Zoom in',
 '重置缩放与位置':'Reset zoom and position','适应画布':'Fit to view','适应画布 (0)':'Fit to view (0)',
 '图组导航':'Gallery navigation','示例图组':'Examples','收起图组':'Hide gallery','管理配对':'Manage pairs',
 '上一组':'Previous pair','下一组':'Next pair','图片只在浏览器本地读取，不会上传':'Your photos stay in your browser.',
 '本地处理，照片不上传':'Local only · No uploads','松开以导入图片或文件夹':'Drop photos or folders to import',
 '关闭':'Close','分别选择两个文件夹，按画面相似度一对一匹配。文件名可以不同。':'Choose a folder for each side. Photos are matched by visual similarity, even if the file names differ.',
 '原图文件夹':'Originals','修图文件夹':'Edits','点击选择或拖入':'Choose or drop a folder','左侧':'Left','右侧':'Right',
 '导入单个文件夹':'Import one folder','开始配对':'Match photos','补充图片':'Add photos','取消':'Cancel',
 '添加到原图':'Add to originals','添加到修图':'Add to edits','替换当前列表，改用混合导入':'Replace current pairs with a mixed import',
 '上一组 / 下一组':'Previous / next pair','移动分隔线':'Move divider','聚焦滑块后按左右键':'Focus slider, then use ← or →',
 '缩放 / 复位':'Zoom / reset','滚轮 或':'Scroll or','全屏 / 退出':'Full screen / exit',
 '拖动白线查看差异。双击画面可放大或复位，放大后拖动画面可同步平移。100% 表示适应画布。':'Drag the white line to compare. Double-click to zoom in or reset. When zoomed in, drag to pan both photos together. At 100%, the image fits the frame.',
 '选择原图和修图文件夹后点击「开始配对」。只比较来自不同文件夹的图片，原图默认在左。没有找到相似图片时保留为单张。在管理配对中可手动组合或拆开。':'Choose the originals and edits folders, then select Match photos. Each original on the left is compared only with edits from the other folder. Unmatched photos stay in the gallery. Use Manage pairs to pair or separate them.',
 '混合导入':'Mixed import','拖入多张照片或整个文件夹。默认根据画面结构和轮廓配对，文件名可以完全不同。找不到相似画面时按名称或顺序分组，并标记「待核对」。连拍、重度裁剪和大幅修饰可能影响判断。':'Drop photos or a folder to match by appearance. When no visual match is found, photos are grouped by name or order and flagged for review. Burst shots, heavy crops and extensive edits can affect matching.',
 '左右顺序优先参考「原图 / 精修」「before / after」等标记。没有标记时，优先将像素多的图片放左边，像素相同则沿用导入顺序。可在「管理配对」中调整。':'Labels such as “before” and “after” determine which photo goes on each side. Without labels, the larger image goes on the left. Ties follow import order. You can change this in Manage pairs.',
 '图片只在本地读取，刷新后清空。六组婚纱照由 AI 生成。每组用同一张底图演示人像修饰与调色，不会处理你导入的照片。':'Imported photos stay on this device and clear on refresh. Each AI-generated wedding sample uses one image to demonstrate portrait retouching and color grading. These effects do not apply to your photos.',
 '按内容配对':'By content','按名称':'By name','按顺序':'In order','手动调整':'Manual',
 '全部移除':'Clear all','保存配对':'Save pairs','白纱初见':'Bridal Glow','淡化瑕疵 · 提亮眼周':'Skin & eyes',
 '凤冠霞帔':'Crimson Vows','提亮肤色 · 突出金绣':'Skin & embroidery',
 '海风相拥':'By the Sea','通透海蓝 · 提亮人像':'Sea & skin tones',
 '蔷薇花园':'Rose Garden','柔和肤色 · 还原花色':'Skin & florals',
 '窗边肖像':'Window Light','暗部层次 · 暖调肤色':'Shadows & skin',
 '落日共舞':'Sunset Waltz','晚霞色彩 · 逆光补光':'Sky & backlight',
 '双文件夹':'Folder pairs','图片组':'Gallery','待核对':'Review','仅修图':'Edit only','仅原图':'Original only','待配对':'Unpaired','未配对':'Unpaired',
 '名称配对':'By name','手动配对':'Manual','顺序配对':'In order','添加图片':'Add photos',
 '配对存在不确定性，点击核对':'Review this suggested match','点击查看配对详情':'View pair details',
 '正在读取图片…':'Loading photos…','未匹配到修图':'No matching edit','未匹配到原图':'No matching original',
 '等待配对 · 请再添加一张图片':'Add another photo to make a pair','宽高比不同，已按原比例居中':'Different aspect ratios. Both photos are centered without stretching.',
 '仅在本地读取，包含子文件夹。':'Includes subfolders. Photos stay on this device.','配对完成后会替换当前列表。':' Matching will replace the current list.',
 '配对中…':'Matching…','这个文件夹里没有可用图片，请重新选择。':'No photos found. Choose another folder.',
 '两边的文件信息相同，请检查是否选了同一个文件夹。':'The files look identical. Check whether you selected the same folder twice.',
 '请拖入一个文件夹，或点击选择。':'Drop one folder or click to choose it.','正在读取文件夹…':'Reading folder…','文件夹读取失败，请重新选择。':'Could not read the folder. Choose it again.',
 '读取图片':'Reading photos','筛选候选':'Finding candidates','比较画面':'Comparing photos',
 '配对未完成，请检查文件夹后重试。':'Matching failed. Check both folders and try again.',
 '导入失败，请重新选择图片':'Import failed. Select the photos again.','没有找到可读取的图片':'No supported photos found.','已跳过重复图片':'Duplicates skipped.',
 '请关闭窗口后重新拖入':'Close the dialog and drop the files again.','读取失败，请使用导入按钮选择图片或文件夹':'Could not read the files. Use the import buttons instead.',
 '选择同列的图片或空位来交换，也可选择另一列的单张图片组成一对。':'Select a photo or empty slot in the same column to swap, or an unpaired photo in the other column to make a pair.',
 '再选另一个位置完成交换，重复点击取消。':'Select another slot to swap, or select the same one to cancel.',
 '原图和修图不能互换来源。请点击同列的图片或空位，或再次点击取消。':'Originals and edits must stay in their columns. Choose a slot in the same column or click again to cancel.',
 '保存后将移除所有图片并恢复示例。':'Saving will clear all photos and restore the examples.',
 '按画面相似度配对。百分比表示画面相似程度，黄色标记的分组请核对。':'Percentages show visual similarity. Check pairs highlighted in amber. ',
 '优先使用文件名与目录标记，其余按顺序配对。':'Match by file and folder names first, then by order. ',
 '按文件名自然排序，每两张组成一对。':'Sort naturally by file name and pair consecutive photos. ',
 '保留已确认的分组，新导入的图片会与待核对的图片按内容配对。':'Confirmed pairs are kept. New photos can match photos awaiting review. ',
 '点击任意两张图片可交换位置。':'Select two photos to swap them.',
 '左列来自原图文件夹，右列来自修图文件夹。点击同列图片可交换位置，也可选择两张落单的原图和修图配成一组。':'Originals are on the left and edits on the right. Swap photos within a column, or select an unpaired original and an unpaired edit to make a pair.',
 '名称':'Name','顺序':'Order','手动':'Manual','落单':'Single','画面相似度':'Visual similarity',
 '相似度偏低、存在相近候选，或未按画面配对':'Low similarity, multiple close matches or a match based on name or order',
 '确认这两张是一组':'Confirm this pair','确认':'Confirm','拆开这一组':'Separate this pair','拆开':'Split','空位':'Empty slot',
 '移除此组':'Remove this pair','读取失败，已保留原配对。':'Could not read photos. Existing pairs were kept.'
};
let english=false;
try{english=localStorage.getItem('vow.language')==='en'}catch{}
const tr=zh=>english?(translations[zh]??zh):zh;
const amount=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
const similarity=(score,short=false)=>english?Math.round(score*100)+'% match':(short?'相似 ':'相似度 ')+Math.round(score*100)+'%';
const labels=[];
function bindLocale(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 for(let node=walker.nextNode();node;node=walker.nextNode()){
  if(node.parentNode.tagName==='SCRIPT')continue;
  const key=node.data.trim();
  if(Object.hasOwn(translations,key)){
   const original=node.data;
   labels.push(()=>{node.data=original.replace(key,tr(key))});
  }
 }
 for(const el of $$('[title],[aria-label],[alt]')){
  for(const attr of ['title','aria-label','alt']){
   const key=el.getAttribute(attr);
   if(key&&Object.hasOwn(translations,key))labels.push(()=>el.setAttribute(attr,tr(key)));
  }
 }
}
function languageUI(){
 document.documentElement.lang=english?'en':'zh-CN';
 document.title=english?'vow · Wedding Photo Compare':'哇哦 vow · 婚纱照对比';
 labels.forEach(update=>update());
 const button=$('#language');
 button.title=english?'切换到中文':'Switch to English';
 button.setAttribute('aria-label',button.title);
 button.querySelector('span').textContent=english?'中文':'EN';
 button.lang=english?'zh-CN':'en';
}
bindLocale();
languageUI();

function theme(night){
 document.documentElement.dataset.theme=night?'night':'light';
 const control=$('#theme');
 control.title=night?tr('切换到晨光主题'):tr('切换到夜幕主题');
 control.setAttribute('aria-label',control.title);
 control.innerHTML=icon(night?'sun':'moon');
 try{localStorage.setItem('vow.theme',night?'night':'light')}catch{}
}
let savedNight=false;
try{savedNight=localStorage.getItem('vow.theme')==='night'}catch{}
theme(savedNight);
$('#theme').onclick=()=>theme(document.documentElement.dataset.theme!=='night');
$('#mobileHelp').onclick=()=>$('#guide').showModal();
$('#collapse').onclick=()=>{$('.workspace').classList.add('closed');$('#reveal').focus()};
$('#reveal').onclick=()=>{$('.workspace').classList.remove('closed');$('#collapse').focus();scrollActive()};
const stage=$('#stage'),slider=$('#slider'),strip=$('#strip'),manager=$('#manager'),left=$('#left img'),right=$('#right img');
const clamp=(n,min,max)=>Math.max(min,Math.min(max,n));
const btn=(title,fn)=>{let el=document.createElement('button');el.title=title;el.setAttribute('aria-label',title);el.onclick=fn;return el};
const image=(src)=>{let el=new Image();el.alt='';el.loading='lazy';el.decoding='async';el.src=src;return el};
let pairs=[],index=0,demo=true,side=false,ratio=50,scale=1,tx=0,ty=0,mode='auto',serial=0,version=0,timer;
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,3300)}
const itemsOf=arr=>arr.flatMap(p=>[p.a,p.b].filter(Boolean));
$('#language').onclick=()=>{
 english=!english;
 try{localStorage.setItem('vow.language',english?'en':'zh')}catch{}
 languageUI();
 theme(document.documentElement.dataset.theme==='night');
 if(demo)pairs.forEach((p,i)=>p.a.name=p.b.name=tr(samples[i].name));
 $('#toast').hidden=true;
 if(!$('#matchStatus').hidden&&progressState)reportProgress(...progressState);
 setList(index,false);
};
function examples(){
 demo=true;mode='auto';
 pairs=samples.map((s,i)=>({a:{name:tr(s.name),url:s.url},b:{name:tr(s.name),url:s.url,demoIndex:i},kind:'demo'}));
 setList(0);
}
// Only the six embedded demos use this rendering path. Imported images are always shown as supplied.
for(const sample of samples){
 const data=atob(sample.url.split(',')[1]), bytes=new Uint8Array(data.length);
 for(let i=0;i<data.length;i++)bytes[i]=data.charCodeAt(i);
 sample.url=URL.createObjectURL(new Blob([bytes],{type:'image/jpeg'}));
}
function weddingPreview(i){
 const s=samples[i];
 if(s.preview)return s.preview;
 return s.preview=(async()=>{
  const source=new Image();
  source.src=s.url;
  await source.decode();
  const w=source.naturalWidth,h=source.naturalHeight;
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  ctx.drawImage(source,0,0);
  const frame=ctx.getImageData(0,0,w,h),px=frame.data;
  // Feathered masks are defined in the original photo's coordinates.
  const faces=[
   [[783,488,255,350]],[[860,416,146,184]],[[763,428,113,127],[1000,363,138,160]],
   [[797,212,120,133]],[[801,349,181,200]],[[803,203,42,61],[869,180,57,69]]
  ][i];
  const sat=[1.02,1.18,1.2,1.13,.88,1.22][i];
  const lift=[.089,.083,.055,.083,.085,.052][i];
  const curve=[.12,.24,.17,.13,.16,.18][i];
  const ell=(x,y,X,Y,a,b)=>{const u=(x-X)/a,v=(y-Y)/b,t=Math.max(0,1-u*u-v*v);return t*t*(3-2*t)};
  const clamp01=n=>Math.max(0,Math.min(1,n));
  // Build a softly blurred detail layer, then use it only on low-contrast skin.
  const small=document.createElement('canvas');
  small.width=w/4;small.height=h/4;const soft=small.getContext('2d');
  soft.imageSmoothingQuality='high';soft.drawImage(source,0,0,small.width,small.height);
  ctx.drawImage(small,0,0,w,h);
  const blur=ctx.getImageData(0,0,w,h).data;
  const eyeMask=(x,y)=>ell(x,y,674,413,102,76)+ell(x,y,893,413,106,76);
  const spot=(x,y)=>ell(x,y,915,574,24,24);
  for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k+=4){
   let r=px[k],g=px[k+1],b=px[k+2];
   const l=.25*r+.62*g+.13*b,m=l/255;
   const middle=4*m*(1-m);
   let face=0;
   for(const f of faces)face=Math.max(face,ell(x,y,f[0],f[1],f[2],f[3]));
   const skin=clamp01((r-b-6)/25)*clamp01((g-b+8)/18)*clamp01((g-46)/64)*clamp01((105-r+g)/45);
   let liftLocal=0,lip=0,eye=0;
   if(i===0&&face>0){
    eye=eyeMask(x,y);lip=ell(x,y,782,666,117,52);
    liftLocal=11*(ell(x,y,663,469,90,43)+ell(x,y,910,463,83,41));
    if(x>891&&x<939&&y>550&&y<598){
     const a=spot(x,y),j=k-4*35;
     r+=(blur[j]-r)*a;g+=(blur[j+1]-g)*a;b+=(blur[j+2]-b)*a;
     for(let n=0;n<3;n++) blur[k+n]+=(blur[j+n]-blur[k+n])*a;
    }
   }
   const protect=clamp01(eye*1.7+lip*1.8);
   const mix=face*skin*(1-protect)*clamp01(1-Math.abs(g-blur[k+1])/22)*.91;
   const detail=(1-mix)*(.16+.44*eye)-mix;
   r+=(r-blur[k])*detail;g+=(g-blur[k+1])*detail;b+=(b-blur[k+2])*detail;
   const d=middle*255*(lift+curve*(m-.54))+middle*(face*skin*(i===0?12:19)+liftLocal);
   const chroma=sat-(i===1?.28:.19)*skin*face+lip*.32;
   r=l+(r-l)*chroma+d;g=l+(g-l)*chroma+d;b=l+(b-l)*chroma+d;
   if(i===0){r+=middle*6+lip*9;g+=middle*2-lip*7;b+=middle*4+skin*5}
   if(i===1){r+=middle*11;g+=middle*2;b+=middle*4}
   if(i===2){const sea=clamp01((px[k+2]-px[k]-2)/20);r+=middle*(8-35*sea);g+=middle*(5+7*sea);b+=middle*(2+15*sea)}
   if(i===3){r+=middle*11;g+=middle*2;b+=middle*6}
   if(i===4){r+=middle*11;g+=middle*5;b+=middle*2+(1-m)*10}
   if(i===5){const sky=clamp01(1-y/(h*.65));r+=middle*13;g+=middle*(2-14*sky);b+=middle*(7+9*sky)+(1-m)*9}
   // Gentle highlight roll-off keeps the whites of the veil and dress textured.
   px[k]=r>226?255-841/(r-197):r;
   px[k+1]=g>226?255-841/(g-197):g;
   px[k+2]=b>226?255-841/(b-197):b;
  }
  ctx.putImageData(frame,0,0);
  return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(URL.createObjectURL(blob)):reject(Error('Demo render failed')),'image/jpeg',.96));
 })().catch(e=>{s.preview=null;throw e});
}

function textNode(tag,text,style){
 const el=document.createElement(tag);el.textContent=text;
 if(style)el.className=style;
 return el;
}
function dimensions(img){return img.naturalWidth+' × '+img.naturalHeight}
function setList(n,reset=true){
 $('#collection span').textContent=demo?tr('示例图组'):isDual()?tr('双文件夹'):tr('图片组');
 $('#total').textContent=pairs.length;
 $('#manage').hidden=demo;$('#example').hidden=!demo;
 $('aside').classList.toggle('local',!demo);
 strip.replaceChildren();
 pairs.forEach((p,i)=>{
  const file=p.a||p.b;
  const el=btn(demo?file.name:[p.a?.path,p.b?.path].filter(Boolean).join(' ↔ '),()=>show(i));
  el.className='thumb';
  const photo=image((p.b||p.a).url);
  const desc=textNode('span','','desc'),name=textNode('b',file.name),meta=textNode('em','');
  if(demo){
   photo.loading='eager';
   meta.textContent=tr(samples[i].note);
  }else if(!paired(p)||p.review){
   el.classList.add('flagged');
   meta.textContent=paired(p)?tr('待核对'):!p.a?tr('仅修图'):p.a.source?tr('仅原图'):tr('待配对');
   el.append(textNode('small',meta.textContent));
  }else{
   meta.textContent=p.kind==='visual'?similarity(p.score):({name:tr('名称配对'),manual:tr('手动配对'),order:tr('顺序配对')})[p.kind]||'';
  }
  desc.append(name,meta);
  const mark=textNode('span','','checkmark');mark.innerHTML=icon('check');
  el.append(photo,desc,mark);strip.append(el);
 });
 const add=btn(tr('添加图片'),()=>$('#files').click());add.className='thumb add';add.innerHTML=icon('plus')+'<span>'+tr('添加图片')+'</span>';strip.append(add);
 $('#prev').disabled=$('#next').disabled=pairs.length<2;
 show(n,reset);
}
function scrollActive(){
 const thumb=strip.children[index];if(!thumb||!strip.clientHeight)return;
 const rect=thumb.getBoundingClientRect(),view=strip.getBoundingClientRect();
 if(rect.left<view.left||rect.right>view.right)strip.scrollLeft+=rect.left-view.left+(rect.width-view.width)/2;
 if(rect.top<view.top||rect.bottom>view.bottom)strip.scrollTop+=rect.top-view.top+(rect.height-view.height)/2;
}
new ResizeObserver(scrollActive).observe(strip);
function moveSlider(n){
 ratio=clamp(n,0,100);
 stage.style.setProperty('--pos',ratio+'%');
 slider.setAttribute('aria-valuenow',Math.round(ratio));
}
function show(n,reset=true){
 index=(n+pairs.length)%pairs.length;
 const p=pairs[index],both=paired(p),flipped=both&&!!p.flip;
 const a=flipped?p.b:p.a,b=flipped?p.a:p.b;
 const id=++version;
 const title=$('#currentName');
 title.textContent=(p.a||p.b).name;title.title=title.textContent;
 $('#dimensions').textContent='';
 const state=$('#pairStatus');
 state.hidden=demo||(!both&&!isDual());
 state.classList.toggle('review',!!p.review||!both);
 state.textContent=!both?tr('未配对'):p.review?tr('待核对'):p.kind==='visual'?similarity(p.score,true):({name:tr('名称配对'),manual:tr('手动配对'),order:tr('顺序配对')})[p.kind]||'';
 state.title=p.review?tr('配对存在不确定性，点击核对'):tr('点击查看配对详情');
 if(demo)stage.style.setProperty('--crop',['44%','16%','26%','6%','13%','12%'][index]);
 stage.classList.toggle('demo',demo);$('#left').className='layer '+(flipped?'after':'before');$('#right').className='layer '+(flipped?'before':'after');
 stage.classList.toggle('parallel',side&&both);stage.classList.toggle('alone',!both);
 stage.classList.toggle('rightOnly',!a);
 $('#parallel').disabled=$('#swap').disabled=!both;
 $('#slide').setAttribute('aria-pressed',!side||!both);
 $('#parallel').setAttribute('aria-pressed',side&&both);
 slider.hidden=side||!both;
 $('#tagA').textContent=left.alt=flipped?tr('修图后'):tr('原图');
 $('#tagB').textContent=right.alt=flipped?tr('原图'):tr('修图后');
 for(const [tag,edited] of [[$('#tagA'),flipped],[$('#tagB'),!flipped]]){
  tag.classList.toggle('edited',edited);
  tag.insertAdjacentHTML('afterbegin',icon(edited?'sparkle':'photo'));
 }
 $('#tagA').hidden=!a;$('#tagB').hidden=!b;
 slider.setAttribute('aria-label',english?left.alt+' image visibility':left.alt+'显示比例');
 $('.caption.a').hidden=demo||!a;$('.caption.b').hidden=demo||!b;
 $('.caption.a').textContent=a?.name||'';$('.caption.b').textContent=b?.name||'';
 const notice=msg=>{$('#notice').textContent=msg;$('#notice').hidden=!msg};
 notice('');
 const load=async(img,file)=>{
  if(!file){img.removeAttribute('src');return true}
  img.title=file.path||file.name;
  let url=file.url;
  if(demo&&file.demoIndex!==undefined){
   try{url=await weddingPreview(file.demoIndex)}catch{return false}
   if(id!==version)return false;
  }
  img.src=url;
  return img.decode().then(()=>{
    if(id===version&&!demo)img.hidden=false;
    return true;
  },()=>false);
 };
 left.hidden=right.hidden=true;
 let slow=setTimeout(()=>{if(id===version)notice(tr('正在读取图片…'))},250);
 Promise.all([load(left,a),load(right,b)]).then(([okA,okB])=>{
  clearTimeout(slow);if(id!==version)return;
  if(demo){left.hidden=!okA;right.hidden=!okB}
  const sizes=[...new Set([a&&okA&&dimensions(left),b&&okB&&dimensions(right)].filter(Boolean))].join('  /  ');
  $('#dimensions').textContent=sizes;
  $('.details').title=sizes;
  if(!okA||!okB){
   const missing=[!okA&&a.name,!okB&&b?.name].filter(Boolean).join(english?', ':'、');
   notice(english?'Cannot display '+missing+'. Check the image format.':'无法显示'+missing+'，请检查图片格式');
  }
  else if(!both)notice(isDual()?(a?tr('未匹配到修图'):tr('未匹配到原图')):tr('等待配对 · 请再添加一张图片'));
  else if(!demo&&Math.abs(left.naturalWidth/left.naturalHeight-right.naturalWidth/right.naturalHeight)>.005)notice(tr('宽高比不同，已按原比例居中'));
  else notice('');
  zoom(scale);
 });
 $('#count').innerHTML='<b>'+(index+1)+'</b> / '+pairs.length;
 strip.querySelector('[aria-current]')?.removeAttribute('aria-current');
 const thumb=strip.children[index];thumb.setAttribute('aria-current','true');
 scrollActive();
 if(reset){moveSlider(50);zoom(1)}
}
function zoom(value,x=0,y=0){
 let z=clamp(value,1,10);
 const w=$('#left').clientWidth,h=stage.clientHeight;
 let maxX=w*(z-1)/2,maxY=h*(z-1)/2;
 if((!demo||side)&&(left.naturalWidth||right.naturalWidth)){
  maxX=maxY=0;
  for(const img of [left,right]){
   if(img.hidden||!img.naturalWidth)continue;
   const fit=Math.min(w/img.naturalWidth,h/img.naturalHeight);
   maxX=Math.max(maxX,(img.naturalWidth*fit*z-w)/2);
   maxY=Math.max(maxY,(img.naturalHeight*fit*z-h)/2);
  }
 }
 tx=clamp(x-(x-tx)*z/scale,-maxX,maxX);
 ty=clamp(y-(y-ty)*z/scale,-maxY,maxY);
 scale=z;
 const t=100*Math.log10(z);
 $('#scaleBar').value=t;
 $('#scaleBar').style.setProperty('--bar',t+'%');
 $('#scaleBar').setAttribute('aria-valuetext',Math.round(z*100)+'%');
 left.style.transform=right.style.transform='translate('+tx+'px,'+ty+'px) scale('+z+')';
 stage.classList.toggle('movable',z>1);
 $('#percent').textContent=Math.round(z*100)+'%';$('#minus').disabled=z<=1;$('#plus').disabled=z>=10;
}
new ResizeObserver(()=>zoom(scale)).observe(stage);
function atPointer(e,z){
 let r=stage.getBoundingClientRect(),w=$('#left').clientWidth;
 zoom(z,(e.clientX-r.left)%w-w/2,e.clientY-r.top-r.height/2)
}
let drag=null;
function pointer(e){
 if(!drag||drag.id!==e.pointerId)return;
 if(drag.pan){tx+=e.clientX-drag.x;ty+=e.clientY-drag.y;drag.x=e.clientX;drag.y=e.clientY;zoom(scale)}
 else moveSlider((e.clientX-stage.getBoundingClientRect().left)/stage.clientWidth*100)
}
stage.onpointerdown=e=>{
 if(e.detail>=2)return;
 if(e.button!==0||drag)return;
 let pan=scale>1&&!slider.contains(e.target);
 if(!pan&&slider.hidden)return;
 stage.setPointerCapture(e.pointerId);stage.classList.toggle('dragging',pan);
 drag={id:e.pointerId,pan,x:e.clientX,y:e.clientY};pointer(e);
};
stage.onpointermove=pointer;
stage.onlostpointercapture=()=>{drag=null;stage.classList.remove('dragging')};
stage.onwheel=e=>{e.preventDefault();atPointer(e,scale*Math.exp(-e.deltaY*.002))};
stage.ondblclick=e=>{if(e.target!==slider&&!slider.contains(e.target))atPointer(e,scale>1?1:2)};
slider.onkeydown=e=>{
 if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){
 e.preventDefault();e.stopPropagation();moveSlider(e.key==='Home'?0:e.key==='End'?100:ratio+(e.key==='ArrowLeft'?-1:1)*(e.shiftKey?10:2))}
};
$('#scaleBar').oninput=e=>zoom(10**(Number(e.target.value)/100));
$('#plus').onclick=()=>zoom(scale+.25);$('#minus').onclick=()=>zoom(scale-.25);
$('#fit').onclick=$('#percent').onclick=()=>zoom(1);
$('#slide').onclick=()=>{side=false;show(index)};
$('#parallel').onclick=()=>{side=true;show(index)};
$('#swap').onclick=()=>{pairs[index].flip=!pairs[index].flip;show(index,false)};
$('#prev').onclick=()=>show(index-1);$('#next').onclick=()=>show(index+1);
$('#help').onclick=()=>$('#guide').showModal();
$$('[data-close]').forEach(el=>el.onclick=()=>el.closest('dialog').close());
$$('dialog').forEach(el=>el.onclick=e=>{if(e.target===el&& !el.matches(':hover'))el.close()});
const app=$('.app');
function full(){
 const enter=app.classList.toggle('focus');
 if(enter){app.requestFullscreen?.().catch(()=>{})}
 else if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
}
document.onfullscreenchange=()=>{if(!document.fullscreenElement)app.classList.remove('focus')};
$('#expand').onclick=$('#exit').onclick=full;
document.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey||$('dialog[open]'))return;
 let key=e.key.toLowerCase();
 if(e.target.id==='scaleBar'&&key.startsWith('arrow'))return;
 if(key==='escape'&&app.classList.contains('focus')){full();return}
 let id={arrowleft:'prev',arrowright:'next',x:'swap',f:'expand','+':'plus','=':'plus','-':'minus','0':'fit','?':'help'}[key];
 if(id){e.preventDefault();if(id==='help'&&app.classList.contains('focus'))return;$('#'+id).click()}
});
const folderDialog=$('#folderDialog'),appendDialog=$('#appendDialog');
const imageEntry=({file})=>file&&!file.name.startsWith('.')&&(/^image\//i.test(file.type)||/\.(jpe?g|jpe|jfif|png|webp|gif|avif|heic|heif|bmp|tiff?|ico)$/i.test(file.name));
const inputEntries=inp=>[...inp.files].map(file=>({file,path:file.webkitRelativePath||file.name})).filter(imageEntry);
const entryKey=({file,path,source})=>JSON.stringify([source,path,file.size,file.lastModified]);
const makeItem=e=>({id:String(++serial),name:e.file.name,path:e.path,source:e.source,key:entryKey(e),url:URL.createObjectURL(e.file)});
const release=arr=>arr.forEach(item=>URL.revokeObjectURL(item.url));
const paired=p=>!!(p.a&&p.b);
const isDual=()=>!!(pairs[0]?.a||pairs[0]?.b)?.source;
let progressState;
function reportProgress(label,i,n){
 progressState=[label,i,n];
 const busy=$('#matchStatus');busy.hidden=false;
 busy.textContent=tr(label)+' · '+i+' / '+n;
}
function summary(arr){
 const reviews=arr.filter(p=>p.review).length;
 const count=arr.filter(paired).length;
 if(english)return [amount(count-reviews,'pair'),reviews?reviews+' to review':'',arr.length>count?(arr.length-count)+' unpaired':''].filter(Boolean).join(' · ');
 return ['已配对 '+(count-reviews)+' 组',reviews?'待核对 '+reviews+' 组':'',arr.length>count?'未配对 '+(arr.length-count)+' 张':''].filter(Boolean).join(' · ');
}
let selections,task,folderRun=0;
const picks={original:$('#pickOriginal'),edited:$('#pickEdited')};
const note=$('#folderNote');
function folderInfo(msg='',style=''){
 note.textContent=msg||(tr('仅在本地读取，包含子文件夹。')+(demo?'':tr('配对完成后会替换当前列表。')));
 note.className=style;
}
function renderFolders(){
 for(const [source,button] of Object.entries(picks)){
  const files=selections[source],name=files[0]?.path.split('/')[0];
  const side=source==='original'?tr('左侧'):tr('右侧');
  button.classList.toggle('selected',!!files.length);
  button.querySelector('span').textContent=name||tr('点击选择或拖入');
  button.querySelector('small').textContent=files.length?side+' · '+(english?amount(files.length,'photo')+' · Change':files.length+' 张 · 重新选择'):side;
  button.title=name||button.querySelector('strong').textContent;
  button.disabled=!!task;
 }
 $('#singleFolder').disabled=!!task;
 $('#startPair').disabled=!!task||!selections.original.length||!selections.edited.length;
 $('#startPair').textContent=task?tr('配对中…'):tr('开始配对');
}
function setFolder(source,files){
 if(task||!folderDialog.open)return;
 selections[source]=files.filter(imageEntry).map(e=>({...e,source}));
 renderFolders();
 if(!selections[source].length)return folderInfo(tr('这个文件夹里没有可用图片，请重新选择。'),'warn');
 folderInfo();
 if(!$('#startPair').disabled){
  const a=selections.original,b=selections.edited;
  const keys=new Set(a.map(({file,path})=>entryKey({file,path})));
  if(a.length===b.length&&b.every(({file,path})=>keys.has(entryKey({file,path})))){
   folderInfo(tr('两边的文件信息相同，请检查是否选了同一个文件夹。'),'warn');
  }
 }
}
$('#folder').onclick=()=>{
 if($('#manage').disabled)return;
 selections={original:[],edited:[]};task=null;folderRun++;
 renderFolders();folderInfo();folderDialog.showModal();
};
folderDialog.addEventListener('close',()=>{
 task?.abort();task=null;folderRun++;selections=null;
});
for(const [source,card] of Object.entries(picks)){
 const input=$('#'+source+'Dir');
 card.onclick=()=>input.click();
 input.onchange=()=>{setFolder(source,inputEntries(input));input.value=''};
 card.ondragover=e=>{e.preventDefault();if(!task)card.classList.add('over')};
 card.ondragleave=()=>card.classList.remove('over');
 card.ondrop=async e=>{
  e.preventDefault();e.stopPropagation();card.classList.remove('over');
  if(task)return;
  const entries=[...e.dataTransfer.items].map(i=>i.webkitGetAsEntry?.()).filter(Boolean);
  if(entries.length!==1||!entries[0].isDirectory)return folderInfo(tr('请拖入一个文件夹，或点击选择。'),'warn');
  const run=folderRun,acc=[];
  task=new AbortController();renderFolders();folderInfo(tr('正在读取文件夹…'),'busy');
  try{
   await readEntry(entries[0],acc,task.signal);
   if(run===folderRun){task=null;setFolder(source,acc)}
  }catch{
   if(run===folderRun){task=null;renderFolders();folderInfo(tr('文件夹读取失败，请重新选择。'),'warn')}
  }
 };
}
$('#startPair').onclick=async()=>{
 if(task||$('#startPair').disabled)return;
 const run=folderRun;
 task=new AbortController();
 const signal=task.signal;
 renderFolders();
 const files=[...selections.original,...selections.edited].map(makeItem);
 const progress=(label,i,n)=>{if(run===folderRun)folderInfo(tr(label)+' · '+i+' / '+n,'busy')};
 progress('读取图片',0,files.length);
 let groups;
 try{
  groups=await visualPairs(files,progress,signal);
  if(signal.aborted||run!==folderRun||!folderDialog.open){release(files);return}
 }catch(err){
  release(files);
  if(run===folderRun){task=null;renderFolders();folderInfo(tr('配对未完成，请检查文件夹后重试。'),'warn')}
  return;
 }
 const failures=files.filter(photo=>!cache.get(photo)).length;
 if(!demo)release(itemsOf(pairs));
 pairs=groups;mode='auto';demo=false;
 task=null;folderDialog.close();setList(0);
 toast(summary(pairs)+(failures?(english?' · '+failures+' unreadable':' · 无法读取 '+failures+' 张'):''));
};
$('#singleFolder').onclick=()=>{folderDialog.close();$('#directory').click()};
function askSource(n){
 return new Promise(resolve=>{
  $('#appendInfo').textContent=english?'Choose a side for '+amount(n,'new photo')+'.':'本次导入 '+n+' 张图片。请选择它们属于哪一侧。';
  appendDialog.returnValue='';
  appendDialog.addEventListener('close',()=>resolve(appendDialog.returnValue),{once:true});
  appendDialog.showModal();
 });
}
$('#appendOriginal').onclick=()=>appendDialog.close('original');
$('#appendEdited').onclick=()=>appendDialog.close('edited');
$('#mixedImport').onclick=()=>appendDialog.close('mixed');
let imports=Promise.resolve();
function ingest(entries){
 imports=imports.then(()=>addEntries(entries.filter(imageEntry))).catch(()=>toast(tr('导入失败，请重新选择图片')));
 return imports;
}
async function addEntries(entries){
 if($('dialog[open]'))return;
 if(!entries.length)return toast(tr('没有找到可读取的图片'));
 const source=isDual()?await askSource(entries.length):'mixed';
 if(!source)return;
 const replace=isDual()&&source==='mixed';
 const all=demo||replace?[]:itemsOf(pairs);
 const known=new Set(all.map(i=>i.key)),fresh=[];
 for(const entry of entries){
  const e={...entry,source:source==='mixed'?undefined:source};
  const key=entryKey(e);
  if(known.has(key))continue;
  known.add(key);fresh.push(makeItem(e));
 }
 if(!fresh.length)return toast(tr('已跳过重复图片'));
 const busy=$('#matchStatus'),nextMode=replace?'auto':mode;
 const report=reportProgress;
 $('#folder').disabled=$('#manage').disabled=true;
 if(nextMode==='auto'||nextMode==='manual')report('读取图片',0,fresh.length);
 let groups;
 try{
  if(nextMode==='manual'){
   const keep=pairs.filter(p=>paired(p)&&!p.review),spare=itemsOf(pairs.filter(p=>!paired(p)||p.review));
   groups=keep.concat(await visualPairs([...spare,...fresh],report));
  }else{
   const flips=new Set(!all.length?[]:pairs.filter(p=>paired(p)&&p.flip).map(p=>p.a.id+'-'+p.b.id));
   groups=nextMode==='auto'?await visualPairs([...all,...fresh],report):matchPhotos([...all,...fresh],nextMode);
   for(const p of groups)if(paired(p))p.flip=flips.has(p.a.id+'-'+p.b.id);
  }
 }catch(err){release(fresh);throw err}
 finally{busy.hidden=true;$('#folder').disabled=$('#manage').disabled=false}
 if(replace)release(itemsOf(pairs));
 pairs=groups;mode=nextMode;demo=false;
 const start=all.length?pairs.findIndex(p=>p.a===fresh[0]||p.b===fresh[0]):0;
 setList(Math.max(0,start));toast((english?amount(fresh.length,'photo')+' added':'新增 '+fresh.length+' 张')+' · '+summary(pairs));
}
$('#add').onclick=()=>$('#files').click();
$$('#files,#directory').forEach(inp=>inp.onchange=()=>{
 if(inp.files.length)ingest(inputEntries(inp));
 inp.value='';
});
async function readEntry(entry,acc,signal){
 if(signal?.aborted)return;
 if(!entry||entry.name.startsWith('.'))return;
 if(entry.isFile){
  let file=await new Promise((resolve,reject)=>entry.file(resolve,reject));acc.push({file,path:entry.fullPath.replace(/^\//,'')});
 }else if(entry.isDirectory){
  let reader=entry.createReader();
  while(true){
   let batch=await new Promise((resolve,reject)=>reader.readEntries(resolve,reject));
   if(!batch.length)break;
   for(const child of batch)await readEntry(child,acc,signal);
  }
 }
}
let depth=0;
window.ondragenter=e=>{e.preventDefault();if(e.dataTransfer.types.includes('Files')&&!$('dialog[open]')){depth++;$('#drop').hidden=false}};
window.ondragleave=()=>{if(--depth<=0){depth=0;$('#drop').hidden=true}};
window.ondragover=e=>e.preventDefault();
window.ondrop=async e=>{
 e.preventDefault();depth=0;$('#drop').hidden=true;
 if($('dialog[open]'))return;
 const entries=[...e.dataTransfer.items].map(i=>i.webkitGetAsEntry?.()).filter(Boolean),acc=[];
 if(!entries.length)return ingest([...e.dataTransfer.files].map(file=>({file,path:file.name})));
 try{for(let entry of entries)await readEntry(entry,acc);if(!$('dialog[open]'))ingest(acc);else toast(tr('请关闭窗口后重新拖入'))}
 catch{toast(tr('读取失败，请使用导入按钮选择图片或文件夹'))}
};
let draft,kind,choice,matchRun=0;
$('#pairStatus').onclick=()=>{
 if($('#manage').disabled)return;
 $('#manage').click();
 $('#rows').children[index]?.scrollIntoView({block:'center'});
};
$('#manage').onclick=()=>{
 draft=pairs.map(p=>({...p}));kind=mode;choice=null;
 manager.showModal();renderRows();$('#rows').scrollTop=0;
};
function choose(i,slot,el){
 if(!choice){
  if(!draft[i][slot])return;
  choice={i,slot,el};el.setAttribute('aria-pressed',true);
  $('#tip').textContent=isDual()?tr('选择同列的图片或空位来交换，也可选择另一列的单张图片组成一对。'):tr('再选另一个位置完成交换，重复点击取消。');return
 }
 const other=choice;
 if(other.el!==el){
  let from=draft[other.i],to=draft[i];
  if(isDual()&&slot!==other.slot){
   if(from===to||!to[slot]||paired(from)||paired(to)){
    $('#tip').textContent=tr('原图和修图不能互换来源。请点击同列的图片或空位，或再次点击取消。');
    return;
   }
   from[slot]=to[slot];to[slot]=null;
  }else{
   [from[other.slot],to[slot]]=[to[slot],from[other.slot]];
  }
  for(const p of [from,to]){
   if(!isDual()&&!p.a)[p.a,p.b]=[p.b,p.a];
   p.kind=paired(p)?'manual':'single';p.flip=false;p.review=false;delete p.score;
  }
  draft=draft.filter(p=>p.a||p.b);kind='manual'
 }
 choice=null;renderRows();
}
function renderRows(){
 const rows=$('#rows'),scroll=rows.scrollTop;
 rows.replaceChildren();
 for(let id of ['auto','name','order','manual'])$('#'+id).setAttribute('aria-pressed',kind===id);
 $('#tip').textContent=!draft.length?tr('保存后将移除所有图片并恢复示例。'):({auto:tr('按画面相似度配对。百分比表示画面相似程度，黄色标记的分组请核对。'),name:tr('优先使用文件名与目录标记，其余按顺序配对。'),order:tr('按文件名自然排序，每两张组成一对。'),manual:tr('保留已确认的分组，新导入的图片会与待核对的图片按内容配对。')})[kind]+tr('点击任意两张图片可交换位置。');
 $('#name').hidden=$('#order').hidden=isDual();
 if(isDual()&&draft.length)$('#tip').textContent=tr('左列来自原图文件夹，右列来自修图文件夹。点击同列图片可交换位置，也可选择两张落单的原图和修图配成一组。');
 $('#how').textContent=summary(draft);
 draft.forEach((p,i)=>{
  let line=document.createElement('div');line.className='row';
  let number=document.createElement('span');number.textContent=i+1;
  let hint=document.createElement('small');hint.textContent={name:tr('名称'),order:tr('顺序'),manual:tr('手动'),single:tr('落单')}[p.kind];
  if(p.kind==='visual'){
   hint.textContent=Math.round(p.score*100)+'%';hint.className='visual';hint.title=tr('画面相似度');
  }
  if(p.review||p.kind==='single'){
   hint.className='check';
   if(p.review){hint.append(document.createElement('br'),tr('待核对'));hint.title=tr('相似度偏低、存在相近候选，或未按画面配对')}
  }
  number.append(hint);
  if(p.review){
   const confirm=btn(tr('确认这两张是一组'),()=>{
    p.kind='manual';p.review=false;delete p.score;
    kind='manual';choice=null;renderRows();
   });
   confirm.className='confirmPair';confirm.textContent=tr('确认');
   number.append(confirm);
  }
  if(isDual()&&paired(p)){
   const detach=btn(tr('拆开这一组'),()=>{
    draft.splice(i,1,{a:p.a,b:null,kind:'single'},{a:null,b:p.b,kind:'single'});
    kind='manual';choice=null;renderRows();
   });
   detach.className='detach';detach.textContent=tr('拆开');number.append(detach);
  }
  line.append(number);
  for(let slot of ['a','b']){
   let f=p[slot],el=btn(f?.path||tr('空位'),()=>choose(i,slot,el));el.className='piece';
   if(f)el.append(image(f.url));else el.classList.add('empty');
   let name=document.createElement('span');name.textContent=f?.path||tr('待配对');el.append(name);
   line.append(el)
  }
  let del=btn(tr('移除此组'),()=>{draft.splice(i,1);choice=null;renderRows()});
  del.innerHTML=icon('trash');line.append(del);rows.append(line);
 });
 rows.scrollTop=scroll;
}
for(let id of ['auto','name','order','manual'])$('#'+id).onclick=async()=>{
 if(isDual()&&(id==='name'||id==='order'))return;
 if(id==='auto'){
  const old=draft,run=++matchRun;
  manager.setAttribute('aria-busy','true');
  const controls=[...manager.querySelectorAll('button:not([data-close])')];
  controls.forEach(b=>b.disabled=true);
  try{
   const groups=await visualPairs(itemsOf(old),(msg,i,n)=>{if(draft===old)$('#tip').textContent=tr(msg)+' · '+i+' / '+n});
   if(draft!==old||!manager.open)return;
   draft=groups;
  }catch{
   if(draft===old)$('#tip').textContent=tr('读取失败，已保留原配对。');
   return;
  }finally{
   if(run===matchRun){manager.removeAttribute('aria-busy');controls.forEach(b=>b.disabled=false)}
  }
 }else if(id!=='manual')draft=matchPhotos(itemsOf(draft),id);
 kind=id;choice=null;renderRows();
};
$('#clear').onclick=()=>{choice=null;draft=[];renderRows()};
$('#save').onclick=()=>{
 const selected=pairs[index].a||pairs[index].b,keep=new Set(itemsOf(draft));
 for(let item of itemsOf(pairs))if(!keep.has(item))URL.revokeObjectURL(item.url);
 manager.close();
 if(!draft.length)return examples();
 pairs=draft;mode=kind;
 setList(Math.max(0,pairs.findIndex(p=>p.a===selected||p.b===selected)));
};
manager.onclose=()=>{matchRun++;manager.removeAttribute('aria-busy');manager.querySelectorAll('button').forEach(b=>b.disabled=false);$('#rows').replaceChildren();choice=null;draft=null};
examples();
