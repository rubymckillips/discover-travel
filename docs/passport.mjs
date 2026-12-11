export const modes = {train:'Train',flight:'Plane',coach:'Coach',car:'Car',local:'Local'};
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

export function shirtUnlocked(state, city) {
  return state.owned.includes(city) || (state.planned?.includes(city) && unlockable(state,city));
}

export function purchase(state, city) {
  if (state.owned.includes(city) || !shirtUnlocked(state,city) || points(state) < souvenirPrice) return false;
  state.owned.push(city);
  state.equipped = city;
  return true;
}

const labels = [
  ['UNITED KINGDOM',-2.7,53.6],['FRANCE',2.3,46],
  ['GERMANY',10.5,51.2],['POLAND',19.4,52.2],['SPAIN',-3.6,40.2],
  ['ITALY',13,43.3],['AUSTRIA',14.4,47.4],['HUNGARY',19.9,46.75],
  ['SWITZERLAND',8.2,46.6],['CZECHIA',15.3,49.5],['SWEDEN',15.1,57.2],
  ['ROMANIA',24.9,45.6],['UKRAINE',28.8,49.2],['ADRIATIC SEA',16.5,41.9]
];

export function drawMap(canvas, cities, state, home, countries, camera) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const rad = Math.PI/180;
  const mercator = latitude => Math.log(Math.tan(Math.PI/4+latitude*rad/2));
  const scale = w/49*camera.zoom;
  const project = (lon,lat) => [
    w/2+(lon-11)*scale+camera.x,
    h/2-(mercator(lat)-mercator(48))*scale/rad+camera.y
  ];
  const byId = Object.fromEntries(cities.map(city=>[city.id,city]));
  ctx.fillStyle = '#14232d';
  ctx.fillRect(0,0,w,h);
  ctx.lineWidth = .75;
  ctx.strokeStyle = '#2c414b';
  for (let lon=-25;lon<=45;lon+=5) {
    ctx.beginPath();
    ctx.moveTo(...project(lon,27));
    ctx.lineTo(...project(lon,72));
    ctx.stroke();
  }
  for (let lat=30;lat<=70;lat+=5) {
    ctx.beginPath();
    ctx.moveTo(...project(-28,lat));
    ctx.lineTo(...project(48,lat));
    ctx.stroke();
  }
  countries.forEach(([,polygons],index) => {
    ctx.beginPath();
    for (const polygon of polygons) for (const ring of polygon) {
      ring.forEach(([lon,lat],i) => {
        const point=project(lon,lat);
        if (i===0) ctx.moveTo(...point); else ctx.lineTo(...point);
      });
      ctx.closePath();
    }
    ctx.fillStyle = ['#343f3c','#3a4941','#3d4943'][index%3];
    ctx.fill('evenodd');
    ctx.strokeStyle = '#78877a';
    ctx.stroke();
  });
  ctx.font = '500 10px system-ui';
  ctx.fillStyle = '#a5b2a6';
  ctx.textAlign = 'center';
  for (const [label,lon,lat] of labels) ctx.fillText(label,...project(lon,lat));
  ctx.textAlign = 'left';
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
    ctx.strokeStyle = '#75b9b1';
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.translate(x,y);
    ctx.fillStyle='#222b42';
    ctx.beginPath();
    ctx.arc(0,0,10,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle='#e1e1fa';
    ctx.lineWidth=1.3;
    ctx.beginPath();
    if (visit.mode==='flight') {
      ctx.moveTo(-6,2);ctx.lineTo(6,-5);ctx.lineTo(2,6);ctx.lineTo(0,1);ctx.closePath();
    } else {
      ctx.rect(-5,-5,10,9);
      ctx.moveTo(-5,0);ctx.lineTo(5,0);
      ctx.moveTo(-3,4);ctx.lineTo(-4,7);
      ctx.moveTo(3,4);ctx.lineTo(4,7);
    }
    ctx.stroke();
    ctx.restore();
  }
  const markers=[];
  for (const city of cities.filter(entry=>/^\d+$/.test(entry.id)||entry.id===home||Object.values(state.visits).some(visit=>visit.home===entry.id))) {
    const [x,y] = project(city.lon,city.lat);
    markers.push({city,x,y});
    const active = unlockable(state,city.id);
    ctx.beginPath();
    if (city.id===home) {
      ctx.moveTo(x,y-9);
      ctx.lineTo(x+9,y);
      ctx.lineTo(x,y+9);
      ctx.lineTo(x-9,y);
      ctx.closePath();
    } else ctx.arc(x,y,4,0,Math.PI*2);
    ctx.fillStyle = city.id===home ? '#9de0ca' : active ? '#7bbcb4' : '#a9b9ae';
    ctx.fill();
    ctx.font = '600 13px system-ui';
    ctx.fillStyle = '#f0f0ea';
    const left = city.id === '1' || city.id === '2' || city.id === '4';
    ctx.textAlign = left ? 'right' : 'left';
    const title=city.name+(city.id===home ? ' · HOME' : '');
    const labelY=y+(city.id===home ? -19 : -8);
    ctx.lineWidth=4;
    ctx.strokeStyle='#1a2424';
    ctx.strokeText(title,x+(left ? -10 : 10),labelY);
    ctx.fillText(title,x+(left ? -10 : 10),labelY);
  }
  ctx.textAlign = 'left';
  return markers;
}
