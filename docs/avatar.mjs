const cityNames=['PRAGUE','VIENNA','MUNICH','ZÜRICH','AMSTERDAM','PARIS','VENICE','ROME','KRAKÓW','BUDAPEST'];
const teeBlack='#17191d';
export const catalog = {
  hair:[
    {id:'crop',name:'Short crop',detail:'A close, textured cut',color:'#382d3e'},
    {id:'wave',name:'Side part',detail:'Swept fringe',color:'#58403c'},
    {id:'bob',name:'Chin-length bob',detail:'Center-parted layers',color:'#282738'},
    {id:'long',name:'Long waves',detail:'Loose waves below the shoulders',color:'#604439'},
    {id:'straight',name:'Long straight hair',detail:'Center part and straight lengths',color:'#463335'},
    {id:'braid',name:'Long braid',detail:'Side braid with a small tie',color:'#533c33'}
  ],
  hairColor:[
    {id:'natural',name:'Style default',detail:'The original shade',color:'#644936'},
    {id:'black',name:'Black',detail:'Soft black',color:'#20212b'},
    {id:'brown',name:'Chestnut',detail:'Warm brown',color:'#684434'},
    {id:'blonde',name:'Golden blonde',detail:'Warm honey tones',color:'#ba925a'},
    {id:'copper',name:'Copper',detail:'Warm auburn',color:'#a65a43'},
    {id:'silver',name:'Silver',detail:'Cool ash gray',color:'#a2a5b0'}
  ],
  clothing:[
    {id:'olive',name:'Station jacket',detail:'Zip front · slate',color:'#7c93a1'},
    {id:'ink',name:'Ribbed pullover',detail:'Crew neck · midnight',color:'#656d9a'},
    {id:'rust',name:'Field overshirt',detail:'Patch pockets · mauve',color:'#a98da1'},
    {id:'hoodie',name:'Platform hoodie',detail:'Soft fleece · moss',color:'#75846e'},
    {id:'denim',name:'Denim jacket',detail:'Button front · stonewashed blue',color:'#6787a4'},
    {id:'stripe',name:'Striped Breton top',detail:'Cotton jersey · cream and navy',color:'#e2d7bd'}
  ],
  pants:[
    {id:'slate-jeans',name:'Slate jeans',detail:'Straight leg · dark blue',color:'#465970'},
    {id:'washed-jeans',name:'Washed jeans',detail:'Relaxed fit · light denim',color:'#7799b0'},
    {id:'cargo',name:'Cargo trousers',detail:'Side pockets · olive',color:'#7a8063'},
    {id:'cord',name:'Corduroy trousers',detail:'Fine wale · tobacco',color:'#9a6c51'},
    {id:'black-tailored',name:'Tailored trousers',detail:'Pressed crease · charcoal',color:'#353b49'}
  ],
  accessories:[
    {id:'plain',name:'No accessory',detail:'Use the original outfit',color:'#8994ab'},
    {id:'glasses',name:'Round glasses',detail:'Thin silver frames',color:'#b7bdcf'},
    {id:'bag',name:'Crossbody bag',detail:'Canvas strap and front pocket',color:'#a4a5bc'},
    {id:'cap',name:'Rail cap',detail:'Indigo twill and a short brim',color:'#78859f'},
    {id:'scarf',name:'Station scarf',detail:'Terracotta wool with woven bands',color:'#b26b66'},
    {id:'camera',name:'Pocket camera',detail:'Silver compact with a teal strap',color:'#7fb6b0'},
    {id:'sunglasses',name:'Amber sunglasses',detail:'Honey frames with smoked lenses',color:'#cf9b58'}
  ],
  jewelry:[
    {id:'plain',name:'No jewelry',detail:'Keep your current outfit',color:'#8994ab'},
    {id:'hoops',name:'Gold hoop earrings',detail:'Polished gold with a warm highlight',color:'#e0b868'},
    {id:'pearls',name:'Pearl necklace',detail:'Cream pearls on a short strand',color:'#ede3d0'},
    {id:'pendant',name:'Blue glass pendant',detail:'Faceted teal glass on a fine chain',color:'#71bec3'}
  ]
};
const skins={'🧑🏻':'#efc2a7','🧑🏼':'#dba78b','🧑🏽':'#b98064','🧑🏾':'#916149','🧑🏿':'#674635'};
const textile='<path d="m18 27 4-3v29h19v3H22V27Zm22-14 6 1 8 10-6 4-5-6Z" fill="#24384e" opacity=".19"/><path d="M24 29v21m16-21v21m-16 3h16" fill="none" stroke="#f5e9dd" stroke-opacity=".38" stroke-width=".8"/>';
const shirt='M17 11 26 7 32 13 38 7 47 11 56 24 47 31 43 25 43 57H21V25l-4 6-9-7Z';
const art=(body,view='0 0 64 64')=>'<svg viewBox="'+view+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+body+'</svg>';
const line=(d,color='#202537',width=2)=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linejoin="round" stroke-linecap="round"/>';
function shirtPrint(city) {
  const size = city.length>=8 ? 5.15 : city.length>=6 ? 5.9 : 6.7;
  return '<g fill="#f6f2e8"><path d="M-7 1h4v.9h-1.5v5.1h1.5v.9h-4V7h1.5V1.9H-7z"/>'+
    '<path d="M3 8.6-.1 5.5C-2 3.5.9.9 3 3 5.1.9 8 3.5 6.1 5.5Z" fill="#e23a49"/>'+
    '<text x="0" y="15.2" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="'+size+'">'+city+'</text></g>';
}
export function renderAvatar(target, state, view='0 0 128 222') {
  const skin=skins[state.avatar]??skins['🧑🏻'];
  const hairStyle=catalog.hair.find(item=>item.id===state.hair)??catalog.hair[0];
  const hair=catalog.hairColor.find(item=>item.id===state.hairColor&&item.id!=='natural')?.color??hairStyle.color;
  const trousers=catalog.pants.find(item=>item.id===state.pants)??catalog.pants[0];
  const garment=(catalog.clothing.find(item=>item.id===state.clothing)??catalog.clothing[0]).color;
  const souvenir=state.equipped!=null && Boolean(cityNames[state.equipped]);
  const woman=state.form==='woman';
  const city=souvenir ? cityNames[state.equipped] : '';
  const cut={
    crop:'M41 46Q37 40 39 31q2-12 12-16 7-4 18-2 14 2 19 14l1 14-7 5-2-11q-6-7-17-5l-11 5-5 10Z',
    wave:'M40 48q-5-7-3-17 2-11 13-15 7-5 17-3 14 2 20 12 5 8 1 20l-5 3-3-11q-4-7-9-9-3 8-10 9l-10-4q-5 3-6 13Z',
    bob:'M36 72q5-9 1-24-4-17 4-26 8-11 22-11 17 0 24 12 6 10 2 27-1 13 4 21-7 5-16 1l2-26q-1-11-8-17-4-3-8-3-10 1-16 13l3 29q-4 6-14 4Z',
    long:'M34 89q6-10 2-21-3-10 0-18-3-16 5-28 7-10 23-11 18 1 24 15 6 11 3 23 2 10-2 19-3 10 4 23-8 4-16-1-5-10-4-17 4-11 1-21 3-14-3-20l-7-5q-11 4-16 14l2 14q-5 13-1 23 3 8-4 13-6 4-13 1Z',
    straight:'M35 87q6-15 3-35-4-20 5-31 7-10 21-10 16 1 23 15 6 10 3 26l3 36q-7 2-14-1l-3-32q3-15-3-23l-9-6q-10 6-14 16l2 45q-9 4-17 0Z',
    braid:'M38 56q-4-12-2-25 3-12 14-16 9-5 19-2 12 2 18 13 5 9 0 24l-5 3-3-17q-3-8-11-10-7 6-15 7l-6 8v13Z'
  };
  const outline='#252d3e';
  const details={
    hoodie:line('M48 85q16 12 32 0M57 93v12m14-12v12m-19 14 6-6h12l6 6','#384b42',1.8),
    denim:line('M53 85l11 8 11-8m-11 8v43m-15-25 10 2m10 0 10-2M48 98v35m32-35v35','#354c64',1.5)+'<g fill="#d7bc90"><circle cx="65" cy="102" r="1.2"/><circle cx="65" cy="112" r="1.2"/><circle cx="65" cy="122" r="1.2"/></g>',
    stripe:'<g fill="#385576" opacity=".9">'+[96,104,112,120,128].map(y=>'<path d="M46 '+y+'h36v3H46z"/>').join('')+'</g>'
  };
  const jersey=details[state.clothing] ?? (state.clothing==='olive'
    ? line('M64 90v40m-17-14h9m16 0h9','#455a66',1.8)+'<path d="m58 83 6 8 7-8m-7 8v7" fill="#a7b8bb" stroke="#455a66" stroke-width="1.4"/>'
    : state.clothing==='rust'
    ? line('M64 90v40m-17-21h11v12H47zm23 0h11v12H70z','#634e62',1.7)
    : line('M44 132h40m-37 4h34m-27-48 5 6h10l5-6','#41496c',1.5));
  const accessory={
    glasses:'<g stroke="#d8ece8" stroke-width="1.65" fill="#e0f6fa" fill-opacity=".12"><circle cx="54" cy="48" r="6"/><circle cx="74" cy="48" r="6"/><path d="M60 48h8m-20 0h-4m36 0h4" fill="none"/></g>',
    bag:line('m43 86 44 47','#30384d',5)+'<path d="M76 123h19v23H76z" rx="3" fill="#a6a8c2" stroke="#41465e"/>'+line('M80 130h11m-11 5h7','#505773',1.4),
    cap:'<path d="M40 34V23l11-9h21l14 10v11Zm33 0h19l-6 6H73" fill="#718597" stroke="#293548" stroke-width="2"/>'
    ,scarf:'<path d="m53 73 21-1 6 10-12 4 7 22-8 3-9-26-12-4Z" fill="#b26b66" stroke="#592f42" stroke-width="1.5"/>'+line('m51 79 24-3m-6 24 4-1m-3 6 5-2','#efb292',1.4),
    camera:line('m46 86 24 35m12-38-13 36','#6eb4b0',2)+'<rect x="56" y="112" width="26" height="16" rx="2" fill="#bac8cf" stroke="#284854"/><circle cx="69" cy="121" r="5" fill="#405371" stroke="#40515a"/>',
    sunglasses:'<path d="M45 44h15l3 3h3l3-3h15l-2 11H70l-3-5h-6l-3 5H47Z" fill="#3c3447" stroke="#d9a15b" stroke-width="1.7"/>'
  }[state.accessories]??'';
  const jewelry={
    hoops:'<g fill="none" stroke="#edc771" stroke-width="2"><ellipse cx="39" cy="58" rx="3.4" ry="5.4"/><ellipse cx="89" cy="58" rx="3.4" ry="5.4"/></g>',
    pearls:'<path d="M55 81q9 12 18 0" stroke="#f2e0ca" stroke-width="3.2" stroke-dasharray="1 2.6" fill="none" stroke-linecap="round"/>',
    pendant:'<path d="m54 80 10 13 10-13" fill="none" stroke="#e0c281"/><path d="m64 89 4 5-4 5-4-5Z" fill="#79c9cc" stroke="#3b7183"/>'
  }[state.jewelry]??'';
  const face=woman?
    'M44 38q2-10 10-13 5-3 11-3 13 0 19 12l-1 17q-.5 9-6 14-6 7-13 9-7-2-13-9-6-5-7-14Z':
    'M43 37q2-10 11-14 6-3 12-3 13 1 19 14l1 17q-1 10-7 16-6 6-15 7-9-1-14-7-6-5-7-16Z';
  const body=woman?'M45 85l13-7h12l13 7 14 8-6 20-9-3-4 13 8 15H42l8-15-4-13-9 3-6-20Z':'M45 83l13-5h12l13 5 18 9-8 21-10-5 1 30H44l1-30-10 5-8-21Z';
  const pants=woman?'M45 134h38l-2 41-3 24H65l-1-44-2 44H49l-4-25Z':'M43 133h42l-1 66H68l-4-45-4 45H44Z';
  const layer = target.id || 'wardrobe-figure';
  const shadeId=layer+'-shade';
  const shineId=layer+'-shine';
  const hairTexture={
    crop:'M43 33q5-13 18-15m-12 13q9-10 20-11m0-3q10 2 15 12m-8-7q6 3 9 13',
    wave:'M42 35q6-15 17-17m-12 15q8-13 20-13m-5 13q6-4 9-11 9 3 13 13',
    bob:'M41 66q4-13 0-22-4-15 6-23m-2 17q4-14 16-19m6-2q13 4 17 17m-3 7q2 10-1 24m6-19q-2 11 2 23',
    long:'M40 85q7-11 1-24-4-9 1-18-3-13 6-22m-2 21q7-20 15-23m6-2q15 6 17 21 1 7-2 13m4-2q3 8-2 20-3 10 2 17m-7-30q-6 13 0 24',
    straight:'M41 83l2-35q-4-16 7-27m-4 22q3-16 15-23m7-2q12 4 15 18l-1 23 3 24m3-42v30l2 11',
    braid:'M42 48q-5-13 2-24 7-8 18-8m-14 21q5-12 16-15m7-2q10 5 13 18'
  };
  const braid=state.hair==='braid'?'<path d="M81 45q9-1 10 11l-3 12 3 9-5 7-5-6 1-10-3-10Z" fill="'+hair+'" stroke="#252d3e" stroke-width="1.2"/>'+line('m82 51 8 5-9 4 8 5-7 4 7 5-7 3','#e8c8a4',.85)+line('m82 79 6 1','#90bba7',2):'';
  const pantDetail={
    cargo:'<path d="M46 151h12v17H46zm24 0h12v17H70z" fill="#626952" stroke="#465344" stroke-width="1.3"/>'+line('M46 155h12m12 0h12','#a7ac81',1),
    cord:line('M49 142v53m4-48v48m22-48v48m4-53v53','#d5a17a',.8),
    'black-tailored':line('M51 139l-1 56m26-56 1 56','#8794a3',1)
  }[trousers.id]??line('M46 171q5-2 11 0m13 0q6-2 11 0','#9bb8c1',.85);
  const hairGloss=line(hairTexture[state.hair]??hairTexture.crop,'#ecd2be',1.25).replace('<path','<path opacity=".33"');
  const complexion='<path d="M46 38q4-9 13-12l-5 13-5 12 4 13 8 7q-8-3-12-10-5-7-3-23Z" fill="#fff4e1" opacity=".19"/>'+
    '<path d="M75 28q10 6 10 20-1 13-8 19-7 5-12 5 10-5 12-15 3-11-2-29Z" fill="#482f40" opacity=".15"/>'+
    '<ellipse cx="51" cy="56" rx="4.8" ry="2.8" fill="#dc7f76" opacity=".28"/><ellipse cx="77" cy="56" rx="4.8" ry="2.8" fill="#dc7f76" opacity=".28"/>';
  const eyes='<g fill="#f6eee4" stroke="#4b4143" stroke-width=".65"><path d="M48.8 47.6q4.8-4 9.3-.4-3.7 3.5-9.3.4Z"/><path d="M69.9 47.2q4.3-3.6 9.2.4-5.3 3.1-9.2-.4Z"/></g>'+
    '<g fill="#594748"><circle cx="54" cy="47.2" r="1.7"/><circle cx="74" cy="47.2" r="1.7"/></g><g fill="#292735"><circle cx="54" cy="47.1" r=".85"/><circle cx="74" cy="47.1" r=".85"/></g><g fill="#f5f1e8"><circle cx="54.5" cy="46.7" r=".48"/><circle cx="74.5" cy="46.7" r=".48"/></g>';
  target.innerHTML=art(
    '<defs><linearGradient id="'+shadeId+'" x2="1" y2="1"><stop stop-color="#26374c" stop-opacity="0"/><stop offset="1" stop-color="#192b3c" stop-opacity=".38"/></linearGradient><linearGradient id="'+shineId+'" x2="1" y2="1"><stop stop-color="#fff1d8" stop-opacity=".30"/><stop offset="1" stop-color="#fff1d8" stop-opacity="0"/></linearGradient></defs>'+
    '<ellipse cx="64" cy="213" rx="38" ry="5" fill="#121e2b" opacity=".55"/>'+
    '<g stroke="'+outline+'" stroke-width="2" stroke-linejoin="round">'+
    '<path d="'+pants+'" fill="'+trousers.color+'"/><path d="M46 199h16v11H36v-5Zm20 0h16l10 6v5H66Z" fill="#d0d7d6"/>'+
    '<g id="'+layer+'-hands" fill="'+skin+'" stroke-width="1.4"><path d="M38 102l-6 13-3 20-2 6 1 6q.6 2 2.1 1.4l1-4-.1 6.2q1.3 2 2.6-.1l.6-5.7-.1 5.9q1.5 1.8 2.7-.3l.5-6.4.5 3.4q1.7 1.4 2.4-.7l-.1-7.4 2.8 1.1q2-.7 1.2-2.6l-3.1-3.5.6-11 6-13Z"/>'+
    '<path d="m90 102 6 13 3 20 2 6-1 6q-.6 2-2.1 1.4l-1-4 .1 6.2q-1.3 2-2.6-.1l-.6-5.7.1 5.9q-1.5 1.8-2.7-.3l-.5-6.4-.5 3.4q-1.7 1.4-2.4-.7l.1-7.4-2.8 1.1q-2-.7-1.2-2.6l3.1-3.5-.6-11-6-13Z"/></g>'+
    '<path d="'+body+'" fill="'+(souvenir?teeBlack:garment)+'"/><path d="'+body+'" fill="url(#'+shadeId+')" stroke="none"/><path d="'+body+'" fill="url(#'+shineId+')" stroke="none"/>'+
    '<path d="M57 67h14v14l-7 6-7-6Z" fill="'+skin+'"/>'+
    '<path d="M44 46q-9-5-8 4 0 7 9 6m39-10q9-5 8 4 0 7-9 6" fill="'+skin+'"/>'+
    '<path d="'+face+'" fill="'+skin+'"/><path d="'+(cut[state.hair]??cut.crop)+'" fill="'+hair+'"/></g>'+
    '<path d="M46 139h7l-2 38-1 20h-4Zm27 4h8l-1 29-4 25h-4Z" fill="#7892a7" opacity=".32"/>'+
    complexion+hairGloss+braid+pantDetail+
    '<path d="m48 88 5-4 8 5-9 7-3 35h-5l1-22Z" fill="#f6e9d6" opacity=".18"/>'+
    '<path d="M47 181l3 14m29-14-2 14M53 140l-4 11m26-11 4 11M39 208h21m8 0h21" stroke="#29394e" stroke-width="1.5" fill="none"/>'+
    '<path d="M49 42q4-2 9-1m12 0q5-1 9 1" stroke="'+hair+'" stroke-width="1.6" fill="none"/>'+
    eyes+line('M63 50q0 4-2 6 1 2 4 1','#87574e',.85)+
    '<path d="M58 63q6 2.2 12 0-5.7 5.1-12 0Z" fill="#a75f59"/><path d="M59 63.5q5.3 1.4 10 0" fill="none" stroke="#673d42" stroke-width=".7"/>'+
    '<path d="M30 139q2-3 5-2l-1 5-4 1Zm68 0q-2-3-5-2l1 5 4 1Z" fill="#f6d4bc" opacity=".35"/>'+
    line('m36 137-2 2m58-2 2 2m-65 4 1 .2m68-.2-1 .2','#754f49',.6)+
    line('M41 205h13m-10-2h8m20 2h12m-12-2h8','#7a8a97',1)+
    line('m47 113-1 14m35-14 1 14m-33 17-1 24m31-24 1 25','#263349',.8)+
    (woman?'<circle cx="42" cy="55" r="1.8" fill="#e2eee3"/><circle cx="86" cy="55" r="1.8" fill="#e2eee3"/>':'')+
    line('M46 97l-7 12m43-12 7 12M47 135h34',souvenir?'#627581':'#29394e',1.35)+
    (souvenir?'<g transform="translate(64 100)">'+shirtPrint(city)+'</g>':jersey)+accessory+jewelry,view);
}
export function renderSwatch(target, id, category='shirts', state={}) {
  if(category==='shirts'){
    target.innerHTML=art('<path d="'+shirt+'" fill="'+teeBlack+'" stroke="#31405b" stroke-width="2"/>'+textile+line('m26 8 6 7 6-7m-16 44h20','#556282',1)+'<g transform="translate(32 28) scale(.56)">'+shirtPrint(cityNames[id])+'</g>');
    return;
  }
  const item=catalog[category].find(entry=>entry.id===id);
  if(category==='hair' || category==='hairColor') {
    renderAvatar(target,{...state,hair:category==='hair'?id:state.hair,hairColor:category==='hairColor'?id:state.hairColor},'27 9 74 83');
  } else if(category==='pants') {
    renderAvatar(target,{...state,pants:id},'32 132 64 85');
  } else if(category==='clothing') {
    renderAvatar(target,{...state,equipped:null,clothing:id,accessories:'plain',jewelry:'plain'},'22 76 84 65');
  } else {
    const shapes={
      plain:line('M19 32h26','#a7b6be',2),
      glasses:'<g fill="#648aa5" fill-opacity=".35" stroke="#c2d0e1" stroke-width="3"><circle cx="20" cy="32" r="10"/><circle cx="44" cy="32" r="10"/><path d="M30 30q2-4 4 0m-24-2-6-2m50 2 6-2" fill="none"/></g>'+line('m15 29 5-4m19 4 5-4','#def5f4',1.4),
      bag:'<path d="M17 31Q20 12 44 8l2 6q-18 5-23 21" fill="#7b8f9c"/><rect x="14" y="26" width="36" height="29" rx="7" fill="#aea1bc" stroke="#443955" stroke-width="2"/><path d="M14 34h36v7H14Z" fill="#7c7197"/><rect x="27" y="37" width="10" height="7" rx="2" fill="#e2c581"/>'+line('M21 49h21','#675779',1.5),
      cap:'<path d="M10 36V25l8-9h20l10 11v9Z" fill="#5b7c9c" stroke="#273b62" stroke-width="2"/><path d="M11 33h38l9 6-5 4H36l-7-6H10Z" fill="#42627d"/>'+line('M13 31h32m-24-12-5 9','#adc3d8',1.4),
      scarf:'<path d="M18 13q14-8 27 3l-6 12 7 23-9 4-10-24-7-2-3 19-10-2 6-29Z" fill="#b96462" stroke="#69374c" stroke-width="2"/>'+line('m15 22 23-8m-19 13 21-6m-6 19 8-3m-6 9 8-3m-30-9 6 1','#ebb28e',2),
      camera:'<path d="M9 23h13l4-6h14l4 6h11v26H9Z" fill="#aebfcb" stroke="#2c4e62" stroke-width="2"/><path d="M9 28h46v16H9Z" fill="#4a798c"/><circle cx="33" cy="36" r="10" fill="#203452" stroke="#c5d8dc" stroke-width="2"/><circle cx="33" cy="36" r="5" fill="#80b7c4"/><rect x="44" y="25" width="6" height="4" fill="#edca86"/>',
      sunglasses:'<path d="M5 22h21l6 4 6-4h21l-3 17H39l-6-9h-3l-6 9H8Z" fill="#3f3850" stroke="#dba95f" stroke-width="3"/>'+line('m11 27 10-2m20 2 10-2','#c8a0a8',1.6),
      hoops:'<g fill="none" stroke="#c89745" stroke-width="5"><ellipse cx="20" cy="33" rx="10" ry="17"/><ellipse cx="44" cy="33" rx="10" ry="17"/></g><path d="M15 21q-8 10-2 20m26-20q-8 10-2 20" stroke="#ffe0a3" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="16" r="3" fill="#f3d78f"/><circle cx="44" cy="16" r="3" fill="#f3d78f"/>',
      pearls:'<path d="M12 14q-2 27 20 34 22-7 20-34" fill="none" stroke="#a59a9d" stroke-width="1.3"/>'+[[12,17],[14,25],[17,33],[23,40],[32,45],[41,40],[47,33],[50,25],[52,17]].map(([x,y])=>'<circle cx="'+x+'" cy="'+y+'" r="3.8" fill="#f3e6d1" stroke="#ab91a0" stroke-width=".9"/>').join(''),
      pendant:line('M12 12q4 22 20 30 16-8 20-30','#ddb976',2)+'<path d="m32 35 9 10-9 12-9-12Z" fill="#5faab0" stroke="#294e66" stroke-width="1.7"/><path d="m32 37 4 8-4 9-4-9Z" fill="#b1e3d4"/>'
    };
    target.innerHTML=art(shapes[id]);
  }
}
