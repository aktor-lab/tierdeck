const $=s=>document.querySelector(s), list=$('#list'), dlg=$('#dialog');
const icons={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 undo:'M9 5 3 11l6 6M4 11h10q7 0 7 8',
 reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 table:'M3 4h18v16H3zM3 10h18M3 15h18M10 10v10',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 plus:'M12 4v16M4 12h16', filter:'M3 7h3m4 0h11m-18 10h11m4 0h3M10 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM18 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 image:'M3 3h18v18H3zM3 17l5-5 5 5 3-3 5 5M17 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 memory:'M2 5h20v12H2zM5 17v2m4-2v2m6-2v2m4-2v2M6 9v4m4-4v4m4-4v4m4-4v4',
 speed:'M3 18a10 10 0 1 1 18 0M12 15l5-6M6 12l1 1M11 8v1',
 close:'M5 5l14 14M19 5 5 19',check:'M4 12l5 5L20 6',
 sort:'M8 9l4-4 4 4M8 15l4 4 4-4',up:'M7 14l5-5 5 5',down:'M7 10l5 5 5-5'
};
const icon=k=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el=>el.insertAdjacentHTML('afterbegin',icon(el.dataset.icon)));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors={S:'#ff898e',A:'#ffb67d',B:'#ffdc81',C:'#92deb8',D:'#90bbf8'},tiers=Object.keys(colors);
const legends={
 speed:['Top single-user throughput','Very fast with a tuned engine','Strong interactive speed','Workable with compromises','More offload or a slower backend'],
 buy:['First choices for this model','Good alternatives for a specific budget or setup','Worth considering with a specific need','Try if already owned or discounted','Hard to justify for this model alone']
};
const key='tierdeck-qwen4-v3',historyStack=[];
let devices=structuredClone(seed),images=true,view='board',filters={},sort='tier',dir=1,timeout,shown,mode='buy',host=0;
try{
 const saved=JSON.parse(localStorage.getItem(key)),prior=JSON.parse(localStorage.getItem('tierdeck-qwen4-v2')),legacy=JSON.parse(localStorage.getItem('tierdeck-qwen4-v1'));
 if(saved?.devices){
  const previousBuy=[10,14,34,33,32,31,5,12,37,20,6,36,1,15,18,8,17,23,22,19,11,24,25,3,7,21,35,28,26,27,29,13,16,30,9,4,2,0];
  const untouched=!saved.priceRevision&&saved.devices.every(old=>{
   const d=seed.find(v=>v.id===old.id);
   return d&&old.buy===(d.id==='h15'?'B':d.id==='h35'?'C':d.buy)&&old.buyOrder===previousBuy.indexOf(+old.id.slice(1))
  });
  devices=saved.devices.map(old=>{
   const d=seed.find(v=>v.id===old.id);
   if(!d||old.custom)return old;
   return {...d,note:old.note||'',speed:old.speed,speedOrder:old.speedOrder,
    buy:untouched?d.buy:old.buy,buyOrder:untouched?d.buyOrder:old.buyOrder,
    price:old.override?old.price:d.price,override:!!old.override}
  });
  images=saved.images;mode=saved.mode||'buy';host=saved.host||0}
 else if(prior?.devices){
  images=prior.images;mode=prior.mode||'buy';host=prior.host||0;
  for(const old of prior.devices){
   if(old.custom){devices.push(old);continue}
   const d=devices.find(x=>x.id===old.id);if(!d)continue;
   d.note=old.note||'';
   if(old.override){d.price=old.price;d.override=true}
   for(const axis of ['buy','speed']){
    const idx=+old.id.slice(1),was='SABCD'[oldOrders[axis].findIndex(row=>row.includes(idx))];
    if(old[axis]!==was){d[axis]=old[axis];d[axis+'Order']=old[axis+'Order']}
   }
  }
  for(const axis of ['buy','speed'])for(const row of oldOrders[axis]){
   const priorRow=prior.devices.filter(d=>row.includes(+d.id.slice(1))&&!d.custom).sort((a,b)=>a[axis+'Order']-b[axis+'Order']);
   const sameTier=priorRow.every(d=>d[axis]===priorRow[0][axis]);
   if(sameTier&&priorRow.some((d,i)=>d.id!=='h'+row[i]))priorRow.forEach((v,i)=>{const d=devices.find(e=>e.id===v.id);d[axis+'Order']=i;d[axis]=v[axis]})
  }
 }
 else if(legacy?.devices){
  images=legacy.images;
  const edited=legacy.devices.some((d,i)=>d.custom||d.note||seed[i]?.id!==d.id||d.tier!==seed[i]?.tier);
  if(edited)legacy.devices.forEach((v,i)=>{
   let d=devices.find(el=>el.id===v.id);
   if(!d&&v.custom){d={...v,buy:v.tier,buyOrder:devices.length,system:v.type!=='VRAM'};devices.push(d)}
   if(d){d.note=v.note;d.speed=v.tier;d.speedOrder=i}
  });
 }
}catch{}
function arrange(){devices.sort((a,b)=>a[mode+'Order']-b[mode+'Order']);devices.forEach(d=>d.tier=d[mode])}
arrange();
const defaultTitle='Qwen4-35B-A3B',sheetsKey='tierdeck-sheets-v1';
let sheets={active:'base',names:{base:defaultTitle},boards:{}};
try{
 const stored=JSON.parse(localStorage.getItem(sheetsKey));
 if(stored?.names?.base&&stored.names[stored.active])sheets=stored
}catch{}
const sheetName=()=>sheets.names[sheets.active],manual=()=>sheets.active!=='base';
const snapshot=()=>({devices,mode,host,images});
let primary=snapshot();
function loadSheet(id){
 const data=id==='base'?primary:sheets.boards[id];
 if(!data)return;
 sheets.active=id;({devices,mode,host,images}=data);
 historyStack.length=0;sort='tier';dir=1;view='board';filters={};$('#query').value='';arrange()
}
if(manual())loadSheet(sheets.active);
function sheetMenu(){
 modal('Your sheets','<p>Saved in this browser. Each sheet keeps its own rankings, notes and prices.</p><div class="sheetList">'+Object.entries(sheets.names).map(([id,name])=>'<button data-sheet="'+esc(id)+'" aria-pressed="'+(sheets.active===id)+'">'+esc(name)+(id===sheets.active?icon('check'):'')+'</button>').join('')+'</div>'+
 '<form id="renameForm"><label class="field">Current sheet name<input id="sheetTitle" required maxlength="60" value="'+esc(sheetName())+'"></label><div class="actions">'+(manual()?'<button type="button" class="danger" id="deleteSheet">Delete</button>':'')+'<button type="submit" id="renameSheet">Rename</button></div></form>'+
 '<button class="accent option" id="newSheet">'+icon('plus')+'New sheet for another model</button>');
 dlg.querySelectorAll('[data-sheet]').forEach(b=>b.onclick=()=>{loadSheet(b.dataset.sheet);dlg.close();persist();render()});
 $('#renameForm').onsubmit=e=>{
  e.preventDefault();const title=$('#sheetTitle').value.trim();if(!title)return;
  sheets.names[sheets.active]=title;dlg.close();persist();render()
 };
 if(manual())$('#deleteSheet').onclick=()=>{
  modal('Delete this sheet?','<p>Remove '+esc(sheetName())+' and its edits from this browser.</p><div class="actions"><button id="back">Cancel</button><button class="danger" id="removeSheet">Delete sheet</button></div>');
  $('#back').onclick=sheetMenu;$('#removeSheet').onclick=()=>{delete sheets.names[sheets.active];delete sheets.boards[sheets.active];loadSheet('base');dlg.close();persist();render()}
 };
 $('#newSheet').onclick=()=>{
  modal('New model sheet','<form id="createForm"><label class="field">Model or sheet name<input id="newName" required maxlength="60" placeholder="Enter a model name"></label><p>Start from this hardware list and your current order. Qwen-specific tests, fit labels and notes stay on the original sheet. Rank the hardware for your model.</p><div class="actions"><button type="button" id="back">Back</button><button class="accent">Create sheet</button></div></form>');
  $('#back').onclick=sheetMenu;
  $('#createForm').onsubmit=e=>{
   e.preventDefault();const title=$('#newName').value.trim();if(!title)return;
   const id='s'+Date.now(),copy=structuredClone(snapshot());
   for(const d of copy.devices){d.note='';for(const k of ['rate','test','link','category','why','reason'])delete d[k]}
   sheets.names[id]=title;sheets.boards[id]=copy;loadSheet(id);dlg.close();persist();render();toast('New ranking ready')
  }
 }
}
$('#sheets').onclick=sheetMenu;
function persist(){
 try{
  if(manual())sheets.boards[sheets.active]=snapshot();
  else{primary=snapshot();localStorage.setItem(key,JSON.stringify({priceRevision:4,...primary}))}
  localStorage.setItem(sheetsKey,JSON.stringify(sheets));$('#save').innerHTML=icon('check')+'Saved in this browser'}
 catch{$('#save').textContent='Browser storage unavailable. Export to keep changes.'}
}
function toast(s){clearTimeout(timeout);$('#toast').textContent=s;timeout=setTimeout(()=>$('#toast').textContent='',2500)}
function change(fn,message){
 historyStack.push(structuredClone({devices,mode,host}));if(historyStack.length>60)historyStack.shift();
 fn();devices.forEach((d,i)=>{d[mode]=d.tier;d[mode+'Order']=i});persist();render();toast(message)
}
const full=d=>[d.vendor,d.name,d.variant].filter(Boolean).join(' · ');
const per=d=>d.id==='h6'?' each':'';
const evidence=d=>manual()?'Personal':d.rate?'Measured':d.custom?'Custom':'Estimated';
const mark=d=>manual()?'':'<i class="mark '+(d.rate?'marked':'')+'" title="'+evidence(d)+'" aria-label="'+evidence(d)+'"></i>';
const num=n=>n.toLocaleString('en-US',{maximumFractionDigits:2});
const money=n=>n?'€'+num(n):'Set price';
const total=d=>d.price?d.price+(d.system?0:host):0;
const rateNum=d=>parseFloat(d.rate)||0;
const ratio=(d,cost=total(d))=>!cost||!rateNum(d)?'—':(rateNum(d)*1000/cost).toFixed(1)+(d.id==='h10'?'–'+(125000/cost).toFixed(1):'');
const scope=d=>d.system?'System':d.id==='h6'?'GPU pair':'GPU';
const costKind=d=>(d.override?'Your price':d.market||'Custom')+' '+(host&&!d.system?'build':(d.system?'system':scope(d)));
const src=d=>photos[d.file]||'photos/'+d.file;
const bounds={"pro6000.jpg": [1.10747, 2.31561, 0.49889, 0.50926], "5090.jpg": [1.0, 2.09407, 0.5, 0.5], "pro5000.jpg": [1.28205, 2.84553, 0.5, 0.5], "pro4500.jpg": [1.11024, 2.46503, 0.5, 0.50071], "6000ada.png": [1.1713, 2.57235, 0.49188, 0.5125], "4090.jpg": [1.02128, 2.1307, 0.49942, 0.49262], "3090.png": [1.2542, 2.69231, 0.50045, 0.49911], "studio.jpg": [2.25564, 4.61538, 0.5, 0.50159], "a6000.jpg": [1.2952, 2.87081, 0.50021, 0.49938], "5080.jpg": [1.01971, 2.13675, 0.49567, 0.50068], "spark.jpg": [1.11888, 3.2, 0.5, 0.52292], "7900xtx.webp": [1.12404, 2.38695, 0.49854, 0.54774], "5070ti.jpg": [1.13893, 2.61462, 0.5, 0.52033], "5060ti.jpg": [1.18299, 2.25352, 0.50078, 0.50208], "halo.jpg": [1.11524, 3.86266, 0.50278, 0.5], "4080super.jpg": [1.00799, 2.09594, 0.5022, 0.50274], "7900xt.jpg": [1.26783, 2.76339, 0.49625, 0.51611], "mini.jpg": [1.54341, 3.85542, 0.5, 0.50069], "4070tis.jpg": [1.11024, 2.61111, 0.5, 0.49929], "9070xt.webp": [1.07632, 2.39161, 0.50037, 0.49708], "4060ti.jpg": [1.21065, 1.86916, 0.5, 0.4995], "a770.jpg": [1.10375, 2.44499, 0.491, 0.4665], "5070.jpg": [1.02775, 2.07469, 0.5015, 0.503], "4070s.png": [1.23314, 2.45524, 0.50026, 0.43981], "3060.jpg": [1.17509, 2.10526, 0.5005, 0.50062], "r9700.jpg": [1.08992, 2.43902, 0.48375, 0.56], "b70.jpg": [1.04869, 2.28756, 0.51982, 0.36757], "b60.webp": [1.00946, 2.26148, 0.5, 0.5], "gx10.jpg": [1.90476, 5.38117, 0.5, 0.50079], "evox2.jpg": [1.03114, 0.8722, 0.50056, 0.50477], "b65.webp": [1.00946, 2.26148, 0.5, 0.5]};
function framing(d){
 const [x,y,a,b]=bounds[d.file];
 return 'width:min('+((d.system?73:86)*x)+'cqw,'+80*y+'cqh);transform:translate(-'+(a*100)+'%,-'+(b*100)+'%)'
}
const art=d=>d.file?'<span class="art"><img alt="" draggable="false" style="'+framing(d)+'" src="'+src(d)+'"></span>':'';
const priceBadge=d=>'<span class="price"><strong>'+money(total(d))+'</strong><span>'+esc(d.override||host?costKind(d):d.market==='Used'?(samples(d)?'Used · '+samples(d).length+' ads':'Used · 1 ad'):d.market==='Preorder'?'Preorder':costKind(d))+'</span></span>';
const metrics=d=>'<span class="metrics"><span>'+icon('memory')+num(d.gb)+' GB '+d.type+per(d)+'</span><span>'+icon('speed')+num(d.bw)+' GB/s'+per(d)+'</span></span>';
const meta=d=>esc(d.vendor)+(d.variant?' · '+esc(d.variant):'');
const pill=t=>'<span class="pill" style="--t:'+colors[t]+'">'+t+'</span>';
const fitLabels={room:'Q4 headroom',tight:'Tight fit',cpu:'CPU offload'};
function fit(d){
 if(d.id==='h6')return 'room';
 if(d.type!=='VRAM')return d.gb>=48?'room':'tight';
 return d.gb>=32?'room':d.gb>=24?'tight':'cpu'
}
function fitNote(d){
 if(d.id==='h6')return 'Split the model across both cards in a supported engine. Each card has its own memory bus and cache. No automatic 48 GB pool.';
 if(d.type!=='VRAM')return fit(d)==='room'?'A shared pool with room for a typical Q4 session. Reserve memory for the OS, applications and cache.':'The OS also uses this memory. Choose a smaller build or a short context and watch for swapping.';
 if(d.gb>=48)return 'Enough capacity for the reference 4-bit files and a moderate cache. The engine may still keep the sparse table on the host.';
 if(d.gb>=32)return 'Usually room for the experts and cache if the sparse lookup table stays on the host. A full 35 GB file exceeds 32 GB.';
 if(d.gb>=24)return 'Tight at Q4. A compact build can keep experts on the GPU with the lookup table on the host. Longer context or a drafter may push experts to RAM.';
 return 'Plan for CPU expert offload at ordinary Q4. System RAM, CPU speed and the interconnect can limit performance even with fast VRAM.'
}
const fitTitle=d=>manual()?'':d.id==='h6'?'Split across GPUs':fitLabels[fit(d)];
const stamp=d=>manual()?'':'<span class="fit '+fit(d)+'" title="'+esc(fitNote(d))+'">'+fitTitle(d)+'</span>';
const bandwidthValue=d=>total(d)&&d.id!=='h6'?Math.round(1000*d.bw/total(d)):0;
function fitControls(){
 const pool=devices.filter(d=>(view!=='compare'||d.rate)&&matches(d,true));
 $('#fitOptions').innerHTML=Object.entries({all:'All',...fitLabels}).map(([k,v])=>'<button class="'+k+'" data-fit="'+k+'" aria-pressed="'+((filters.fit||'all')===k)+'">'+v+' <small>'+pool.filter(d=>k==='all'||fit(d)===k).length+'</small></button>').join('');
}
$('#fitOptions').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 filters.fit=b.dataset.fit==='all'||filters.fit===b.dataset.fit?'':b.dataset.fit;render()
};
const fitGuide=()=>'<h3>What fits at 4-bit?</h3><p>Assume one user, roughly 8K context and a conventional 4-bit build. These labels are planning estimates. A linked test may use a different recipe.</p><p>The '+link('https://huggingface.co/unsloth/Qwen4-35B-A3B-GGUF/tree/main/UD-Q4_K_M','Unsloth UD-Q4_K_M')+' files total about 35 GB. In a '+link('https://radeon-arena.com/blog/model-qwen4-35b-a3b/','single R9700 test')+', llama.cpp left a 10.7 GiB lookup table in host memory. About 22 GiB of weights went to the GPU before cache and buffers. Keeping this sparse table on the host is different from running expert layers on the CPU.</p>'+
 '<h3 class="room">Q4 headroom</h3><p>32 GB or more of VRAM with the table on the host, a supported two-card split, or at least 48 GB of unified memory. 32 GB does not hold the entire reference file.</p><h3 class="tight">Tight fit</h3><p>24 GB cards can work with a compact build and modest cache. Unified memory below 48 GB also has to accommodate the OS.</p><h3 class="cpu">CPU offload</h3><p>Below 24 GB of VRAM, plan for expert layers to run on the CPU. Special formats can reduce the footprint. A 16 GB result from a tuned hybrid engine is a poor guide to a standard GPU-only setup.</p><h3>Why bandwidth matters</h3><p>About 3B parameters are active per token. Moving their weights can limit generation. Bars show theoretical GB/s against 1,792 GB/s per device. Shared memory, CPU offload, kernel efficiency and speculative decoding change actual speed. In Table, sort by GB/s per €1,000 to compare bandwidth within a fit group. The two-card setup has no single combined bus.</p>';
$('#fitInfo').onclick=()=>modal('Memory fit and bandwidth',fitGuide());
const retailNote=d=>d.custom?'':retailNotes[+d.id.slice(1)];
const samples=d=>d.custom?null:priceSamples[d.id==='h6'?10:+d.id.slice(1)];
function priceInfo(d){
 const offers=samples(d),pair=d.id==='h6',base=money(quotes[+d.id.slice(1)][0]);
 const label=offers&&!retailNote(d)?(pair?'2 × single GPU median':'Used median')+' · '+base:link(d.listing,d.market+' reference · '+base);
 const heading='<p class="refline">'+label+' <button id="useRef" class="plain">Use reference</button></p>'+(retailNote(d)?'<small class="seller">'+esc(retailNote(d))+'</small>':d.market==='Used'&&!offers?'<small>Single private listing · unverified</small>':'');
 if(!offers)return heading;
 const spread=money(offers[0][0])+'–'+money(offers.at(-1)[0]);
 return heading+'<details class="offers"><summary>'+offers.length+(pair?' single GPU':'')+' private ads · '+spread+'</summary>'+
 '<small>Unverified asking prices, excluding shipping. Check the seller and condition.'+(pair?' Each button applies twice the listed price.':'')+'</small>'+
 offers.map(([p,date,url])=>'<div>'+link(url,money(p)+' · '+date+' ↗')+'<button type="button" class="plain" data-offer="'+(pair?p*2:p)+'">'+(pair?'Use pair':'Use price')+'</button></div>').join('')+'</details>'
}
function quoteInfo(d){
 return (d.listed?'<small>Listed '+esc(d.listed)+' · German asking price</small>':'')+(d.alternative?'<p>'+link(d.alternative[1],esc(d.alternative[2]||'Retail comparison')+' · '+money(d.alternative[0]))+' <button id="altPrice" class="plain">Use price</button></p>':'');
}
$('#explainQ4').onclick=$('#fitInfo').onclick;
function card(d){
 return '<button draggable="true" class="card" data-id="'+d.id+'" title="'+esc(full(d))+' — '+evidence(d)+'. Select for details or to move."><span class="meta"><span>'+meta(d)+'</span>'+mark(d)+'</span><span class="name">'+esc(d.name)+'</span>'+art(d)+metrics(d)+'<span class="bwbar"><i style="width:'+Math.min(100,d.bw/17.92)+'%"></i></span>'+stamp(d)+priceBadge(d)+'</button>'
}
function matches(d,skipFit=false){
 if(!skipFit&&filters.fit&&fit(d)!==filters.fit)return false;
 const hay=[full(d),fitTitle(d),d.spec==='gx'?'DGX Spark OEM NVIDIA':d.spec==='r9700'?'Radeon AI Pro R9700':d.spec==='halo'?'GMKtec':'',d.gb+' GB',d.bw+' GB/s',d.type,d.type==='Unified'?'UMA shared unified memory':'',d.vendor==='Apple'?(d.spec==='mini'?'mac mini':'mac studio'):'',d.vendor==='NVIDIA'&&/^RTX [345]\d{3}/.test(d.name)?'GeForce':'',d.spec==='halo'?'Strix Halo':'',scope(d),costKind(d),d.note].join(' ').toLowerCase().replace(/[^a-z0-9\u0080-\uffff]/g,'');
 return $('#query').value.toLowerCase().trim().split(/\s+/).every(w=>hay.includes(w.replace(/[^a-z0-9\u0080-\uffff]/g,'')))&&(!filters.cap||(total(d)&&total(d)<=+filters.cap))&&(!filters.kind||filters.kind===(d.system?'Full system':'Graphics card'))&&(!filters.vendor||d.vendor===filters.vendor)&&(!filters.type||d.type===filters.type)&&(!filters.gb||d.gb>=+filters.gb)&&(!filters.proof||evidence(d)===filters.proof)
}
function render(){
 const labels=manual()?tiers.map(t=>'Tier '+t):legends[mode];
 document.title=sheetName()+' · Tierdeck';
 $('#sheetLabel').textContent=sheetName();
 document.body.classList.toggle('manual',manual());
 $('#mode').value=mode;
 $('#mode').hidden=view==='compare';
 $('#compare').setAttribute('aria-pressed',view==='compare');
 $('#host').textContent=host?'PC cost +'+money(host):'Add PC cost';
 $('#basis').textContent=view==='compare'?'Reported tok/s per €1,000 · Compare similar tests only':mode==='buy'?'Retail first · Used for older models · Germany, Dec 2026':'Single-user speed · Price excluded from tiers';
 if(manual())$('#basis').textContent='Personal ranking · Select a card to move it';
 fitControls();shown=devices.filter(d=>matches(d)&&(view!=='compare'||d.rate));
 const measured=shown.filter(d=>d.rate).length,custom=shown.filter(d=>d.custom).length,nfilters=Object.entries(filters).filter(([k,v])=>k!=="fit"&&v).length;
 $('#filters').innerHTML=icon('filter')+'Filters'+(nfilters?' ('+nfilters+')':'');$('#filters').classList.toggle('active',!!nfilters);
 $('#summary').innerHTML='<span>'+(shown.length===devices.length?shown.length:shown.length+' of '+devices.length)+' devices</span><span><i class="mark marked"></i>'+measured+' measured</span><span><i class="mark"></i>'+(shown.length-measured-custom)+' estimated</span>'+(custom?'<span>'+custom+' custom</span>':'');
 if(manual())$('#summary').innerHTML='<span>'+shown.length+' devices</span><span>Personal sheet</span>';
 $('#undo').disabled=!historyStack.length;
 $('#pictures').setAttribute('aria-pressed',images);$('#pictures').hidden=view==='table';$('#pictures').style.display=view!=='board'?'none':'';
 $('#board').setAttribute('aria-pressed',view==='board');$('#table').setAttribute('aria-pressed',view==='table');
 list.className=images?'':'noart';
 if(!shown.length){list.innerHTML='<div class="empty">'+(view==='compare'?'No matching benchmarks. <button id="returnBoard">See board</button>':'No matching devices.')+' <button id="clear">Clear search and filters</button></div>';$('#clear').onclick=clearFilters;if($('#returnBoard'))$('#returnBoard').onclick=$('#board').onclick;return}
 if(view==='table'){drawTable();return}
 if(view==='compare'){drawValue();return}
 list.innerHTML=tiers.map((t,i)=>{
  const items=shown.filter(d=>d.tier===t);
  return '<section class="tier" data-tier="'+t+'" style="--t:'+colors[t]+'" aria-label="Tier '+t+'"><div class="rank" title="'+labels[i]+'"><b>'+t+'</b><small>'+items.length+'</small></div><div class="deck">'+items.map(card).join('')+'</div></section>'
 }).join('')
}
function drawTable(){
 const cols={tier:'Tier',name:'Device',gb:'Capacity',type:'Memory',bw:'Bandwidth',fit:'Q4 fit',price:'Price',bwCost:'GB/s per €1k',proof:'Evidence'};
 if(manual()){delete cols.fit;delete cols.proof}
 const val=d=>sort==='fit'?fitTitle(d):sort==='bwCost'?bandwidthValue(d):sort==='tier'?tiers.indexOf(d.tier):sort==='proof'?evidence(d):sort==='price'?total(d):d[sort];
 const rows=[...shown].sort((a,b)=>dir*(typeof val(a)==='string'?val(a).localeCompare(val(b),undefined,{numeric:true}):val(a)-val(b)));
 list.innerHTML='<div class="scroll"><table><thead><tr>'+Object.entries(cols).map(([k,v])=>'<th aria-sort="'+(sort===k?(dir===1?'ascending':'descending'):'none')+'"><button data-sort="'+k+'">'+v+icon(sort===k?(dir===1?'up':'down'):'sort')+'</button></th>').join('')+'</tr></thead><tbody>'+rows.map(d=>'<tr data-id="'+d.id+'"><td>'+pill(d.tier)+'</td><td><button>'+esc(d.name)+'</button><small>'+meta(d)+'</small></td><td>'+num(d.gb)+' GB'+per(d)+'</td><td>'+d.type+'</td><td>'+num(d.bw)+' GB/s'+per(d)+'</td>'+(manual()?'':'<td>'+stamp(d)+'</td>')+'<td>'+money(total(d))+'<small>'+esc(costKind(d))+'</small></td><td>'+(bandwidthValue(d)?num(bandwidthValue(d)):'—')+'</td>'+(manual()?'':'<td><span class="evidence">'+mark(d)+evidence(d)+'</span></td>')+'</tr>').join('')+'</tbody></table></div>'
}
$('#mode').onchange=e=>{mode=e.target.value;arrange();sort='tier';dir=1;persist();render()};
$('#compare').onclick=()=>{view='compare';render()};
$('#host').onclick=()=>{
 modal('PC cost','<p>Already own a compatible PC? Keep this at €0. For a new build, enter the cost of the rest of the system, including memory, power and cooling. This adds one PC per card setup and leaves complete computers unchanged.</p><form><label class="field">Extra cost per GPU setup (€)<input id="hostCost" type="number" min="0" max="999999" required value="'+host+'"></label><div class="actions"><button type="button" id="zero">Use existing PC</button><button class="accent">Apply</button></div></form>');
 const apply=n=>{dlg.close();change(()=>host=n,'Prices and value updated')};
 $('#zero').onclick=()=>apply(0);dlg.querySelector('form').onsubmit=e=>{e.preventDefault();apply(+$('#hostCost').value)}
};
function drawValue(){
 const groups=[
  ['Basalt · 8K prose','NVFP4, one stream. Builds and power limits differ.',[1,0,13]],
  ['oMLX · 8K Python','4-bit runs on complete Mac Studio systems. Different oMLX versions.',[7,12]],
  ['Intel Arc Pro · serial decode','Single GPU, xe-serve 0.14.x and XeBit4.9. Different hosts and point releases. No speculative decoding.',[32,33,34]],
  ['Other reported results','Different workloads and test settings. Read each result on its own.',[10,17,3,6,14,30,8,16,21,18,31]]
 ];
 let html='';
 for(const [title,subtitle,ids] of groups){
  let items=ids.map(i=>shown.find(d=>d.id==='h'+i)).filter(Boolean);
  if(!items.length)continue;
  if(groups.at(-1)[0]!==title)items.sort((a,b)=>parseFloat(ratio(b))-parseFloat(ratio(a)));
  html+='<div class="valueBlock"><h3>'+title+'</h3><p>'+subtitle+'</p><div class="compareRows">'+items.map(d=>'<button data-id="'+d.id+'" class="valueRow"><span><strong>'+esc(d.name)+'</strong><small>'+meta(d)+'</small></span><span>'+money(total(d))+'<small>'+esc(costKind(d))+'</small></span><span>'+esc(d.rate.split(" tok/s")[0])+' tok/s<small>'+esc(d.category)+'</small></span><span><b>'+ratio(d)+'</b><small>tok/s per €1,000</small></span></button>').join('')+'</div></div>';
 }
 const missing=devices.filter(d=>matches(d)&&!d.rate);
 if(missing.length)html+='<p class="missing">'+missing.length+(missing.length===1?' device has':' devices have')+' no linked result. See their estimated placements on the board.</p>';
 list.innerHTML=html+'<p class="missing">Prices use German listing snapshots or your edits. Select a row to change its price and see the benchmark. The 256K label refers to configured context.</p>';
}

function clearFilters(){filters={};$('#query').value='';render()}
$('#query').oninput=render;$('#board').onclick=()=>{view='board';render()};$('#table').onclick=()=>{view='table';render()};
$('#pictures').onclick=()=>{images=!images;persist();render()};
$('#undo').onclick=()=>{if(historyStack.length){({devices,mode,host}=historyStack.pop());persist();render();toast('Last change undone')}};
list.onclick=e=>{
 const k=e.target.closest('[data-sort]')?.dataset.sort,id=e.target.closest('[data-id]')?.dataset.id;
 if(k){dir=k===sort?-dir:['gb','bw','bwCost'].includes(k)?-1:1;sort=k;render()}
 else if(id)details(devices.find(d=>d.id===id))
};
let dragging=null;
function resetDrag(){list.querySelectorAll('.over,.target,.dragging').forEach(el=>el.classList.remove('over','target','after','dragging'));dragging=null}
list.ondragstart=e=>{const el=e.target.closest('.card');if(!el)return;dragging=el.dataset.id;e.dataTransfer.setData('text/plain',dragging);e.dataTransfer.effectAllowed='move';el.classList.add('dragging')};
list.ondragover=e=>{
 const row=e.target.closest('.tier');if(!dragging||!row)return;
 e.preventDefault();e.dataTransfer.dropEffect='move';
 list.querySelectorAll('.over,.target').forEach(el=>el.classList.remove('over','target','after'));row.classList.add('over');
 const c=e.target.closest('.card');
 if(c&&c.dataset.id!==dragging){c.classList.add('target');const rect=c.getBoundingClientRect();c.classList.toggle('after',e.clientX>rect.left+rect.width/2)}
};
list.ondragend=resetDrag;
list.ondrop=e=>{
 e.preventDefault();const row=e.target.closest('.tier'),id=dragging,before=e.target.closest('.card')?.dataset.id,after=e.target.closest('.card')?.classList.contains('after');resetDrag();
 if(!row||!id||id===before)return;
 const d=devices.find(x=>x.id===id),tier=row.dataset.tier;
 change(()=>{devices=devices.filter(x=>x!==d);d.tier=tier;devices.splice(before?devices.findIndex(x=>x.id===before)+Number(after):devices.length,0,d)},d.name+' · Tier '+tier)
};
function modal(title,content){
 dlg.innerHTML='<div class="heading"><h2 id="dialogTitle">'+esc(title)+'</h2><button class="plain" aria-label="Close" id="close">'+icon('close')+'</button></div>'+content;
 $('#close').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0
}
dlg.onclick=e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}};
const link=(url,txt)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+txt+'</a>';
function details(d){
 if(d.custom)return editor(d);
 modal(d.name,'<div class="detail"><div><div class="meta">'+meta(d)+'</div>'+metrics(d)+'</div>'+(images?art(d):'')+'</div>'+
 (manual()?'<div class="fitDetail"><small id="bwQuote"></small></div>':'<div class="fitDetail">'+stamp(d)+'<p>'+fitNote(d)+'</p><small id="bwQuote"></small></div><p>'+esc(d.reason)+'</p>')+'<div class="box quote"><div class="row"><label class="field">'+scope(d)+' price (€)<input id="quote" type="number" value="'+d.price+'" min="1" max="9999999" required></label><div><span id="showRatio"></span><small>'+(d.rate?'tok/s per €1,000':'No measured rate')+'</small></div></div>'+
 priceInfo(d)+quoteInfo(d)+'<div id="showTotal"></div></div>'+
 (manual()?'':'<h3 class="evidence">'+mark(d)+(d.rate?'Measured configuration':'Estimated placement')+'</h3><p>'+esc(d.why)+'</p>'+(d.rate?'<div class="box"><b>'+esc(d.rate)+'</b><p>'+esc(d.test)+'</p>'+link(d.link,'Benchmark source')+'</div>':''))+link(specs[d.spec],'Hardware specifications')+' &nbsp; '+link(d.credit,'Product photo')+'<h3>Move to tier · '+(mode==='buy'?'Buying picks':'Raw speed')+'</h3><div class="tierpick">'+tiers.map(t=>'<button data-move="'+t+'" aria-pressed="'+(t===d.tier)+'" style="--t:'+colors[t]+'">'+t+'</button>').join('')+'</div><label class="field">Your notes<textarea maxlength="1200" placeholder="Setup, context, results…">'+esc(d.note)+'</textarea></label><div class="actions fixed"><button id="cancel">Cancel</button><button class="accent" id="saveEdit">Save changes</button></div>');
 let tier=d.tier;
 const update=()=>{const cost=+$('#quote').value+(d.system?0:host);$('#bwQuote').textContent=d.id==='h6'?'Bandwidth shown per card':$('#quote').checkValidity()?num(Math.round(1000*d.bw/cost))+' GB/s per €1,000 · peak bandwidth':'';$('#showRatio').textContent=$('#quote').checkValidity()?ratio(d,cost):'—';$('#showTotal').textContent=host&&!d.system?'Including PC · '+money(cost):''};
 dlg.querySelectorAll('[data-offer]').forEach(b=>b.onclick=()=>{$('#quote').value=b.dataset.offer;update()});
 $('#quote').oninput=update;update();if(d.alternative)$('#altPrice').onclick=()=>{$('#quote').value=d.alternative[0];update()};
 $('#useRef').onclick=()=>{$('#quote').value=quotes[+d.id.slice(1)][0];update()};
 dlg.querySelectorAll('[data-move]').forEach(b=>b.onclick=()=>{tier=b.dataset.move;dlg.querySelectorAll('[data-move]').forEach(el=>el.setAttribute('aria-pressed',el===b))});
 $('#cancel').onclick=()=>dlg.close();$('#saveEdit').onclick=()=>{
  if(!$('#quote').reportValidity())return;
  const note=dlg.querySelector('textarea').value,price=+$('#quote').value;
  dlg.close();if(note!==d.note||tier!==d.tier||price!==d.price)change(()=>{d.tier=tier;d.note=note;d.price=price;d.override=price!==quotes[+d.id.slice(1)][0]},d.name+' saved')
 }
}

const select=(name,label,opts,value,blank='')=>'<label class="field">'+label+'<select name="'+name+'">'+(blank?'<option value="">'+blank+'</option>':'')+opts.map(o=>'<option '+(String(o)===String(value)?'selected':'')+'>'+esc(o)+'</option>').join('')+'</select></label>';
$('#filters').onclick=()=>{
 modal('Filter devices','<form>'+select('vendor','Manufacturer',[...new Set(devices.map(d=>d.vendor))].sort(),filters.vendor,'All manufacturers')+select('type','Memory type',['VRAM','Unified','RAM'],filters.type,'All types')+select('gb','Minimum capacity in GB',[12,16,20,24,32,48,64,96,128],filters.gb,'Any capacity')+(manual()?'':select('proof','Evidence',['Measured','Estimated','Custom'],filters.proof,'All devices'))+select('kind','Purchase',['Full system','Graphics card'],filters.kind,'Cards and systems')+'<label class="field">Maximum total price (€)<input type="number" min="1" name="cap" value="'+esc(filters.cap)+'" placeholder="No limit"></label><div class="actions"><button type="button" class="plain" id="clearFilters" >Clear filters</button><button class="accent">Apply filters</button></div></form>');
 $('#clearFilters').onclick=()=>{dlg.close();filters={};render()};dlg.querySelector('form').onsubmit=e=>{e.preventDefault();filters={fit:filters.fit,...Object.fromEntries(new FormData(e.target))};dlg.close();render()}
};
function editor(old){
 const d=old||{},input=(k,l,num=false)=>'<label class="field">'+l+'<input required name="'+k+'" '+(num?'type="number" step="0.01" min="0.01" max="1000000"':'maxlength="45" pattern=".*\\S.*"')+' value="'+esc(d[k])+'"></label>';
 modal(old?'Edit device':'Add device','<form>'+input('name','Device name')+input('vendor','Manufacturer')+'<label class="field">Price (€)<input type="number" name="price" min="1" max="9999999" value="'+esc(d.price||'')+'"></label>'+select('kind','Purchase',['Graphics card','Full system'],d.system?'Full system':'Graphics card')+'<div class="row">'+input('gb','Capacity (GB)',true)+input('bw','Bandwidth (GB/s)',true)+'</div><div class="row">'+select('type','Memory',['VRAM','Unified','RAM'],d.type)+select('tier','Tier',tiers,d.tier||'B')+'</div><label class="field">Your notes<textarea name="note" maxlength="1200">'+esc(d.note)+'</textarea></label><div class="actions">'+(old?'<button class="danger" id="remove" type="button">Remove</button>':'')+'<button class="accent">'+(old?'Save changes':'Add device')+'</button></div></form>');
 if(old)$('#remove').onclick=()=>{dlg.close();change(()=>devices=devices.filter(x=>x!==old),'Device removed')};
 dlg.querySelector('form').onsubmit=e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.target));data.name=data.name.trim();data.vendor=data.vendor.trim();data.gb=Number(data.gb);data.bw=Number(data.bw);data.price=Number(data.price);data.system=data.kind==='Full system';
  dlg.close();change(()=>{if(old)Object.assign(old,data);else devices.push({...data,custom:true,buy:data.tier,speed:data.tier,speedOrder:devices.length,buyOrder:devices.length,id:'u'+Date.now()});filters={};$('#query').value=''},data.name+' saved')
 }
}
$('#add').onclick=()=>editor();
function blankModel(){
 const fresh=structuredClone(seed);
 if(manual())for(const d of fresh)for(const k of ['rate','test','link','category','why','reason'])delete d[k];
 return fresh
}
$('#reset').onclick=()=>{
 modal('Reset the board?','<p>Restore the original 38 devices, prices and both rankings. This clears your notes and custom devices. You can undo this until you reload.</p><div class="actions"><button id="cancel">Cancel</button><button id="confirm" class="danger">Reset board</button></div>');
 $('#cancel').onclick=()=>dlg.close();$('#confirm').onclick=()=>{dlg.close();change(()=>{devices=blankModel();host=0;arrange();filters={};$('#query').value='';sort='tier';dir=1},'Original board restored')}
};
$('#guide').onclick=()=>manual()?modal('Personal sheet','<p>Drag a card or select it and choose a tier. The initial order comes from the source sheet. Set your own order for this model. Hardware specifications and price references are shared across models.</p><p>Choose the sheet name to rename, switch or create another sheet. Rankings are saved in this browser.</p>'):modal('Ranking guide','<p>38 configurations for one person running '+link('https://huggingface.co/Qwen/Qwen4-35B-A3B','Qwen4-35B-A3B')+' locally. These are curated picks, not a popularity survey.</p><h3>Buying picks or raw speed?</h3><p>Buying picks prioritize fitting the experts, then weigh bandwidth, price and software support. A typical 16 GB setup needs CPU offload, so even fast 16 GB cards start below the top tiers. Memory beyond what this workload needs earns no bonus. Raw speed ignores cost and favors fast single-user generation. Within a tier, earlier cards are my first choices. Close calls are estimates.</p>'+tiers.map((t,i)=>'<div class="line">'+pill(t)+legends[mode][i]+'</div>').join('')+
 fitGuide()+'<h3>Pricing and performance</h3><p>German prices checked 14–15 December 2026 and rounded to whole euros. For current hardware we favor a low German retail offer with matching memory, storage and a stated delivery window. Delayed models are marked Preorder. Stock and prices can change. Photos may show another board partner.</p><p>For older generations with limited new stock, Used means the median of the linked private ads or a single example where indicated. The 72 private listings span September to December. These are unverified asking prices. On current models they are optional comparisons only. Sellers may require local pickup. The 3090 pair uses twice the single-card median.</p><p>Start with a compatible PC or add the cost of a new one. Complete systems include their host. Excludes electricity and shipping. Choose Value to see reported generation speed × 1,000 ÷ total euros. Your price edits recalculate value and budget filters. Tiers remain editable judgments.</p>'+
 '<h3>Evidence and memory</h3><p><i class="mark marked"></i> Measured means a linked result on this chip and memory class. Host, cooling and board partner may vary. <i class="mark"></i> Estimated relies on memory, architecture and runtime support. Engines, prompts, draft models and quantization differ. Compare similar runs only. Larger models may help other tasks, but more VRAM alone does not improve the same model’s answers.</p><p>The R9700 result includes time to first token. Intel serial tests exclude drafting. VRAM is dedicated graphics memory. Unified memory is shared with the CPU and OS. GB/s is peak bandwidth. Dual GPU memory and bandwidth are per card. Prices cover the pair.</p><h3>Make it yours</h3><p>Choose the model name to rename your sheet or start a separate ranking for another model. Drag cards or tap to move. Buying and speed rankings save separately in this browser. Price edits and notes are shared. Open any device for its photo, hardware, price and benchmark sources.</p>');

$('#share').onclick=()=>{
 const url=location.protocol==='file:'||location.hostname.endsWith('.chatgpt.site')?'https://aktor-lab.github.io/tierdeck/':location.origin+location.pathname;
 modal('Share Tierdeck','<p>Everyone opens a fresh board the first time. Your rankings, notes and prices stay in your browser. Export a PNG to share your ranking.</p><label class="field">Board link<input readonly id="shareURL" value="'+esc(url)+'"></label><button id="copyLink" class="accent option">Copy link</button>');
 $('#copyLink').onclick=async()=>{try{await navigator.clipboard.writeText(url);dlg.close();toast('Link copied')}catch{$('#shareURL').select();$('#copyLink').textContent='Select and copy the link above'}}
};
function download(blob,ext,name=sheetName()){
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=(name.replace(/[^\p{L}\p{N}._-]+/gu,'-').replace(/^[.-]+|[.-]+$/g,'')||'Tierdeck')+'-tiers.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function csv(rows){
 const cell=v=>{let s=String(v??'');if(/^[\\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};
 const table=[['Sheet','Selected tier','Buying tier','Speed tier','Price EUR','Listing type','Purchase','PC cost EUR','Total EUR','Reported tok/s per 1000 EUR','Price reference','Product photo source','Manufacturer','Device','Variant','Capacity GB per device','Type','Peak GB/s per device','Evidence','Reported result','Test conditions','Source','Specs','Notes','Q4 fit estimate','Peak GB/s per 1000 EUR','Listed','Retail comparison EUR','Retail source','Buying rationale','Default price EUR','Default price basis','Used sample size','Individual asks (EUR, date, URL)','Retail availability at check','Comparison label'],...rows.map(d=>[sheetName(),d.tier,d.buy,d.speed,d.price,d.override?'Personal':d.market,scope(d),d.system?0:host,total(d)||'',ratio(d),d.listing,d.credit,d.vendor,d.name,d.variant,d.gb,d.type,d.bw,evidence(d),d.rate,d.test,d.link,specs[d.spec],d.note,fitTitle(d),bandwidthValue(d)||'',d.listed,d.alternative?.[0],d.alternative?.[1],d.reason,d.custom?'':quotes[+d.id.slice(1)][0],d.custom?'Custom':retailNote(d)?d.market:samples(d)?(d.id==='h6'?'2 × used median':'Used median'):d.market+' example',samples(d)?.length,samples(d)?.map(o=>o.join(' ')).join(' | '),retailNote(d),d.alternative?.[2]])];
 download(new Blob(['\ufeff'+table.map(row=>row.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'csv')
}
async function renderPoster(rows,layout,title,includePrices=true,preview=false){
 const wide=layout==='wide',cols=wide?6:2,cardW=464,gap=16,rail=84,margin=18,start=margin+rail+gap;
 const width=start+cols*(cardW+gap)-gap+margin,photoH=images?212:0,cardH=photoH+(includePrices?177:124);
 const groups=tiers.map(t=>rows.filter(d=>d.tier===t)).filter(g=>g.length);
 const step=cardH+gap,head=148;
 const single=(g,j)=>!wide&&images&&g.length===j*cols+1;
 const rowHeight=(g,j)=>single(g,j)?photoH+14:cardH;
 const groupHeight=g=>Math.ceil(g.length/cols)*step+10+rowHeight(g,Math.ceil(g.length/cols)-1)-cardH;
 const height=groups.reduce((s,g)=>s+groupHeight(g),head);
 const canvas=document.createElement('canvas'),scale=preview?Math.min(1,820/width):Math.min(1,Math.sqrt(15000000/(width*height)),15000/height);
 canvas.width=Math.round(width*scale);canvas.height=Math.round((preview?Math.min(height,head+rowHeight(groups[0],0)+gap+2):height)*scale);
 const c=canvas.getContext('2d');c.scale(scale,scale);c.imageSmoothingQuality='high';
 const pics=new Map();
 if(images)await Promise.all([...new Set((preview?groups[0].slice(0,cols):rows).map(d=>d.file).filter(Boolean))].map(async file=>{
  const im=new Image();im.src=src({file});try{await im.decode();pics.set(file,im)}catch{}
 }));
 function box(x,y,w,h,fill,r=14){
  c.fillStyle=fill;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()
 }
 function txt(s,x,y,size,color='#f7f8fc',bold=600,max=width-60,align='left'){
  c.fillStyle=color;c.textAlign=align;c.font=bold+' '+size+'px Arial, sans-serif';c.fillText(s,x,y,max)
 }
 box(0,0,width,height,'#101216',0);
 for(let i=0;i<3;i++)box(24+i*8,32+i*15,55-8*i,10,['#87f1ce','#60b89e','#428674'][i],4);
 txt(title,102,77,59,'#fff',700,width-127);
 const details=['Tierdeck',manual()?'Personal ranking':mode==='buy'?'Buying picks':'Raw speed',rows.length+' device'+(rows.length===1?'':'s')];
 if(includePrices)details.push('DE · Dec 2026',...(host?['PC +'+money(host)]:[]));
 txt(details.join('   /   '),25,122,32,'#bcc6d5',500,width-52);
 let y=head;
 for(const g of groups){
  const rank=g[0].tier;
  const lines=preview?1:Math.ceil(g.length/cols);
  for(let j=0;j<lines;j++){
   const top=y+j*step,rh=rowHeight(g,j);
   box(margin,top,rail,rh,colors[rank],16);
   txt(rank,margin+rail/2,top+rh/2+21,62,'#17191b',700,rail-10,'center')
  }
  (preview?g.slice(0,cols):g).forEach((d,i)=>{
   const x=start+i%cols*(cardW+gap),v=y+Math.floor(i/cols)*step,mid=x+cardW/2;
   const solo=single(g,Math.floor(i/cols)),labelX=solo?mid+cardW+gap:mid;
   box(x,v,solo?cardW*2+gap:cardW,solo?photoH+14:cardH,'#252931',19);
   const img=pics.get(d.file);
   if(images){
    c.save();box(x+8,v+8,cardW-16,photoH-4,'#edf0f4',13);c.clip();
    if(img){
     const [sx,sy,ax,ay]=bounds[d.file],w=Math.min((cardW-42)*sx,(photoH-24)*sy),h=w*img.naturalHeight/img.naturalWidth;
     c.globalCompositeOperation='multiply';c.drawImage(img,mid-w*ax,v+photoH/2+6-h*ay,w,h)
    }else{
     txt(d.name,mid,v+photoH/2+20,61,'#303944',700,cardW-46,'center')
    }
    c.restore()
   }
   const b=v+(solo?(includePrices?21:48):photoH);
   txt(d.name,labelX,b+54,43,'#fff',700,cardW-26,'center');
   txt(num(d.gb)+' GB  ·  '+num(d.bw)+' GB/s'+(d.id==='h6'?' each':''),labelX,b+101,35,'#d1dae6',500,cardW-20,'center');
   if(includePrices){
    const tag=d.override||d.custom?'':d.market==='Preorder'?'preorder':d.market==='Used'||d.market==='Resale'?'used':'';
    txt((total(d)?money(total(d)):'—')+(tag?'  '+tag:''),labelX,b+153,38,'#8ef0d2',700,cardW-28,'center')
   }
  });
  if(preview)break;
  y+=groupHeight(g)
 }
 return canvas
}
$('#export').onclick=()=>{
 const rows=tiers.flatMap(t=>shown.filter(d=>d.tier===t));
 if(!rows.length){toast('Clear filters to export devices');return}
 modal('Export tier list','<label class="field">Image title<input id="posterTitle" maxlength="60" value="'+esc(sheetName())+'" placeholder="Model or sheet name"></label>'+
 '<div class="formats"><button id="phone" aria-pressed="true">Phone · 2 columns</button><button id="wide" aria-pressed="false">Wide · 6 columns</button></div>'+
 '<div id="posterPreview" aria-label="Preview of the first row"></div><div class="posterMeta"><span>'+rows.length+' of '+devices.length+' devices</span><label><input id="prices" type="checkbox" checked> Show prices</label></div>'+
 (rows.length<devices.length?'<p>Only visible devices will be exported.</p>':'')+
 '<button class="option accent" id="png">'+icon('download')+'Download PNG</button><button class="option" id="csv">'+icon('table')+'Spreadsheet with notes (.csv)</button>');
 let layout='phone',revision=0;
 const title=()=>$('#posterTitle').value.trim()||sheetName();
 const target=$('#posterPreview');
 async function preview(){
  const rev=++revision;
  const canvas=await renderPoster(rows,layout,title(),$('#prices').checked,true);
  if(rev===revision)target.replaceChildren(canvas)
 }
 for(const v of ['phone','wide'])$('#'+v).onclick=()=>{layout=v;for(const opt of ['phone','wide'])$('#'+opt).setAttribute('aria-pressed',opt===layout);preview()};
 $('#posterTitle').oninput=preview;$('#prices').onchange=preview;preview();
 $('#csv').onclick=()=>{dlg.close();csv(rows)};
 $('#png').onclick=async e=>{
  const button=e.currentTarget,name=title();button.disabled=true;button.textContent='Preparing image…';
  try{
   const canvas=await renderPoster(rows,layout,name,$('#prices').checked);
   const blob=await new Promise(r=>canvas.toBlob(r));if(!blob)throw Error();
   download(blob,'png',name);canvas.width=1;if(button.isConnected)dlg.close()
  }catch{toast('Image export unavailable. Try fewer cards or hide photos.');button.disabled=false;button.textContent='Retry PNG'}
 }
};
persist();render();
