export const modes = {train:'🚆',flight:'✈',coach:'🚌',car:'🚗',local:'•'};
export const pointsPerVisit = 20;
export const souvenirPrice = 20;

export function points(state) {
  return Object.keys(state.visits).length * pointsPerVisit - state.owned.length * souvenirPrice;
}

export function recordVisit(state, stop, city, home, mode) {
  if (Object.hasOwn(state.visits, stop.id) || !Object.hasOwn(modes,mode)) return false;
  state.visits[stop.id] = {city, home, mode};
  return true;
}

export function unlockable(state, city) {
  return Object.values(state.visits).some(visit => visit.city === city);
}

export function purchase(state, city) {
  if (state.owned.includes(city) || !unlockable(state,city) || points(state) < souvenirPrice) return false;
  state.owned.push(city);
  state.equipped = city;
  return true;
}

export function drawMap(canvas, cities, state, home) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const project = (lon,lat) => [w*(lon+7)/32,h*(57-lat)/19];
  const coast = [[-6,43],[-1.5,43.4],[-1,46],[-4.7,48.4],[-1.8,49.5],[1.6,50.8],[4,51.4],[6,53.5],[9,54.8],[10.6,56.5],[13,54.5],[19,54.8],[24,55.6],[25,42],[20,40],[18,42],[14,45.6],[14.3,43],[17.9,40],[15,38.5],[12.5,41.7],[10,44],[7.8,44],[4.5,43.2],[3,42.3],[0,40],[-4.8,40],[-6,43]];
  const isDark = document.documentElement.dataset.theme === 'dark';
  ctx.fillStyle = isDark ? '#182c31' : '#dce8e5';
  ctx.fillRect(0,0,w,h);
  ctx.beginPath();
  coast.forEach(([lon,lat],i) => {
    const p = project(lon,lat);
    if (i===0) ctx.moveTo(...p); else ctx.lineTo(...p);
  });
  ctx.closePath();
  ctx.fillStyle = isDark ? '#3f5146' : '#f6eedc';
  ctx.fill();
  ctx.strokeStyle = isDark ? '#768879' : '#abbeb4';
  ctx.stroke();
  const routes = new Set();
  for (const visit of Object.values(state.visits)) {
    if (visit.city === visit.home || visit.mode === 'local' || !cities[visit.home] || !cities[visit.city]) continue;
    const key = [visit.home,visit.city,visit.mode].join(':');
    if (routes.has(key)) continue;
    routes.add(key);
    const a = cities[visit.home];
    const b = cities[visit.city];
    const [x1,y1] = project(a.lon,a.lat);
    const [x2,y2] = project(b.lon,b.lat);
    const x = (x1+x2)/2;
    const y = (y1+y2)/2-14;
    ctx.beginPath();
    ctx.moveTo(x1,y1);
    ctx.quadraticCurveTo(x,y-14,x2,y2);
    ctx.setLineDash([4,6]);
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#d55243';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '17px system-ui';
    ctx.fillStyle = isDark ? '#fff3da' : '#273e35';
    ctx.fillText(modes[visit.mode],x,y);
  }
  for (const city of cities) {
    const [x,y] = project(city.lon,city.lat);
    const active = unlockable(state,city.id);
    ctx.beginPath();
    ctx.arc(x,y, city.id===home ? 6 : 4,0,Math.PI*2);
    ctx.fillStyle = active || city.id===home ? '#d55243' : '#647e72';
    ctx.fill();
    ctx.font = '600 13px system-ui';
    ctx.fillStyle = isDark ? '#fcf1d4' : '#1f3c32';
    const left = city.id === '1' || city.id === '2';
    ctx.textAlign = left ? 'right' : 'left';
    ctx.fillText(city.name,x+(left ? -8 : 8),y-6);
  }
  ctx.textAlign = 'left';
}
