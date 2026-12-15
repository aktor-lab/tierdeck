// Additional configurations share the original photos and single-unit price sources.
// Each id is stable because the browser saves edits by device id.
const configurations = new Map(seed.map((d,i)=>[i,d]));
const studioPrice='https://billigxxl.de/produkt/apple-mac-studio-m5-ultra-36-core-cpu-80-core-gpu-512gb-ram-1tb-ssd-2026-z1u4';
quotes[38]=[25079,'Retail',studioPrice];
retailNotes[38]='CompuMac via billigxxl · 80 GPU cores · 512 GB / 1 TB · check delivery before ordering';
configurations.set(38,{...seed[30],id:'h38',variant:'80-core GPU',gb:512,price:25079,market:'Retail',listing:studioPrice});
for(const [id,unit,count] of [[39,35,2],[40,13,2],[41,35,4],[42,13,4],[43,0,3],[44,0,6],[45,35,3],[46,13,3],[47,0,2],[48,0,4],[49,30,2]]){
 const d=seed[unit],price=d.price*count;
 quotes[id]=[price,d.market,d.listing];
 retailNotes[id]=count+' × €'+d.price.toLocaleString('en-US')+' per unit · '+retailNotes[unit]+'. Excludes interconnect and host costs.';
 configurations.set(id,{...d,id:'h'+id,count,name:count+'× '+d.name,price,alternative:null})
}

const references={
 glm:'https://huggingface.co/Mia-AiLab/GLM-5.3-Flash-EXL3-v2-4bpw',
 mlx:'https://huggingface.co/pipenetwork/GLM-5.3-Flash-MLX-4bit',
 gguf:'https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF',
 deepseek:'https://huggingface.co/mlx-community/DeepSeek-V4.1-Flash-1214-oQ4e-ngram-mtp',
 mac:'https://huggingface.co/botdevhq/DeepSeek-V4.1-Flash-1214-MLX-256GB',
 pair:'https://machinelearning.apple.com/research/mlx-distributed-inference',
 spark:'https://huggingface.co/Mia-AiLab/DeepSeek-V4.1-Flash-1214-EXL3-v3-2.9bpw',
 quad:'https://huggingface.co/brandonmusic/DeepSeek-V4.1-Flash-1214-CSF-Flare',
 triple:'https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash-1214/discussions/21',
 hybrid:'https://huggingface.co/midagedev/DeepSeek-V4.1-Flash-1214-GGUF'
};
const profiles={
 glm:{
  title:'GLM-5.3-Flash',
  source:references.glm,caption:'≈160 GB raw · Compact 4-bit or GGUF',
  options:['Compact 4-bit','200 GB GGUF'],
  previous:[[30],[39,40],[18,16,7,35,13,38],[47,43,45,41],[8,0,12,10]],
  rows:[[30],[39,40,47],[18,16,7,35,13,0],[43,49,38,45,41],[8,12,10]],
  reasons:{
   30:'The 256 GB Studio covers both 4-bit examples with one fast memory pool. Check the preorder date before choosing it over a GB10 pair.',
   49:'Two 256 GB Studios over Thunderbolt 5 cost less than the 512 GB version at these prices. GLM already fits on one, so the second is mainly for other workloads.',
   39:'The less expensive GB10 pair. Enough combined capacity for Q4 if your engine distributes the model efficiently.',
   40:'Similar memory to the GX10 pair, with more storage per node. The extra cost is hard to recover from this model alone.',
   18:'Lowest entry price here for a compact 2-bit build. Check the GPU allocation limit and expect some CPU work.',
   16:'High memory bandwidth for a smaller quant at the reference used price. Verify the seller and available memory.',
   7:'Good bandwidth, but 128 GB still limits the choice of weights. Check preorder availability.',
   35:'One GB10 is a compact option for a smaller quant. Its lower price beats the branded Spark for this use.',
   13:'A tuned low-bit engine can work on one Spark. The 4 TB drive does little for a model already in memory.',
   38:'Plenty of room for long sessions, but twice the capacity buys no extra peak bandwidth over the 256 GB model.',
   47:'A published 4 bpw EXL3 build fits two 96 GB cards. Excellent for an existing workstation. Buying the pair costs more than three 256 GB Studios before the host.',
   43:'Fast local memory on each GPU. The cost of three boards and a suitable workstation makes this a specialist choice.',
   45:'Additional space for caches and concurrent requests, with another node and a three-way split to plan.',
   41:'Twice the nodes of the cheaper pair, mainly useful for a larger model or more simultaneous sessions.',
   8:'Fast access to a pool too small for the 109 GB file. Even a 93 GB build leaves little space for macOS.',
   0:'A hybrid engine can keep part of GLM on this GPU and the remaining experts in system RAM. A second 96 GB card brings compact 4-bit weights within the VRAM budget.',
   12:'64 GB shared with macOS leaves too little room even for the smaller reference.',
   10:'A strong Qwen pick, but 24 GB holds only a fraction of these weights. The host becomes central to the build.'
  }
 },
 deepseek:{
  title:'DeepSeek-V4.1-Flash-1214',
  source:references.deepseek,caption:'≈288 GiB plus 189 GiB of Engram tables',
  options:['SSD','In memory'],
  previous:[[38],[41,42],[45,46],[44,48,30,39,40],[43,13,35,18,0]],
  rows:[[49],[38,30,45],[46,39,40,43,48],[41,42,47,1,0],[44,13,35,18]],
  reasons:{
   49:'Two 256 GB Studios cost €2,589 less than the 512 GB model at reference prices, before cables. Thunderbolt 5 RDMA can enable parallel work. Verify that your engine supports this model, sharding and Engram placement together.',
   38:'The simplest high-capacity Mac. No network split, one OS and one allocation limit. Still use SSD-backed Engram to leave room for cache and applications.',
   30:'Best lower-cost Mac option if you accept stronger compression. A published mixed-bit 1214 run used about 201 GiB of weights and SSD-backed Engram on one 256 GB Studio.',
   45:'Three GX10s cover the estimated 4-bit working set with external Engram at a lower price than the Mac pair. Verify that the runtime supports three-way sharding.',
   46:'A 384 GB cluster is worth considering for existing Spark owners. A balanced three-way split and fast local storage matter more than extra SSD capacity.',
   39:'Two GX10s offer an economical GB10 route with a smaller quant. Confirm compatibility with the dual-Spark runtime and allow disk space for the tables.',
   40:'A specific 2.9 bpw build targets two Sparks with SSD-backed Engram. The larger reference needs additional memory.',
   43:'A published TP3 setup runs this model. A conservative budget leaves a small fraction of weights for host RAM. The exact spill depends on packing and cache settings.',
   48:'Four cards can hold the core weights while the host serves Engram. A published Flare setup uses this arrangement. Attractive for existing workstations, expensive to buy new.',
   41:'A fourth node adds cache space but raises the system price above both Mac options. It may help if the engine requires a four-way split.',
   42:'Four nodes leave more room for longer sessions. The extra cost is substantial compared with three nodes using SSD-backed Engram.',
   47:'Two cards plus fast system RAM can work in a hybrid engine. A significant share of the core weights still runs through the host even with the table on SSD.',
   1:'A published Q3 example pairs a 5090 with 256 GB of RAM and NVMe. The host carries most experts, so CPU and memory bandwidth dominate the buying decision.',
   0:'One card can contribute 96 GB alongside a large RAM pool. Most core weights still need host memory, making this a better reuse option than a new purchase.',
   44:'Six cards offer ample capacity. The platform, power and cooling costs are difficult to justify for this model alone.',
   13:'A single Spark needs a much smaller working set. A second node opens up a documented compressed route.',
   35:'Consider this as one node in a larger cluster. The 128 GB pool is too small for either reference alone.',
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
 const discrete=d.type==='VRAM',budget=capacity(d)*.9;
 const hostBudget=discrete?plan.ram*.9:0;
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
 return {source,core,need,spill,lookup,hostNeed,hostBudget,budget,fit,discrete}
}
function modelNote(d,p,plan){
 const m=memoryEstimate(d,p,plan),deep=p===profiles.deepseek;
 const format={deepseek:'oQ4e',glm:'EXL3 4 bpw',mlx:'MLX 4-bit',gguf:'UD-Q4_K_XL'}[m.source];
 const lines=[];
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
  const why=d.count?(d.system?'A distributed backend must shard the weights between machines. Network traffic and duplicated buffers can limit performance.':'Each GPU needs a separate allocation. Check PCIe topology, cooling and power before planning the build.'):
   d.system?'Shared memory also serves the OS and applications. Check what the engine can actually allocate.':'The price covers the card. Host RAM, CPU bandwidth and the PCIe link matter when weights spill over.';
  return {...d,tier,buy:tier,speed:tier,reason:p.reasons[i],why}
 })).map((d,i)=>({...d,buyOrder:i,speedOrder:i}))
}
// Upgrade untouched orders. If someone moved a card, retain their order and
// append new configurations to their suggested tiers. Always keep notes/prices.
function updateModelBoard(p,board){
 if(board.revision===2)return;
 const fresh=modelDevices(p),saved=new Map(board.devices.map(d=>[d.id,d]));
 const previous=p.previous.flat().map(n=>'h'+n);
 const existing=board.devices.filter(d=>!d.custom).sort((a,b)=>a.buyOrder-b.buyOrder);
 const edited=existing.some((d,i)=>previous[i]!==d.id||d.buy!=='SABCD'[p.previous.findIndex(row=>row.includes(+d.id.slice(1)))]);
 for(const d of fresh){
  const old=saved.get(d.id);
  if(!old)continue;
  d.note=old.note||'';
  if(old.override){d.price=old.price;d.override=true}
 }
 const updated=new Map(fresh.map(d=>[d.id,d]));
 const preserve=edited||board.devices.some(d=>d.custom);
 board.devices=preserve?[
  ...board.devices.map(old=>updated.has(old.id)?{...updated.get(old.id),buy:old.buy,tier:old.buy,buyOrder:old.buyOrder}:old),
  ...fresh.filter(d=>!saved.has(d.id)).map((d,i)=>({...d,buyOrder:board.devices.length+i}))
 ]:fresh;
 board.revision=2
}
function modelLinks(d,p,plan){
 const ref=memoryEstimate(d,p,plan).source;
 const extra=d.id==='h49'?'pair':p===profiles.deepseek?({h30:'mac',h40:'spark',h39:'spark',h48:'quad',h43:'triple',h1:'hybrid'})[d.id]:null;
 return '<p>'+link(references[ref],'Weight reference')+(extra?' · '+link(references[extra],extra==='pair'?'Apple’s RDMA tests':'Deployment example'):'')+'</p>'
}
function modelGuide(p){
 const deep=p===profiles.deepseek;
 return '<h3>'+p.title+'</h3><p>Buying tiers weigh capacity, German asking prices, local bandwidth and setup complexity. Changing memory assumptions updates fit labels and filters while preserving your ranking.</p>'+
 (deep?'<h3>Engram and the working set</h3><p>The '+link(references.deepseek,'oQ4e reference')+' has 476.8 GiB of weights. The n-gram lookup tables account for 188.8 GiB. With SSD-backed lookups, about 288 GiB remain before runtime buffers. The full download still takes about 512 GB. Different quantizations have different table sizes.</p>'+
 '<p>Choose In memory to count the tables too. A discrete GPU can leave the tables in host RAM if the runtime allows it. On a Mac or GB10, CPU and GPU share one pool. Offloading experts is more bandwidth-intensive than fetching sparse table rows.</p>'+
 '<p>Smaller options include a '+link(references.mac,'201 GiB mixed-bit Mac build')+' with tables on disk and a '+link(references.spark,'2.9 bpw dual-Spark build')+'. A '+link(references.quad,'four-GPU deployment')+' keeps the tables in host RAM. These examples use different engines and precisions.</p>':
 '<h3>What does 4-bit mean?</h3><p>320 billion parameters at exactly four bits would take 160 GB (149 GiB). Actual files include scales and tensors at other precisions.</p>'+
 '<p>Compact uses a '+link(references.glm,'150 GiB EXL3 build')+' on NVIDIA and GB10, a '+link(references.mlx,'177.6 GB MLX build')+' on Apple and the '+link(references.gguf,'200 GB GGUF')+' elsewhere. Choose 200 GB GGUF to compare the same file on every setup. The smaller example is 109 GB UD-Q2_K_XL.</p>')+
 '<h3>How to read the fit labels</h3><p>The estimate treats device capacities as GiB and reserves 10% in each pool for the OS, cache and buffers. Q4 + RAM shows the estimated GiB of weights that need a separate host, rounded up. The RAM selector only affects VRAM cards. Use Add PC cost to include that machine in the price. Smaller quant checks a lighter weight budget, with possible quality and speed tradeoffs.</p>'+
 '<h3>Two Macs over Thunderbolt</h3><p>'+link(references.pair,'Apple tested MLX over Thunderbolt 5 RDMA')+' with two cables. Tensor parallelism can speed up decoding. A pipeline split may mainly increase capacity. These tests used other models. Confirm support for the exact checkpoint and split before buying.</p>'+
 '<p>Prices cover the listed devices at December 2026 German reference prices. Multi-unit prices exclude cables, switches and host PCs. Capacity is total, bandwidth is per unit. A cluster needs software that can divide the model.</p>'
}
