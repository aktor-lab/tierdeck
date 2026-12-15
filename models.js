// Additional configurations share the original photos and single-unit price sources.
// Each id is stable because the browser saves edits by device id.
const configurations = new Map(seed.map((d,i)=>[i,d]));
const studioPrice='https://billigxxl.de/produkt/apple-mac-studio-m5-ultra-36-core-cpu-80-core-gpu-512gb-ram-1tb-ssd-2026-z1u4';
quotes[38]=[25079,'Retail',studioPrice];
retailNotes[38]='CompuMac via billigxxl · 80 GPU cores · 512 GB / 1 TB · check delivery before ordering';
configurations.set(38,{...seed[30],id:'h38',variant:'80-core GPU',gb:512,price:25079,market:'Retail',listing:studioPrice});
for(const [id,unit,count] of [[39,13,2],[41,13,4],[43,0,3],[44,0,6],[45,13,3],[47,0,2],[48,0,4],[49,30,2]]){
 const d=seed[unit],price=d.price*count;
 quotes[id]=[price,d.market,d.listing];
 retailNotes[id]=count+' × €'+d.price.toLocaleString('en-US')+' per unit · '+retailNotes[unit]+'. Excludes interconnect and host costs.';
 configurations.set(id,{...d,id:'h'+id,count,name:count+'× '+d.name,price,alternative:null})
}

// A complete GB300 machine has two bandwidth tiers. Only its HBM counts
// toward the accelerator capacity and bandwidth reported on the board.
specs.station='https://www.nvidia.com/en-us/products/workstations/dgx-station/';
const stationListing='https://buyzero.de/products/gigabyte-w775-v10-l01-nvidia-dgx-station-gb300';
quotes[50]=[126500,'Preorder',stationListing];
retailNotes[50]='BuyZero · Gigabyte W775-V10-L01 · 8 TB · preorder, delivery date unconfirmed';
configurations.set(50,{
 id:'h50',vendor:'NVIDIA',name:'DGX Station',variant:'GB300',spec:'station',file:'station.jpg',
 system:true,gb:252,bw:7100,type:'HBM',hostGB:496,hostBW:396,
 price:quotes[50][0],market:quotes[50][1],listing:stationListing,listed:'15 Dec 2026',
 credit:'https://dgxstation.de/assets/gigabyte.jpg',note:'',
 alternative:[107500,'https://buyzero.de/products/supermicro-super-ai-station-ars-511gd-nb-lcc-nvidia-dgx-station-gb300','Supermicro GB300 preorder']
});

const references={
 station:'https://huggingface.co/LibertAIDAI/DeepSeek-V4.1-Flash-1214-NVFP4',
 glm:'https://huggingface.co/Mia-AiLab/GLM-5.3-Flash-EXL3-v2-4bpw',
 mlx:'https://huggingface.co/pipenetwork/GLM-5.3-Flash-MLX-4bit',
 gguf:'https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF',
 deepseek:'https://huggingface.co/mlx-community/DeepSeek-V4.1-Flash-1214-oQ4e-ngram-mtp',
 mac:'https://huggingface.co/botdevhq/DeepSeek-V4.1-Flash-1214-MLX-256GB',
 pair:'https://machinelearning.apple.com/research/mlx-distributed-inference',
 spark:'https://huggingface.co/Mia-AiLab/DeepSeek-V4.1-Flash-1214-EXL3-v3-2.9bpw',
 quad:'https://huggingface.co/brandonmusic/DeepSeek-V4.1-Flash-1214-CSF-Flare',
 triple:'https://huggingface.co/local-inference-lab/DeepSeek-V4.1-Flash-1214-FLARE',
 single:'https://github.com/SSHdotCodes/glm-5.3-flash-pro6000',
 hybrid:'https://huggingface.co/midagedev/DeepSeek-V4.1-Flash-1214-GGUF'
};
// Rates are specific to these runs. Never compare a per-stream result to
// aggregate output or apply one model's numbers to a different sheet.
const servingRuns={
 base:{h0:{basis:'per stream',rates:[[1,618.81],[8,156.8],[32,75.17],[64,45.73]],
  test:'Basalt RC5 · NVFP4 · DFlash2 · 8K prose · 600 W',link:seed[0].link}},
 glm:{h47:{basis:'total',rates:[[1,111],[4,241.4],[8,360.2]],
  test:'Mia-AiLab · EXL3 v2 · 4 bpw · two GPUs · no drafter',link:references.glm}},
 deepseek:{h48:{basis:'total',rates:[[1,405.6],[4,907.6],[8,1227],[64,3342.2]],
  test:'Flare CSF · 32K context · four GPUs · adaptive MTP · Engram in host RAM',link:references.quad}}
};
const profiles={
 glm:{
  title:'GLM-5.3-Flash',
  source:references.glm,caption:'≈160 GB raw · Compact 4-bit or GGUF',
  options:['Compact 4-bit','200 GB GGUF'],
  previous:[[30],[39,40],[18,16,7,35,13,38],[47,43,45,41],[8,0,12,10]],
  previous2:[[30],[39,40,47],[18,16,7,35,13,0],[43,49,38,45,41],[8,12,10]],
  rows:[[47,30],[43,39,0],[18,16,7,13],[49,38,45,41],[8,12,10]],
  reasons:{
   30:'The 256 GB Studio covers both 4-bit examples with one fast memory pool. Check the preorder date before choosing it over a GB10 pair.',
   49:'Two 256 GB Studios over Thunderbolt 5 cost less than the 512 GB version at these prices. GLM already fits on one, so the second is mainly for other workloads.',
   39:'Two GB10 nodes have enough combined capacity for the compact 4-bit build when the runtime supports the split. This is the lower-cost CUDA pair.',
   18:'Lowest entry price here for a compact 2-bit build. Check the GPU allocation limit and expect some CPU work.',
   16:'High memory bandwidth for a smaller quant at the reference used price. Verify the seller and available memory.',
   7:'Good bandwidth, but 128 GB still limits the choice of weights. Check preorder availability.',
   13:'One GB10 works with a tuned low-bit engine. The compact 4-bit weights exceed its shared memory pool.',
   38:'Plenty of room for long sessions, but twice the capacity buys no extra peak bandwidth over the 256 GB model.',
   47:'Top pick for shared inference. Both cards can keep the compact 150 GiB build in VRAM, leaving room for cache. The published eight-user run delivered 360.2 tokens/s in total.',
   43:'A third card buys more cache space for long prompts and parallel sessions. Check three-way sharding support. The pair has a stronger price case for the compact build.',
   45:'Additional space for caches and concurrent requests, with another node and a three-way split to plan.',
   41:'Twice the nodes of the cheaper pair, mainly useful for a larger model or more simultaneous sessions.',
   8:'Fast access to a pool too small for the 109 GB file. Even a 93 GB build leaves little space for macOS.',
   0:'A high-speed option for smaller quants with a GPU expert cache. A published single-card build uses 3.05 bpw. Full 4-bit residency is the reason to step up to two cards.',
   12:'64 GB shared with macOS leaves too little room even for the smaller reference.',
   10:'A strong Qwen pick, but 24 GB holds only a fraction of these weights. The host becomes central to the build.'
  }
 },
 deepseek:{
  title:'DeepSeek-V4.1-Flash-1214',
  source:references.deepseek,caption:'≈288 GiB plus 189 GiB of Engram tables',
  options:['SSD','In memory'],
  previous:[[38],[41,42],[45,46],[44,48,30,39,40],[43,13,35,18,0]],
  previous2:[[49],[38,30,45],[46,39,40,43,48],[41,42,47,1,0],[44,13,35,18]],
  rows:[[48,49],[43,38,30],[50,45,39,47,44],[41,1,0],[13,18]],
  reasons:{
   50:'Top of B for buying value. A single CUDA workstation with very fast HBM is compelling, but this tower costs more than four RTX PRO 6000 cards before their host. Even the linked 1214 NVFP4 build has 302.23 GiB outside its lookup tables. Keeping all those weights in HBM would require more compression.',
   49:'Two 256 GB Studios cost €2,589 less than the 512 GB model at reference prices, before cables. Thunderbolt 5 RDMA can enable parallel work. Verify that your engine supports this model, sharding and Engram placement together.',
   38:'The simplest high-capacity Mac. No network split, one OS and one allocation limit. Still use SSD-backed Engram to leave room for cache and applications.',
   30:'Best lower-cost Mac option if you accept stronger compression. A published mixed-bit 1214 run used about 201 GiB of weights and SSD-backed Engram on one 256 GB Studio.',
   45:'Three GB10 nodes cover the estimated 4-bit working set with external Engram for less than the Mac pair. Check support for three-way sharding.',
   39:'A published 2.9 bpw build targets two Sparks with SSD-backed Engram. The larger 4-bit reference needs more memory.',
   43:'A strong serving choice for up to 16 concurrent requests in the linked Flare configuration. Its compressed expert scales can beat our conservative memory estimate. Four cards leave more cache space.',
   48:'First choice for high concurrency. Four cards keep the core weights in VRAM while host RAM serves the Engram tables. The linked 32K run delivered 1,227 tokens/s in total across eight streams.',
   41:'A fourth GB10 adds cache space and enables a four-way split. It also brings the price above both Mac options.',
   47:'Two fast GPUs with a high-bandwidth CPU platform can be a useful hybrid setup. Frequent access to host experts still limits concurrent performance.',
   1:'A published Q3 example pairs a 5090 with 256 GB of RAM and NVMe. The host carries most experts, so CPU and memory bandwidth dominate the buying decision.',
   0:'One card can contribute 96 GB alongside a large RAM pool. Most core weights still need host memory, making this a better reuse option than a new purchase.',
   44:'An option for very large cache budgets. Six GPUs require a specialist platform and compatible sharding. The four-card deployment has much stronger published evidence.',
   13:'A single Spark needs a much smaller working set. A second node opens up a documented compressed route.',
   18:'Engram offload alone cannot squeeze this model into a single 128 GB pool. Further expert paging would depend heavily on storage.'
  }
 }
};
const capacity=d=>d.gb*(d.count||1);
const defaultPlan=()=>({variant:0,ram:256});
const toGiB=gb=>gb*1e9/2**30;
// Compare like units. The same 10% reserve applies separately to the device
// pool and the host. A unified system has no extra host pool.
function memoryEstimate(d,p,plan){
 const deep=p===profiles.deepseek;
 const discrete=d.type==='VRAM'||!!d.hostGB,budget=capacity(d)*.9;
 const hostGB=discrete&&plan.ram?(d.hostGB||plan.ram):0;
 const hostBudget=hostGB*.9;
 const source=deep?'deepseek':plan.variant?'gguf':d.vendor==='Apple'?'mlx':
  d.vendor==='NVIDIA'||d.spec==='gx'?'glm':'gguf';
 const core={deepseek:476.751-188.833,glm:150,mlx:toGiB(177.6),gguf:toGiB(200)}[source];
 const table=deep&&plan.variant?188.833:0;
 const need=core+table;
 // If the tables cannot fit alongside the core, move whole tables to
 // host memory before considering CPU expert offload.
 const spill=Math.max(0,core-budget);
 const lookup=need>budget?table:0;
 const hostNeed=spill+lookup;
 const lower=deep?201.44+table:toGiB(109);
 const fit=need<=budget?'room':discrete&&hostNeed<=hostBudget?'hybrid':
  lower<=budget+hostBudget?'tight':'cpu';
 return {source,core,need,spill,lookup,hostNeed,hostBudget,hostGB,budget,fit,discrete}
}
function modelNote(d,p,plan){
 const m=memoryEstimate(d,p,plan),deep=p===profiles.deepseek;
 const format={deepseek:'oQ4e',glm:'EXL3 4 bpw',mlx:'MLX 4-bit',gguf:'UD-Q4_K_XL'}[m.source];
 const lines=[];
 if(d.hostGB){
  const host=plan.ram?'Included host memory can cover this with a compatible runtime.':'No offload excludes that host memory.';
  const tables=plan.variant?'including 188.8 GiB of Engram tables':'with Engram on SSD';
  return 'The GB300 has 252 GB of HBM3e at 7.1 TB/s and 496 GB of CPU memory at 396 GB/s. With 10% reserved, the '+m.need.toFixed(1)+' GiB oQ4e reference needs '+m.hostNeed.toFixed(1)+' GiB outside HBM, '+tables+'. '+host+' The reference estimates size only.'
 }
 if(d.count)lines.push(d.count+' × '+d.gb+' GB = '+capacity(d)+' GB total. Bandwidth is per '+(d.system?'node.':'GPU.'));
 lines.push(format+' reference · '+m.need.toFixed(1)+' GiB of weights against a '+m.budget.toFixed(1)+' GiB device budget.');
 if(deep)lines.push(plan.variant?'Includes 188.8 GiB of Engram tables.':'A compatible runtime must serve another 188.8 GiB of Engram tables from SSD.');
 if(m.discrete&&m.hostNeed){
  const parts=[];
  if(m.lookup)parts.push('188.8 GiB of Engram lookups');
  if(m.spill)parts.push('about '+m.spill.toFixed(1)+' GiB of other weights');
  lines.push('Host requirement under this estimate is '+parts.join(' plus ')+'. Available after reserve is '+m.hostBudget.toFixed(1)+' GiB.');
  if(m.spill)lines.push('CPU expert offload can slow decoding substantially. The weight size is a planning reference. A hybrid backend may require a different format.');
 }
 if(m.fit==='room')lines.push('The reference clears the estimate. Check cache, allocation limits and backend support.');
 if(m.fit==='tight')lines.push('The reference exceeds this budget. A more compressed build may fit with a compatible runtime.');
 if(m.fit==='cpu')lines.push('Both reference sizes exceed this budget. Additional compression, memory or expert paging would be needed.');
 return lines.join(' ')
}
function modelDevices(p){
 return p.rows.flatMap((row,t)=>row.map(i=>{
  const d=structuredClone(configurations.get(i));
  for(const key of ['rate','test','link','category'])delete d[key];
  const tier='SABCD'[t];
  const why=d.hostGB?'The 1214 NVFP4 checkpoint is 399.51 GiB including 97.28 GiB of Engram tables. A compatible runtime could split the weights across both memory pools. Performance on this machine is unverified.':d.count?(d.system?'A distributed backend must shard the weights between machines. Network traffic and duplicated buffers can limit performance.':'Each GPU needs a separate allocation. Check PCIe topology, cooling and power before planning the build.'):
   d.system?'Shared memory also serves the OS and applications. Check what the engine can actually allocate.':'The price covers the card. Host RAM, CPU bandwidth and the PCIe link matter when weights spill over.';
  const run=servingRuns[p===profiles.glm?'glm':'deepseek'][d.id];
  if(run)Object.assign(d,{rate:run.rates[0][1]+' tok/s · one stream',test:run.test,link:run.link});
  return {...d,tier,buy:tier,speed:tier,reason:p.reasons[i],why}
 })).map((d,i)=>({...d,buyOrder:i,speedOrder:i}))
}
// Retain both sets of user notes and the edited variant's placement. In
// case of competing prices, save the other amount in the merged notes.
const oldVariants={h13:'h35',h39:'h40',h41:'h42',h45:'h46'};
function mergeStarters(fresh,oldDevices,prior,axes){
 const saved=new Map(oldDevices.map(d=>[d.id,d]));
 const rank=(rows,d)=>'SABCD'[rows.findIndex(row=>row.includes(+d.id.slice(1)))];
 const changed={};
 for(const axis of axes){
  const rows=prior[axis],ids=rows.flat().map(n=>'h'+n);
  const oldOrder=oldDevices.filter(d=>!d.custom).sort((a,b)=>a[axis+'Order']-b[axis+'Order']);
  changed[axis]=oldOrder.some((v,i)=>v.id!==ids[i]||v[axis]!==rank(rows,v))
 }
 const merged=fresh.map(d=>{
  const main=saved.get(d.id),alt=saved.get(oldVariants[d.id]);
  const chosen=main||alt;
  if(!chosen)return {...d,buyOrder:oldDevices.length+d.buyOrder};
  const priced=main?.override?main:alt?.override?alt:null;
  if(priced){d.price=priced.price;d.override=true}
  const notes=[chosen.note];
  if(main&&alt){
   if(alt.note&&alt.note!==main.note)notes.push(alt.name+' · '+alt.note);
   if(main.override&&alt.override&&main.price!==alt.price)notes.push(alt.name+' · saved price €'+alt.price)
  }
  d.note=notes.filter(Boolean).join('\n');
  for(const axis of axes){
   if(!changed[axis])continue;
   const rows=prior[axis];
   const pick=main&&alt&&main[axis]===rank(rows,main)&&alt[axis]&&alt[axis]!==rank(rows,alt)?alt:chosen;
   d[axis]=pick[axis];d[axis+'Order']=pick[axis+'Order']
  }
  d.tier=d.buy;
  return d
 });
 merged.push(...oldDevices.filter(d=>d.custom));
 for(const axis of axes){
  const order=axis+'Order';
  [...merged].sort((a,b)=>a[order]-b[order]).forEach((d,i)=>d[order]=i)
 }
 return merged
}
function updateModelBoard(p,board){
 if(board.revision>=4)return;
 if(board.revision!==3){
  const buy=board.revision===2?p.previous2:p.previous;
  board.devices=mergeStarters(modelDevices(p),board.devices,{buy},['buy'])
 }
 // Add one new card to existing rankings without reordering saved devices.
 if(p===profiles.deepseek){
  const list=board.devices.sort((a,b)=>a.buyOrder-b.buyOrder);
  let station=list.find(d=>d.id==='h50');
  if(!station)station=modelDevices(p).find(d=>d.id==='h50');
  else list.splice(list.indexOf(station),1);
  const pos=list.findIndex(d=>'BCD'.includes(d.buy));
  list.splice(pos<0?list.length:pos,0,station);
  list.forEach((d,i)=>d.buyOrder=i)
 }
 board.revision=4
}
function modelLinks(d,p,plan){
 const ref=memoryEstimate(d,p,plan).source;
 const extra=d.id==='h49'?'pair':p===profiles.deepseek?({h50:'station',h30:'mac',h39:'spark',h48:'quad',h43:'triple',h1:'hybrid'})[d.id]:d.id==='h0'?'single':null;
 return '<p>'+link(references[ref],'Weight reference')+(extra?' · '+link(references[extra],extra==='pair'?'Apple’s RDMA tests':extra==='station'?'1214 NVFP4 sizes':'Deployment example'):'')+'</p>'
}
function modelGuide(p){
 const deep=p===profiles.deepseek;
 return '<h3>'+p.title+'</h3><p>Buying tiers weigh concurrent throughput, weight residency, bandwidth, setup complexity and German asking prices. Fast GPU systems earn more credit when the core weights stay on the cards. A benchmark describes the linked runtime and settings. Changing memory assumptions updates fit labels and filters while preserving your ranking.</p>'+
 (deep?'<h3>Engram and the working set</h3><p>The '+link(references.deepseek,'oQ4e reference')+' has 476.8 GiB of weights. The n-gram lookup tables account for 188.8 GiB. With SSD-backed lookups, about 288 GiB remain before runtime buffers. The full download still takes about 512 GB. Different quantizations have different table sizes.</p>'+
 '<p>Choose In memory to count the tables too. A discrete GPU can leave the tables in host RAM if the runtime allows it. On a Mac or GB10, CPU and GPU share one pool. Offloading experts is more bandwidth-intensive than fetching sparse table rows.</p>'+
 '<p>DGX Station has 252 GB of HBM and 496 GB of slower host memory. Capacity filters count HBM. Any nonzero host setting uses the included 496 GB on this machine. No offload excludes it. The '+link(references.station,'NVFP4 build')+' needs additional memory even with Engram elsewhere.</p>'+
 '<p>Smaller options include a '+link(references.mac,'201 GiB mixed-bit Mac build')+' with tables on disk and a '+link(references.spark,'2.9 bpw dual-Spark build')+'. A '+link(references.quad,'four-GPU deployment')+' keeps the tables in host RAM. These examples use different engines and precisions.</p>':
 '<h3>What does 4-bit mean?</h3><p>320 billion parameters at exactly four bits would take 160 GB (149 GiB). Actual files include scales and tensors at other precisions.</p>'+
 '<p>Compact uses a '+link(references.glm,'150 GiB EXL3 build')+' on NVIDIA and GB10, a '+link(references.mlx,'177.6 GB MLX build')+' on Apple and the '+link(references.gguf,'200 GB GGUF')+' elsewhere. Choose 200 GB GGUF to compare the same file on every setup. The smaller example is 109 GB UD-Q2_K_XL.</p>')+
 '<h3>How to read the fit labels</h3><p>The estimate treats device capacities as GiB and reserves 10% in each pool for the OS, cache and buffers. Q4 + RAM shows the estimated GiB of weights that need a separate host, rounded up. The RAM selector sets the host size for add-in cards. Use Add PC cost to include that machine in the price. Smaller quant checks a lighter weight budget, with possible quality and speed tradeoffs.</p>'+
 '<h3>Two Macs over Thunderbolt</h3><p>'+link(references.pair,'Apple tested MLX over Thunderbolt 5 RDMA')+' with two cables. Tensor parallelism can speed up decoding. A pipeline split may mainly increase capacity. These tests used other models. Confirm support for the exact checkpoint and split before buying.</p>'+
 '<p>'+gb10Note+'</p>'+
 '<p>Prices cover the listed devices at December 2026 German reference prices. Multi-unit prices exclude cables, switches and host PCs. Capacity is total, bandwidth is per unit. A cluster needs software that can divide the model.</p>'
}
