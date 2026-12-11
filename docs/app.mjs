import {cities} from './cities.mjs';
import {clock, planDay, connections} from './planner.mjs';

const get = id => document.getElementById(id);
const settings = {home:'0', theme:'light'};
try { Object.assign(settings, JSON.parse(localStorage.getItem('discover-settings'))); } catch {}
function saveSettings() {
  try { localStorage.setItem('discover-settings',JSON.stringify(settings)); } catch {}
}

for (const id of ['home','city']) {
  get(id).innerHTML = cities.map(city => '<option value="'+city.id+'">'+city.name+' · '+city.country+'</option>').join('');
}
get('home').value = cities[settings.home] ? settings.home : '0';
document.documentElement.dataset.theme = settings.theme;
get('theme').onclick = () => {
  settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = settings.theme;
  saveSettings();
};
get('home').addEventListener('change', () => {
  settings.home = get('home').value;
  saveSettings();
  render();
});
get('city').addEventListener('change', render);
get('trip-form').addEventListener('submit', event => {
  event.preventDefault();
  render();
});

function render() {
  const city = cities[get('city').value];
  const home = cities[get('home').value];
  const day = planDay(city, {
    prompt:get('prompt').value, start:get('start').value || '10:00',
    minutes:Number(get('hours').value)*60, budget:Number(get('budget').value)
  });
  get('results').innerHTML = '<p class="eyebrow">'+city.country+' · YOUR DAY</p><h2>'+city.name+'</h2>'+
    (day.itinerary.length ? '<p class="summary">'+day.itinerary.length+' stops · '+Math.floor(day.elapsed/60)+'h '+day.elapsed%60+'m · est. '+new Intl.NumberFormat(undefined,{style:'currency',currency:city.currency,maximumFractionDigits:0}).format(day.cost*city.rate)+'</p>'+
    (day.wanted.length ? '<p class="matched">Matched interests: '+day.wanted.join(', ')+'</p>' : '')+
    '<ol class="timeline">'+day.itinerary.map(stop => '<li><time>'+clock(stop.at)+'</time><div><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(stop.name+' '+city.name)+'">'+stop.name+' ↗</a><p>'+stop.description+'</p><small>'+stop.minutes+' min on site'+(stop.transfer ? ' · Allow '+stop.transfer+' min from prior stop' : '')+'</small></div></li>').join('')+'</ol><small>Check opening hours, tickets and directions for your date. Transfer times and prices are planning estimates.</small>'
    : '<p>No stops fit these limits. Try more time, a larger budget, or a different preference.</p>');
  const routes = connections(home,city);
  get('transport').innerHTML = '<h3>'+ (routes.length ? home.name+' → '+city.name : 'Getting around '+city.name)+'</h3>'+
    (routes.length ? '<p>Start with '+routes[0].name.toLowerCase()+' for convenience and compare coach fares for a lower price. Check date-specific availability.</p><div class="routes">'+routes.map(route => '<a target="_blank" rel="noopener" href="'+route.url+'"><b>'+route.icon+' '+route.name+' ↗</b><small>'+route.note+'</small></a>').join('')+'</div>'
    : '<p>You’re planning a day in your home city. Use the stop links to check local directions.</p>');
}

render();
