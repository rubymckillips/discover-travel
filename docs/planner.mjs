import {convert} from './money.mjs';

const interests = {
  art: /art|paint|gallery|design|monet|sketch/,
  museum: /museum|exhibit/,
  history: /histori|history|castle|ancient|heritage/,
  architecture: /architect|church|cathedral|building/,
  food: /food|eat|lunch|dinner|bakery|restaurant|snack|coffee|breakfast|brunch/,
  market: /market|shop|local stalls/,
  outdoors: /outside|outdoor|walk|garden|park|nature/,
  quiet: /quiet|slow|relax|calm|peace|chill/,
  indoors: /\brain(?:y)?\b|indoor|cold|snow/,
  views: /view|photo|sunset|scenic/
};

export function planDay(city, {prompt, minutes, budget, start}) {
  const quantities = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10};
  const words = prompt.toLowerCase().replace(/\b(one|two|three|four|five|six|seven|eight|nine|ten)(?=\s+(?:hours?|minutes?)\b)/g, word=>quantities[word]);
  const costMatch = words.match(/(?:under|less than|budget(?: of)?|up to)\s*(\$|€|usd\s*|eur\s*)?(\d+(?:\.\d+)?)\s*(usd|dollars?|eur|euros?|czk|koruna|chf|pln|huf|€)?/);
  const units = {'$':'USD','€':'EUR',usd:'USD',dollar:'USD',dollars:'USD',eur:'EUR',euro:'EUR',euros:'EUR',czk:'CZK',koruna:'CZK',chf:'CHF',pln:'PLN',huf:'HUF'};
  const promptCurrency=units[(costMatch?.[1]??costMatch?.[3]??'usd').trim()];
  const promptLimit=costMatch ? convert(Number(costMatch[2]),promptCurrency,'EUR') : Infinity;
  const timeMatch = words.match(/\b(\d+(?:\.\d+)?)\s*(hours?|hrs?|minutes?|mins?)\b/);
  const dayMatch = words.match(/\b(\d+|one|two|three|four|five|six|seven)\s+(?:full\s+)?days?\b/);
  const fullDays = dayMatch ? Math.min(7, Number(dayMatch[1]) || quantities[dayMatch[1]]) : 1;
  const halfDay = /\bhalf (?:a )?day\b/.test(words);
  const blocks = Array.from({length:fullDays},()=>minutes);
  if (halfDay && dayMatch) blocks.push(Math.min(minutes,150));
  else if (halfDay) blocks[0]=Math.min(minutes,180);
  const limit = Math.min(convert(budget, 'USD', 'EUR') * blocks.length, promptLimit);
  if (timeMatch) blocks[0] = Math.min(blocks[0],Number(timeMatch[1]) * (/^h/.test(timeMatch[2]) ? 60 : 1));
  const wanted = Object.keys(interests).filter(key => interests[key].test(words));
  const exclusions = Object.keys(interests).filter(key => new RegExp('(?:no |skip |avoid )' + key).test(words));
  const [hour, minute] = start.split(':').map(Number);
  const ranked = city.stops.filter(stop => !exclusions.some(key => stop.tags.includes(key)))
    .map(stop => ({stop, score: wanted.filter(key => stop.tags.includes(key)).length + (words.includes(stop.name.toLowerCase()) ? 4 : 0)}))
    .sort((a,b) => b.score - a.score);
  let total = 0;
  let cost = 0;
  const itinerary = [];
  const pending = [...ranked];
  blocks.forEach((duration,day)=>{
    let elapsed=0;
    let count=0;
    const target = blocks.length===1 ? Infinity : Math.ceil(pending.length/(blocks.length-day));
    for (const entry of [...pending]) {
      if (count>=target) break;
      const {stop}=entry;
      const transfer=count ? 25 : 0;
      if (elapsed+transfer+stop.minutes>duration || cost+stop.cost>limit+1e-8) continue;
      elapsed+=transfer;
      itinerary.push({...stop,day:day+1,at:hour*60+minute+elapsed,transfer});
      elapsed+=stop.minutes;
      cost+=stop.cost;
      count++;
      pending.splice(pending.indexOf(entry),1);
    }
    total+=elapsed;
  });
  return {itinerary, elapsed:total, days:blocks.length, halfDay, cost, wanted: wanted.filter(key => !exclusions.includes(key)), limit};
}

export function clock(minutes) {
  return String(Math.floor(minutes / 60) % 24).padStart(2,'0') + ':' + String(minutes % 60).padStart(2,'0') + (minutes >= 1440 ? ' +1 day' : '');
}

export function connections(home, city) {
  if (home.id === city.id) return [];
  const from = encodeURIComponent(home.name);
  const to = encodeURIComponent(city.name);
  const distance = Math.hypot((home.lat-city.lat)*111,(home.lon-city.lon)*75);
  const railjet = [home.id,city.id].sort().join(':') === '0:1';
  const train = {icon:'train', name:'Train', note:railjet ? 'Check direct ČD / ÖBB Railjet between the main stations.' : 'Compare station-to-station options and connections.', url:'https://www.bahn.com/en'};
  const coach = {icon:'coach',name:'Coach',note:'Check coach fares first when cost matters. Compare luggage and arrival times.',url:'https://www.flixbus.com/'};
  const flight = {icon:'flight',name:'Flight',note:'Compare total travel time including airport transfers and bags.',url:'https://www.google.com/travel/flights?q=Flights%20from%20'+from+'%20to%20'+to};
  return distance < 600 ? [train,coach,flight] : [flight,train,coach];
}
