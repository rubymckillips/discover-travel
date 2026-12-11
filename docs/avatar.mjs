const outfits = [
  ['#f2d994','#9e3b30','PRAGUE','ASTRONOMICAL CLUB'],
  ['#c3a9e9','#593d79','VIENNA','WALTZ CLUB'],
  ['#cf8c59','#613d28','MUNICH','PRETZEL SOCIETY'],
  ['#9bc8b6','#2c5e4f','ZÜRICH','ALPINE CLUB'],
  ['#ff994f','#61301c','AMSTERDAM','CANAL CYCLING'],
  ['#f2a9bb','#784452','PARIS','SKETCH CLUB'],
  ['#e0bf82','#61482d','VENICE','CARNIVAL CLUB'],
  ['#c77a64','#64392f','ROME','MOSAIC CLUB'],
  ['#a9c8a1','#39573d','KRAKÓW','DRAGON CLUB'],
  ['#81cde2','#234b60','BUDAPEST','BATH CLUB']
];
const skins={'🧑🏻':'#f2bf9d','🧑🏼':'#dca887','🧑🏽':'#be825f','🧑🏾':'#966043','🧑🏿':'#694535'};
const hairs={crop:'#332620',wave:'#4d3129',bob:'#25252a'};
const palettes={olive:'#657351',ink:'#526b88',rust:'#a95546'};

export function renderAvatar(target, passport, city = passport.equipped) {
  const outfit=outfits[city];
  target.style.setProperty('--skin',skins[passport.avatar]??skins['🧑🏻']);
  target.style.setProperty('--hair',hairs[passport.hair]??hairs.crop);
  target.style.setProperty('--shirt',outfit?.[0]??palettes[passport.clothing]??palettes.olive);
  target.style.setProperty('--shirt-ink',outfit?.[1]??'#f3ecd7');
  target.dataset.hair=Object.hasOwn(hairs,passport.hair)?passport.hair:'crop';
  target.innerHTML='<div class="figure-shadow"></div><div class="figure-legs"><i></i><i></i></div><div class="figure-arms"><i></i><i></i></div>'+
    '<div class="figure-shirt"><span>'+(outfit ? 'I ♥ '+outfit[2] : '')+'</span><small>'+(outfit?.[3]??'')+'</small></div>'+
    '<div class="figure-neck"></div><div class="figure-head"><i class="figure-hair"></i><i class="figure-face"></i></div>';
}

export function renderSwatch(target, id) {
  const outfit=outfits[id];
  target.style.setProperty('--shirt',outfit[0]);
  target.style.setProperty('--shirt-ink',outfit[1]);
  target.innerHTML='<div class="swatch-shirt"><span>I ♥ '+outfit[2]+'</span><small>'+outfit[3]+'</small></div>';
}
