const entries = [
  ['Prague','Czechia','CZK',25,50.08,14.44,'Astronomical clock pin','🕰️',[
    ['Old Town Square','history architecture',40,0,'Start among Gothic towers and the astronomical clock.'],
    ['National Gallery at Trade Fair Palace','art museum indoors',90,15,'Explore modern Czech and international art.'],
    ['Café Louvre','food café indoors',55,18,'Pause for a meal in a historic café.'],
    ['Letná Park','outdoors views quiet',50,0,'Take the bluff path for views across the Vltava.']]],
  ['Vienna','Austria','EUR',1,48.21,16.37,'Waltz shoes','🩰',[
    ['Belvedere Palace','art museum architecture indoors',95,25,'See Viennese modernism in a Baroque palace.'],
    ['Naschmarkt','food market',55,18,'Browse market stalls and choose a lunch counter.'],
    ['Stadtpark','outdoors quiet music',40,0,'Walk the canalside paths to the Strauss monument.'],
    ['St. Stephen’s Cathedral','history architecture indoors',45,0,'Look up at the patterned roof and Gothic nave.']]],
  ['Munich','Germany','EUR',1,48.14,11.58,'Pretzel charm','🥨',[
    ['Marienplatz','history architecture',40,0,'Look for the New Town Hall and its Glockenspiel.'],
    ['Viktualienmarkt','food market',55,16,'Pick up a Bavarian lunch around the market stalls.'],
    ['Alte Pinakothek','art museum indoors',90,16,'See European old masters in a compact museum visit.'],
    ['English Garden','outdoors quiet',55,0,'Follow the paths along the Eisbach.']]],
  ['Zürich','Switzerland','CHF',1,47.38,8.54,'Alpine daypack','🎒',[
    ['Lindenhof','history outdoors views',35,0,'Climb to the square overlooking the old town.'],
    ['Kunsthaus Zürich','art museum indoors',95,28,'Explore the modern collection and Swiss painting.'],
    ['Sternen Grill','food indoors',45,19,'Try a bratwurst near Bellevue.'],
    ['Zürichhorn','outdoors quiet',55,0,'Follow the lakefront toward the sculpture garden.']]],
  ['Amsterdam','Netherlands','EUR',1,52.37,4.90,'Bicycle bell','🔔',[
    ['Rijksmuseum','art museum history indoors',100,28,'Choose a few galleries and visit the Gallery of Honour.'],
    ['Albert Cuyp Market','food market',55,15,'Try a stroopwafel and browse the De Pijp market.'],
    ['Vondelpark','outdoors quiet',50,0,'Make a loop past ponds and broad lawns.'],
    ['Jordaan canals','history architecture outdoors',50,0,'Cross small bridges along the canal houses.']]],
  ['Paris','France','EUR',1,48.86,2.35,'Museum sketchbook','📓',[
    ['Musée de l’Orangerie','art museum indoors',75,16,'Spend time with Monet’s Water Lilies.'],
    ['Marché des Enfants Rouges','food market',55,20,'Choose a lunch stall in the covered market.'],
    ['Jardin du Luxembourg','outdoors quiet',50,0,'Find a chair near the pond or walk the shaded paths.'],
    ['Île de la Cité','history architecture outdoors',55,0,'Walk around Notre-Dame and along the Seine.']]],
  ['Venice','Italy','EUR',1,45.44,12.32,'Carnival mask','🎭',[
    ['Piazza San Marco','history architecture',45,0,'Take in the basilica and the waterfront.'],
    ['Gallerie dell’Accademia','art museum indoors',95,20,'See Venetian painting across several centuries.'],
    ['Rialto Market','food market',50,16,'Browse the area and stop for cicchetti nearby.'],
    ['Zattere','outdoors quiet views',45,0,'Walk the broad promenade along the Giudecca Canal.']]],
  ['Rome','Italy','EUR',1,41.90,12.50,'Mosaic brooch','🏺',[
    ['Colosseum','history architecture',100,24,'Explore the amphitheatre on a reserved entry.'],
    ['Capitoline Museums','art museum history indoors',95,20,'See Roman sculpture and the view toward the Forum.'],
    ['Mercato di Testaccio','food market',55,18,'Choose a Roman sandwich or a market lunch.'],
    ['Orange Garden','outdoors quiet views',35,0,'Look west across Rome from the Aventine.']]],
  ['Kraków','Poland','PLN',4.4,50.06,19.94,'Wawel dragon pin','🐉',[
    ['Wawel Hill','history architecture outdoors',55,0,'Walk the castle grounds above the Vistula.'],
    ['Czartoryski Museum','art museum indoors',90,19,'Visit the painting and decorative arts collection.'],
    ['Plac Nowy','food market',50,11,'Try a zapiekanka at the Kazimierz market square.'],
    ['Planty Park','outdoors quiet',40,0,'Walk the green ring around the old town.']]],
  ['Budapest','Hungary','HUF',400,47.50,19.04,'Thermal-bath slippers','🩴',[
    ['Fisherman’s Bastion','history architecture views',55,0,'Look across the Danube from the lower terraces.'],
    ['Hungarian National Gallery','art museum indoors',90,18,'Explore Hungarian art in Buda Castle.'],
    ['Central Market Hall','food market indoors',55,14,'Browse paprika stalls and pause for lunch.'],
    ['Margaret Island','outdoors quiet',55,0,'Walk the island paths and gardens.'],
    ['Hungarian Parliament','history architecture views',55,0,'Walk around Kossuth Square and look back at Parliament from the river. Book separately if you want a tour.'],
    ['Chain Bridge','architecture outdoors views',30,0,'Cross on foot for views of Castle Hill and the Danube.'],
    ['St. Stephen’s Basilica','architecture history indoors',45,12,'See the basilica and check dome access for your date.'],
    ['Heroes’ Square','history architecture outdoors',35,0,'See the Millennium Monument at the entrance to City Park.'],
    ['Széchenyi Thermal Bath','indoors quiet',120,38,'Leave time for the pools and check ticket availability before going.']]]
];

const bakeries = [
  ['Eska Bakery','bakery food indoors',25,8,'Pick up a pastry or a slice of sourdough at the Karlín bakery.','https://eska.ambi.cz/en/'],
  ['Joseph Brot','bakery food indoors',25,8,'Stop for a pastry or a piece of sourdough with coffee.','https://www.joseph.co.at/en/standorte/'],
  ['Rischart Brot & Bar im Tal','bakery food indoors',25,8,'Pick a pretzel or sweet pastry from the bakery counter.','https://www.rischart.de/'],
  ['John Baker Bahnhofstrasse','bakery food indoors',25,10,'Take a break for a pastry or sourdough snack.','https://www.zuerich.com/en/visit/restaurants/john-baker-bahnhofstrasse'],
  ['Bakkerij Wolf on Utrechtsestraat','bakery food indoors',25,9,'Pause for a pastry from the sourdough bakery.','https://bakkerijwolf.com/locations'],
  ['Du Pain et des Idées','bakery food indoors',25,9,'Pick up a pastry near Canal Saint-Martin. Check opening days before going.','https://www.dupainetdesidees.com/en'],
  ['Dal Nono Colussi','bakery food indoors',25,8,'Try a piece of fugassa, a Venetian sweet bread, if it is available.','https://dalnonocolussi.com/'],
  ['Antico Forno Roscioli','bakery food indoors',25,9,'Pick up Roman pizza bianca or another bake from the counter.','https://anticofornoroscioli.it/'],
  ['Piekarnia Mojego Taty on Karmelicka','bakery food indoors',25,7,'Look for a sourdough roll or a sweet bake from the Polish bakery.','https://piekarniamojegotaty.eatbu.com/?lang=en'],
  ['Artizán Bakery on Hold utca','bakery food indoors',25,8,'Stop for a pastry and coffee in central Pest.','https://artizan.hu/lokaciok/artizan-budapest-obuda/']
];

export const cities = entries.map(([name,country,currency,rate,lat,lon,souvenir,icon,stops], index) => ({
  id: String(index), name, country, currency, rate, lat, lon, souvenir, icon,
  stops: [...stops,bakeries[index]].map(([name,tags,minutes,cost,description,source], stopIndex) => ({
    id: index + '-' + stopIndex, name, tags: tags.split(' '), minutes, cost, description, source
  }))
}));
