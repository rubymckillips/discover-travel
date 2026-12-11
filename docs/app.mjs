import {cities} from './cities.mjs';
import {clock, planDay, connections} from './planner.mjs';

import {drawMap, modes, points, pointsPerVisit, purchase, recordVisit, souvenirPrice, unlockable} from './passport.mjs';

const get = id => document.getElementById(id);
const settings = {home:'0', theme:'light'};
try { Object.assign(settings, JSON.parse(localStorage.getItem('discover-settings'))); } catch {}
function saveSettings() {
  try { localStorage.setItem('discover-settings',JSON.stringify(settings)); } catch {}
}

for (const id of ['home','city','visit-city']) {
  get(id).innerHTML = cities.map(city => '<option value="'+city.id+'">'+city.name+' · '+city.country+'</option>').join('');
}
get('home').value = cities[settings.home] ? settings.home : '0';
document.documentElement.dataset.theme = settings.theme;
get('theme').onclick = () => {
  settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = settings.theme;
  saveSettings();
  renderPassport();
};
get('home').addEventListener('change', () => {
  settings.home = get('home').value;
  saveSettings();
  render();
  renderPassport();
});
get('city').addEventListener('change', render);
get('trip-form').addEventListener('submit', event => {
  event.preventDefault();
  render();
});

function render() {
  const city = cities[get('city').value];
  const home = cities[get('home').value];
  get('visit-city').value = city.id;
  updateStops();
  const day = planDay(city, {
    prompt:get('prompt').value, start:get('start').value || '10:00',
    minutes:Number(get('hours').value)*60, budget:Number(get('budget').value)
  });
  get('results').innerHTML = '<p class="eyebrow">'+city.country+' · YOUR DAY</p><h2>'+city.name+'</h2>'+
    (day.itinerary.length ? '<p class="summary">'+day.itinerary.length+' stops · '+Math.floor(day.elapsed/60)+'h '+day.elapsed%60+'m · est. '+new Intl.NumberFormat(undefined,{style:'currency',currency:city.currency,maximumFractionDigits:0}).format(day.cost*city.rate)+'</p>'+
    (day.wanted.length ? '<p class="matched">Matched interests: '+day.wanted.join(', ')+'</p>' : '')+
    '<ol class="timeline">'+day.itinerary.map(stop => '<li><time>'+clock(stop.at)+'</time><div><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(stop.name+' '+city.name)+'">'+stop.name+' ↗</a><p>'+stop.description+'</p><small>'+stop.minutes+' min on site'+(stop.transfer ? ' · Allow '+stop.transfer+' min from prior stop' : '')+'</small><br><button type="button" class="log-stop" data-stop="'+stop.id+'">Log this stop</button></div></li>').join('')+'</ol><small>Check opening hours, tickets and directions for your date. Transfer times and prices are planning estimates.</small>'
    : '<p>No stops fit these limits. Try more time, a larger budget, or a different preference.</p>');
  const routes = connections(home,city);
  get('transport').innerHTML = '<h3>'+ (routes.length ? home.name+' → '+city.name : 'Getting around '+city.name)+'</h3>'+
    (routes.length ? '<p>Start with '+routes[0].name.toLowerCase()+' for convenience and compare coach fares for a lower price. Check date-specific availability.</p><div class="routes">'+routes.map(route => '<a target="_blank" rel="noopener" href="'+route.url+'"><b>'+route.icon+' '+route.name+' ↗</b><small>'+route.note+'</small></a>').join('')+'</div>'
    : '<p>You’re planning a day in your home city. Use the stop links to check local directions.</p>');
}

const passport = {visits:{}, owned:[], equipped:null, avatar:'🧑🏻'};
try {
  const saved = JSON.parse(localStorage.getItem('discover-passport'));
  if (saved && Array.isArray(saved.owned) && saved.visits) Object.assign(passport,saved);
} catch {}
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

function updateStops() {
  const city = cities[get('visit-city').value];
  get('visit-stop').innerHTML = city.stops.map(stop => '<option value="'+stop.id+'">'+stop.name+'</option>').join('');
  if (city.id===get('home').value) get('mode').value='local';
  else if (get('mode').value==='local') get('mode').value='train';
}

function showView(view) {
  for (const button of document.querySelectorAll('[data-view]')) {
    const selected = button.dataset.view===view;
    button.setAttribute('aria-pressed',selected);
    get(button.dataset.view).hidden=!selected;
  }
  if (view!=='planner') renderPassport();
}

function renderPassport() {
  const home = cities[get('home').value];
  get('home-label').textContent = 'Home base · '+home.name+', '+home.country;
  get('avatar-home').textContent = 'Based in '+home.name;
  get('face').textContent = passport.avatar;
  get('avatar').value = passport.avatar;
  get('accessory').textContent = cities[preview ?? passport.equipped]?.icon ?? '';
  get('balance').textContent = points(passport)+' points available · '+pointsPerVisit+' per new place';
  const visits = Object.entries(passport.visits);
  get('visits-log').innerHTML = visits.map(([id, visit]) => {
    const city = cities[visit.city];
    const stop = city?.stops.find(item => item.id === id);
    return stop ? '<li><b>'+stop.name+'</b><span>'+city.name+'</span></li>' : '';
  }).join('');
  const routes = new Set(visits.map(([,v]) => v.home !== v.city && v.mode !== 'local' && cities[v.home] && cities[v.city] ?
    modes[v.mode]+' '+cities[v.home].name+' → '+cities[v.city].name+' · '+v.mode : '').filter(Boolean));
  get('routes-log').innerHTML = [...routes].map(route=>'<li>'+route+'</li>').join('');
  get('souvenirs').innerHTML = cities.map(city => {
    const owned = passport.owned.includes(city.id);
    const available = unlockable(passport,city.id);
    const equipped = passport.equipped === city.id;
    return '<article><span class="souvenir-icon">'+city.icon+'</span><b>'+city.souvenir+'</b><small>'+city.name+'</small>'+
      (available ? '<button type="button" data-preview="'+city.id+'" aria-pressed="'+(preview===city.id)+'">Try on</button>'+
      '<button type="button" data-buy="'+city.id+'" '+(equipped||(!owned&&points(passport)<souvenirPrice) ? 'disabled' : '')+'>'+
      (equipped ? 'Equipped' : owned ? 'Equip' : souvenirPrice+' points')+'</button>' : '<small class="locked">Log a stop to unlock</small>')+'</article>';
  }).join('');
  drawMap(get('travel-map'),cities,passport,home.id);
}

get('views').addEventListener('click',event => {
  if (event.target.dataset.view) showView(event.target.dataset.view);
});
get('results').addEventListener('click',event => {
  const id = event.target.dataset.stop;
  if (!id) return;
  get('visit-city').value = id.split('-')[0];
  updateStops();
  get('visit-stop').value = id;
  showView('passport');
  get('mode').focus();
});
get('visit-city').addEventListener('change',updateStops);
get('visit-form').addEventListener('submit',event => {
  event.preventDefault();
  const city = cities[get('visit-city').value];
  const stop = city.stops.find(item=>item.id===get('visit-stop').value);
  if (!stop) return;
  const home = get('home').value;
  if (!recordVisit(passport,stop,city.id,home,home===city.id?'local':get('mode').value)) {
    status('This stop is already stamped.');
    return;
  }
  if (savePassport()) status(stop.name+' stamped · +'+pointsPerVisit+' points');
  renderPassport();
});
get('avatar').addEventListener('change',() => {
  passport.avatar = get('avatar').value;
  savePassport();
  renderPassport();
});
get('souvenirs').addEventListener('click',event => {
  const {buy,preview: item} = event.target.dataset;
  if (item !== undefined) {
    preview = preview===item ? null : item;
  } else if (buy !== undefined) {
    if (passport.owned.includes(buy)) passport.equipped = buy;
    else if (!purchase(passport,buy)) return;
    preview = null;
    if (savePassport()) status(cities[buy].souvenir+' equipped.');
  } else return;
  renderPassport();
});

render();
renderPassport();
