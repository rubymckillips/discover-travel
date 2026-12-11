import {cities} from './cities.mjs?v=planner-11';
import {clock, planDay, connections} from './planner.mjs?v=planner-11';

import {drawMap, points, pointsPerVisit, purchase, recordVisit, shirtUnlocked, souvenirPrice, unlockable} from './passport.mjs?v=souvenirs-5';

import {catalog, renderAvatar, renderSwatch} from './avatar.mjs?v=studio-10';
import {icon, transportArt} from './icons.mjs?v=studio-10';
import {convert, dualPrice} from './money.mjs';

const get = id => document.getElementById(id);
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const settings = {base:'', seen:{}, saved:[]};
try { Object.assign(settings, JSON.parse(localStorage.getItem('discover-settings'))); } catch {}
function saveSettings() {
  try { localStorage.setItem('discover-settings',JSON.stringify(settings)); } catch {}
}

const baseAliases = {praha:'0',prag:'0',wien:'1',munchen:'2',muenchen:'2',venezia:'6',roma:'7'};
const extraBases = [
  ['London',51.51,-0.13],['Berlin',52.52,13.41],['Madrid',40.42,-3.70],
  ['Barcelona',41.39,2.17],['Lisbon',38.72,-9.14],['Florence',43.77,11.26],
  ['Copenhagen',55.68,12.57],['Brussels',50.85,4.35],['Milan',45.46,9.19],
  ['Dublin',53.35,-6.26],['Warsaw',52.23,21.01],['Athens',37.98,23.73]
].map(([name,lat,lon]) => ({id:name,name,lat,lon}));
const normalize = value => value.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().trim();
const lookupHome = value => {
  const name = normalize(value.split(',')[0]);
  return [...cities,...extraBases].find(city => normalize(city.name)===name) ??
    cities[baseAliases[name]] ?? {id:value,name:value};
};
const titles = {planner:'Plan a day',passport:'Travel map',saved:'Saved itineraries',shop:'Souvenir shop'};
const tips = {
  planner:'Name your destination and describe what you want to do. You can ask for two days and a half day, set a budget, or mention the stops you want to see. Build the plan, then save it for later.',
  passport:'The diamond marks your semester home. Drag or zoom the map. Select a city marker or a city button to go to its planner.',
  stamp:'Choose the city, the specific place you visited, and how you got there. Your first check-in at each place earns points. A first visit to a city adds it to your map and unlocks its shirt.',
  saved:'Saved plans stay in this browser. Open a plan to revisit the schedule, or remove it when you no longer need it.',
  shop:'Choose Hair, Accessories, Jewelry, Clothes, or City shirts. Select an item to preview it on your traveler, then equip it or spend points to keep it. You can change your traveler and skin tone for free.'
};
const helpNames={...titles,stamp:'Stamp a place'};
const guideVersion='field-guide-3:';
let home = null;
let current = null;
let view = 'planner';
let activeTip = 'planner';
let category = 'clothing';
let countries = [];
let markers = [];
const camera = {zoom:1,x:0,y:0};
let drag = null;
fetch(new URL('./europe.json', import.meta.url)).then(response => {
  if (!response.ok) throw new Error('Unable to load map boundaries');
  return response.json();
}).then(data => {
  countries = data;
  if (view==='passport') renderMap();
}).catch(()=>{
  if (home) status('Map boundaries could not load. City links and trip logs are available.');
});

get('home-options').innerHTML = [...cities,...extraBases].map(city => '<option value="'+city.name+'"></option>').join('');
for (const id of ['city','visit-city']) {
  get(id).innerHTML = cities.map(city => '<option value="'+city.id+'">'+city.name+' · '+city.country+'</option>').join('');
}
get('map-cities').innerHTML = cities.map(city=>'<button type="button" data-city="'+city.id+'">'+city.name+'</button>').join('');

function startWorkspace() {
  home = lookupHome(settings.base);
  get('setup').hidden = true;
  get('workspace').hidden = false;
  get('change-base').hidden = false;
  get('profile').hidden = false;
  get('menu').hidden = false;
  renderAvatar(get('mast-avatar'),passport);
  get('home-tag').textContent = home.name;
  if (cities[home.id]) get('city').value = home.id;
  showView('planner');
}

get('home-form').addEventListener('submit',event=>{
  event.preventDefault();
  const base=get('home').value.trim();
  if (!base) return;
  settings.base=base;
  const form=document.querySelector('[name="avatar-form"]:checked').value;
  if (!passport.form || passport.form!==form) {
    passport.form=form;
    passport.hair=form==='woman'?'long':'crop';
    savePassport();
  }
  settings.seen ??= {};
  saveSettings();
  startWorkspace();
  if (!get('guide').open) get('prompt').focus();
});
get('change-base').onclick=()=>{
  get('workspace').hidden=true;
  get('change-base').hidden=true;
  get('profile').hidden=true;
  get('menu').hidden=true;
  document.querySelector('[name="avatar-form"][value="'+(passport.form??'man')+'"]').checked=true;
  get('setup').hidden=false;
  get('home').value=settings.base;
  get('home').focus();
};
get('help').onclick=()=>showTip(view);
get('guide').addEventListener('close',()=>{
  settings.seen[guideVersion+activeTip]=true;
  saveSettings();
  if (activeTip==='passport' && view==='passport' && !settings.seen[guideVersion+'stamp']) showTip('stamp');
  if (activeTip==='planner' && view==='planner') get('prompt').focus();
});
get('profile').onclick=()=>showView('shop');
get('open-shop').onclick=()=>showView('shop');
get('brand-icon').innerHTML=icon('compass');
get('base-edit').innerHTML=icon('edit');
get('menu').innerHTML=icon('menu');
get('open-shop').innerHTML=icon('shop')+' Shop';
get('menu').onclick=()=>get('menu-dialog').showModal();
get('menu-items').innerHTML=Object.entries(tips).map(([key,description])=>
  '<article><b>'+helpNames[key]+'</b><p>'+description+'</p><button type="button" data-tip="'+key+'">Show tip</button></article>').join('');
get('menu-items').onclick=event=>{
  const key=event.target.dataset.tip;
  if (!key) return;
  get('menu-dialog').close();
  showTip(key);
};
for (const element of document.querySelectorAll('[data-icon]')) element.innerHTML=transportArt(element.dataset.icon);
get('trip-form').addEventListener('submit', event => {
  event.preventDefault();
  const prompt = get('prompt').value.trim();
  if (!prompt) return;
  const text=normalize(prompt);
  const matches=cities.map(city=>({city,index:text.search(new RegExp('(?:^|[^a-z])'+normalize(city.name)+'(?:$|[^a-z])'))})).filter(match=>match.index>=0);
  const destination=matches.find(({city})=>new RegExp('(?:going|traveling|travelling|trip|heading) to '+normalize(city.name)+'(?:$|[^a-z])').test(text));
  const named=(destination??matches.sort((a,b)=>a.index-b.index)[0])?.city;
  if (named) get('city').value=named.id;
  current = {
    city:get('city').value, prompt, start:get('start').value || '10:00',
    minutes:Number(get('hours').value)*60, budget:Number(get('budget').value), budgetCurrency:'USD'
  };
  try {
    const day=render();
    if(day.itinerary.length) markPlanned(current.city);
    get('plan-feedback').hidden=false;
    get('plan-feedback').textContent='Itinerary for '+cities[current.city].name+' is ready to review.';
    get('results').focus({preventScroll:true});
    get('answer').scrollIntoView({block:'start'});
  } catch (error) {
    get('plan-feedback').hidden=false;
    get('plan-feedback').textContent='The itinerary could not load. Please check your trip settings and try again.';
    console.error(error);
  }
});

function render() {
  if (!current) return;
  const city = cities[current.city];
  get('answer').hidden = false;
  get('visit-city').value = city.id;
  updateStops();
  const day = planDay(city, current);
  get('results').tabIndex=-1;
  get('result-actions').hidden=!day.itinerary.length;
  get('results').innerHTML = '<p class="eyebrow">'+city.country+' · YOUR DAY</p><h2>'+city.name+'</h2>'+
    (day.itinerary.length ? '<p class="summary">'+day.itinerary.length+' stops · '+(day.days>1?day.days+' days · ':'')+Math.floor(day.elapsed/60)+'h '+day.elapsed%60+'m · est. '+dualPrice(day.cost,city.currency)+'</p>'+
    (day.wanted.length ? '<p class="matched">Matched interests: '+day.wanted.join(', ')+'</p>' : '')+
    (day.missed.length ? '<p class="matched">Couldn’t fit: '+day.missed.join(', ')+'. Try adding time or increasing the budget.</p>' : '')+
    '<ol class="timeline">'+day.itinerary.map((stop,index) => (day.days>1 && day.itinerary[index-1]?.day!==stop.day ? '<li class="day-divider">Day '+stop.day+(day.halfDay&&day.days===stop.day?' · Half day before departure':'')+'</li>' : '')+'<li><time>'+clock(stop.at)+'</time><div><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(stop.name+' '+city.name)+'">'+stop.name+' ↗</a><p>'+stop.description+'</p><small>'+stop.minutes+' min on site · '+dualPrice(stop.cost,city.currency)+(stop.transfer ? ' · Allow '+stop.transfer+' min from prior stop' : '')+'</small>'+(stop.source?' · <a class="stop-source" href="'+stop.source+'" target="_blank" rel="noopener">Hours and menu ↗</a>':'')+'<br><button type="button" class="log-stop" data-stop="'+stop.id+'">Log this stop</button></div></li>').join('')+'</ol><small>Budget applied: '+dualPrice(day.limit,city.currency)+'. Prices are estimates using <a href="https://www.ecb.europa.eu/stats/shared/pdf/eurofxref.pdf?81c58fd6557775abd16e9a86cf5a93ed=" target="_blank" rel="noopener">ECB rates from Dec 11, 2026</a>. Check opening hours, tickets and directions.</small>'
    : '<p>No stops fit these limits. Try more time, a larger budget, or a different preference.</p>');
  const routes = connections(home,city);
  get('transport').innerHTML = '<h3>'+ (routes.length ? escapeText(home.name)+' → '+city.name : 'Getting around '+city.name)+'</h3>'+
    (routes.length ? '<p>Start with '+routes[0].name.toLowerCase()+' for convenience and compare coach fares for a lower price. Check date-specific availability.</p><div class="routes">'+routes.map(route => '<a target="_blank" rel="noopener" href="'+route.url+'"><b>'+icon(route.icon)+' '+route.name+' ↗</b><small>'+route.note+'</small></a>').join('')+'</div>'
    : '<p>You’re planning a day in your home city. Use the stop links to check local directions.</p>');
  return day;
}

const passport = {visits:{}, owned:[], planned:[], equipped:null, avatar:'🧑🏻', hair:'crop', hairColor:'natural', clothing:'olive', pants:'slate-jeans', accessories:'plain', jewelry:'plain'};
try {
  const saved = JSON.parse(localStorage.getItem('discover-passport'));
  if (saved && Array.isArray(saved.owned) && saved.visits) Object.assign(passport,saved);
} catch {}
for(const plan of settings.saved){
  if(plan.budgetCurrency!=='USD'){
    plan.budget=Math.round(convert(plan.budget,'EUR','USD')*100)/100;
    plan.budgetCurrency='USD';
  }
  if(!passport.planned.includes(plan.city)) passport.planned.push(plan.city);
}
saveSettings();
function markPlanned(city){
  if(!passport.planned.includes(city)){
    passport.planned.push(city);
    savePassport();
  }
}
let preview = null;
let statusTimer;

function status(message) {
  const node = get('passport-status');
  node.hidden = false;
  node.textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { node.hidden = true; }, 4600);
}

function savePassport() {
  try {
    localStorage.setItem('discover-passport',JSON.stringify(passport));
    return true;
  } catch {
    status('Changes are available for this session. Browser storage is unavailable.');
    return false;
  }
}

const chosenMode=()=>document.querySelector('[name="mode"]:checked').value;
const chooseMode=mode=>{document.querySelector('[name="mode"][value="'+mode+'"]').checked=true;};

function updateStops() {
  const city = cities[get('visit-city').value] ?? cities[0];
  const chosen=get('visit-stop').value;
  get('visit-stop').innerHTML = city.stops.map(stop => '<option value="'+stop.id+'">'+stop.name+'</option>').join('');
  if (city.stops.some(stop=>stop.id===chosen)) get('visit-stop').value=chosen;
  if (city.id===home?.id) chooseMode('local');
  else if (chosenMode()==='local') chooseMode('train');
}

function showTip(selected) {
  get('guide-copy').textContent=tips[selected];
  activeTip=selected;
  get('guide-title').textContent=helpNames[selected];
  if (!get('guide').open) get('guide').showModal();
}

function showView(selected) {
  view = selected;
  for (const button of document.querySelectorAll('[data-view]')) {
    const active = button.dataset.view===selected;
    button.setAttribute('aria-pressed',active);
    get(button.dataset.view).hidden=!active;
  }
  get('shop').hidden=selected!=='shop';
  get('open-shop').setAttribute('aria-pressed',selected==='shop');
  get('screen-title').textContent=titles[selected];
  if (!settings.seen[guideVersion+selected]) showTip(selected);
  if (selected==='passport') { updateStops(); renderPassport(); }
  if (selected==='saved') renderSaved();
  if (selected==='shop') renderShop();
}

function renderSaved() {
  get('saved-count').textContent=settings.saved.length ? '('+settings.saved.length+')' : '';
  const list=get('saved-list');
  list.replaceChildren();
  if (!settings.saved.length) {
    const empty=document.createElement('p');
    empty.textContent='Save a plan from the planner to find it here later.';
    list.append(empty);
  }
  settings.saved.forEach((plan,index)=>{
    const item=document.createElement('article');
    item.className='saved-item';
    const name=document.createElement('strong');
    name.textContent=cities[plan.city].name+' · '+plan.prompt;
    const open=document.createElement('button');
    open.textContent='Open';
    open.onclick=()=>{
      current=plan;
      get('city').value=plan.city;
      get('prompt').value=plan.prompt;
      get('start').value=plan.start;
      get('hours').value=plan.minutes/60;
      get('budget').value=plan.budget;
      showView('planner');
      render();
    };
    const remove=document.createElement('button');
    remove.textContent='Remove';
    remove.onclick=()=>{
      settings.saved.splice(index,1);
      saveSettings();
      renderSaved();
    };
    item.append(name,open,remove);
    list.append(item);
  });
}

function renderPassport() {
  get('home-label').textContent = 'Home base · '+home.name+(Number.isFinite(home.lat) ? '' : ' (outside the plotted map locations)');
  const visits = Object.entries(passport.visits);
  get('visits-log').innerHTML = visits.map(([id, visit]) => {
    const city = cities[visit.city];
    const stop = city?.stops.find(item => item.id === id);
    return stop ? '<li><b>'+stop.name+'</b><span>'+city.name+'</span></li>' : '';
  }).join('');
  const routes=new Map();
  for(const [,visit] of visits){
    if(visit.home===visit.city||visit.mode==='local'||!cities[visit.city]) continue;
    const origin=lookupHome(String(visit.origin??cities[visit.home]?.name??visit.home)).name;
    const destination=cities[visit.city].name;
    routes.set([origin,destination,visit.mode].join('|'),{origin,destination,mode:visit.mode});
  }
  get('route-history').hidden=routes.size===0;
  get('routes-log').replaceChildren(...[...routes.values()].map(({origin,destination,mode})=>{
    const item=document.createElement('li');
    const art=document.createElement('span');
    art.className='route-art';
    art.innerHTML=transportArt(mode);
    const route=document.createElement('strong');
    route.textContent=origin+' → '+destination;
    const label=document.createElement('small');
    label.textContent={train:'Train',flight:'Plane',coach:'Coach',car:'Car'}[mode]??'Trip';
    item.append(art,route,label);
    return item;
  }));
  renderMap();
}

const tones=['🧑🏻','🧑🏼','🧑🏽','🧑🏾','🧑🏿'];
get('skin-tones').innerHTML=['#efc2a7','#dba78b','#b98064','#916149','#674635'].map((color,index)=>
  '<button type="button" data-tone="'+index+'" aria-label="Skin tone '+(index+1)+'" style="--tone:'+color+'"></button>').join('');

function renderShop() {
  get('avatar-home').textContent='Based in '+home.name;
  get('balance').textContent=points(passport)+' points available';
  const shown={...passport};
  if (preview) {
    if (preview.category==='shirts') shown.equipped=preview.id;
    else {
      shown[preview.category]=preview.id;
      if (preview.category==='clothing') shown.equipped=null;
    }
  }
  renderAvatar(get('shop-avatar'),shown);
  renderAvatar(get('mast-avatar'),passport);
  get('preview-caption').textContent=preview ? 'Trying on '+preview.name : (cities[passport.equipped] ? 'I ♥ '+cities[passport.equipped].name : 'Traveler preview');
  get('preview-note').textContent=preview ? 'Equip it to keep this look.' : 'Choose an item below to try it on.';
  for (const button of document.querySelectorAll('[data-form]')) button.setAttribute('aria-pressed',button.dataset.form===(passport.form??'man'));
  for (const button of document.querySelectorAll('[data-tone]')) button.setAttribute('aria-pressed',tones[button.dataset.tone]===passport.avatar);
  for (const button of document.querySelectorAll('[data-category]')) button.setAttribute('aria-pressed',button.dataset.category===category);
  const shirts=category==='shirts';
  const groups=category==='clothing' ? [['Tops','clothing'],['Pants','pants']] :
    category==='hair' ? [['Haircuts','hair'],['Hair color','hairColor']] : [['',category]];
  get('souvenirs').innerHTML=groups.map(([heading,slot])=>{
    const items=shirts ? cities.map(city=>({id:city.id,name:'I ♥ '+city.name,detail:city.country+' · black tee'})) : catalog[slot];
    const cards=items.map(item=>{
      const available=!shirts||shirtUnlocked(passport,item.id);
      const owned=!shirts||passport.owned.includes(item.id);
      const equipped=shirts?passport.equipped===item.id:passport[slot]===item.id && (slot!=='clothing'||passport.equipped===null);
      return '<article data-slot="'+slot+'"><div class="garment" id="swatch-'+slot+'-'+item.id+'" data-swatch="'+item.id+'"></div><div><b>'+item.name+'</b><small>'+item.detail+'</small>'+
        (available?'<button class="preview-link" type="button" data-preview="'+item.id+'" aria-pressed="'+(preview?.id===item.id&&preview.category===slot)+'">Try on</button>':'<small>'+(!passport.planned.includes(item.id)&&!unlockable(passport,item.id)?'Build a plan and stamp a visit':!passport.planned.includes(item.id)?'Build an itinerary to unlock':'Stamp a visit to unlock')+'</small>')+'</div>'+
        (available?'<button type="button" data-buy="'+item.id+'" '+(equipped||(!owned&&points(passport)<souvenirPrice)?'disabled':'')+'>'+(equipped?'Equipped':owned?'Equip':souvenirPrice+' points')+'</button>':'')+'</article>';
    }).join('');
    return (heading?'<h3 class="wardrobe-group">'+heading+'</h3>':'')+cards;
  }).join('');
  for (const item of document.querySelectorAll('[data-swatch]')) {
    renderSwatch(item,item.dataset.swatch,item.closest('[data-slot]').dataset.slot,passport);
  }

}

function renderMap() {
  markers=drawMap(get('travel-map'),[...cities,...extraBases],passport,home.id,countries,camera);
}

function goToCity(city) {
  if (!cities[city?.id]) return;
  current=null;
  get('answer').hidden=true;
  get('city').value=city.id;
  get('prompt').value=city.name+': ';
  showView('planner');
  if (!get('guide').open) get('prompt').focus();
}

const map=get('travel-map');
function mapPoint(event) {
  const frame=map.getBoundingClientRect();
  return [(event.clientX-frame.left)*map.width/frame.width,(event.clientY-frame.top)*map.height/frame.height];
}
map.addEventListener('pointerdown',event=>{
  const [x,y]=mapPoint(event);
  drag={x,y,originX:camera.x,originY:camera.y,moved:false};
  map.setPointerCapture(event.pointerId);
});
map.addEventListener('pointermove',event=>{
  if (!drag) return;
  const [x,y]=mapPoint(event);
  if (Math.hypot(x-drag.x,y-drag.y)>5) drag.moved=true;
  if (!drag.moved) return;
  camera.x=Math.max(-map.width,Math.min(map.width,drag.originX+x-drag.x));
  camera.y=Math.max(-map.height,Math.min(map.height,drag.originY+y-drag.y));
  renderMap();
});
map.addEventListener('pointerup',event=>{
  if (drag && !drag.moved) {
    const [x,y]=mapPoint(event);
    const marker=markers.find(item=>Math.hypot(item.x-x,item.y-y)<15);
    if (marker) goToCity(marker.city);
  }
  drag=null;
});
map.addEventListener('pointercancel',()=>{drag=null;});
get('zoom-in').onclick=()=>{camera.zoom=Math.min(3,camera.zoom*1.3);renderMap();};
get('zoom-out').onclick=()=>{camera.zoom=Math.max(.75,camera.zoom/1.3);renderMap();};
get('zoom-reset').onclick=()=>{Object.assign(camera,{zoom:1,x:0,y:0});renderMap();};

get('views').addEventListener('click',event => {
  if (event.target.dataset.view) showView(event.target.dataset.view);
});
get('answer').addEventListener('click',event => {
  if (event.target.id==='save-plan' && current) {
    if (!settings.saved.some(plan=>JSON.stringify(plan)===JSON.stringify(current))) {
      settings.saved.push({...current});
      saveSettings();
      renderSaved();
      status('Itinerary saved.');
    } else status('This itinerary is already saved.');
    return;
  }
  const id = event.target.dataset.stop;
  if (!id) return;
  get('visit-city').value = id.split('-')[0];
  updateStops();
  get('visit-stop').value = id;
  showView('passport');
  if (!get('guide').open) document.querySelector('[name="mode"]:checked').focus();
});
get('visit-city').addEventListener('change',updateStops);
get('visit-form').addEventListener('submit',event => {
  event.preventDefault();
  const city = cities[get('visit-city').value];
  const stop = city.stops.find(item=>item.id===get('visit-stop').value);
  if (!stop) return;
  const firstCity=!unlockable(passport,city.id);
  const mode=home.id===city.id?'local':chosenMode();
  if (!recordVisit(passport,stop,city.id,home.id,mode)) {
    status('This stop is already stamped.');
    return;
  }
  passport.visits[stop.id].origin=home.name;
  if (savePassport()) status(stop.name+' stamped · +'+pointsPerVisit+' points');
  renderPassport();
  if (firstCity) {
    get('arrival-title').textContent='Arrived in '+city.name;
    get('arrival-copy').textContent=(mode==='local' ? city.name : home.name+' → '+city.name+' · '+({flight:'Plane',train:'Train',coach:'Coach',car:'Car'}[mode]))+' · +'+pointsPerVisit+' points';
    get('journey-mode').innerHTML=transportArt(mode);
    renderAvatar(get('arrival-avatar'),passport);
    get('arrival').dataset.mode=mode;
    get('arrival').showModal();
  }
});
get('appearance').onclick=event=>{
  if (!event.target.dataset.form) return;
  const form=event.target.dataset.form;
  if (passport.form===form) return;
  passport.form=form;
  passport.hair=form==='woman'?'long':'crop';
  preview=null;
  savePassport();
  renderShop();
};
get('skin-tones').onclick=event=>{
  if (event.target.dataset.tone===undefined) return;
  passport.avatar=tones[event.target.dataset.tone];
  savePassport();
  renderShop();
};
get('shop-tabs').onclick=event=>{
  if (!event.target.dataset.category) return;
  category=event.target.dataset.category;
  preview=null;
  renderShop();
};
get('souvenirs').addEventListener('click',event=>{
  const {buy,preview:item}=event.target.dataset;
  const slot=event.target.closest('[data-slot]')?.dataset.slot;
  if (!slot) return;
  if (item!==undefined) {
    const name=slot==='shirts'?'I ♥ '+cities[item].name:catalog[slot].find(entry=>entry.id===item).name;
    preview=preview?.id===item&&preview.category===slot?null:{id:item,category:slot,name};
  } else if (buy!==undefined) {
    if (slot==='shirts') {
      if (passport.owned.includes(buy)) passport.equipped=buy;
      else if (!purchase(passport,buy)) return;
    } else {
      passport[slot]=buy;
      if (slot==='clothing') passport.equipped=null;
    }
    preview=null;
    if (savePassport()) status('Traveler updated.');
  } else return;
  renderShop();
});

get('map-cities').addEventListener('click',event=>goToCity(cities[event.target.dataset.city]));
renderSaved();
if (settings.base) startWorkspace();
