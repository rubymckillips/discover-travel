import {convert} from './money.mjs';

const interests = {
  art: /art|paint|gallery|design|monet|sketch/,
  museum: /museum|exhibit/,
  bakery: /\bbaker(?:y|ies)\b|\bpastr(?:y|ies)\b|\bcroissants?\b/,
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
  const exclusions = Object.keys(interests).filter(key => new RegExp('(?:no |skip |avoid )' + key).test(words));
  const wanted = Object.keys(interests).filter(key => interests[key].test(words) && !exclusions.includes(key));
  const focus = wanted.filter(key => !['indoors','quiet','views'].includes(key));
  const shortPair=blocks.length===1 && blocks[0]>=110 && blocks[0]<150 && focus.includes('museum') && focus.includes('bakery');
  const [hour, minute] = start.split(':').map(Number);
  const pending=city.stops.filter(stop=>!exclusions.some(key=>stop.tags.includes(key)))
    .map(stop=>shortPair && stop.tags.includes('museum') ? {...stop,minutes:Math.min(60,stop.minutes),description:stop.description+' Keep this visit focused on one or two galleries.'} : stop);
  const covered=new Set();
  const priority=stop=>wanted.filter(key=>stop.tags.includes(key)).length+
    5*focus.filter(key=>!covered.has(key)&&stop.tags.includes(key)).length+
    (words.includes(stop.name.toLowerCase())?8:0);
  let total=0;
  let cost=0;
  const itinerary=[];
  blocks.forEach((duration,day)=>{
    let elapsed=0;
    let count=0;
    const target=blocks.length===1 ? Infinity : Math.ceil(pending.length/(blocks.length-day));
    while(count<target){
      const transfer=count?25:0;
      const stop=pending.filter(stop=>elapsed+transfer+stop.minutes<=duration && cost+stop.cost<=limit+1e-8)
        .sort((a,b)=>priority(b)-priority(a))[0];
      if(!stop) break;
      elapsed+=transfer;
      itinerary.push({...stop,day:day+1,at:hour*60+minute+elapsed,transfer});
      for(const tag of stop.tags) covered.add(tag);
      elapsed+=stop.minutes;
      cost+=stop.cost;
      count++;
      pending.splice(pending.indexOf(stop),1);
    }
    total+=elapsed;
  });
  return {itinerary, elapsed:total, days:blocks.length, halfDay, cost, wanted:wanted.filter(key=>covered.has(key)), missed:focus.filter(key=>!covered.has(key)), limit};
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
