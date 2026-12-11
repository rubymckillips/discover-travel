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
  const project = (lon,lat) => [w*(lon+12)/39,h*(58-lat)/22];
  const coast = [[-6,43],[-1.5,43.4],[-1,46],[-4.7,48.4],[-1.8,49.5],[1.6,50.8],[4,51.4],[6,53.5],[9,54.8],[10.6,56.5],[13,54.5],[19,54.8],[24,55.6],[25,42],[20,40],[18,42],[14,45.6],[14.3,43],[17.9,40],[15,38.5],[12.5,41.7],[10,44],[7.8,44],[4.5,43.2],[3,42.3],[0,40],[-4.8,40],[-6,43]];
  const byId = Object.fromEntries(cities.map(city=>[city.id,city]));
  ctx.fillStyle = '#18262d';
  ctx.fillRect(0,0,w,h);
  ctx.beginPath();
  coast.forEach(([lon,lat],i) => {
    const p = project(lon,lat);
    if (i===0) ctx.moveTo(...p); else ctx.lineTo(...p);
  });
  ctx.closePath();
  ctx.fillStyle = '#303c39';
  ctx.fill();
  ctx.strokeStyle = '#596e63';
  ctx.stroke();
  const routes = new Set();
  for (const visit of Object.values(state.visits)) {
    if (visit.city === visit.home || visit.mode === 'local' || !byId[visit.home] || !byId[visit.city]) continue;
    const key = [visit.home,visit.city,visit.mode].join(':');
    if (routes.has(key)) continue;
    routes.add(key);
    const a = byId[visit.home];
    const b = byId[visit.city];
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
    ctx.fillStyle = '#fff3da';
    ctx.fillText(modes[visit.mode],x,y);
  }
  for (const city of cities.filter(entry=>/^\d+$/.test(entry.id)||entry.id===home||Object.values(state.visits).some(visit=>visit.home===entry.id))) {
    const [x,y] = project(city.lon,city.lat);
    const active = unlockable(state,city.id);
    ctx.beginPath();
    if (city.id===home) {
      ctx.moveTo(x,y-9);
      ctx.lineTo(x+9,y);
      ctx.lineTo(x,y+9);
      ctx.lineTo(x-9,y);
      ctx.closePath();
    } else ctx.arc(x,y,4,0,Math.PI*2);
    ctx.fillStyle = city.id===home ? '#c9e19b' : active ? '#ef796c' : '#a9b9ae';
    ctx.fill();
    ctx.font = '600 13px system-ui';
    ctx.fillStyle = '#f0f0ea';
    const left = city.id === '1' || city.id === '2';
    ctx.textAlign = left ? 'right' : 'left';
    ctx.fillText(city.name+(city.id===home ? ' · HOME' : ''),x+(left ? -10 : 10),y-8);
  }
  ctx.textAlign = 'left';
}
