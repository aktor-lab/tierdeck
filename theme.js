// Run before loading the stylesheet to avoid a flash of the wrong theme.
const appearance = (() => {
 const key='tierdeck-theme', system=matchMedia('(prefers-color-scheme: dark)');
 const labels={system:'System',light:'Light',dark:'Dark'};
 let preference='system';
 function update(value){
  preference=Object.hasOwn(labels,value)?value:'system';
  const theme=preference==='system'?(system.matches?'dark':'light'):preference;
  document.documentElement.dataset.theme=theme;
  document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#0b0c0e':'#f4f4f6';
  document.dispatchEvent(new Event('appearancechange'))
 }
 try{preference=localStorage.getItem(key)}catch{}
 update(preference);
 system.addEventListener('change',()=>{if(preference==='system')update('system')});
 window.addEventListener('storage',e=>{if(e.key===key||e.key===null)update(e.newValue)});
 return {
  labels, get preference(){return preference},
  choose(value){
   update(value);
   try{localStorage.setItem(key,preference)}catch{}
  }
 }
})();
