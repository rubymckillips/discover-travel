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
  const souvenir = state.equipped != null && cityThemes[state.equipped];
  const form = state.form==='woman';
  const cut = {crop:'M25 22v-9l5-6h12l7 5v9h-3v-5l-13 2-5 6Z',wave:'M22 23v-9l7-7h13l8 6v10h-4l-2-9-6 7-9-3-3 7Z',bob:'M21 30V15l7-8h15l8 8v20h-7V19l-8-5-10 7v14h-5Z',long:'M20 39V16l7-9h16l9 8v26l-10-4V20l-7-6-9 9v14Z'};
  const shortName=souvenir ? ['PRG','VIE','MUC','ZRH','AMS','PAR','VCE','ROM','KRK','BUD'][state.equipped] : '';
  const jacket = state.clothing==='olive' ? line('M36 47v23m-7-13h3m8 0h3') : state.clothing==='rust' ? line('M28 56h5v6h-5zm11 0h5v6h-5z') : line('M25 68h22m-20-3h18');
  const accessory = {
    glasses:line('M26 23h2m4 0h7m4 0h3m-18-2h5v5h-5zm12 0h5v5h-5z','#d7dce8',1),
    bag:line('m25 40 23 27','#2b344d',3)+'<path d="M41 60h12v13H41z" fill="#a6a8c2" stroke="#41465e"/>'+line('M43 64h8','#505773',1),
    cap:'<path d="M23 16v-6l7-5h12l8 8v4H23m19 0h14v3H43" fill="#78859f" stroke="#252b3f" stroke-width="1.5"/>'
  }[state.accessories]??'';
  target.innerHTML=art('<ellipse cx="36" cy="112" rx="27" ry="4" fill="#101622" opacity=".55"/>'+
    '<g stroke="#202537" stroke-width="1.6" stroke-linejoin="round"><path d="M25 70h22l-2 31h-8l-1-22-2 22h-9Z" fill="#414d68"/><path d="M24 100h11v8H20v-4Zm14 0h10l5 4v4H38Z" fill="#c5cbd9"/>'+
    '<path d="m24 38-9 9-2 21 6 3 5-9 2-13m22-11 10 9 1 21-6 3-5-9-2-13" fill="'+skin+'"/>'+
    '<path d="m24 38 8-4h8l8 4 7 7-5 12-5-3 '+(form?'2 20H25l2-20':'3 20H24l3-20')+'-5 3-5-12Z" fill="'+(souvenir||garment)+'"/>'+
    '<path d="M32 30h8v10h-8z" fill="'+skin+'"/><path d="M25 15h22v13l-4 8H30l-5-8Z" fill="'+skin+'"/><path d="'+(cut[state.hair]??cut.crop)+'" fill="'+hair+'"/></g>'+
    '<path d="M29 23h3m8 0h3m-9 7h4" stroke="#352838" fill="none" stroke-width="1.5"/>'+
    (souvenir?'<text x="36" y="57" text-anchor="middle" fill="#353b56" font-size="6" font-family="monospace">I ♥ '+shortName+'</text>':jacket)+accessory,'0 0 72 117');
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
