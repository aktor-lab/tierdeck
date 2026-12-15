// Additional configurations share the original photos and single-unit price sources.
// Each id is stable because the browser saves edits by device id.
const configurations = new Map(seed.map((d,i)=>[i,d]));
const studioPrice='https://billigxxl.de/produkt/apple-mac-studio-m5-ultra-36-core-cpu-80-core-gpu-512gb-ram-1tb-ssd-2026-z1u4';
quotes[38]=[25079,'Retail',studioPrice];
retailNotes[38]='CompuMac via billigxxl · 80 GPU cores · 512 GB / 1 TB · check delivery before ordering';
configurations.set(38,{...seed[30],id:'h38',variant:'80-core GPU',gb:512,price:25079,market:'Retail',listing:studioPrice});
for(const [id,unit,count] of [[39,35,2],[40,13,2],[41,35,4],[42,13,4],[43,0,3],[44,0,6],[45,35,3],[46,13,3],[47,0,2],[48,0,4]]){
 const d=seed[unit],price=d.price*count;
 quotes[id]=[price,d.market,d.listing];
 retailNotes[id]=count+' × €'+d.price.toLocaleString('en-US')+' per unit · '+retailNotes[unit]+'. Excludes interconnect and host costs.';
 configurations.set(id,{...d,id:'h'+id,count,name:count+'× '+d.name,price,alternative:null})
}
const profiles={
 glm:{
  title:'GLM-5.3-Flash',q4:200,q2:109,format:'UD-Q4_K_XL',small:'UD-Q2_K_XL',
  source:'https://huggingface.co/unsloth/GLM-5.3-Flash-GGUF',publisher:'Unsloth',
  rows:[[30],[39,40],[18,16,7,35,13,38],[47,43,45,41],[8,0,12,10]],
  reasons:{
   30:'My first pick if the preorder date works. A single high-bandwidth memory pool leaves room above the 200 GB file and costs less than two GX10s.',
   39:'The less expensive GB10 pair. Enough combined capacity for Q4 if your engine distributes the model efficiently.',
   40:'Similar memory to the GX10 pair, with more storage per node. The extra cost is hard to recover from this model alone.',
   18:'Lowest entry price here for a compact 2-bit build. Check the GPU allocation limit and expect some CPU work.',
   16:'High memory bandwidth for a smaller quant at the reference used price. Verify the seller and available memory.',
   7:'Good bandwidth, but 128 GB still limits the choice of weights. Check preorder availability.',
   35:'One GB10 is a compact option for a smaller quant. Its lower price beats the branded Spark for this use.',
   13:'A tuned low-bit engine can work on one Spark. The 4 TB drive does little for a model already in memory.',
   38:'Plenty of room for long sessions, but twice the capacity buys no extra peak bandwidth over the 256 GB model.',
   47:'Two cards give 192 GB nominal. The 148 GB UD-Q3_K_XL is a more realistic target than the reference Q4.',
   43:'Fast local memory on each GPU. The cost of three boards and a suitable workstation makes this a specialist choice.',
   45:'Additional space for caches and concurrent requests, with another network hop and an uneven three-way split to plan.',
   41:'Twice the nodes of the cheaper pair, mainly useful for a larger model or more simultaneous sessions.',
   8:'Fast access to a pool too small for the 109 GB file. Even a 93 GB build leaves little space for macOS.',
   0:'One expensive card still needs host memory for this reference. A second card also falls short of a comfortable Q4 budget.',
   12:'64 GB shared with macOS leaves too little room even for the smaller reference.',
   10:'A strong Qwen pick, but 24 GB holds only a fraction of these weights. The host becomes central to the build.'
  }
 },
 deepseek:{
  title:'DeepSeek-V4.1-Flash-1214',q4:445,q2:265,format:'Q4_K_M',small:'Q2_K',
  source:'https://huggingface.co/OpenferenceLabs/DeepSeek-V4.1-Flash-1214-GGUF/tree/main',publisher:'OpenferenceLabs',
  rows:[[38],[41,42],[45,46],[44,48,30,39,40],[43,13,35,18,0]],
  reasons:{
   38:'Best single-box capacity here. A 512 GB pool avoids network transfers and costs less than four GX10s. Confirm Metal support and the usable memory limit first.',
   41:'The cheaper four-node GB10 option at the listed unit prices. Each node needs room for its share of weights, runtime and cache.',
   42:'The same nominal capacity as four GX10s. Higher storage and cost per node make this attractive mainly if you already own Sparks.',
   45:'Lower total cost for a 265 GB build. The 347 GB Q3_K_M file is marginal once three operating systems and runtime buffers are included.',
   46:'A 2-bit alternative for existing Spark owners. Verify the three-way split and compare the price to a single 512 GB system.',
   44:'Six fast GPUs have capacity on paper. Power, cooling, slots and host requirements put this in specialist workstation territory.',
   48:'A very expensive way to hold the smaller quant. The four cards fall short of the reference Q4 budget.',
   30:'Very fast memory, but the 265 GB file leaves little or no room for macOS and cache on a 256 GB machine. Check a more compact build before buying.',
   39:'Two nodes are short of a comfortable Q2 budget. A third node can change the fit if the runtime supports the split.',
   40:'A pair of Sparks is still short on capacity. Storage cannot replace the memory needed for the working set.',
   43:'Even 288 GB combined is marginal for 265 GB plus buffers. A costly bet for a smaller quant.',
   13:'One Spark has under half the capacity needed for the smaller reference. Consider it a cluster component.',
   35:'Low price per GB10 node, but this model would need several nodes with a compatible distributed engine.',
   18:'An economical 128 GB system for smaller models. The unified pool is too small for either reference here.',
   0:'One 96 GB GPU would depend heavily on a large host. Peak VRAM bandwidth alone is a poor buying signal here.'
  }
 }
};
const capacity=d=>d.gb*(d.count||1);
function modelFit(d,p){
 const budget=capacity(d)*.9;
 return budget>=p.q4?'room':budget>=p.q2?'tight':'cpu'
}
function modelNote(d,p){
 const start=d.count?d.count+' × '+d.gb+' GB = '+capacity(d)+' GB total. Bandwidth is per '+(d.system?'node. ':'GPU. '):'';
 return start+({
  room:'The '+p.q4+' GB Q4 file passes the capacity estimate. Check runtime support, cache size and usable memory.',
  tight:'Budget for the '+p.q2+' GB '+p.small+' or another smaller build. The '+p.q4+' GB Q4 reference exceeds the planning budget.',
  cpu:'Below the planning budget for even the '+p.q2+' GB '+p.small+'. Consider more memory, stronger compression or a host with sufficient RAM.'
 })[modelFit(d,p)]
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
function modelGuide(p){
 const glm=p===profiles.glm;
 return '<h3>'+p.title+'</h3><p>Buying estimates for one local user. Start with memory fit, then weigh peak bandwidth, German asking prices and the complexity of splitting weights. These tiers do not predict tokens per second.</p>'+
  '<h3>Memory budget</h3><p>'+link(p.source,p.publisher+' GGUF files')+' · '+p.format+' ≈ '+p.q4+' GB, '+p.small+' ≈ '+p.q2+' GB. We compare file sizes with 90% of nominal capacity, leaving 10% for the OS, cache and buffers. This is a rough screen. Units, context length, vision weights and backend limits can change the fit.</p>'+
  '<p><b>Q4 candidate</b> clears that budget. <b>Smaller quant</b> clears it only for the smaller file. <b>Needs more RAM</b> falls short of both. Smaller files can reduce answer quality.</p>'+
  (glm?'<p>A single 128 GB GB10 is an option with the right quant. This '+link('https://github.com/MiaAI-Lab/GLM-5.3-Flash-1210-DGX-Spark','Spark example')+' uses a specialized EXL3 build.</p>':
   '<p>'+link('https://huggingface.co/deepseek-ai','DeepSeek')+' lists the December 14 release as V4.1-Flash-1214. Check runtime support for this revision before buying hardware. A 256 GB system is marginal even for the smaller file.</p>')+
  '<h3>Systems and clusters</h3><p>Capacity and prices cover the whole setup. Bandwidth is per GPU or node. '+link('https://build.nvidia.com/spark/connect-multiple-sparks/beginner','Spark')+' and '+link('https://www.asus.com/networking-iot-servers/desktop-ai-supercomputer/ultra-small-ai-supercomputers/asus-ascent-gx10/','GX10')+' can be networked, but you need a compatible engine and a workable split. No cluster or specific runtime is guaranteed.</p>'+
  '<p>December 2026 German price references. Multi-unit prices multiply the single offer and exclude cabling, switches and any host workstation. Check availability. Changing a price leaves your tier order intact.</p>'
}
