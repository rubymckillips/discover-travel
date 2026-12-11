const cityThemes=['#b8adc8','#c4d0e4','#9ab4bb','#a5b5cf','#a49abf','#d2bfd0','#a2a7c4','#bca8ad','#b3bfc9','#9dbcca'];
export const catalog = {
  hair:[
    {id:'crop',name:'Short crop',detail:'A close, textured cut',color:'#382d3e'},
    {id:'wave',name:'Side part',detail:'Swept fringe',color:'#58403c'},
    {id:'bob',name:'Chin-length bob',detail:'Center-parted layers',color:'#282738'},
    {id:'long',name:'Long waves',detail:'Loose shoulder-length hair',color:'#604439'}
  ],
  clothing:[
    {id:'olive',name:'Station jacket',detail:'Zip front · slate',color:'#7c93a1'},
    {id:'ink',name:'Ribbed pullover',detail:'Crew neck · midnight',color:'#656d9a'},
    {id:'rust',name:'Field overshirt',detail:'Patch pockets · mauve',color:'#a98da1'}
  ],
  accessories:[
    {id:'plain',name:'No accessory',detail:'Use the original outfit',color:'#8994ab'},
    {id:'glasses',name:'Round glasses',detail:'Thin silver frames',color:'#b7bdcf'},
    {id:'bag',name:'Crossbody bag',detail:'Canvas strap and front pocket',color:'#a4a5bc'},
    {id:'cap',name:'Rail cap',detail:'A short-brim travel cap',color:'#78859f'}
  ]
};
const skins={'🧑🏻':'#efc2a7','🧑🏼':'#dba78b','🧑🏽':'#b98064','🧑🏾':'#916149','🧑🏿':'#674635'};
const shirt='M17 11 26 7 32 13 38 7 47 11 56 24 47 31 43 25 43 57H21V25l-4 6-9-7Z';
const art=(body,view='0 0 64 64')=>'<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+body+'</svg>';
const line=(d,color='#202537',width=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
export function renderAvatar(target, state) {
  const skin=skins[state.avatar]??skins['🧑🏻'];
  const hair=(catalog.hair.find(item=>item.id===state.hair)??catalog.hair[0]).color;
  const garment=(catalog.clothing.find(item=>item.id===state.clothing)??catalog.clothing[0]).color;
  const souvenir=state.equipped!=null && cityThemes[state.equipped];
  const woman=state.form==='woman';
  const city=souvenir ? ['PRAGUE','VIENNA','MUNICH','ZÜRICH','AMSTERDAM','PARIS','VENICE','ROME','KRAKÓW','BUDAPEST'][state.equipped] : '';
  const cut={
    crop:'M40 46V27l8-9 12-4 16 3 10 11v19l-6-4-3-14-8-1-17 5-8 11Z',
    wave:'M38 47V30l9-12 16-6 16 5 9 13v17l-6-2-6-15-11 9-15-5-6 13Z',
    bob:'M37 64V32l9-13 16-6 16 4 12 15v32H77V37l-16-9-12 11v25Z',
    long:'M35 78V35l10-16 14-6 17 3 12 13 4 17v32l-12-5-6-11 4-26-15-10-14 12-2 25 5 10Z'
  };
  const outline='#252d3e';
  const jersey=state.clothing==='olive'
    ? line('M64 90v40m-17-14h9m16 0h9','#455a66',1.8)+'<path d="m58 83 6 8 7-8m-7 8v7" fill="#a7b8bb" stroke="#455a66" stroke-width="1.4"/>'
    : state.clothing==='rust'
    ? line('M64 90v40m-17-21h11v12H47zm23 0h11v12H70z','#634e62',1.7)
    : line('M44 132h40m-37 4h34m-27-48 5 6h10l5-6','#41496c',1.5);
  const accessory={
    glasses:'<g stroke="#d8ece8" stroke-width="1.65" fill="#e0f6fa" fill-opacity=".12"><circle cx="54" cy="48" r="6"/><circle cx="74" cy="48" r="6"/><path d="M60 48h8m-20 0h-4m36 0h4" fill="none"/></g>',
    bag:line('m43 86 44 47','#30384d',5)+'<path d="M76 123h19v23H76z" rx="3" fill="#a6a8c2" stroke="#41465e"/>'+line('M80 130h11m-11 5h7','#505773',1.4),
    cap:'<path d="M40 34V23l11-9h21l14 10v11Zm33 0h19l-6 6H73" fill="#718597" stroke="#293548" stroke-width="2"/>'
  }[state.accessories]??'';
  const face=woman?'M43 34Q50 24 64 25t22 11l-3 20q-3 12-19 19-14-5-19-16Z':'M44 33l10-9h20l11 10v22L76 71H53L44 57Z';
  const body=woman?'M45 85l13-7h12l13 7 14 8-6 20-9-3-4 13 8 15H42l8-15-4-13-9 3-6-20Z':'M45 83l13-5h12l13 5 18 9-8 21-10-5 1 30H44l1-30-10 5-8-21Z';
  const pants=woman?'M45 134h38l-2 41-3 24H65l-1-44-2 44H49l-4-25Z':'M43 133h42l-1 66H68l-4-45-4 45H44Z';
  target.innerHTML=art(
    '<ellipse cx="64" cy="213" rx="38" ry="5" fill="#121e2b" opacity=".55"/>'+
    '<g stroke="'+outline+'" stroke-width="2" stroke-linejoin="round">'+
    '<path d="'+pants+'" fill="#465970"/><path d="M46 199h16v11H36v-5Zm20 0h16l10 6v5H66Z" fill="#d0d7d6"/>'+
    '<path d="M38 102l-6 14-3 24 3 8 7-2 2-23 6-13m43-8 6 14 3 24-3 8-7-2-2-23-6-13" fill="'+skin+'"/>'+
    '<path d="'+body+'" fill="'+(souvenir||garment)+'"/>'+
    '<path d="M57 67h14v14l-7 6-7-6Z" fill="'+skin+'"/>'+
    '<path d="M44 46q-9-5-8 4 0 7 9 6m39-10q9-5 8 4 0 7-9 6" fill="'+skin+'"/>'+
    '<path d="'+face+'" fill="'+skin+'"/><path d="'+(cut[state.hair]??cut.crop)+'" fill="'+hair+'"/></g>'+
    '<path d="M47 181l3 14m29-14-2 14M53 140l-4 11m26-11 4 11M39 208h21m8 0h21" stroke="#29394e" stroke-width="1.5" fill="none"/>'+
    '<path d="M49 43l8-2m14 0 8 2" stroke="'+hair+'" stroke-width="1.6" fill="none"/>'+
    '<path d="M52 48h4m16 0h4m-13 1-2 8 4 1m-7 5q6 5 12 0" stroke="#573e39" fill="none" stroke-width="1.45" stroke-linecap="round"/>'+
    (woman?'<circle cx="42" cy="55" r="1.8" fill="#e2eee3"/><circle cx="86" cy="55" r="1.8" fill="#e2eee3"/>':'')+
    line('M46 97l-7 12m43-12 7 12M47 135h34',souvenir?'#627581':'#29394e',1.35)+
    (souvenir?'<g text-anchor="middle" fill="#192b3b" font-family="system-ui,sans-serif" font-weight="800"><text x="64" y="108" font-size="12">I ♥</text><text x="64" y="118" font-size="9"'+(city.length>5?' textLength="34" lengthAdjust="spacingAndGlyphs"':'')+'>'+city+'</text></g>':jersey)+accessory,'0 0 128 222');
}
export function renderSwatch(target, id, category='shirts') {
  if(category==='shirts'){
    const code=['PRAGUE','VIENNA','MUNICH','ZÜRICH','AMS','PARIS','VENICE','ROME','KRAKÓW','BUDAPEST'][id];
    target.innerHTML=art('<path d="'+shirt+'" fill="'+cityThemes[id]+'" stroke="#31405b" stroke-width="2"/>'+line('m26 8 6 7 6-7m-16 44h20','#556282',1)+'<text x="32" y="37" text-anchor="middle" font-size="6" fill="#303650" font-family="monospace">I ♥</text><text x="32" y="44" text-anchor="middle" font-size="4" fill="#303650" font-family="monospace">'+code+'</text>');
    return;
  }
  const item=catalog[category].find(entry=>entry.id===id);
  if(category==='hair') {
    target.innerHTML=art('<path d="M15 29Q15 10 32 10T49 29l-4 17-8 9H27l-8-9Z" fill="#d8aa90"/><path d="M14 32V21l6-10 9-4h12l9 8v'+(id==='long'?35:id==='bob'?26:12)+'l-9-5V23l-12-5-10 8v8Z" fill="'+item.color+'"/>'+line('M24 31h3m10 0h3m-11 9h6','#433140',1.5));
  } else if(category==='clothing') {
    target.innerHTML=art('<path d="'+shirt+'" fill="'+item.color+'" stroke="#313950" stroke-width="2"/>'+line(id==='olive'?'M32 15v40m-8-17h5m6 0h5':id==='rust'?'M32 15v41m-9-22h6v7h-6zm12 0h6v7h-6z':'M24 52h16m-12-35h8','#30364f',1.6));
  } else {
    const shape={glasses:'M8 27h6m17 2h5m14-2h6M13 30q0-8 9-8t9 8q0 8-9 8t-9-8Zm22 0q0-8 9-8t9 8q0 8-9 8t-9-8Z',bag:'M16 31 42 11m-21 9h23v30H21zm4 17h15',cap:'M13 36V25l8-9h19l10 12v8Zm25 0h17l-4 5H36',plain:'M19 32h26'}[id];
    target.innerHTML=art(line(shape,item.color,3));
  }
}
