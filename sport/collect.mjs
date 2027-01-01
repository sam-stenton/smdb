// ../collector/collect.mjs
import fs from "fs";

// src/sport/hues.js
var T = {
  football: `b5121b=Barnsley,Doncaster,Leyton Orient,Rotherham,Stevenage,Crawley,Crewe,Fleetwood,Cheltenham,Salford,Swindon,Walsall,York,Morecambe,Woking,Tamworth,Brackley,Kidderminster,Hamilton,Airdrieonians,Aberdeen,Bala,Briton Ferry,Llanelli,Adelaide United,Monza,Cremonese,Osasuna,Girona,RB Leipzig,Stuttgart,Freiburg,Mainz,Augsburg,Union Berlin,K\xF6ln,Heidenheim,Elversberg,Lille,Brest,Twente,Utrecht,NEC,Braga,Salzburg,Brann,Slavia Praha,Red Star,Lech,Legia Warsaw,Basel,Thun,Olympiacos,Shelbourne,Larne,Portugal,Austria,Turkey,Serbia,Georgia,Morocco,Albania,Montenegro,North Macedonia,Universitatea Cluj,Cliftonville,Rennes,Fortuna,Pafos,Sivasspor
e2711d=Blackpool,Barnet,Dagenham & Redbridge,Brisbane Roar,Brisbane,Shaktar
1c4fa3=AFC Wimbledon,Huddersfield,Reading,Stockport,Wigan,Bristol Rovers,Colchester,Chesterfield,Gillingham,Peterborough,Rochdale,Carlisle,Oldham,Southend,Halifax,Tranmere,Eastleigh,Macclesfield,Chester,Bury,Barrow,Kilmarnock,St Johnstone,Greenock Morton,Inverness,Wealdstone,Aldershot,Braintree,Haverfordwest,Barry,Cardiff Met,Hartlepool,Real Sociedad,Espanyol,Alaves,Deportivo,Malaga,Getafe,Real Oviedo,Schalke,Hoffenheim,Hamburg,Como 1907,Atalanta,Strasbourg,Troyes,Auxerre,Paris FC,Le Havre,Genk,Gent,Club Brugge,Dynamo Kyiv,Molde,Young Boys,Linfield,Copenhagen,Al Hilal,Israel,Iceland,Bosnia-Herzegovina,Kosovo,Finland,Sydney FC,Sl. Bratislava,Dinamo Zagreb,Lech Poznan,London City,Durham,Trabzonspor,Sampdoria
6fb3de=Wycombe,Lazio,Celta Vigo,Melbourne City,Malmo,Uruguay
12264d=Yeovil Town,Falkirk,Raith Rovers,Ross County,Boston United,Yeovil,Melbourne Victory,Cagliari,Genoa,Bordeaux,LA Galaxy,Viking,Newcastle Jets,Fenerbah\xE7e,Midtjylland,Union SG,Queen's Park
6a1a36=Bradford,Scunthorpe,Northampton,Motherwell,Metz,Torino,Sparta Praha,Qarabag,Stenhousemuir,Colwyn
0b6b3a=Plymouth,TNS,Aberystwyth,Forest Green,Sassuolo,Real Betis,Elche,Racing Santander,Werder Bremen,Wolfsburg,St Etienne,Rapid Vienna,Ferencvaros,Panathinaikos,Omonia,Shamrock Rovers,Al Ahli,Mexico,Nigeria,Senegal,Bulgaria,Slovenia,Western United,Bastia,Torreense,Bohemians Prague
e0b000=Burton,Mansfield,Cambridge,Newport,Harrogate,Sutton,Torquay,Livingston,Caernarfon,Villarreal,C\xE1diz,Las Palmas,Central Coast Mariners,CC Mariners,Mariners,Bod\xF8/Glimt,AEK,PAE AEK,Sint-Truiden,Ukraine,Romania,Colombia,Sweden,Al Nassr,Al Ittihad,Frosinone,Modena,Nantes,Kairat,Maidenhead,Solihull Moors
17191f=Grimsby,Notts County,Port Vale,Bromley,Gateshead,Ayr United,Dunfermline,St. Mirren,Partick Thistle,Udinese,Lugano,Besiktas,PAOK,Rosenborg,Sturm Graz,LASK,Auckland FC,Macarthur,Bohemians,Venezia,Angers,Eintracht,Frankfurt,Wellington,Merthyr
d9dde4=MK Dons,Boreham Wood,Altrincham,Truro,Valencia,Sevilla,M\xF6nchengladbach,Paderborn,Slovakia,Egypt,Vitoria
5b2a83=Fiorentina,Toulouse,Anderlecht,Perth Glory,Perth
8f1a24=Livorno,Salernitana,Le Mans,Lecce,Bologna,Galatasaray,Rayo Vallecano,Mallorca,Almeria,Levante,Lyon,RC Lens,Nice,Lorient,AZ,Feyenoord,Viktoria Plzen,Derry City,Western Sydney,WSW,Athletic Club,Pisa
5a3a26=St. Pauli
e58fb2=Palermo,Inter Miami
0f3f7a=Parma,Verona,Arbroath,Connah's Quay,Flint,Penybont,Newtown,Canberra,Sabah FK`,
  cricket: `0a4a33=Australia
0b5038=South Africa,Ireland,Bangladesh,Pakistan,Leicestershire,Nottinghamshire,Worcestershire
14284f=England,Scotland,Kent,Hampshire,Middlesex,Yorkshire,Afghanistan,Durham,Glamorgan,Derbyshire,Warwickshire,Gujarat Titans,Deccan
14161b=New Zealand,Somerset
0d4f9e=India,Mumbai Indians,MI Cape Town,Sri Lanka,Delhi Capitals,Pretoria Capitals,Sussex,Adelaide Strikers,Lucknow Super Giants,Durban's Super Giants
8c1d2c=Zimbabwe,Essex,Lancashire,Northamptonshire,Royal Challengers Bengaluru,Punjab Kings,Melbourne Renegades,Welsh Fire
5f1630=West Indies
0b7a4b=Melbourne Stars,Southern Brave
5a2a86=Hobart Hurricanes,Kolkata Knight Riders,Northern Superchargers
d8590f=Perth Scorchers,Sunrisers Hyderabad,Sunrisers Eastern Cape,Birmingham Phoenix,Netherlands
6f9c12=Sydney Thunder
b3246f=Sydney Sixers,Rajasthan Royals,Paarl Royals
0a7f8f=Brisbane Heat,Oval Invincibles
d9a400=Chennai Super Kings,Joburg Super Kings,Trent Rockets,Gloucestershire
1a2f86=London Spirit
17191f=Manchester Originals
4a2c20=Surrey`,
  nfl: `97233f=Arizona Cardinals
a71930=Atlanta Falcons,Tampa Bay Buccaneers,Kansas City Chiefs,San Francisco 49ers
2a1a66=Baltimore Ravens
0a3a8c=Buffalo Bills,New York Giants,Los Angeles Rams,Indianapolis Colts
0076b6=Detroit Lions,Carolina Panthers
0b1c3a=Chicago Bears,Houston Texans,Seattle Seahawks,New England Patriots,Dallas Cowboys
d9480f=Cincinnati Bengals,Denver Broncos
3a2016=Cleveland Browns
1f3d34=Green Bay Packers
0a5c67=Jacksonville Jaguars,Miami Dolphins
15171c=Las Vegas Raiders,Pittsburgh Steelers,New Orleans Saints
0073b8=Los Angeles Chargers
4a2683=Minnesota Vikings
14523f=New York Jets
0a4048=Philadelphia Eagles
123a78=Tennessee Titans
5a1414=Washington Commanders`,
  basketball: `c1272d=Atlanta Hawks,Toronto Raptors,Portland Trail Blazers,LA Clippers
0b6b3a=Boston Celtics
15171c=Brooklyn Nets,San Antonio Spurs,London Lions
12707a=Charlotte Hornets
b5121b=Chicago Bulls,Houston Rockets
6b1230=Cleveland Cavaliers
0a4f9e=Dallas Mavericks,Detroit Pistons,Orlando Magic,Philadelphia 76ers
0e2240=Denver Nuggets,Indiana Pacers,Minnesota Timberwolves,New Orleans Pelicans,Washington Wizards,Utah Jazz
1d428a=Golden State Warriors,New York Knicks
552583=Los Angeles Lakers
31507f=Memphis Grizzlies
7a0d1e=Miami Heat
0a4a2c=Milwaukee Bucks
0a75b8=Oklahoma City Thunder
2a1a5e=Phoenix Suns
4a2683=Sacramento Kings`,
  hockey: `d9480f=Anaheim,Edmonton,Philadelphia,Sheffield
15171c=Boston,Los Angeles,Pittsburgh,Ottawa,Vegas
0b2f6b=Buffalo,NY Rangers,St. Louis,Toronto,Tampa Bay,Winnipeg,Vancouver
b5121b=Calgary,Carolina,Chicago,Detroit,New Jersey,Montreal,Washington,Manchester,Guildford
5f1f38=Colorado
0b2145=Columbus,Florida,Nashville,Seattle
0a5a40=Dallas,Minnesota
0a4f9e=NY Islanders,Fife
0a6470=San Jose
2f6f9f=Utah
0a6b70=Belfast
4a2683=Glasgow`,
  union: `0b5038=Connacht,Trailfinders,Benetton,Pau
17191f=Sharks,Toulon,Brive,Vannes,Zebre
2a7fc0=Montpellier,Racing 92,Bayonne,Perpignan
b5121b=Toulouse,Lions,Lyon,Georgia
d9a400=La Rochelle,Clermont
4a1230=Bordeaux
1f3f86=Stormers,Castres
5aa4d6=Bulls
b3246f=Stade Francais
0a5a34=Montauban
e4e7ec=Fiji`,
  league: `8c1d2c=Wigan,St Helens,Catalans,Hull KR,Salford,Huddersfield,Sydney Roosters,Dolphins
17191f=Hull FC,Penrith Panthers,York
1c4fa3=Warrington,Wakefield,Halifax,Canterbury Bulldogs,Parramatta Eels,Newcastle Knights,Toulouse
c9421a=Leigh,Castleford,Wests Tigers
b98a00=Bradford
6b1a3a=Brisbane Broncos,Manly Sea Eagles
3a1f6b=Melbourne Storm
4f8f1a=Canberra Raiders
2a9bc0=Cronulla Sharks,Gold Coast Titans
14284f=New Zealand Warriors,North Queensland Cowboys,Leeds
0b5a3a=South Sydney Rabbitohs`
};
var BY = {};
for (const [s, t] of Object.entries(T)) {
  const m = BY[s] = /* @__PURE__ */ new Map();
  for (const l of t.split("\n")) {
    const [c, n] = l.split("=");
    for (const x of n.split(",")) {
      m.set(x.toLowerCase(), "#" + c);
      const last = x.toLowerCase().split(" ").pop();
      if (/nfl|basketball|league|cricket/.test(s) && !m.has(last)) m.set(last, "#" + c);
    }
  }
}

// src/sport/clubs.js
var RAW = `
Arsenal|ARS|c5101f|ffffff|c5101f|arsenal fc
Aston Villa|AVL|6d1230|a5d3f2|6b1338|a. villa,villa,aston villa fc,a villa
Bournemouth|BOU|b50e12|15171c|ffffff|afc bournemouth
Brentford|BRE|c8102e|ffffff|c8102e|brentford fc
Brighton|BHA|0b57b8|ffffff|0b57b8|brighton & hove albion,brighton & hove albion fc,brighton hove,brighton and hove albion
Chelsea|CHE|0b3f8f|ffffff|0b3f8f|chelsea fc
Coventry|COV|4f9fd4|ffffff|12395c|coventry city,coventry city fc
Crystal Palace|CRY|1b458f|ffffff|c4122e|c. palace,palace,crystal palace fc,c palace
Everton|EVE|0f3f9e|ffffff|0f3f9e|everton fc
Fulham|FUL|d9dce2|15171c|ffffff|fulham fc
Hull City|HUL|f18a01|15171c|f18a01|hull,hull city afc
Ipswich|IPS|2a4fa8|ffffff|2a4fa8|ipswich town,ipswich town fc
Leeds|LEE|e8ebf0|1d428a|ffe100|leeds united,leeds utd,leeds united fc
Liverpool|LIV|b80d28|f7f2e8|b80d28|liverpool fc
Man City|MCI|6cabdd|ffffff|12395c|manchester city,manchester city fc
Man United|MUN|c4161c|ffe27a|8f0f14|manchester united,man utd,manchester utd,manchester united fc
Newcastle|NEW|23262d|ffffff|15171c|newcastle united,newcastle utd,newcastle united fc
Nottm Forest|NFO|c20a17|ffffff|c20a17|nottingham forest,nottingham,n. forest,n forest,forest,nott'm forest,notts forest,nottingham forest fc
Sunderland|SUN|a81220|ffffff|c4161c|sunderland afc
Tottenham|TOT|dfe3ea|121f45|ffffff|tottenham hotspur,spurs,tottenham hotspur fc
Birmingham|BIR|0a3a8c|ffffff|0a3a8c|birmingham city,birmingham city fc
Blackburn|BLB|0f59a8|ffffff|0f59a8|blackburn rovers,blackburn rovers fc
Bristol City|BRC|c8102e|ffffff|c8102e|bristol city fc
Burnley|BUR|6c1d45|99d6ea|6c1d45|burnley fc
Charlton|CHA|c8102e|ffffff|c8102e|charlton athletic,charlton athletic fc
Derby|DER|e4e7ec|15171c|ffffff|derby county,derby county fc
Leicester|LEI|0a4a9e|ffffff|0a4a9e|leicester city,leicester city fc
Lincoln|LIN|c8102e|ffffff|c8102e|lincoln city,lincoln city fc
Middlesbrough|MID|c8102e|ffffff|c8102e|middlesbrough fc,boro
Millwall|MIL|0b2a55|ffffff|0b2a55|millwall fc
Norwich|NOR|0a8a43|fff200|0a6a34|norwich city,norwich city fc
Oxford|OXF|e0b400|0b2a55|ffe27a|oxford united,oxford utd,oxford united fc
Portsmouth|POR|0b3f8f|ffffff|0b3f8f|portsmouth fc
Preston|PNE|e4e7ec|0b2a55|ffffff|preston north end,preston ne,preston north end fc
QPR|QPR|1d5ba4|ffffff|1d5ba4|queens park rangers,queens park rangers fc
Sheff United|SHU|c8102e|15171c|ffffff|sheffield united,sheff utd,sheffield utd,sheffield united fc
Sheff Wed|SHW|1b56a5|ffffff|1b56a5|sheffield wednesday,sheffield wednesday fc
Southampton|SOU|c8102e|ffffff|c8102e|southampton fc
Stoke|STK|c8102e|ffffff|c8102e|stoke city,stoke city fc
Swansea|SWA|e4e7ec|15171c|ffffff|swansea city,swansea city afc
Watford|WAT|e6c800|15171c|ffe100|watford fc
West Brom|WBA|122f67|ffffff|122f67|west bromwich albion,west bromwich albion fc,west bromwich
West Ham|WHU|6b1230|a5d3f2|6b1230|west ham united,west ham utd,west ham united fc
Wolves|WOL|e79c10|15171c|ffc23c|wolverhampton wanderers,wolverhampton,wolverhampton wanderers fc
Wrexham|WRE|c8102e|ffffff|c8102e|wrexham afc
Bolton|BOL|e4e7ec|0b2a55|ffffff|bolton wanderers
Cardiff|CAR|0b4ea2|ffffff|0b4ea2|cardiff city,cardiff city fc
Luton|LUT|e06c14|0b2a55|ffffff|luton town
Plymouth|PLY|0f5a3c|ffffff|0f5a3c|plymouth argyle
Accrington Stanley|ACC|c8102e|ffffff|c8102e|acc stanley,accrington
Shrewsbury|SHR|e0a800|0b3f8f|ffe27a|shrewsbury town
Rangers|RAN|1b4fa0|ffffff|1b4fa0|rangers fc,glasgow rangers
Celtic|CEL|0a7a3d|ffffff|0a7a3d|celtic fc
Hearts|HEA|7a1230|ffffff|7a1230|heart of midlothian
Hibernian|HIB|1d5a42|ffffff|0a6b3a|hibs
Aberdeen|ABE|c8102e|ffffff|c8102e|aberdeen fc
Dundee|DND|0f2350|ffffff|0f2350|dundee fc
Dundee United|DDU|f08a24|15171c|f5a04a|dundee utd
Real Madrid|RMA|e6e8ee|2a2f7a|ffffff|real madrid cf
Barcelona|BAR|0f3d8c|ffd24a|8a1538|fc barcelona,bar\xE7a
Atletico Madrid|ATM|c8102e|ffffff|c8102e|atl\xE9tico madrid,club atl\xE9tico de madrid,atleti,atletico
Bayern Munich|FCB|c8102e|ffffff|c8102e|fc bayern m\xFCnchen,bayern,bayern m\xFCnchen,bayern munchen
Dortmund|BVB|e6c800|15171c|ffe100|borussia dortmund
Leverkusen|B04|c8102e|15171c|ffffff|bayer 04 leverkusen,bayer leverkusen
PSG|PSG|0b2a55|ffffff|0b2a55|paris saint-germain,paris saint-germain fc,paris sg,paris
Marseille|OM|e4e7ec|2a9bd6|ffffff|olympique de marseille
Monaco|MON|c8102e|ffffff|c8102e|as monaco fc,as monaco
Juventus|JUV|1b1d22|ffffff|1b1d22|juventus fc,juve
Inter|INT|0b4ea2|ffffff|15171c|fc internazionale milano,inter milan,internazionale
AC Milan|MIL|a8121d|15171c|ffffff|milan
Napoli|NAP|3f86d0|ffffff|1b6aa0|ssc napoli
Roma|ROM|8a1f2d|f2b632|8a1f2d|as roma
Atalanta|ATA|1b4fa0|15171c|ffffff|atalanta bc
Ajax|AJA|e4e7ec|c8102e|ffffff|afc ajax
PSV|PSV|c8102e|ffffff|c8102e|psv eindhoven
Benfica|BEN|c8102e|ffffff|c8102e|sl benfica,sport lisboa e benfica
Porto|FCP|0b4ea2|ffffff|0b4ea2|fc porto
Sporting|SCP|0a7a3d|ffffff|0a7a3d|sporting clube de portugal,sporting cp,sporting lisbon
England|ENG|e4e7ec|0b2a55|ffffff|eng
Scotland|SCO|0f2350|ffffff|0f2350|sco
Wales|WAL|c8102e|ffffff|c8102e|wal
Ireland|IRE|0a7a3d|ffffff|0a7a3d|ire,republic of ireland
Northern Ireland|NIR|0a7a3d|ffffff|0a7a3d|
France|FRA|12347a|ffffff|12347a|fra
Germany|GER|e4e7ec|15171c|ffffff|ger
Spain|ESP|c8102e|ffd24a|a50d24|spa,esp
Italy|ITA|1b5fb0|ffffff|1b5fb0|ita
Netherlands|NED|e8731a|ffffff|b85208|ned
USA|USA|12347a|ffffff|c8102e|united states
Australia|AUS|e0a800|0a6a34|ffd24a|aus
India|IND|1b6fc8|ffffff|e8731a|ind
South Africa|RSA|0a6a34|ffd24a|0a6a34|sa
New Zealand|NZL|15171c|ffffff|15171c|nz
Pakistan|PAK|0a5a34|ffffff|0a5a34|pak
Great Britain|GBR|12347a|ffffff|c8102e|gbr,gb
Croatia|CRO|c8102e|ffffff|c8102e|cro
Kazakhstan|KAZ|1ba0b8|ffe27a|0f6a80|kaz
Poland|POL|c8102e|ffffff|c8102e|pol
Switzerland|SUI|c8102e|ffffff|c8102e|sui
Czechia|CZE|12347a|ffffff|c8102e|cze
Greece|GRE|1b5fb0|ffffff|1b5fb0|gre
Belgium|BEL|c8102e|ffd24a|15171c|bel
Argentina|ARG|6cabdd|ffffff|12395c|arg
Canada|CAN|c8102e|ffffff|c8102e|can
Denmark|DEN|c8102e|ffffff|c8102e|den
Hungary|HUN|c8102e|ffffff|0a6a34|hun
Norway|NOR|c8102e|ffffff|12347a|nor
Brazil|BRA|e6c800|0a6a34|ffe100|bra
China|CHN|c8102e|ffd24a|a50d24|chn
Japan|JPN|e4e7ec|c8102e|ffffff|jpn
West Indies|WI|6b1230|ffd24a|6b1230|
Sri Lanka|SL|12347a|ffd24a|12347a|
Bangladesh|BAN|0a6a34|ffffff|0a6a34|
Scarlets|SCA|a5122a|ffffff|a5122a|
Dragons|DRA|1b1d22|f2c75c|1b1d22|
Leinster|LEI|0b4ea2|ffffff|0b4ea2|
Ulster|ULS|e4e7ec|c8102e|ffffff|
Munster|MUN|a5122a|ffffff|0b2a55|
Glasgow Warriors|GLA|15171c|6cc3e6|15171c|
Edinburgh|EDI|e0662a|15171c|ffffff|
Ospreys|OSP|15171c|ffffff|15171c|
Bath|BAT|12347a|ffffff|12347a|bath rugby
Saracens|SAR|15171c|c8102e|ffffff|
Leicester Tigers|LEI|0a5a34|ffffff|c8102e|
Exeter|EXE|15171c|ffffff|15171c|exeter chiefs
Gloucester|GLO|c8102e|ffffff|c8102e|
Bristol|BRI|12347a|ffffff|12347a|bristol bears
Harlequins|HAR|7a1f5a|ffffff|0a6a34|
Northampton Saints|NOR|0a5a34|ffd24a|15171c|
Sale|SAL|12347a|ffffff|12347a|sale sharks`;
var CLUBS = RAW.trim().split("\n").map((l) => {
  const [n, c, bg, fill, ink, also = ""] = l.split("|");
  return { n, c, bg: "#" + bg, fill: "#" + fill, ink: "#" + ink, also: also.split(",").filter(Boolean) };
});
var plain = (s) => String(s || "").toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
var BY2 = /* @__PURE__ */ new Map();
for (const x of CLUBS) for (const n of [x.n, ...x.also]) if (!BY2.has(plain(n))) BY2.set(plain(n), x);
var club = (s) => BY2.get(plain(s)) || null;
var nameOf = (s) => club(s)?.n || String(s || "").trim();
var KIT = `stripes|Newcastle:17191f,f4f5f8|Sunderland:d01526,f4f5f8|Brentford:d01526,f4f5f8|Southampton:d01526,f4f5f8|Sheff Wed:1b5fb0,f4f5f8|West Brom:122a5c,f4f5f8|Stoke:d01526,f4f5f8|Bournemouth:c01a22,15171c|Hull City:f08a10,15171c|Inter:0b4ea2,15171c|AC Milan:b8121d,15171c|Barcelona:8a1538,12296b|Atalanta:1b4fa0,15171c|Argentina:6cabdd,f4f5f8|Huddersfield:1c5fb4,f4f5f8|Wigan:1c4fa3,f4f5f8|Kilmarnock:1c4fa3,f4f5f8|St. Mirren:17191f,f4f5f8|Dunfermline:17191f,f4f5f8|Grimsby:17191f,f4f5f8|Notts County:17191f,f4f5f8|Hartlepool:1c5fb4,f4f5f8|Colchester:1c4fa3,f4f5f8|Athletic Club:d01526,f4f5f8|Real Sociedad:1c5fb4,f4f5f8|Real Betis:0b7a45,f4f5f8|Espanyol:1c6fc0,f4f5f8|Alaves:1c5fb4,f4f5f8|Deportivo:1c5fb4,f4f5f8|Malaga:4f9fd4,f4f5f8|Levante:12296b,9a1538|Bologna:9a1a28,12264d|Sassuolo:0b7a45,15171c|Udinese:17191f,f4f5f8|Club Brugge:1c5fb4,15171c|Besiktas:17191f,f4f5f8|PAOK:17191f,f4f5f8|Olympiacos:d01526,f4f5f8|Red Star:d01526,f4f5f8|Fenerbah\xE7e:12264d,e6c21a|Trabzonspor:6b1a36,3f8fd8|Nice:d01526,15171c|RC Lens:d01526,e6c21a|Derry City:d01526,f4f5f8|Bohemians:d01526,15171c|Exeter City:d01526,f4f5f8|Cheltenham:d01526,f4f5f8
thin|Sheff United:d01526,f4f5f8|Lincoln:d01526,f4f5f8|Atletico Madrid:d01526,f4f5f8|Juventus:17191f,f4f5f8|Coventry:5cb0e0,f4f5f8|Girona:d01526,f4f5f8|Almeria:d01526,f4f5f8
pins|Brighton:1746c8,f4f5f8|Rangers:1b4fa0,f4f5f8|Millwall:16213f,8f9db5|Watford:f2d400,15171c
hoops|QPR:1f55c0,f4f5f8|Celtic:0a7a3d,f4f5f8|Sporting:0a7a3d,f4f5f8|Reading:1c4fa3,f4f5f8|Doncaster:d01526,f4f5f8|Greenock Morton:1c4fa3,f4f5f8|Queen's Park:17191f,f4f5f8|Shamrock Rovers:0b7a45,f4f5f8|Western Sydney:d01526,15171c
halves|Blackburn:f4f5f8,1f8fdc|Monaco:f4f5f8,c8102e|Feyenoord:d01526,f4f5f8|Cagliari:9a1a28,12264d|Genoa:9a1a28,12264d|Bristol Rovers:1c5fb4,f4f5f8|Galatasaray:a5122a,f0a500
pale|PSG:14286e,c8202c|Ajax:f4f5f8,d01526
sash|Crystal Palace:f4f5f8,c8202c,1b458f|Rayo Vallecano:f4f5f8,d01526,d01526`;
var KITS = new Map(KIT.split("\n").flatMap((l) => {
  const [k, ...x] = l.split("|");
  return x.map((y) => {
    const [n, c] = y.split(":");
    return [n, [k, ...c.split(",").map((v) => "#" + v)]];
  });
}));

// src/sport/logos.js
var LOGOS = {
  football: "Arsenal|en/thumb/5/53/Arsenal_FC.svg/*px-Arsenal_FC.svg.png\nAston Villa|en/thumb/9/9a/Aston_Villa_FC_new_crest.svg/*px-Aston_Villa_FC_new_crest.svg.png\nBournemouth|en/thumb/e/e5/AFC_Bournemouth_%282013%29.svg/*px-AFC_Bournemouth_%282013%29.svg.png\nBrentford|en/thumb/2/2a/Brentford_FC_crest.svg/*px-Brentford_FC_crest.svg.png\nBrighton|en/thumb/d/d0/Brighton_and_Hove_Albion_FC_crest.svg/*px-Brighton_and_Hove_Albion_FC_crest.svg.png\nChelsea|en/thumb/c/cc/Chelsea_FC.svg/*px-Chelsea_FC.svg.png\nCoventry|en/thumb/7/7b/Coventry_City_FC_crest.svg/*px-Coventry_City_FC_crest.svg.png\nCrystal Palace|en/thumb/a/a2/Crystal_Palace_FC_logo_%282022%29.svg/*px-Crystal_Palace_FC_logo_%282022%29.svg.png\nEverton|en/thumb/7/7c/Everton_FC_logo.svg/*px-Everton_FC_logo.svg.png\nFulham|en/thumb/e/eb/Fulham_FC_%28shield%29.svg/*px-Fulham_FC_%28shield%29.svg.png\nHull City,Hull|en/thumb/5/54/Hull_City_A.F.C._logo.svg/*px-Hull_City_A.F.C._logo.svg.png\nIpswich|en/thumb/4/43/Ipswich_Town.svg/*px-Ipswich_Town.svg.png\nLeeds|en/thumb/5/54/Leeds_United_F.C._logo.svg/*px-Leeds_United_F.C._logo.svg.png\nLiverpool|en/thumb/0/0c/Liverpool_FC.svg/*px-Liverpool_FC.svg.png\nMan City|en/thumb/e/eb/Manchester_City_FC_badge.svg/*px-Manchester_City_FC_badge.svg.png\nMan United|en/thumb/7/7a/Manchester_United_FC_crest.svg/*px-Manchester_United_FC_crest.svg.png\nNewcastle|en/thumb/8/87/Newcastle_United_FC_2026_crest.svg/*px-Newcastle_United_FC_2026_crest.svg.png\nNottm Forest|en/thumb/e/e5/Nottingham_Forest_F.C._logo.svg/*px-Nottingham_Forest_F.C._logo.svg.png\nSunderland|en/thumb/7/77/Logo_Sunderland.svg/*px-Logo_Sunderland.svg.png\nTottenham|en/thumb/b/b4/Tottenham_Hotspur.svg/*px-Tottenham_Hotspur.svg.png\nBirmingham|en/thumb/6/68/Birmingham_City_FC_logo.svg/*px-Birmingham_City_FC_logo.svg.png\nBlackburn|en/thumb/0/0f/Blackburn_Rovers.svg/*px-Blackburn_Rovers.svg.png\nBristol City|en/thumb/f/f5/Bristol_City_crest.svg/*px-Bristol_City_crest.svg.png\nBurnley|en/thumb/6/6d/Burnley_FC_Logo.svg/*px-Burnley_FC_Logo.svg.png\nCharlton|en/thumb/f/f5/Charlton_Athletic_FC_crest.svg/*px-Charlton_Athletic_FC_crest.svg.png\nDerby|en/thumb/4/4a/Derby_County_crest.svg/*px-Derby_County_crest.svg.png\nLeicester|en/thumb/2/2d/Leicester_City_crest.svg/*px-Leicester_City_crest.svg.png\nLincoln|en/thumb/3/39/Lincoln_City_FC_2024_crest.svg/*px-Lincoln_City_FC_2024_crest.svg.png\nMiddlesbrough|en/thumb/2/2c/Middlesbrough_FC_crest.svg/*px-Middlesbrough_FC_crest.svg.png\nMillwall|en/thumb/9/98/Millwall_FC_crest.svg/*px-Millwall_FC_crest.svg.png\nNorwich|en/thumb/1/17/Norwich_City_FC_logo.svg/*px-Norwich_City_FC_logo.svg.png\nOxford|en/thumb/3/3e/Oxford_United_FC_logo.svg/*px-Oxford_United_FC_logo.svg.png\nPortsmouth|en/thumb/3/38/Portsmouth_FC_logo.svg/*px-Portsmouth_FC_logo.svg.png\nPreston|en/thumb/8/82/Preston_North_End_FC.svg/*px-Preston_North_End_FC.svg.png\nQPR|en/thumb/3/31/Queens_Park_Rangers_crest.svg/*px-Queens_Park_Rangers_crest.svg.png\nSheff United|en/thumb/9/9c/Sheffield_United_FC_logo.svg/*px-Sheffield_United_FC_logo.svg.png\nSheff Wed|en/thumb/b/b8/Sheffield_Wednesday_FC_2026_crest.svg/*px-Sheffield_Wednesday_FC_2026_crest.svg.png\nSouthampton|en/thumb/c/c9/FC_Southampton.svg/*px-FC_Southampton.svg.png\nStoke|en/thumb/b/bf/Stoke_City_FC_crest_2026.svg/*px-Stoke_City_FC_crest_2026.svg.png\nSwansea|en/thumb/f/f9/Swansea_City_AFC_logo.svg/*px-Swansea_City_AFC_logo.svg.png\nWatford|en/thumb/e/e2/Watford.svg/*px-Watford.svg.png\nWest Brom|en/thumb/8/8b/West_Bromwich_Albion.svg/*px-West_Bromwich_Albion.svg.png\nWest Ham|en/thumb/c/c2/West_Ham_United_FC_logo.svg/*px-West_Ham_United_FC_logo.svg.png\nWolves|en/thumb/c/c9/Wolverhampton_Wanderers_FC_crest.svg/*px-Wolverhampton_Wanderers_FC_crest.svg.png\nWrexham|en/thumb/0/0d/Wrexham_A.F.C._Logo.svg/*px-Wrexham_A.F.C._Logo.svg.png\nBolton|en/thumb/8/82/Bolton_Wanderers_FC_logo.svg/*px-Bolton_Wanderers_FC_logo.svg.png\nCardiff|en/thumb/3/3c/Cardiff_City_crest.svg/*px-Cardiff_City_crest.svg.png\nLuton|en/thumb/9/9d/Luton_Town_logo.svg/*px-Luton_Town_logo.svg.png\nPlymouth|en/thumb/a/a8/Plymouth_Argyle_F.C._logo.svg/*px-Plymouth_Argyle_F.C._logo.svg.png\nAFC Wimbledon,Wimbledon|en/thumb/1/1b/AFC_Wimbledon_%282020%29_logo.svg/*px-AFC_Wimbledon_%282020%29_logo.svg.png\nBarnsley|en/thumb/c/c9/Barnsley_FC.svg/*px-Barnsley_FC.svg.png\nBlackpool|en/thumb/d/df/Blackpool_FC_logo.svg/*px-Blackpool_FC_logo.svg.png\nBradford,Bradford City|en/thumb/0/04/Bradford_City_AFC_crest.svg/*px-Bradford_City_AFC_crest.svg.png\nBurton,Burton Albion|en/thumb/9/93/Burton_Albion_FC_crest.svg/*px-Burton_Albion_FC_crest.svg.png\nDoncaster,Doncaster Rovers|en/thumb/c/c5/Doncaster_Rovers_F.C._logo.svg/*px-Doncaster_Rovers_F.C._logo.svg.png\nExeter,Exeter City|en/thumb/7/71/Exeter_City_FC.svg/*px-Exeter_City_FC.svg.png\nHuddersfield,Huddersfield Town|en/thumb/4/43/Huddersfield_Town_AFC_crest.svg/*px-Huddersfield_Town_AFC_crest.svg.png\nLeyton Orient,Orient|en/thumb/a/a8/Leyton_Orient_F.C._logo.svg/*px-Leyton_Orient_F.C._logo.svg.png\nMansfield,Mansfield Town|en/thumb/7/7d/Mansfield_Town_FC.svg/*px-Mansfield_Town_FC.svg.png\nNorthampton,Northampton Town|en/thumb/2/2d/Northampton_Town_F.C._logo.svg/*px-Northampton_Town_F.C._logo.svg.png\nPeterborough,Peterborough United,Peterborough Utd|en/thumb/9/9a/Peterborough_United_FC_crest.svg/*px-Peterborough_United_FC_crest.svg.png\nPort Vale|en/thumb/5/5f/Port_Vale_logo.svg/*px-Port_Vale_logo.svg.png\nReading|en/thumb/1/11/Reading_FC.svg/*px-Reading_FC.svg.png\nRotherham,Rotherham United,Rotherham Utd|en/thumb/4/42/Rotherham_United_F.C._svg.svg/*px-Rotherham_United_F.C._svg.svg.png\nStevenage|en/thumb/4/49/Stevenage_FC_crest.svg/*px-Stevenage_FC_crest.svg.png\nStockport,Stockport County|en/thumb/4/43/Stockport_County_FC_logo_2020.svg/*px-Stockport_County_FC_logo_2020.svg.png\nWigan,Wigan Athletic|en/thumb/4/43/Wigan_Athletic.svg/*px-Wigan_Athletic.svg.png\nWycombe,Wycombe Wanderers|en/thumb/f/fb/Wycombe_Wanderers_FC_logo.svg/*px-Wycombe_Wanderers_FC_logo.svg.png\nAccrington Stanley|en/thumb/b/ba/Accrington_Stanley_F.C._logo.svg/*px-Accrington_Stanley_F.C._logo.svg.png\nBarnet|en/thumb/a/a2/Barnet_FC.svg/*px-Barnet_FC.svg.png\nBarrow|en/thumb/2/28/Barrow_AFC_logo.svg/*px-Barrow_AFC_logo.svg.png\nBristol Rovers|en/thumb/4/47/Bristol_Rovers_F.C._logo.svg/*px-Bristol_Rovers_F.C._logo.svg.png\nBromley|en/thumb/3/35/Bromley_FC_crest.svg/*px-Bromley_FC_crest.svg.png\nCambridge,Cambridge United,Cambridge Utd|commons/thumb/e/e7/Cambridge_United_FC_crest.png/*px-Cambridge_United_FC_crest.png\nCheltenham,Cheltenham Town|en/thumb/c/c3/Cheltenham_Town_F.C._logo.svg/*px-Cheltenham_Town_F.C._logo.svg.png\nChesterfield|en/thumb/9/94/Chesterfield_FC_crest.svg/*px-Chesterfield_FC_crest.svg.png\nColchester,Colchester United,Colchester Utd|en/thumb/9/9c/Colchester_United_FC_crest.svg/*px-Colchester_United_FC_crest.svg.png\nCrawley,Crawley Town|en/thumb/1/11/Crawley_Town_FC_crest.svg/*px-Crawley_Town_FC_crest.svg.png\nCrewe,Crewe Alexandra|en/thumb/9/9d/Crewe_Alexandra.svg/*px-Crewe_Alexandra.svg.png\nFleetwood,Fleetwood Town|en/thumb/e/ed/Fleetwood_Town_F.C._logo.svg/*px-Fleetwood_Town_F.C._logo.svg.png\nGillingham|en/thumb/5/5e/FC_Gillingham_Logo.svg/*px-FC_Gillingham_Logo.svg.png\nGrimsby,Grimsby Town|en/thumb/d/db/Grimsby_Town_F.C._logo.svg/*px-Grimsby_Town_F.C._logo.svg.png\nHarrogate,Harrogate Town|en/thumb/4/40/Harrogate_Town_AFC.svg/*px-Harrogate_Town_AFC.svg.png\nMK Dons,Milton Keynes Dons|en/thumb/e/e5/Milton_Keynes_Dons_FC_2025_crest.svg/*px-Milton_Keynes_Dons_FC_2025_crest.svg.png\nNewport,Newport County|en/thumb/4/44/Newport_County_AFC_crest.svg/*px-Newport_County_AFC_crest.svg.png\nNotts County|en/thumb/2/2e/Notts_County_Logo.svg/*px-Notts_County_Logo.svg.png\nOldham,Oldham Athletic|en/thumb/a/a2/Oldham_Athletic_AFC_%28emblem%29.svg/*px-Oldham_Athletic_AFC_%28emblem%29.svg.png\nSalford,Salford City|en/thumb/9/9c/Salford_City_Crest_2026.jpg/*px-Salford_City_Crest_2026.jpg\nShrewsbury|en/thumb/1/1b/Shrewsbury_Town_F.C._logo.svg/*px-Shrewsbury_Town_F.C._logo.svg.png\nSwindon,Swindon Town|en/thumb/a/a3/Swindon_Town_FC.svg/*px-Swindon_Town_FC.svg.png\nTranmere,Tranmere Rovers|en/thumb/5/55/Tranmere_Rovers_FC_crest.svg/*px-Tranmere_Rovers_FC_crest.svg.png\nWalsall|en/thumb/e/ef/Walsall_FC.svg/*px-Walsall_FC.svg.png\nYork,York City|en/thumb/7/71/York_City_FC.svg/*px-York_City_FC.svg.png\nRochdale|en/thumb/b/bb/Rochdale_AFC_crest.svg/*px-Rochdale_AFC_crest.svg.png\nCarlisle,Carlisle United|en/thumb/6/6c/Carlisle_United_FC_crest.svg/*px-Carlisle_United_FC_crest.svg.png\nForest Green,Forest Green Rovers|en/thumb/8/85/Forest_Green_Rovers_crest.svg/*px-Forest_Green_Rovers_crest.svg.png\nMorecambe|en/thumb/e/ee/Morecambe_FC_crest.svg/*px-Morecambe_FC_crest.svg.png\nSouthend,Southend United|en/thumb/7/79/Southend_United.svg/*px-Southend_United.svg.png\nHartlepool,Hartlepool United|en/thumb/4/42/Hartlepool_United_FC_crest.svg/*px-Hartlepool_United_FC_crest.svg.png\nHalifax,FC Halifax Town,FC Halifax|en/thumb/e/e5/FC_Halifax_Town_crest.svg/*px-FC_Halifax_Town_crest.svg.png\nScunthorpe,Scunthorpe United|en/thumb/b/b3/Scunthorpe_United_FC_crest.svg/*px-Scunthorpe_United_FC_crest.svg.png\nSutton,Sutton United,Sutton Utd|en/thumb/e/eb/Sutton_United_FC_crest.svg/*px-Sutton_United_FC_crest.svg.png\nYeovil,Yeovil Town|en/thumb/5/5c/Yeovil_Town_FC_crest.svg/*px-Yeovil_Town_FC_crest.svg.png\nEastleigh|en/thumb/5/5c/Eastleigh_FC_crest.svg/*px-Eastleigh_FC_crest.svg.png\nWoking|en/thumb/d/de/Woking_FC_logo.svg/*px-Woking_FC_logo.svg.png\nBoreham Wood|commons/thumb/8/81/Boreham_Wood_FC_logo.svg/*px-Boreham_Wood_FC_logo.svg.png\nSolihull Moors|en/thumb/9/9b/Solihull_Moors_FC_crest.svg/*px-Solihull_Moors_FC_crest.svg.png\nAldershot,Aldershot Town|en/thumb/3/30/Aldershot_Town_FC_crest.svg/*px-Aldershot_Town_FC_crest.svg.png\nAltrincham|en/thumb/3/3b/Altrincham_FC_crest.svg/*px-Altrincham_FC_crest.svg.png\nGateshead|en/thumb/b/b3/Gateshead_FC.svg/*px-Gateshead_FC.svg.png\nTamworth|en/thumb/d/dd/Tamworth_FC.svg/*px-Tamworth_FC.svg.png\nWealdstone|en/thumb/d/dc/Wealdstone_FC_crest.svg/*px-Wealdstone_FC_crest.svg.png\nBoston United,Boston Utd|en/thumb/5/53/Boston_United_FC_logo.svg/*px-Boston_United_FC_logo.svg.png\nBraintree,Braintree Town|en/thumb/b/b5/Braintree_Town_FC_crest.svg/*px-Braintree_Town_FC_crest.svg.png\nBrackley,Brackley Town|en/thumb/6/67/Brackley_Town_F.C._logo.svg/*px-Brackley_Town_F.C._logo.svg.png\nTruro,Truro City|en/thumb/0/00/Truro_City_FC_crest.svg/*px-Truro_City_FC_crest.svg.png\nDagenham & Redbridge,Dag & Red|en/thumb/e/e0/Dagenham_and_Redbridge_FC_crest.svg/*px-Dagenham_and_Redbridge_FC_crest.svg.png\nMaidenhead,Maidenhead United|en/thumb/3/33/Maidenhead_United_FC_crest.svg/*px-Maidenhead_United_FC_crest.svg.png\nKidderminster,Kidderminster Harriers|en/thumb/6/6e/Kidderminster_Harriers_FC_crest.svg/*px-Kidderminster_Harriers_FC_crest.svg.png\nTorquay,Torquay United|en/thumb/2/2a/Torquay_United_FC_crest.svg/*px-Torquay_United_FC_crest.svg.png\nChester|en/thumb/c/cb/Chester-fc.svg/*px-Chester-fc.svg.png\nBury|en/thumb/6/65/Bury_FC_crest.svg/*px-Bury_FC_crest.svg.png\nMacclesfield|en/thumb/7/75/Macclesfield_FC_crest.svg/*px-Macclesfield_FC_crest.svg.png\nRangers|en/thumb/4/43/Rangers_FC.svg/*px-Rangers_FC.svg.png\nCeltic|en/thumb/7/71/Celtic_FC_crest.svg/*px-Celtic_FC_crest.svg.png\nHearts|en/thumb/6/61/Heart_of_Midlothian_FC_logo.svg/*px-Heart_of_Midlothian_FC_logo.svg.png\nHibernian|en/thumb/0/03/Hibernian_FC_2026_crest.svg/*px-Hibernian_FC_2026_crest.svg.png\nAberdeen|en/thumb/f/fb/Aberdeen_FC_stars_crest.svg/*px-Aberdeen_FC_stars_crest.svg.png\nDundee|en/thumb/3/3b/Dundee_FC_2025_Crest.svg/*px-Dundee_FC_2025_Crest.svg.png\nDundee United|en/thumb/b/bf/Dundee_United_FC_crest.svg/*px-Dundee_United_FC_crest.svg.png\nMotherwell|commons/thumb/c/c8/Motherwell_FC_crest.svg/*px-Motherwell_FC_crest.svg.png\nKilmarnock|en/thumb/3/38/Kilmarnock_FC_crest.svg/*px-Kilmarnock_FC_crest.svg.png\nSt. Mirren,St Mirren|en/thumb/2/27/St_Mirren_FC_crest.svg/*px-St_Mirren_FC_crest.svg.png\nFalkirk|en/thumb/5/5d/Falkirk_FC_logo.svg/*px-Falkirk_FC_logo.svg.png\nLivingston|en/thumb/7/79/Livingston_FC_crest.svg/*px-Livingston_FC_crest.svg.png\nSt Johnstone,St. Johnstone|en/thumb/4/40/St_Johnstone_FC_crest.svg/*px-St_Johnstone_FC_crest.svg.png\nRoss County|en/thumb/4/4b/Ross_County_FC_crest.svg/*px-Ross_County_FC_crest.svg.png\nPartick Thistle,Partick|en/thumb/5/5c/Partick_Thistle_FC_logo.svg/*px-Partick_Thistle_FC_logo.svg.png\nDunfermline|en/thumb/1/16/Dunfermline_Athletic_FC_crest.svg/*px-Dunfermline_Athletic_FC_crest.svg.png\nRaith Rovers,Raith|en/thumb/1/1f/Raith_Rovers_FC_crest.svg/*px-Raith_Rovers_FC_crest.svg.png\nAyr United,Ayr|en/thumb/f/f2/Ayr_United_FC_crest.svg/*px-Ayr_United_FC_crest.svg.png\nGreenock Morton,Morton|en/thumb/d/db/Greenock_Morton_FC_logo.svg/*px-Greenock_Morton_FC_logo.svg.png\nQueen's Park|en/thumb/a/a3/Queens_Park_Crest.svg/*px-Queens_Park_Crest.svg.png\nArbroath|en/thumb/f/f1/Arbroath_FC_crest.svg/*px-Arbroath_FC_crest.svg.png\nAirdrieonians,Airdrie|en/thumb/5/5e/Airdrieonians_FC_crest.svg/*px-Airdrieonians_FC_crest.svg.png\nInverness,Inverness CT|en/thumb/8/88/Inverness_Caledonian_Thistle.svg/*px-Inverness_Caledonian_Thistle.svg.png\nHamilton,Hamilton Academical|en/thumb/3/3f/Hamilton_Academical_FC_crest.svg/*px-Hamilton_Academical_FC_crest.svg.png\nTNS,The New Saints|en/thumb/8/85/The_New_Saints_FC_logo.svg/*px-The_New_Saints_FC_logo.svg.png\nBae Colwyn,Colwyn Bay|en/thumb/e/e7/Colwyn_Bay_F.C._logo.svg/*px-Colwyn_Bay_F.C._logo.svg.png\nCaernarfon,Caernarfon Town|en/thumb/f/fb/Caernarfon_Town_F.C._logoo.svg/*px-Caernarfon_Town_F.C._logoo.svg.png\nBala,Bala Town|en/thumb/4/4e/Bala_Town_F.C._logo.svg/*px-Bala_Town_F.C._logo.svg.png\nPenybont|en/thumb/7/72/Penybont_F.C._logo.svg/*px-Penybont_F.C._logo.svg.png\nHaverfordwest,Hwlffordd|en/thumb/7/70/Haverfordwest_County_A.F.C._logo.svg/*px-Haverfordwest_County_A.F.C._logo.svg.png\nConnah's Quay,Cei Connah|en/thumb/6/67/Connahs_Quay_Nomads_FC_logo.svg/*px-Connahs_Quay_Nomads_FC_logo.svg.png\nBarry,Barry Town,Y Barri|en/thumb/f/fa/Barry_Town_United_F.C._logo.svg/*px-Barry_Town_United_F.C._logo.svg.png\nCardiff Met,Met Caerdydd|en/thumb/5/50/Cardiff_Met_F.C._logo.svg/*px-Cardiff_Met_F.C._logo.svg.png\nFlint,Flint Town,Y Fflint|en/thumb/4/49/Flint_Town_United_F.C._logo.svg/*px-Flint_Town_United_F.C._logo.svg.png\nBriton Ferry,Llansawel|en/thumb/2/26/Briton_Ferry_Llansawel_A.F.C._logo.svg/*px-Briton_Ferry_Llansawel_A.F.C._logo.svg.png\nLlanelli|en/thumb/e/e2/Llanelli_Town_A.F.C._logo.svg/*px-Llanelli_Town_A.F.C._logo.svg.png\nAberystwyth|en/thumb/2/29/Aberystwyth_Town_FC_logo.png/*px-Aberystwyth_Town_FC_logo.png\nNewtown,Y Drenewydd|en/7/70/Newtown_FC.PNG\nMelbourne Victory|en/thumb/9/95/Melbourne_Victory.svg/*px-Melbourne_Victory.svg.png\nMelbourne City|en/thumb/0/0f/Melbourne_City_FC.svg/*px-Melbourne_City_FC.svg.png\nWellington,Wellington Phoenix|en/thumb/d/de/Wellington_Phoenix_FC_logo.svg/*px-Wellington_Phoenix_FC_logo.svg.png\nBrisbane Roar,Brisbane|en/thumb/8/88/Brisbane_Roar_FC_logo.svg/*px-Brisbane_Roar_FC_logo.svg.png\nPerth Glory,Perth|en/thumb/8/87/Perth_Glory_FC_logo.svg/*px-Perth_Glory_FC_logo.svg.png\nCentral Coast Mariners,CC Mariners,Mariners|en/thumb/e/e9/Central_Coast_Mariners_Football_Club_logo.svg/*px-Central_Coast_Mariners_Football_Club_logo.svg.png\nAuckland FC,Auckland|commons/thumb/a/aa/Auckland_FC_logo.svg/*px-Auckland_FC_logo.svg.png\nAdelaide United,Adelaide|en/thumb/7/71/Adelaide_United_Football_Club_logo.svg/*px-Adelaide_United_Football_Club_logo.svg.png\nWestern Sydney,Western Sydney Wanderers,WSW|en/thumb/6/6c/Western_Sydney_Wanderers_Football_Club_logo.svg/*px-Western_Sydney_Wanderers_Football_Club_logo.svg.png\nMacarthur,Macarthur FC|en/thumb/1/18/Macarthur_Football_Club_logo.svg/*px-Macarthur_Football_Club_logo.svg.png\nNewcastle Jets|en/thumb/d/d5/Newcastle_United_Jets_Logo.svg/*px-Newcastle_United_Jets_Logo.svg.png\nSydney FC,Sydney|en/thumb/e/e0/Sydney_FC_Logo.svg/*px-Sydney_FC_Logo.svg.png\nCanberra,Canberra United|en/thumb/1/1f/Canberra_United_FC_logo.svg/*px-Canberra_United_FC_logo.svg.png\nWestern United|en/thumb/a/a4/Western_United_Football_Club_logo.svg/*px-Western_United_Football_Club_logo.svg.png\nAC Milan|commons/thumb/d/d0/Logo_of_AC_Milan.svg/*px-Logo_of_AC_Milan.svg.png\nInter|commons/thumb/0/05/FC_Internazionale_Milano_2021.svg/*px-FC_Internazionale_Milano_2021.svg.png\nJuventus|commons/thumb/e/ed/Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg/*px-Juventus_FC_-_logo_black_%28Italy%2C_2020%29.svg.png\nNapoli|commons/thumb/4/4d/SSC_Napoli_2025_%28white_and_azure%29.svg/*px-SSC_Napoli_2025_%28white_and_azure%29.svg.png\nRoma|en/thumb/f/f7/AS_Roma_logo_%282017%29.svg/*px-AS_Roma_logo_%282017%29.svg.png\nLazio|en/thumb/c/ce/S.S._Lazio_badge.svg/*px-S.S._Lazio_badge.svg.png\nAtalanta|en/thumb/f/f2/Atalanta_BC_new_logo.svg/*px-Atalanta_BC_new_logo.svg.png\nFiorentina|commons/thumb/8/8c/ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg/*px-ACF_Fiorentina_-_logo_%28Italy%2C_2022%29.svg.png\nBologna|commons/thumb/5/5b/Bologna_F.C._1909_logo.svg/*px-Bologna_F.C._1909_logo.svg.png\nTorino|en/thumb/2/2e/Torino_FC_Logo.svg/*px-Torino_FC_Logo.svg.png\nMonza|en/thumb/a/a7/AC_Monza_logo_%282021%29.svg/*px-AC_Monza_logo_%282021%29.svg.png\nParma|commons/thumb/9/97/Logo_Parma_Calcio_1913_%28adozione_2016%29.svg/*px-Logo_Parma_Calcio_1913_%28adozione_2016%29.svg.png\nComo 1907,Como|commons/thumb/9/99/Calcio_Como_-_logo_%28Italy%2C_2019-%29.svg/*px-Calcio_Como_-_logo_%28Italy%2C_2019-%29.svg.png\nUdinese|en/thumb/c/ce/Udinese_Calcio_logo.svg/*px-Udinese_Calcio_logo.svg.png\nGenoa|en/thumb/2/2c/Genoa_CFC_crest.svg/*px-Genoa_CFC_crest.svg.png\nCagliari|en/thumb/6/61/Cagliari_Calcio_1920.svg/*px-Cagliari_Calcio_1920.svg.png\nSassuolo|en/thumb/1/1c/US_Sassuolo_Calcio_logo.svg/*px-US_Sassuolo_Calcio_logo.svg.png\nLecce|en/thumb/2/23/US_Lecce_crest.svg/*px-US_Lecce_crest.svg.png\nVerona,Hellas Verona|en/thumb/9/92/Hellas_Verona_FC_logo_%282020%29.svg/*px-Hellas_Verona_FC_logo_%282020%29.svg.png\nCremonese|en/thumb/e/e1/US_Cremonese_logo.svg/*px-US_Cremonese_logo.svg.png\nPisa|en/thumb/6/6b/Pisa_SC_crest.svg/*px-Pisa_SC_crest.svg.png\nVenezia|en/thumb/3/39/Venezia_FC_crest.svg/*px-Venezia_FC_crest.svg.png\nFrosinone|en/thumb/0/0b/Frosinone_Calcio_logo.svg/*px-Frosinone_Calcio_logo.svg.png\nPalermo|en/thumb/d/df/Palermo_Calcio_logo_%282019%29.svg/*px-Palermo_Calcio_logo_%282019%29.svg.png\nReal Madrid|en/thumb/5/56/Real_Madrid_CF.svg/*px-Real_Madrid_CF.svg.png\nBarcelona|en/thumb/4/47/FC_Barcelona_%28crest%29.svg/*px-FC_Barcelona_%28crest%29.svg.png\nAtletico Madrid|en/thumb/f/f9/Atletico_Madrid_Logo_2024.svg/*px-Atletico_Madrid_Logo_2024.svg.png\nAthletic Club,Athletic Bilbao,Athletic|en/thumb/9/98/Club_Athletic_Bilbao_logo.svg/*px-Club_Athletic_Bilbao_logo.svg.png\nReal Sociedad|en/thumb/f/f1/Real_Sociedad_logo.svg/*px-Real_Sociedad_logo.svg.png\nReal Betis,Betis|en/thumb/2/2f/Real_Betis_2022_logo.svg/*px-Real_Betis_2022_logo.svg.png\nSevilla,Sevilla FC|en/thumb/3/3b/Sevilla_FC_logo.svg/*px-Sevilla_FC_logo.svg.png\nVillarreal|en/thumb/b/b9/Villarreal_CF_logo-en.svg/*px-Villarreal_CF_logo-en.svg.png\nValencia|en/thumb/c/ce/Valenciacf.svg/*px-Valenciacf.svg.png\nCelta Vigo,Celta|en/thumb/1/12/RC_Celta_de_Vigo_logo.svg/*px-RC_Celta_de_Vigo_logo.svg.png\nEspanyol|en/thumb/9/92/RCD_Espanyol_crest.svg/*px-RCD_Espanyol_crest.svg.png\nGetafe|en/thumb/4/46/Getafe_logo.svg/*px-Getafe_logo.svg.png\nOsasuna|en/thumb/3/38/CA_Osasuna_2024_crest.svg/*px-CA_Osasuna_2024_crest.svg.png\nMallorca|en/thumb/e/e0/Rcd_mallorca.svg/*px-Rcd_mallorca.svg.png\nGirona|en/thumb/f/f7/Girona_FC_Logo.svg/*px-Girona_FC_Logo.svg.png\nAlaves,Alav\xE9s|en/thumb/f/f8/Deportivo_Alaves_logo_%282020%29.svg/*px-Deportivo_Alaves_logo_%282020%29.svg.png\nRayo Vallecano,Rayo|en/thumb/d/d8/Rayo_Vallecano_logo.svg/*px-Rayo_Vallecano_logo.svg.png\nLevante|en/thumb/7/7b/Levante_Uni%C3%B3n_Deportiva%2C_S.A.D._logo.svg/*px-Levante_Uni%C3%B3n_Deportiva%2C_S.A.D._logo.svg.png\nElche|en/thumb/a/a7/Elche_CF_logo.svg/*px-Elche_CF_logo.svg.png\nReal Oviedo,Oviedo|en/thumb/6/6e/Real_Oviedo_logo.svg/*px-Real_Oviedo_logo.svg.png\nRacing,Racing Santander,Real Racing Club|en/thumb/f/f5/Racing_de_Santander_logo.svg/*px-Racing_de_Santander_logo.svg.png\nDeportivo,Deportivo La Coru\xF1a,Deportivo La Coruna,Deportivo A Coru\xF1a|en/thumb/5/56/RC_Deportivo_A_Coru%C3%B1a_logo_2026.svg/*px-RC_Deportivo_A_Coru%C3%B1a_logo_2026.svg.png\nMalaga,M\xE1laga|en/thumb/6/6d/M%C3%A1laga_CF.svg/*px-M%C3%A1laga_CF.svg.png\nAlmeria,Almer\xEDa|en/thumb/4/4a/UD_Almeria_logo.svg/*px-UD_Almeria_logo.svg.png\nLas Palmas|en/thumb/2/20/UD_Las_Palmas_logo.svg/*px-UD_Las_Palmas_logo.svg.png\nBayern Munich|commons/thumb/8/8d/FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg/*px-FC_Bayern_M%C3%BCnchen_logo_%282024%29.svg.png\nDortmund|commons/thumb/6/67/Borussia_Dortmund_logo.svg/*px-Borussia_Dortmund_logo.svg.png\nLeverkusen|en/thumb/5/59/Bayer_04_Leverkusen_logo.svg/*px-Bayer_04_Leverkusen_logo.svg.png\nRB Leipzig,Leipzig|en/thumb/0/04/RB_Leipzig_2014_logo.svg/*px-RB_Leipzig_2014_logo.svg.png\nStuttgart,VfB Stuttgart|commons/thumb/e/eb/VfB_Stuttgart_1893_Logo.svg/*px-VfB_Stuttgart_1893_Logo.svg.png\nFrankfurt,Eintracht Frankfurt,Eintracht|en/thumb/7/7e/Eintracht_Frankfurt_crest.svg/*px-Eintracht_Frankfurt_crest.svg.png\nM\xF6nchengladbach,M'gladbach,Gladbach,Borussia M'gladbach,Borussia Monchengladbach|commons/thumb/8/81/Borussia_M%C3%B6nchengladbach_logo.svg/*px-Borussia_M%C3%B6nchengladbach_logo.svg.png\nFreiburg,SC Freiburg|en/thumb/6/6d/SC_Freiburg_logo.svg/*px-SC_Freiburg_logo.svg.png\nWolfsburg,VfL Wolfsburg|commons/thumb/c/c5/VfL_Wolfsburg_logo_2026.svg/*px-VfL_Wolfsburg_logo_2026.svg.png\nHoffenheim,TSG Hoffenheim|commons/thumb/e/e7/Logo_TSG_Hoffenheim.svg/*px-Logo_TSG_Hoffenheim.svg.png\nMainz,Mainz 05|commons/thumb/1/1b/1._FSV_Mainz_05_logo.svg/*px-1._FSV_Mainz_05_logo.svg.png\nAugsburg,FC Augsburg|en/thumb/c/c5/FC_Augsburg_logo.svg/*px-FC_Augsburg_logo.svg.png\nUnion Berlin|commons/thumb/4/44/1._FC_Union_Berlin_Logo.svg/*px-1._FC_Union_Berlin_Logo.svg.png\nWerder Bremen,Bremen,Werder|commons/thumb/b/be/SV-Werder-Bremen-Logo.svg/*px-SV-Werder-Bremen-Logo.svg.png\nK\xF6ln,Koln,Cologne,1. FC K\xF6ln|commons/thumb/0/01/1._FC_Koeln_Logo_2014%E2%80%93.svg/*px-1._FC_Koeln_Logo_2014%E2%80%93.svg.png\nHamburg,HSV,Hamburger SV|commons/thumb/f/f7/Hamburger_SV_logo.svg/*px-Hamburger_SV_logo.svg.png\nSt. Pauli,St Pauli|en/thumb/8/8f/FC_St._Pauli_logo_%282018%29.svg/*px-FC_St._Pauli_logo_%282018%29.svg.png\nHeidenheim|commons/thumb/9/9d/1._FC_Heidenheim_1846.svg/*px-1._FC_Heidenheim_1846.svg.png\nSchalke,Schalke 04|commons/thumb/6/6d/FC_Schalke_04_Logo.svg/*px-FC_Schalke_04_Logo.svg.png\nPaderborn,SC Paderborn|commons/thumb/6/67/SC_Paderborn_07_Logo_new.svg/*px-SC_Paderborn_07_Logo_new.svg.png\nElversberg,SV Elversberg|commons/thumb/d/d4/SV_Elversberg_Logo_2021.svg/*px-SV_Elversberg_Logo_2021.svg.png\nPSG|en/thumb/a/a7/Paris_Saint-Germain_F.C..svg/*px-Paris_Saint-Germain_F.C..svg.png\nMarseille|commons/thumb/4/4f/Olympique_de_Marseille_2026_logo.svg/*px-Olympique_de_Marseille_2026_logo.svg.png\nMonaco|en/thumb/c/cf/LogoASMonacoFC2021.svg/*px-LogoASMonacoFC2021.svg.png\nLyon|en/thumb/1/1c/Olympique_Lyonnais_logo.svg/*px-Olympique_Lyonnais_logo.svg.png\nLille|en/thumb/3/3f/Lille_OSC_2018_logo.svg/*px-Lille_OSC_2018_logo.svg.png\nRC Lens,Lens|en/thumb/c/cc/RC_Lens_logo.svg/*px-RC_Lens_logo.svg.png\nNice|en/thumb/2/2e/OGC_Nice_logo.svg/*px-OGC_Nice_logo.svg.png\nRennes,Stade Rennais|en/thumb/9/9e/Stade_Rennais_FC.svg/*px-Stade_Rennais_FC.svg.png\nStrasbourg,RC Strasbourg|en/thumb/8/80/Racing_Club_de_Strasbourg_logo.svg/*px-Racing_Club_de_Strasbourg_logo.svg.png\nToulouse|en/thumb/6/63/Toulouse_FC_2018_logo.svg/*px-Toulouse_FC_2018_logo.svg.png\nBrest,Stade Brestois|en/thumb/0/05/Stade_Brestois_29_logo.svg/*px-Stade_Brestois_29_logo.svg.png\nNantes|commons/thumb/4/45/Logo_FC_Nantes_%28avec_fond%29_-_2019.svg/*px-Logo_FC_Nantes_%28avec_fond%29_-_2019.svg.png\nLorient|en/thumb/4/4c/FC_Lorient_logo.svg/*px-FC_Lorient_logo.svg.png\nAngers|commons/thumb/f/f6/Angers_Sporting_Club_de_l%27Ouest_logo.svg/*px-Angers_Sporting_Club_de_l%27Ouest_logo.svg.png\nAuxerre|en/thumb/5/51/AJAuxerreLogo.svg/*px-AJAuxerreLogo.svg.png\nMetz|commons/thumb/4/4a/FC_Metz_2021_Logo.svg/*px-FC_Metz_2021_Logo.svg.png\nLe Havre|en/thumb/f/fc/Le_Havre_AC_logo.svg/*px-Le_Havre_AC_logo.svg.png\nParis FC|en/thumb/7/7c/Paris_Football_Club_logo_%282024%29.svg/*px-Paris_Football_Club_logo_%282024%29.svg.png\nTroyes|commons/thumb/a/a9/ESTAC_Troyes_Logo.svg/*px-ESTAC_Troyes_Logo.svg.png\nLe Mans|en/thumb/5/57/Le_Mans_FC_logo.svg/*px-Le_Mans_FC_logo.svg.png\nSt Etienne,Saint-\xC9tienne,Saint-Etienne|en/thumb/2/25/AS_Saint-%C3%89tienne_logo.svg/*px-AS_Saint-%C3%89tienne_logo.svg.png\nAjax|commons/thumb/0/0d/Logo_AFC_Ajax_%281928-1991%2C_2025-%29.png/*px-Logo_AFC_Ajax_%281928-1991%2C_2025-%29.png\nPSV|en/thumb/0/05/PSV_Eindhoven.svg/*px-PSV_Eindhoven.svg.png\nFeyenoord|commons/thumb/f/f9/Feyenoord_logo_since_2024.svg/*px-Feyenoord_logo_since_2024.svg.png\nAZ,AZ Alkmaar|commons/thumb/e/e0/AZ_Alkmaar.svg/*px-AZ_Alkmaar.svg.png\nTwente,FC Twente|en/thumb/e/e3/FC_Twente.svg/*px-FC_Twente.svg.png\nUtrecht,FC Utrecht|commons/thumb/5/5d/Logo_FC_Utrecht.svg/*px-Logo_FC_Utrecht.svg.png\nNEC,NEC Nijmegen|en/thumb/3/38/NEC_Nijmegen_logo.svg/*px-NEC_Nijmegen_logo.svg.png\nBenfica|en/thumb/a/a2/SL_Benfica_logo.svg/*px-SL_Benfica_logo.svg.png\nPorto|en/thumb/f/f1/FC_Porto.svg/*px-FC_Porto.svg.png\nSporting|en/thumb/9/97/Sporting_Clube_de_Portugal_logo_%282026%29.svg/*px-Sporting_Clube_de_Portugal_logo_%282026%29.svg.png\nBraga,SC Braga|en/thumb/7/79/S.C._Braga_logo.svg/*px-S.C._Braga_logo.svg.png\nVitoria,Vit\xF3ria SC|en/thumb/d/d5/Vit%C3%B3ria_Guimar%C3%A3es.svg/*px-Vit%C3%B3ria_Guimar%C3%A3es.svg.png\nTorreense|en/thumb/d/dc/S.C.U._Torreense_logo.svg/*px-S.C.U._Torreense_logo.svg.png\nGalatasaray|commons/thumb/0/07/Galatasaray_S.K._Logo_2026_5-stars.svg/*px-Galatasaray_S.K._Logo_2026_5-stars.svg.png\nFenerbah\xE7e,Fenerbahce|en/thumb/3/39/Fenerbah%C3%A7e.svg/*px-Fenerbah%C3%A7e.svg.png\nBesiktas,Be\u015Fikta\u015F|commons/thumb/d/da/BesiktasJK-Logo.svg/*px-BesiktasJK-Logo.svg.png\nTrabzonspor|en/thumb/d/de/Trabzonspor_Amblem.svg/*px-Trabzonspor_Amblem.svg.png\nClub Brugge|en/thumb/d/d0/Club_Brugge_KV_logo.svg/*px-Club_Brugge_KV_logo.svg.png\nAnderlecht|en/thumb/7/77/R.S.C._Anderlecht.svg/*px-R.S.C._Anderlecht.svg.png\nUnion SG,Union Saint-Gilloise,Union St Gilloise|en/thumb/1/11/Royale_Union_Saint-Gilloise_logo.svg/*px-Royale_Union_Saint-Gilloise_logo.svg.png\nGenk|en/thumb/5/53/KRC_Genk_logo.svg/*px-KRC_Genk_logo.svg.png\nGent|en/thumb/f/f4/KAA_Gent_logo.svg/*px-KAA_Gent_logo.svg.png\nSint-Truiden,St Truiden|en/thumb/6/60/Sint-Truidense_VV_logo.svg/*px-Sint-Truidense_VV_logo.svg.png\nShaktar,Shakhtar,Shakhtar Donetsk|en/thumb/a/a1/FC_Shakhtar_Donetsk.svg/*px-FC_Shakhtar_Donetsk.svg.png\nDynamo Kyiv|commons/thumb/d/db/Futbolny_Klub_Dynamo_Kyiv_logo.svg/*px-Futbolny_Klub_Dynamo_Kyiv_logo.svg.png\nLASK|commons/thumb/a/a2/LASK-Logo_2023.svg/*px-LASK-Logo_2023.svg.png\nSturm Graz|en/thumb/9/91/SK_Sturm_Graz_logo.svg/*px-SK_Sturm_Graz_logo.svg.png\nSalzburg,RB Salzburg|en/thumb/7/77/FC_Red_Bull_Salzburg_logo.svg/*px-FC_Red_Bull_Salzburg_logo.svg.png\nRapid Vienna,Rapid Wien|commons/thumb/b/bf/SK_Rapid_Wien_Logo.svg/*px-SK_Rapid_Wien_Logo.svg.png\nViking|en/thumb/1/13/Viking_FK_logo_2020.svg/*px-Viking_FK_logo_2020.svg.png\nBod\xF8/Glimt,Bodo/Glimt|en/thumb/8/8d/FK_Bodo_Glimt_logo.svg/*px-FK_Bodo_Glimt_logo.svg.png\nRosenborg|commons/thumb/4/40/Rosenborg_logo_RGB.svg/*px-Rosenborg_logo_RGB.svg.png\nBrann,SK Brann|commons/thumb/7/71/Brann_logo.svg/*px-Brann_logo.svg.png\nSlavia Praha,Slavia Prague|commons/thumb/2/2b/SK_Slavia_Praha_full_logo.svg/*px-SK_Slavia_Praha_full_logo.svg.png\nSparta Praha,Sparta Prague|commons/thumb/d/dd/AC-Sparta-LOGO2021.svg/*px-AC-Sparta-LOGO2021.svg.png\nViktoria Plzen,Plzen|en/thumb/e/e3/Viktoria_Plzen_logo.svg/*px-Viktoria_Plzen_logo.svg.png\nPAE AEK,AEK Athens,AEK|en/thumb/0/04/AEK_Athens_FC_logo.svg/*px-AEK_Athens_FC_logo.svg.png\nOlympiacos,Olympiakos,PAE Olympiakos SFP|en/thumb/a/a2/Olympiacos_FC_crest.svg/*px-Olympiacos_FC_crest.svg.png\nPanathinaikos|en/thumb/8/84/Panathinaikos_F.C._logo.svg/*px-Panathinaikos_F.C._logo.svg.png\nPAOK|en/thumb/9/92/PAOK_FC_logo.svg/*px-PAOK_FC_logo.svg.png\nSabah FK,Sabah|en/thumb/1/17/Sabah_FK_%28Azerbaijan%29_logo.svg/*px-Sabah_FK_%28Azerbaijan%29_logo.svg.png\nQarabag,Qaraba\u011F|en/thumb/f/fe/Qaraba%C4%9F_FK_logo.svg/*px-Qaraba%C4%9F_FK_logo.svg.png\nSl. Bratislava,Slovan Bratislava|commons/thumb/0/01/SK_Slovan_Bratislava_logo.svg/*px-SK_Slovan_Bratislava_logo.svg.png\nCopenhagen,FC Copenhagen,K\xF8benhavn|en/thumb/2/26/FC_Copenhagen_logo.svg/*px-FC_Copenhagen_logo.svg.png\nMidtjylland,FC Midtjylland|en/thumb/d/dd/FC_Midtjylland_logo.svg/*px-FC_Midtjylland_logo.svg.png\nMalmo,Malm\xF6|commons/thumb/e/ef/Malmo_FF_logo.svg/*px-Malmo_FF_logo.svg.png\nRed Star,Red Star Belgrade|en/thumb/c/c2/Red_Star_Belgrade_crest.svg/*px-Red_Star_Belgrade_crest.svg.png\nDinamo Zagreb|commons/thumb/5/56/Logo_GNK_Dinamo_Zagreb_%282019%29.svg/*px-Logo_GNK_Dinamo_Zagreb_%282019%29.svg.png\nFerencvaros,Ferencv\xE1ros|commons/thumb/3/37/Ferencvarosi_TC.svg/*px-Ferencvarosi_TC.svg.png\nLech Poznan,Lech Pozna\u0144|en/thumb/b/b0/KKS_Lech_Pozna%C5%84.svg/*px-KKS_Lech_Pozna%C5%84.svg.png\nLegia Warsaw|en/thumb/6/6d/Legia_Warsaw_logo.svg/*px-Legia_Warsaw_logo.svg.png\nBasel|commons/thumb/c/c1/FC_Basel_crest.svg/*px-FC_Basel_crest.svg.png\nYoung Boys|commons/thumb/c/c2/BSC_Young_Boys.svg/*px-BSC_Young_Boys.svg.png\nThun|commons/thumb/2/24/FC_Thun_Logo_2011.svg/*px-FC_Thun_Logo_2011.svg.png\nKairat|en/thumb/0/0d/FC_Kairat_logo.svg/*px-FC_Kairat_logo.svg.png\nPafos|en/thumb/9/9b/Pafos_FC_crest.svg/*px-Pafos_FC_crest.svg.png\nOmonia|en/thumb/3/3d/AC_Omonia_logo.svg/*px-AC_Omonia_logo.svg.png\nShamrock Rovers|en/thumb/6/63/Shamrock_Rovers_F.C._crest.svg/*px-Shamrock_Rovers_F.C._crest.svg.png\nBohemians|en/thumb/5/50/Bohemian_F.C._crest.svg/*px-Bohemian_F.C._crest.svg.png\nShelbourne|en/thumb/7/7d/Shelbourne_F.C._crest.svg/*px-Shelbourne_F.C._crest.svg.png\nDerry City|en/thumb/5/52/Derry_City_F.C._crest.svg/*px-Derry_City_F.C._crest.svg.png\nLinfield|en/thumb/f/f0/Linfield_F.C._logo.svg/*px-Linfield_F.C._logo.svg.png\nLarne|en/thumb/5/54/Larne_FC_crest.svg/*px-Larne_FC_crest.svg.png\nInter Miami|en/thumb/5/5c/Inter_Miami_CF_logo.svg/*px-Inter_Miami_CF_logo.svg.png\nLA Galaxy|commons/thumb/a/ae/LA_Galaxy_logo_%282026%29.svg/*px-LA_Galaxy_logo_%282026%29.svg.png\nAl Nassr,Al-Nassr|commons/thumb/3/3f/Nassr_FC_Logo.svg/*px-Nassr_FC_Logo.svg.png\nAl Hilal,Al-Hilal|commons/thumb/5/55/Al_Hilal_SFC_Logo.svg/*px-Al_Hilal_SFC_Logo.svg.png\nAl Ittihad,Al-Ittihad|en/thumb/8/87/Al-Ittihad_Club_%28Jeddah%29_logo.svg/*px-Al-Ittihad_Club_%28Jeddah%29_logo.svg.png\nAl Ahli,Al-Ahli|en/thumb/4/45/Al_Ahli_Saudi_FC_logo.svg/*px-Al_Ahli_Saudi_FC_logo.svg.png\nLondon City,London City Lionesses|en/thumb/6/6b/London_City_Lionesses.svg/*px-London_City_Lionesses.svg.png\nDurham|en/thumb/2/2f/Durham_WFC_logo.png/*px-Durham_WFC_logo.png\nEngland|en/thumb/8/8b/England_national_football_team_crest.svg/*px-England_national_football_team_crest.svg.png\nScotland|en/thumb/5/50/Scotland_national_football_team_logo_2014.svg/*px-Scotland_national_football_team_logo_2014.svg.png\nWales|en/thumb/d/dc/Wales_national_football_team_logo.svg/*px-Wales_national_football_team_logo.svg.png\nIreland|en/thumb/f/f8/Republic_of_Ireland_national_football_team_crest.svg/*px-Republic_of_Ireland_national_football_team_crest.svg.png\nNorthern Ireland|en/thumb/2/25/Irish_Football_Association_logo.svg/*px-Irish_Football_Association_logo.svg.png\nFrance|en/thumb/1/12/France_national_football_team_seal.svg/*px-France_national_football_team_seal.svg.png\nGermany|en/thumb/e/e3/DFBEagle.svg/*px-DFBEagle.svg.png\nSpain|en/thumb/3/39/Spain_national_football_team_crest.svg/*px-Spain_national_football_team_crest.svg.png\nItaly|commons/thumb/b/bf/Logo_Italy_National_Football_Team_-_2023.svg/*px-Logo_Italy_National_Football_Team_-_2023.svg.png\nNetherlands|en/thumb/7/78/Netherlands_national_football_team_logo.svg/*px-Netherlands_national_football_team_logo.svg.png\nPortugal|en/thumb/e/e4/Portugal_national_football_team_logo.svg/*px-Portugal_national_football_team_logo.svg.png\nBelgium|en/thumb/f/f9/Royal_Belgian_FA_logo_2019.svg/*px-Royal_Belgian_FA_logo_2019.svg.png\nCroatia|en/thumb/e/ea/Croatia_national_football_team_logo.svg/*px-Croatia_national_football_team_logo.svg.png\nDenmark|commons/thumb/9/9d/Dansk_boldspil_union_logo.svg/*px-Dansk_boldspil_union_logo.svg.png\nNorway|en/thumb/6/6c/Norway_national_football_team_logo.svg/*px-Norway_national_football_team_logo.svg.png\nSweden|en/thumb/8/8d/Swedish_Football_Association_crest.svg/*px-Swedish_Football_Association_crest.svg.png\nSwitzerland|en/thumb/a/a0/Swiss_Football_Association_logo.svg/*px-Swiss_Football_Association_logo.svg.png\nAustria|en/thumb/b/b7/Austria_national_football_team_crest.svg/*px-Austria_national_football_team_crest.svg.png\nPoland|commons/thumb/c/c9/Herb_Polski.svg/*px-Herb_Polski.svg.png\nTurkey,T\xFCrkiye|commons/thumb/7/71/Roundel_flag_of_Turkey.svg/*px-Roundel_flag_of_Turkey.svg.png\nGreece|commons/thumb/5/50/Greece_National_Football_Team.svg/*px-Greece_National_Football_Team.svg.png\nUkraine|commons/thumb/9/9b/Logo_F%C3%A9d%C3%A9ration_Ukraine_Football_2016.svg/*px-Logo_F%C3%A9d%C3%A9ration_Ukraine_Football_2016.svg.png\nSerbia|en/thumb/e/eb/Football_Association_of_Serbia_logo.svg/*px-Football_Association_of_Serbia_logo.svg.png\nCzechia|en/thumb/7/76/Czech_Republic_national_football_team_logo.svg/*px-Czech_Republic_national_football_team_logo.svg.png\nHungary|en/thumb/9/9b/Hungarian_Football_Federation_logo.svg/*px-Hungarian_Football_Federation_logo.svg.png\nSlovakia|en/thumb/8/8a/Slovak_Football_Association_logo.svg/*px-Slovak_Football_Association_logo.svg.png\nSlovenia|en/thumb/9/99/Slovenia_national_football_team.svg/*px-Slovenia_national_football_team.svg.png\nRomania|en/thumb/e/ef/Romania_national_football_team_logo.svg/*px-Romania_national_football_team_logo.svg.png\nIceland|en/thumb/6/6d/Iceland_national_football_team_logo.svg/*px-Iceland_national_football_team_logo.svg.png\nFinland|commons/thumb/6/6b/Finland_national_football_team_logo.svg/*px-Finland_national_football_team_logo.svg.png\nAlbania|commons/thumb/3/30/Stema_e_Fanell%C3%ABs_s%C3%AB_Komb%C3%ABtares.svg/*px-Stema_e_Fanell%C3%ABs_s%C3%AB_Komb%C3%ABtares.svg.png\nKosovo|commons/thumb/8/85/Kosovo_National_Football_Team.svg/*px-Kosovo_National_Football_Team.svg.png\nGeorgia|en/thumb/9/9c/Georgia_national_football_team_crest.svg/*px-Georgia_national_football_team_crest.svg.png\nIsrael|en/thumb/5/5a/Israel_Football_Association_logo.svg/*px-Israel_Football_Association_logo.svg.png\nKazakhstan|en/thumb/0/08/Kazakhstan_Football_Federation_logo.svg/*px-Kazakhstan_Football_Federation_logo.svg.png\nBosnia-Herzegovina,Bosnia,Bosnia & Herzegovina|en/thumb/d/da/Football_Association_of_Bosnia_and_Herzegovina_logo.svg/*px-Football_Association_of_Bosnia_and_Herzegovina_logo.svg.png\nMontenegro|en/thumb/7/78/Football_Association_of_Montenegro_logo.svg/*px-Football_Association_of_Montenegro_logo.svg.png\nNorth Macedonia|en/thumb/e/e6/Football_Federation_of_Macedonia_logo.svg/*px-Football_Federation_of_Macedonia_logo.svg.png\nBulgaria|en/thumb/1/11/Bgnatcrest.png/*px-Bgnatcrest.png\nBrazil|commons/thumb/3/32/Confedera%C3%A7%C3%A3o_Brasileira_de_Futebol_logo_%282020%29.svg/*px-Confedera%C3%A7%C3%A3o_Brasileira_de_Futebol_logo_%282020%29.svg.png\nArgentina|en/thumb/c/c1/Argentina_national_football_team_logo.svg/*px-Argentina_national_football_team_logo.svg.png\nUruguay|en/thumb/4/43/Uruguay_national_football_team_seal.svg/*px-Uruguay_national_football_team_seal.svg.png\nColombia|commons/thumb/2/29/FCF-Logo-2023.svg/*px-FCF-Logo-2023.svg.png\nMexico|en/thumb/3/3f/Mexico_national_football_team_crest.svg/*px-Mexico_national_football_team_crest.svg.png\nUSA|commons/thumb/1/1e/United_States_Soccer_Federation_logo.svg/*px-United_States_Soccer_Federation_logo.svg.png\nCanada|commons/thumb/6/69/Canadian_Soccer_Association_logo.svg/*px-Canadian_Soccer_Association_logo.svg.png\nJapan|en/thumb/8/84/Japan_national_football_team_crest.svg/*px-Japan_national_football_team_crest.svg.png\nAustralia|commons/thumb/c/cf/Australia_national_football_team_badge.svg/*px-Australia_national_football_team_badge.svg.png\nMorocco|en/thumb/d/d0/Royal_Moroccan_Football_Federation_logo.svg/*px-Royal_Moroccan_Football_Federation_logo.svg.png\nSenegal|en/thumb/1/16/Senegalese_Football_Federation_logo.svg/*px-Senegalese_Football_Federation_logo.svg.png\nNigeria|en/thumb/a/a9/Nigeria_Football_Federation_logo.svg/*px-Nigeria_Football_Federation_logo.svg.png\nEgypt|en/thumb/f/f8/Egyptian_Football_Association_logo.svg/*px-Egyptian_Football_Association_logo.svg.png",
  cricket: "England|en/thumb/c/ce/England_cricket_team_logo.svg/*px-England_cricket_team_logo.svg.png\nAustralia|en/thumb/3/35/Australia_cricket_logo.svg/*px-Australia_cricket_logo.svg.png\nIndia|commons/thumb/4/45/Board_of_Control_for_Cricket_in_India_Logo_%282024%29.svg/*px-Board_of_Control_for_Cricket_in_India_Logo_%282024%29.svg.png\nSouth Africa|en/thumb/5/59/Southafrica_cricket_logo.svg/*px-Southafrica_cricket_logo.svg.png\nNew Zealand|en/thumb/1/19/Logo_of_cricket_New_zealand_Team.png/*px-Logo_of_cricket_New_zealand_Team.png\nPakistan|commons/thumb/a/ad/Pakistan_cricket_team_logo.png/*px-Pakistan_cricket_team_logo.png\nWest Indies|commons/thumb/1/18/WestIndiesCricketFlagPre1999.svg/*px-WestIndiesCricketFlagPre1999.svg.png\nSri Lanka|commons/thumb/6/69/Flag_of_Sri_Lanka_Cricket.svg/*px-Flag_of_Sri_Lanka_Cricket.svg.png\nBangladesh|en/thumb/5/5c/Bangladesh_Cricket_Board_Logo.svg/*px-Bangladesh_Cricket_Board_Logo.svg.png\nIreland|en/thumb/0/0c/Ireland_cricket_logo.svg/*px-Ireland_cricket_logo.svg.png\nScotland|en/thumb/6/64/ScotlandMenCricketLogo.svg/*px-ScotlandMenCricketLogo.svg.png\nNetherlands|en/thumb/8/86/Logo_of_cricket_Netherlands.png/*px-Logo_of_cricket_Netherlands.png\nZimbabwe|en/thumb/4/48/Zimbabwe_Cricket_%28logo%29.svg/*px-Zimbabwe_Cricket_%28logo%29.svg.png\nHobart Hurricanes|en/thumb/c/c3/Hobart_Hurricanes_logo.svg/*px-Hobart_Hurricanes_logo.svg.png\nMelbourne Stars|en/thumb/7/74/Melbourne_Stars_logo.svg/*px-Melbourne_Stars_logo.svg.png\nMelbourne Renegades|en/thumb/6/63/Melbourne_Renegades_Logo.svg/*px-Melbourne_Renegades_Logo.svg.png\nPerth Scorchers|en/thumb/1/15/Perth_Scorchers_logo.svg/*px-Perth_Scorchers_logo.svg.png\nSydney Thunder|en/thumb/8/86/Sydney_Thunder_logo.svg/*px-Sydney_Thunder_logo.svg.png\nSydney Sixers|en/thumb/9/95/Sydney_Sixers_logo.svg/*px-Sydney_Sixers_logo.svg.png\nAdelaide Strikers|en/thumb/7/72/Adelaide_Strikers_logo.svg/*px-Adelaide_Strikers_logo.svg.png\nBrisbane Heat|en/thumb/c/cf/Brisbane_Heat_logo.svg/*px-Brisbane_Heat_logo.svg.png\nChennai Super Kings|en/thumb/2/2b/Chennai_Super_Kings_Logo.svg/*px-Chennai_Super_Kings_Logo.svg.png\nMumbai Indians|en/thumb/c/cd/Mumbai_Indians_Logo.svg/*px-Mumbai_Indians_Logo.svg.png\nRoyal Challengers Bengaluru,RCB|en/thumb/d/d4/Royal_Challengers_Bengaluru_Logo.svg/*px-Royal_Challengers_Bengaluru_Logo.svg.png\nKolkata Knight Riders|en/thumb/4/4c/Kolkata_Knight_Riders_Logo.svg/*px-Kolkata_Knight_Riders_Logo.svg.png\nDelhi Capitals|en/thumb/2/2f/Delhi_Capitals.svg/*px-Delhi_Capitals.svg.png\nPunjab Kings|en/thumb/d/d4/Punjab_Kings_Logo.svg/*px-Punjab_Kings_Logo.svg.png\nRajasthan Royals|en/thumb/5/5c/This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg/*px-This_is_the_logo_for_Rajasthan_Royals%2C_a_cricket_team_playing_in_the_Indian_Premier_League_%28IPL%29.svg.png\nSunrisers Hyderabad|en/thumb/5/51/Sunrisers_Hyderabad_Logo.svg/*px-Sunrisers_Hyderabad_Logo.svg.png\nGujarat Titans|en/thumb/0/09/Gujarat_Titans_Logo.svg/*px-Gujarat_Titans_Logo.svg.png\nLucknow Super Giants|en/thumb/3/34/Lucknow_Super_Giants_Logo.svg/*px-Lucknow_Super_Giants_Logo.svg.png\nMI Cape Town|en/thumb/5/53/MI_Cape_Town_%E2%80%93_Logo.svg/*px-MI_Cape_Town_%E2%80%93_Logo.svg.png\nPaarl Royals|en/thumb/8/8e/Paarl_Royals_logo_%282%29.svg/*px-Paarl_Royals_logo_%282%29.svg.png\nPretoria Capitals|en/thumb/f/fa/Pretoria_Capitals_logo.svg/*px-Pretoria_Capitals_logo.svg.png\nJoburg Super Kings|en/thumb/c/ca/Joburg_Super_Kings_Logo.svg/*px-Joburg_Super_Kings_Logo.svg.png\nDurban's Super Giants,Durban Super Giants|en/thumb/8/8c/Durban%27s_Super_Giants_Logo.svg/*px-Durban%27s_Super_Giants_Logo.svg.png\nSunrisers Eastern Cape|en/thumb/8/82/Sunrisers_Eastern_Cape_Logo.svg/*px-Sunrisers_Eastern_Cape_Logo.svg.png\nTrent Rockets|en/thumb/6/6d/Trent_Rockets_svg_logo.svg/*px-Trent_Rockets_svg_logo.svg.png\nLondon Spirit|en/thumb/d/d2/London_Spirit_new_logo.svg/*px-London_Spirit_new_logo.svg.png\nSouthern Brave|en/thumb/e/e5/Southern_Brave_logo.svg/*px-Southern_Brave_logo.svg.png\nWelsh Fire|en/thumb/7/7c/Welsh_Fire_logo.svg/*px-Welsh_Fire_logo.svg.png\nBirmingham Phoenix|en/thumb/d/d1/Birmingham_Phoenix_logo.svg/*px-Birmingham_Phoenix_logo.svg.png\nManchester Originals,Manchester Super Giants|en/thumb/4/43/Manchester_Super_Giants.svg/*px-Manchester_Super_Giants.svg.png\nNorthern Superchargers,Sunrisers Leeds|en/thumb/d/d7/Sunrisers_Leeds_Logo.svg/*px-Sunrisers_Leeds_Logo.svg.png\nOval Invincibles,MI London|en/thumb/0/0f/MI_London_Logo_svg.svg/*px-MI_London_Logo_svg.svg.png\nDerbyshire|en/thumb/f/fe/Derbyshire_County_Cricket_Club_logo.svg/*px-Derbyshire_County_Cricket_Club_logo.svg.png\nDurham|en/thumb/5/59/Durham_Cricket_Logos.svg/*px-Durham_Cricket_Logos.svg.png\nEssex|en/thumb/e/ef/EssexCountyCricketLogo2023.svg/*px-EssexCountyCricketLogo2023.svg.png\nGlamorgan|en/thumb/d/dc/GlamorganCCCLogo.svg/*px-GlamorganCCCLogo.svg.png\nGloucestershire|en/8/8d/Gloucest_cricket_logo.png\nHampshire|en/thumb/9/9a/Hampshire_CCC_logo.svg/*px-Hampshire_CCC_logo.svg.png\nKent|en/thumb/2/23/KentCCCLogo.svg/*px-KentCCCLogo.svg.png\nLancashire|en/thumb/7/72/Lancashire_County_Cricket_Club_logo.svg/*px-Lancashire_County_Cricket_Club_logo.svg.png\nLeicestershire|en/thumb/b/bc/Leicestershire_County_Cricket_Club_logo.svg/*px-Leicestershire_County_Cricket_Club_logo.svg.png\nMiddlesex|en/thumb/2/25/MiddlesexCCCFirstClassKit.svg/*px-MiddlesexCCCFirstClassKit.svg.png\nNorthamptonshire|en/thumb/c/cb/NorthamptonshireCCCLogo.svg/*px-NorthamptonshireCCCLogo.svg.png\nNottinghamshire|en/thumb/9/9f/NottinghamshireCountyCricketClubLogo.svg/*px-NottinghamshireCountyCricketClubLogo.svg.png\nSomerset|en/thumb/7/78/SomersetCCCLogo.svg/*px-SomersetCCCLogo.svg.png\nSurrey|en/thumb/a/a3/Surrey_County_Cricket_1_Club.svg/*px-Surrey_County_Cricket_1_Club.svg.png\nSussex|en/thumb/7/7f/SussexCCCLogo.svg/*px-SussexCCCLogo.svg.png\nWarwickshire,Birmingham Bears|en/thumb/2/25/Warwickshire_County_Cricket_Club_logo.svg/*px-Warwickshire_County_Cricket_Club_logo.svg.png\nWorcestershire|en/thumb/6/6c/Worcestershire_County_Cricket_Club_logo.svg/*px-Worcestershire_County_Cricket_Club_logo.svg.png\nYorkshire|en/thumb/a/a3/Yorkshire_County_Cricket_Club_logo.svg/*px-Yorkshire_County_Cricket_Club_logo.svg.png",
  nfl: "Arizona Cardinals,Cardinals|en/thumb/7/72/Arizona_Cardinals_logo.svg/*px-Arizona_Cardinals_logo.svg.png\nAtlanta Falcons,Falcons|en/thumb/c/c5/Atlanta_Falcons_logo.svg/*px-Atlanta_Falcons_logo.svg.png\nBaltimore Ravens,Ravens|en/thumb/1/16/Baltimore_Ravens_logo.svg/*px-Baltimore_Ravens_logo.svg.png\nBuffalo Bills,Bills|commons/thumb/a/a9/Buffalo_Bills_logo_1974-present.svg/*px-Buffalo_Bills_logo_1974-present.svg.png\nCarolina Panthers,Panthers|en/thumb/1/1c/Carolina_Panthers_logo.svg/*px-Carolina_Panthers_logo.svg.png\nChicago Bears,Bears|en/thumb/1/15/Chicago_Bears_logo_primary.svg/*px-Chicago_Bears_logo_primary.svg.png\nCincinnati Bengals,Bengals|commons/thumb/8/81/Cincinnati_Bengals_logo.svg/*px-Cincinnati_Bengals_logo.svg.png\nCleveland Browns,Browns|en/thumb/d/d9/Cleveland_Browns_logo.svg/*px-Cleveland_Browns_logo.svg.png\nDallas Cowboys,Cowboys|commons/thumb/1/15/Dallas_Cowboys.svg/*px-Dallas_Cowboys.svg.png\nDenver Broncos,Broncos|en/thumb/4/44/Denver_Broncos_logo.svg/*px-Denver_Broncos_logo.svg.png\nDetroit Lions,Lions|en/thumb/7/71/Detroit_Lions_logo.svg/*px-Detroit_Lions_logo.svg.png\nGreen Bay Packers,Packers|commons/thumb/5/50/Green_Bay_Packers_logo.svg/*px-Green_Bay_Packers_logo.svg.png\nHouston Texans,Texans|en/thumb/2/28/Houston_Texans_logo.svg/*px-Houston_Texans_logo.svg.png\nIndianapolis Colts,Colts|commons/thumb/0/00/Indianapolis_Colts_logo.svg/*px-Indianapolis_Colts_logo.svg.png\nJacksonville Jaguars,Jaguars|en/thumb/7/74/Jacksonville_Jaguars_logo.svg/*px-Jacksonville_Jaguars_logo.svg.png\nKansas City Chiefs,Chiefs|commons/thumb/e/e1/Kansas_City_Chiefs_logo.svg/*px-Kansas_City_Chiefs_logo.svg.png\nLas Vegas Raiders,Raiders|en/thumb/4/48/Las_Vegas_Raiders_logo.svg/*px-Las_Vegas_Raiders_logo.svg.png\nLos Angeles Chargers,LA Chargers,Chargers|commons/thumb/a/a6/Los_Angeles_Chargers_logo.svg/*px-Los_Angeles_Chargers_logo.svg.png\nLos Angeles Rams,LA Rams,Rams|en/thumb/1/14/LA_Rams_logo.svg/*px-LA_Rams_logo.svg.png\nMiami Dolphins,Dolphins|en/thumb/3/37/Miami_Dolphins_logo.svg/*px-Miami_Dolphins_logo.svg.png\nMinnesota Vikings,Vikings|en/thumb/4/48/Minnesota_Vikings_logo.svg/*px-Minnesota_Vikings_logo.svg.png\nNew England Patriots,Patriots|en/thumb/b/b9/New_England_Patriots_logo.svg/*px-New_England_Patriots_logo.svg.png\nNew Orleans Saints,Saints|commons/thumb/5/50/New_Orleans_Saints_logo.svg/*px-New_Orleans_Saints_logo.svg.png\nNew York Giants,NY Giants,Giants|commons/thumb/6/60/New_York_Giants_logo.svg/*px-New_York_Giants_logo.svg.png\nNew York Jets,NY Jets,Jets|commons/thumb/6/69/New_York_Jets_2024.svg/*px-New_York_Jets_2024.svg.png\nPhiladelphia Eagles,Eagles|en/thumb/8/8e/Philadelphia_Eagles_logo.svg/*px-Philadelphia_Eagles_logo.svg.png\nPittsburgh Steelers,Steelers|commons/thumb/d/de/Pittsburgh_Steelers_logo.svg/*px-Pittsburgh_Steelers_logo.svg.png\nSan Francisco 49ers,49ers|commons/thumb/3/3a/San_Francisco_49ers_logo.svg/*px-San_Francisco_49ers_logo.svg.png\nSeattle Seahawks,Seahawks|en/thumb/8/8e/Seattle_Seahawks_logo.svg/*px-Seattle_Seahawks_logo.svg.png\nTampa Bay Buccaneers,Buccaneers|en/thumb/a/a2/Tampa_Bay_Buccaneers_logo.svg/*px-Tampa_Bay_Buccaneers_logo.svg.png\nTennessee Titans,Titans|en/thumb/5/53/Tennessee_Titans_Logo_2026.svg/*px-Tennessee_Titans_Logo_2026.svg.png\nWashington Commanders,Commanders|commons/thumb/0/0c/Washington_Commanders_logo.svg/*px-Washington_Commanders_logo.svg.png",
  basketball: "Atlanta Hawks,Hawks|en/thumb/2/24/Atlanta_Hawks_logo.svg/*px-Atlanta_Hawks_logo.svg.png\nBoston Celtics,Celtics|en/thumb/8/8f/Boston_Celtics.svg/*px-Boston_Celtics.svg.png\nBrooklyn Nets,Nets|en/thumb/4/40/Brooklyn_Nets_primary_icon_logo_2024.svg/*px-Brooklyn_Nets_primary_icon_logo_2024.svg.png\nCharlotte Hornets,Hornets|en/thumb/c/c4/Charlotte_Hornets_%282014%29.svg/*px-Charlotte_Hornets_%282014%29.svg.png\nChicago Bulls,Bulls|commons/thumb/0/00/Logo_of_Chicago_Bulls.svg/*px-Logo_of_Chicago_Bulls.svg.png\nCleveland Cavaliers,Cavaliers,Cavs|commons/thumb/4/4b/Cleveland_Cavaliers_logo.svg/*px-Cleveland_Cavaliers_logo.svg.png\nDallas Mavericks,Mavericks|en/thumb/9/97/Dallas_Mavericks_logo.svg/*px-Dallas_Mavericks_logo.svg.png\nDenver Nuggets,Nuggets|en/thumb/7/76/Denver_Nuggets.svg/*px-Denver_Nuggets.svg.png\nDetroit Pistons,Pistons|commons/thumb/c/c9/Logo_of_the_Detroit_Pistons.svg/*px-Logo_of_the_Detroit_Pistons.svg.png\nGolden State Warriors,Warriors|en/thumb/0/01/Golden_State_Warriors_logo.svg/*px-Golden_State_Warriors_logo.svg.png\nHouston Rockets,Rockets|en/thumb/2/28/Houston_Rockets.svg/*px-Houston_Rockets.svg.png\nIndiana Pacers,Pacers|en/thumb/1/1b/Indiana_Pacers.svg/*px-Indiana_Pacers.svg.png\nLA Clippers,Clippers|en/thumb/e/ed/Los_Angeles_Clippers_%282024%29.svg/*px-Los_Angeles_Clippers_%282024%29.svg.png\nLos Angeles Lakers,LA Lakers,Lakers|commons/thumb/3/3c/Los_Angeles_Lakers_logo.svg/*px-Los_Angeles_Lakers_logo.svg.png\nMemphis Grizzlies,Grizzlies|en/thumb/f/f1/Memphis_Grizzlies.svg/*px-Memphis_Grizzlies.svg.png\nMiami Heat,Heat|en/thumb/f/fb/Miami_Heat_logo.svg/*px-Miami_Heat_logo.svg.png\nMilwaukee Bucks,Bucks|en/thumb/4/4a/Milwaukee_Bucks_logo.svg/*px-Milwaukee_Bucks_logo.svg.png\nMinnesota Timberwolves,Timberwolves|en/thumb/c/c2/Minnesota_Timberwolves_logo.svg/*px-Minnesota_Timberwolves_logo.svg.png\nNew Orleans Pelicans,Pelicans|en/thumb/0/0d/New_Orleans_Pelicans_logo.svg/*px-New_Orleans_Pelicans_logo.svg.png\nNew York Knicks,NY Knicks,Knicks|en/thumb/2/25/New_York_Knicks_logo.svg/*px-New_York_Knicks_logo.svg.png\nOklahoma City Thunder,OKC Thunder,Thunder|en/thumb/5/5d/Oklahoma_City_Thunder.svg/*px-Oklahoma_City_Thunder.svg.png\nOrlando Magic,Magic|en/thumb/1/10/Orlando_Magic_logo.svg/*px-Orlando_Magic_logo.svg.png\nPhiladelphia 76ers,76ers|en/thumb/0/0e/Philadelphia_76ers_logo.svg/*px-Philadelphia_76ers_logo.svg.png\nPhoenix Suns,Suns|en/thumb/d/dc/Phoenix_Suns_logo.svg/*px-Phoenix_Suns_logo.svg.png\nPortland Trail Blazers,Trail Blazers,Blazers|en/thumb/2/21/Portland_Trail_Blazers_logo.svg/*px-Portland_Trail_Blazers_logo.svg.png\nSacramento Kings,Kings|en/thumb/c/c7/SacramentoKings.svg/*px-SacramentoKings.svg.png\nSan Antonio Spurs,Spurs|en/thumb/a/a2/San_Antonio_Spurs.svg/*px-San_Antonio_Spurs.svg.png\nToronto Raptors,Raptors|en/thumb/3/36/Toronto_Raptors_logo.svg/*px-Toronto_Raptors_logo.svg.png\nUtah Jazz,Jazz|en/thumb/7/77/Utah_Jazz_logo_2025.svg/*px-Utah_Jazz_logo_2025.svg.png\nWashington Wizards,Wizards|en/thumb/0/02/Washington_Wizards_logo.svg/*px-Washington_Wizards_logo.svg.png\nLondon Lions|en/thumb/c/cd/London_Lions_logo_%282025%29.png/*px-London_Lions_logo_%282025%29.png",
  hockey: "Anaheim,Anaheim Ducks|en/thumb/9/95/Anaheim_Ducks_logo_2024.svg/*px-Anaheim_Ducks_logo_2024.svg.png\nBoston,Boston Bruins|commons/thumb/0/02/Boston_Bruins_100th_anniversary_logo.svg/*px-Boston_Bruins_100th_anniversary_logo.svg.png\nBuffalo,Buffalo Sabres|en/thumb/9/9e/Buffalo_Sabres_Logo.svg/*px-Buffalo_Sabres_Logo.svg.png\nCalgary,Calgary Flames|en/thumb/6/61/Calgary_Flames_logo.svg/*px-Calgary_Flames_logo.svg.png\nCarolina,Carolina Hurricanes|en/thumb/3/32/Carolina_Hurricanes.svg/*px-Carolina_Hurricanes.svg.png\nChicago,Chicago Blackhawks|en/thumb/2/29/Chicago_Blackhawks_logo.svg/*px-Chicago_Blackhawks_logo.svg.png\nColorado,Colorado Avalanche|en/thumb/4/45/Colorado_Avalanche_logo.svg/*px-Colorado_Avalanche_logo.svg.png\nColumbus,Columbus Blue Jackets|en/thumb/5/5d/Columbus_Blue_Jackets_logo.svg/*px-Columbus_Blue_Jackets_logo.svg.png\nDallas,Dallas Stars|en/thumb/c/ce/Dallas_Stars_logo_%282013%29.svg/*px-Dallas_Stars_logo_%282013%29.svg.png\nDetroit,Detroit Red Wings|en/thumb/e/e0/Detroit_Red_Wings_logo.svg/*px-Detroit_Red_Wings_logo.svg.png\nEdmonton,Edmonton Oilers|en/thumb/4/4d/Logo_Edmonton_Oilers.svg/*px-Logo_Edmonton_Oilers.svg.png\nFlorida,Florida Panthers|en/thumb/4/43/Florida_Panthers_2016_logo.svg/*px-Florida_Panthers_2016_logo.svg.png\nLos Angeles,Los Angeles Kings,LA Kings|en/thumb/c/c4/Los_Angeles_Kings_2024_Logo.svg/*px-Los_Angeles_Kings_2024_Logo.svg.png\nMinnesota,Minnesota Wild|en/thumb/1/1b/Minnesota_Wild.svg/*px-Minnesota_Wild.svg.png\nMontreal,Montreal Canadiens|commons/thumb/6/69/Montreal_Canadiens.svg/*px-Montreal_Canadiens.svg.png\nNashville,Nashville Predators|en/thumb/9/9c/Nashville_Predators_Logo_%282011%29.svg/*px-Nashville_Predators_Logo_%282011%29.svg.png\nNew Jersey,New Jersey Devils|en/thumb/9/9f/New_Jersey_Devils_logo.svg/*px-New_Jersey_Devils_logo.svg.png\nNY Islanders,New York Islanders|en/thumb/4/42/Logo_New_York_Islanders.svg/*px-Logo_New_York_Islanders.svg.png\nNY Rangers,New York Rangers|commons/thumb/a/ae/New_York_Rangers.svg/*px-New_York_Rangers.svg.png\nOttawa,Ottawa Senators|en/thumb/b/b2/Ottawa_Senators_2020-2021_logo.svg/*px-Ottawa_Senators_2020-2021_logo.svg.png\nPhiladelphia,Philadelphia Flyers|commons/thumb/5/5b/Logo_Philadelphia_Flyers.svg/*px-Logo_Philadelphia_Flyers.svg.png\nPittsburgh,Pittsburgh Penguins|en/thumb/c/c0/Pittsburgh_Penguins_logo_%282016%29.svg/*px-Pittsburgh_Penguins_logo_%282016%29.svg.png\nSan Jose,San Jose Sharks|en/thumb/3/37/SanJoseSharksLogo.svg/*px-SanJoseSharksLogo.svg.png\nSeattle,Seattle Kraken|en/thumb/4/48/Seattle_Kraken_official_logo.svg/*px-Seattle_Kraken_official_logo.svg.png\nSt. Louis,St Louis,St. Louis Blues|en/thumb/e/ed/St._Louis_Blues_logo.svg/*px-St._Louis_Blues_logo.svg.png\nTampa Bay,Tampa Bay Lightning|commons/thumb/3/31/Tampa_Bay_Lightning_2011.svg/*px-Tampa_Bay_Lightning_2011.svg.png\nToronto,Toronto Maple Leafs|en/thumb/b/b6/Toronto_Maple_Leafs_2016_logo.svg/*px-Toronto_Maple_Leafs_2016_logo.svg.png\nUtah,Utah Mammoth|en/thumb/9/9c/UtahMammoth.svg/*px-UtahMammoth.svg.png\nVancouver,Vancouver Canucks|en/thumb/3/3a/Vancouver_Canucks_logo.svg/*px-Vancouver_Canucks_logo.svg.png\nVegas,Vegas Golden Knights|en/thumb/a/ac/Vegas_Golden_Knights_logo.svg/*px-Vegas_Golden_Knights_logo.svg.png\nWashington,Washington Capitals|commons/thumb/2/2d/Washington_Capitals.svg/*px-Washington_Capitals.svg.png\nWinnipeg,Winnipeg Jets|en/thumb/9/93/Winnipeg_Jets_Logo_2011.svg/*px-Winnipeg_Jets_Logo_2011.svg.png\nBelfast,Belfast Giants|en/thumb/5/51/2021_Belfast_Giants_logo.png/*px-2021_Belfast_Giants_logo.png\nCardiff,Cardiff Devils|en/thumb/b/b3/Cardiff_Devils_logo.svg/*px-Cardiff_Devils_logo.svg.png\nCoventry,Coventry Blaze|en/thumb/a/ad/Coventry_Blaze_Logo.png/*px-Coventry_Blaze_Logo.png\nDundee,Dundee Stars|en/thumb/8/83/Dundee_Stars_logo.png/*px-Dundee_Stars_logo.png\nFife,Fife Flyers|en/thumb/8/82/Fife_Flyers_logo.png/*px-Fife_Flyers_logo.png\nGlasgow,Glasgow Clan|en/thumb/c/c5/Glasgow_Clan_Logo.png/*px-Glasgow_Clan_Logo.png\nGuildford,Guildford Flames|en/thumb/6/6f/Guilford_Flames_Logo.png/*px-Guilford_Flames_Logo.png\nManchester,Manchester Storm|en/thumb/d/d5/Manchesterstorm.png/*px-Manchesterstorm.png\nNottingham,Nottingham Panthers|en/thumb/6/62/Nottingham_Panthers_Logo.svg/*px-Nottingham_Panthers_Logo.svg.png\nSheffield,Sheffield Steelers|en/thumb/3/3d/Sheffield_Steelers.svg/*px-Sheffield_Steelers.svg.png",
  union: "Bath|en/e/ef/Bath_Rugby_logo.png\nBristol|en/thumb/0/02/Bristol_Bears_logo.svg/*px-Bristol_Bears_logo.svg.png\nExeter|en/thumb/b/b7/Exeter_Chiefs_new_logo_2022.png/*px-Exeter_Chiefs_new_logo_2022.png\nGloucester|en/thumb/8/8c/Gloucester_Rugby_%282018%29_logo.svg/*px-Gloucester_Rugby_%282018%29_logo.svg.png\nHarlequins|en/thumb/9/92/Harlequin_FC_logo.svg/*px-Harlequin_FC_logo.svg.png\nLeicester Tigers,Leicester|en/thumb/a/ac/Leicester_Tigers_logo.svg/*px-Leicester_Tigers_logo.svg.png\nNewcastle,Newcastle Red Bulls,Newcastle Falcons|en/8/80/Newcastle_Red_Bulls_logo.png\nNorthampton Saints,Northampton|en/thumb/7/7e/Northampton_Saints_Logo.svg/*px-Northampton_Saints_Logo.svg.png\nSale,Sale Sharks|en/thumb/5/5e/Sale_Sharks_logo.svg/*px-Sale_Sharks_logo.svg.png\nTrailfinders,Ealing Trailfinders|en/thumb/f/f3/Trailfinders_rfc_logo.png/*px-Trailfinders_rfc_logo.png\nCardiff,Cardiff Rugby|en/thumb/1/1f/Cardiff_Rugby_logo_%282021%29.jpg/*px-Cardiff_Rugby_logo_%282021%29.jpg\nDragons,Dragons RFC|en/thumb/9/9b/Dragons_RFC_logo.png/*px-Dragons_RFC_logo.png\nOspreys|en/thumb/2/2c/Ospreys_Rugby_logo.svg/*px-Ospreys_Rugby_logo.svg.png\nScarlets|en/thumb/0/07/Scarlets_logo.svg/*px-Scarlets_logo.svg.png\nEdinburgh|en/thumb/e/e3/Edinburgh_Rugby_logo_2018.svg/*px-Edinburgh_Rugby_logo_2018.svg.png\nGlasgow Warriors,Glasgow|en/thumb/0/06/Glasgow_Warriors_Logo.svg/*px-Glasgow_Warriors_Logo.svg.png\nConnacht|en/thumb/6/67/ConnachtRugby_2017logo.svg/*px-ConnachtRugby_2017logo.svg.png\nLeinster|en/thumb/a/a4/LeinsterRugby_logo_2019.svg/*px-LeinsterRugby_logo_2019.svg.png\nMunster|en/thumb/f/fb/Munster_Rugby_logo.svg/*px-Munster_Rugby_logo.svg.png\nUlster|en/thumb/c/c0/Ulster_Rugby_logo.svg/*px-Ulster_Rugby_logo.svg.png\nBenetton|en/thumb/a/ac/Benetton_rugby.svg/*px-Benetton_rugby.svg.png\nZebre|en/thumb/5/5d/Zebre_parma_logo23.png/*px-Zebre_parma_logo23.png\nBulls|en/thumb/c/cf/Bulls_rugby_logo.jpg/*px-Bulls_rugby_logo.jpg\nLions|en/thumb/3/3f/Lions_%28United_Rugby_Championship%29_logo.svg/*px-Lions_%28United_Rugby_Championship%29_logo.svg.png\nSharks|commons/thumb/d/df/Sharks_rugby_southafrica_logo.png/*px-Sharks_rugby_southafrica_logo.png\nStormers|en/thumb/b/b8/Stormers_logo.jpg/*px-Stormers_logo.jpg\nMontpellier|en/thumb/d/d9/Logo_Montpellier_H%C3%A9rault_rugby_2013.svg/*px-Logo_Montpellier_H%C3%A9rault_rugby_2013.svg.png\nToulouse|en/thumb/9/93/StadeToulousainLogo.svg/*px-StadeToulousainLogo.svg.png\nLa Rochelle|en/thumb/e/e2/StadeRochelaisLogo.svg/*px-StadeRochelaisLogo.svg.png\nBordeaux,Bordeaux Begles,Bordeaux-B\xE8gles|en/thumb/b/b1/UnionBordeauxBeglesLogo.svg/*px-UnionBordeauxBeglesLogo.svg.png\nClermont,Clermont Auvergne|en/thumb/0/03/ASMClermontLogo.svg/*px-ASMClermontLogo.svg.png\nRacing 92|commons/thumb/a/af/Racing_92_%28logo%29.svg/*px-Racing_92_%28logo%29.svg.png\nStade Francais,Stade Fran\xE7ais|commons/a/a1/Stade_francais_club_logo.png\nLyon|en/thumb/f/fd/Lyon_Olympique_Universitaire.svg/*px-Lyon_Olympique_Universitaire.svg.png\nCastres|en/thumb/b/bd/Castres_olympique_badge.png/*px-Castres_olympique_badge.png\nPau|en/thumb/8/8a/Section_Paloise_2024.png/*px-Section_Paloise_2024.png\nBayonne|en/thumb/b/ba/AvironBayonnaisLogo2022.svg/*px-AvironBayonnaisLogo2022.svg.png\nPerpignan|commons/thumb/a/a6/Usa_perpignan_badge.png/*px-Usa_perpignan_badge.png\nMontauban|en/thumb/3/3f/Us_montauban.png/*px-Us_montauban.png\nVannes|en/thumb/1/11/RCVannesLogo.svg/*px-RCVannesLogo.svg.png\nEngland|en/thumb/3/39/England_national_rugby_team_logo.svg/*px-England_national_rugby_team_logo.svg.png\nScotland|en/thumb/a/a2/Scotland_national_rugby_union_team_logo.png/*px-Scotland_national_rugby_union_team_logo.png\nWales|en/thumb/d/d6/Welsh_Rugby_Union_logo.svg/*px-Welsh_Rugby_Union_logo.svg.png\nIreland|en/thumb/e/e9/Irfu_jersey_logo.svg/*px-Irfu_jersey_logo.svg.png\nFrance|en/4/4e/France_Rugby_logo.png\nItaly|en/thumb/b/bb/Italian_Rugby_Federation_logo.svg/*px-Italian_Rugby_Federation_logo.svg.png\nSouth Africa|en/thumb/8/83/South_Africa_national_rugby_union_team.svg/*px-South_Africa_national_rugby_union_team.svg.png\nNew Zealand|en/thumb/f/fb/All_Blacks_logo.svg/*px-All_Blacks_logo.svg.png\nAustralia|en/thumb/0/02/WallabiesRugbyUnionLogo.svg/*px-WallabiesRugbyUnionLogo.svg.png\nArgentina|en/thumb/7/74/Los_pumas_argentina_logo23.png/*px-Los_pumas_argentina_logo23.png\nJapan|en/thumb/3/37/Logo_JRFU.svg/*px-Logo_JRFU.svg.png\nFiji|en/thumb/e/e3/Logo_Fiji_Rugby_2019.svg/*px-Logo_Fiji_Rugby_2019.svg.png\nGeorgia|commons/thumb/3/3e/Georgian_RU_logo_2023.png/*px-Georgian_RU_logo_2023.png\nSaracens|en/thumb/3/3f/Saracens_F.C._Logo.svg/*px-Saracens_F.C._Logo.svg.png||200",
  league: "Wigan,Wigan Warriors|en/thumb/d/d7/Wigan_Warriors_Logo%2C_November_2020.svg/*px-Wigan_Warriors_Logo%2C_November_2020.svg.png\nHull KR,Hull Kingston Rovers|en/thumb/3/3c/Hull_Kingston_Rovers_Crest.png/*px-Hull_Kingston_Rovers_Crest.png\nHull FC|en/thumb/0/08/Hull_F.C._logo.svg/*px-Hull_F.C._logo.svg.png\nLeeds,Leeds Rhinos|en/thumb/6/6f/Leeds_Rhinos_logo.svg/*px-Leeds_Rhinos_logo.svg.png\nSt Helens,St. Helens|en/thumb/2/2f/St_Helens_RFC_logo.svg/*px-St_Helens_RFC_logo.svg.png\nWarrington,Warrington Wolves|en/thumb/7/75/Warringtonwolveslogo.svg/*px-Warringtonwolveslogo.svg.png\nLeigh,Leigh Leopards|en/thumb/b/ba/Leigh_Leopards_Logo_2026.svg/*px-Leigh_Leopards_Logo_2026.svg.png\nCatalans,Catalans Dragons,Catalan Dragons|en/thumb/2/22/Catalans_dragons_vector.svg/*px-Catalans_dragons_vector.svg.png\nCastleford,Castleford Tigers|en/thumb/b/bd/Castleford_Tigers_new_logo.png/*px-Castleford_Tigers_new_logo.png\nHuddersfield,Huddersfield Giants|en/thumb/4/42/Huddersfield_Giants_2021_logo.png/*px-Huddersfield_Giants_2021_logo.png\nWakefield,Wakefield Trinity|en/thumb/9/9e/Wakey_new_logo.png/*px-Wakey_new_logo.png\nBradford,Bradford Bulls|en/thumb/1/1f/2025_Bradford_Bulls_Logo.png/*px-2025_Bradford_Bulls_Logo.png\nYork,York Knights|en/thumb/f/fd/York_RLFC_Knights_Badge_Primary.png/*px-York_RLFC_Knights_Badge_Primary.png\nToulouse,Toulouse Olympique|en/thumb/f/fe/Toulouse_Olympique_new_logo.png/*px-Toulouse_Olympique_new_logo.png\nBrisbane Broncos,Brisbane,Broncos|en/thumb/9/94/Brisbane_Broncos_Logo_2026.svg/*px-Brisbane_Broncos_Logo_2026.svg.png\nMelbourne Storm,Melbourne,Storm|en/thumb/f/f6/Melbourne_Storm_Logo.svg/*px-Melbourne_Storm_Logo.svg.png\nPenrith Panthers,Penrith,Panthers|en/thumb/4/49/Penrith_Panthers_60th_Anniversary_Logo.svg/*px-Penrith_Panthers_60th_Anniversary_Logo.svg.png\nSydney Roosters,Roosters|en/thumb/8/8c/Sydney_Roosters_logo.svg/*px-Sydney_Roosters_logo.svg.png\nCanberra Raiders,Canberra,Raiders|en/thumb/4/44/Canberra_Raiders_Logo.svg/*px-Canberra_Raiders_Logo.svg.png\nCanterbury Bulldogs,Bulldogs|en/thumb/c/c6/Canterbury-Bankstown_Bulldogs_logo_2026.svg/*px-Canterbury-Bankstown_Bulldogs_logo_2026.svg.png\nCronulla Sharks,Cronulla,Sharks|en/thumb/7/7c/Cronulla-Sutherland_Sharks_logo.svg/*px-Cronulla-Sutherland_Sharks_logo.svg.png\nNew Zealand Warriors,Warriors|en/thumb/5/5b/Warriors_%28NRL%29_Logo.svg/*px-Warriors_%28NRL%29_Logo.svg.png\nManly Sea Eagles,Manly,Sea Eagles|en/thumb/b/ba/Manly_Warringah_Sea_Eagles_Logo.svg/*px-Manly_Warringah_Sea_Eagles_Logo.svg.png\nSouth Sydney Rabbitohs,South Sydney,Rabbitohs|en/thumb/a/ac/South_Sydney_Rabbitohs_Logo.svg/*px-South_Sydney_Rabbitohs_Logo.svg.png\nParramatta Eels,Parramatta,Eels|en/thumb/4/46/Parramatta_Eels_logo.svg/*px-Parramatta_Eels_logo.svg.png\nNorth Queensland Cowboys,North Queensland,Cowboys|en/thumb/d/d0/North_Queensland_Cowboys_logo.svg/*px-North_Queensland_Cowboys_logo.svg.png\nNewcastle Knights,Knights|en/thumb/a/ae/Newcastle_Knights_logo.svg/*px-Newcastle_Knights_logo.svg.png\nGold Coast Titans,Gold Coast,Titans|en/thumb/7/78/Gold_Coast_Titans_logo.svg/*px-Gold_Coast_Titans_logo.svg.png\nSt George Illawarra,Dragons,St George Illawarra Dragons|en/thumb/b/bc/St._George_Illawarra_Dragons_logo.svg/*px-St._George_Illawarra_Dragons_logo.svg.png\nWests Tigers,Tigers|en/thumb/e/ee/Wests_Tigers_2022_Logo.svg/*px-Wests_Tigers_2022_Logo.svg.png\nDolphins,The Dolphins|en/thumb/a/ae/Dolphins_%28NRL%29_Logo.svg/*px-Dolphins_%28NRL%29_Logo.svg.png",
  flag: "England|en/thumb/b/be/Flag_of_England.svg/*px-Flag_of_England.svg.png\nScotland|commons/thumb/1/10/Flag_of_Scotland.svg/*px-Flag_of_Scotland.svg.png\nWales|commons/thumb/d/dc/Flag_of_Wales.svg/*px-Flag_of_Wales.svg.png\nCroatia|commons/thumb/1/1b/Flag_of_Croatia.svg/*px-Flag_of_Croatia.svg.png\nKazakhstan|commons/thumb/d/d3/Flag_of_Kazakhstan.svg/*px-Flag_of_Kazakhstan.svg.png\nPoland|en/thumb/1/12/Flag_of_Poland.svg/*px-Flag_of_Poland.svg.png\nSwitzerland|commons/thumb/0/08/Flag_of_Switzerland_%28Pantone%29.svg/*px-Flag_of_Switzerland_%28Pantone%29.svg.png\nFrance|en/thumb/c/c3/Flag_of_France.svg/*px-Flag_of_France.svg.png\nGreat Britain|commons/thumb/a/a5/Flag_of_the_United_Kingdom_%281-2%29.svg/*px-Flag_of_the_United_Kingdom_%281-2%29.svg.png\nItaly|en/thumb/0/03/Flag_of_Italy.svg/*px-Flag_of_Italy.svg.png\nDenmark|commons/thumb/9/9c/Flag_of_Denmark.svg/*px-Flag_of_Denmark.svg.png\nCzechia|commons/thumb/c/cb/Flag_of_the_Czech_Republic.svg/*px-Flag_of_the_Czech_Republic.svg.png\nGreece|commons/thumb/5/5c/Flag_of_Greece.svg/*px-Flag_of_Greece.svg.png\nUSA|commons/thumb/9/96/Flag_of_the_United_States_%28DDD-F-416E_specifications%29.svg/*px-Flag_of_the_United_States_%28DDD-F-416E_specifications%29.svg.png\nBelgium|commons/thumb/6/65/Flag_of_Belgium.svg/*px-Flag_of_Belgium.svg.png\nArgentina|commons/thumb/1/1a/Flag_of_Argentina.svg/*px-Flag_of_Argentina.svg.png\nGermany|en/thumb/b/ba/Flag_of_Germany.svg/*px-Flag_of_Germany.svg.png\nAustralia|commons/thumb/8/88/Flag_of_Australia_%28converted%29.svg/*px-Flag_of_Australia_%28converted%29.svg.png\nCanada|commons/thumb/d/d9/Flag_of_Canada_%28Pantone%29.svg/*px-Flag_of_Canada_%28Pantone%29.svg.png\nHungary|commons/thumb/c/c1/Flag_of_Hungary.svg/*px-Flag_of_Hungary.svg.png\nSpain|en/thumb/9/9a/Flag_of_Spain.svg/*px-Flag_of_Spain.svg.png\nNetherlands|commons/thumb/2/20/Flag_of_the_Netherlands.svg/*px-Flag_of_the_Netherlands.svg.png\nNorway|commons/thumb/d/d9/Flag_of_Norway.svg/*px-Flag_of_Norway.svg.png\nSerbia|commons/thumb/f/ff/Flag_of_Serbia.svg/*px-Flag_of_Serbia.svg.png\nBrazil|en/thumb/0/05/Flag_of_Brazil.svg/*px-Flag_of_Brazil.svg.png\nChina|commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/*px-Flag_of_the_People%27s_Republic_of_China.svg.png\nJapan|en/thumb/9/9e/Flag_of_Japan.svg/*px-Flag_of_Japan.svg.png\nAustria|commons/thumb/4/41/Flag_of_Austria.svg/*px-Flag_of_Austria.svg.png\nSweden|en/thumb/4/4c/Flag_of_Sweden.svg/*px-Flag_of_Sweden.svg.png\nFinland|commons/thumb/b/bc/Flag_of_Finland.svg/*px-Flag_of_Finland.svg.png\nBulgaria|commons/thumb/9/9a/Flag_of_Bulgaria.svg/*px-Flag_of_Bulgaria.svg.png\nRomania|commons/thumb/7/73/Flag_of_Romania.svg/*px-Flag_of_Romania.svg.png\nPortugal|commons/thumb/a/a8/Flag_of_Portugal_%28official%29.svg/*px-Flag_of_Portugal_%28official%29.svg.png\nChile|commons/thumb/7/78/Flag_of_Chile.svg/*px-Flag_of_Chile.svg.png\nUkraine|commons/thumb/4/49/Flag_of_Ukraine.svg/*px-Flag_of_Ukraine.svg.png\nIreland|commons/thumb/4/45/Flag_of_Ireland.svg/*px-Flag_of_Ireland.svg.png\nSouth Africa|commons/thumb/a/af/Flag_of_South_Africa.svg/*px-Flag_of_South_Africa.svg.png\nNew Zealand|commons/thumb/3/3e/Flag_of_New_Zealand.svg/*px-Flag_of_New_Zealand.svg.png\nIndia|en/thumb/4/41/Flag_of_India.svg/*px-Flag_of_India.svg.png\nSouth Korea|commons/thumb/0/09/Flag_of_South_Korea.svg/*px-Flag_of_South_Korea.svg.png\nSlovakia|commons/thumb/e/e6/Flag_of_Slovakia.svg/*px-Flag_of_Slovakia.svg.png\nSlovenia|commons/thumb/7/71/Flag_of_Slovenia_%28Pantone%29.svg/*px-Flag_of_Slovenia_%28Pantone%29.svg.png",
  comp: "Premier League|en/thumb/f/f2/Premier_League_Logo.svg/*px-Premier_League_Logo.svg.png\nChampionship|en/thumb/0/0f/EFL_Championship_Logo.svg/*px-EFL_Championship_Logo.svg.png\nLeague One|en/thumb/5/53/EFL_League_One_Logo.svg/*px-EFL_League_One_Logo.svg.png\nLeague Two|en/thumb/9/93/EFL_League_Two_Logo.svg/*px-EFL_League_Two_Logo.svg.png\nChampions League|en/thumb/f/f5/UEFA_Champions_League.svg/*px-UEFA_Champions_League.svg.png\nEuropa League|commons/thumb/1/1b/UEFA_Europa_League_logo_%282024_version%29.svg/*px-UEFA_Europa_League_logo_%282024_version%29.svg.png\nConference League|commons/thumb/4/4b/UEFA_Conference_League_full_logo_%282024_version%29.svg/*px-UEFA_Conference_League_full_logo_%282024_version%29.svg.png\nFA Cup|en/thumb/d/d5/FA_Cup_logo_%282020%29.svg/*px-FA_Cup_logo_%282020%29.svg.png\nCarabao Cup|en/thumb/0/0c/EFL_%28Carabao%29_Cup_Logo.svg/*px-EFL_%28Carabao%29_Cup_Logo.svg.png\nScottish Premiership|en/thumb/e/ea/Scottish_Premiership_logo.svg/*px-Scottish_Premiership_logo.svg.png\nWomen's Super League|en/thumb/e/e6/Women%27s_Super_League.svg/*px-Women%27s_Super_League.svg.png\nLa Liga|commons/thumb/5/54/LaLiga_EA_Sports_2023_Vertical_Logo.svg/*px-LaLiga_EA_Sports_2023_Vertical_Logo.svg.png\nSerie A|en/thumb/a/ab/Serie_A_ENILIVE_logo.svg/*px-Serie_A_ENILIVE_logo.svg.png\nBundesliga|en/thumb/d/df/Bundesliga_logo_%282017%29.svg/*px-Bundesliga_logo_%282017%29.svg.png\nLigue 1|commons/thumb/7/7b/Logo_Ligue_1_McDonald%27s_2024.svg/*px-Logo_Ligue_1_McDonald%27s_2024.svg.png\nNFL|en/thumb/a/a2/National_Football_League_logo.svg/*px-National_Football_League_logo.svg.png\nNBA|commons/thumb/3/3c/National_Basketball_Association_logo_2017-present.svg/*px-National_Basketball_Association_logo_2017-present.svg.png\nNHL|en/thumb/3/3a/05_NHL_Shield.svg/*px-05_NHL_Shield.svg.png\nUnited Rugby Championship|en/thumb/0/07/United_Rugby_Championship_logo.svg/*px-United_Rugby_Championship_logo.svg.png\nPremiership Rugby|en/thumb/a/a8/Gallagher_prem_rugby_logo.png/*px-Gallagher_prem_rugby_logo.png\nPremiership Women's Rugby|commons/thumb/5/55/Jaecoo_Premiership_Women%27s_Rugby_Logo.svg/*px-Jaecoo_Premiership_Women%27s_Rugby_Logo.svg.png\nTop 14|en/thumb/d/dd/Logo_Top14_2012.png/*px-Logo_Top14_2012.png\nSix Nations|en/thumb/3/3c/Guinness_Men%27s_Six_Nations_logo.jpg/*px-Guinness_Men%27s_Six_Nations_logo.jpg\nBig Bash League|en/thumb/c/c0/Big_Bash_League_%28logo%29.png/*px-Big_Bash_League_%28logo%29.png\nSuper League|en/thumb/6/68/Super_league_men_logo.png/*px-Super_league_men_logo.png\nNRL|en/thumb/5/50/National_Rugby_League.svg/*px-National_Rugby_League.svg.png\nTGL|en/thumb/f/f7/TGL_logo.png/*px-TGL_logo.png\nWorld Series of Darts|commons/thumb/4/4d/World_Series_of_Darts_-_Logo_%28no_background%29.svg/*px-World_Series_of_Darts_-_Logo_%28no_background%29.svg.png\nPDC|en/thumb/2/29/Professional_Darts_Corporation_logo.svg/*px-Professional_Darts_Corporation_logo.svg.png||-3\nWDF|en/thumb/d/d5/World_Darts_Federation_logo.svg/*px-World_Darts_Federation_logo.svg.png\nPremier League Darts|en/thumb/d/dd/BetMGM_Premier_League_Darts_logo.png/*px-BetMGM_Premier_League_Darts_logo.png|300|-2\nWorld Grand Prix|en/8/81/BoyleSports_World_Grand_Prix.png|155\nUK Open|en/b/bb/Ladbrokes_UK_Open.png|155\nEuropean Championship darts|en/thumb/b/bd/European_Championship_%28darts%29_logo.svg/*px-European_Championship_%28darts%29_logo.svg.png||0\nWorld Cup of Darts|en/thumb/f/f8/PDC_World_Cup_logo.png/*px-PDC_World_Cup_logo.png|363\nThe Masters|en/thumb/2/23/Masters_Logo.png/*px-Masters_Logo.png|295\nPGA Championship|en/5/5d/PGA_Championship.png|237|0\nUS Open golf|en/thumb/7/76/US_Open_%28Golf%29_Logo.png/*px-US_Open_%28Golf%29_Logo.png|516|0\nThe Open|en/thumb/d/d0/The_Open_Championship_logo.png/*px-The_Open_Championship_logo.png|457\nRyder Cup|en/thumb/d/da/RyderCupLogo.svg/*px-RyderCupLogo.svg.png\nThe Players|en/thumb/5/5d/ThePlayersChampionshipLogo.png/*px-ThePlayersChampionshipLogo.png|617|0\nPGA Tour|en/thumb/7/77/PGA_Tour_logo.svg/*px-PGA_Tour_logo.svg.png\nLPGA|en/thumb/7/75/Ladies_Professional_Golf_Association.svg/*px-Ladies_Professional_Golf_Association.svg.png\nSolheim Cup|en/thumb/7/76/Solheim_Cup-logo.png/*px-Solheim_Cup-logo.png|278\nLIV Golf|en/thumb/2/27/LIV_golf_logo.svg/*px-LIV_golf_logo.svg.png\nBMW PGA|en/thumb/5/50/BMW_PGA_Championship_logo.png/*px-BMW_PGA_Championship_logo.png|477\nScottish Open golf|en/thumb/a/a9/Scottish_Open_%28golf%29_2nd_logo.png/*px-Scottish_Open_%28golf%29_2nd_logo.png|477|200\nPresidents Cup|commons/thumb/f/f0/PresidentsCup--Primary.png/*px-PresidentsCup--Primary.png|1576\nFedEx Cup|en/thumb/3/31/Fedex_Cup_logo.svg/*px-Fedex_Cup_logo.svg.png\nAustralian Open|commons/thumb/b/b4/Australian_Open_Logo_2017.svg/*px-Australian_Open_Logo_2017.svg.png||-1\nFrench Open|en/thumb/1/1d/Logo_Roland-Garros.svg/*px-Logo_Roland-Garros.svg.png\nWimbledon|en/thumb/b/b9/Wimbledon.svg/*px-Wimbledon.svg.png\nUS Open tennis|commons/thumb/c/cd/Usopen-horizontal-logo.svg/*px-Usopen-horizontal-logo.svg.png||0\nATP|commons/thumb/3/3f/ATP_Tour_logo.svg/*px-ATP_Tour_logo.svg.png||0\nWTA|commons/thumb/0/0a/WTA_2025.svg/*px-WTA_2025.svg.png||0\nDavis Cup|commons/thumb/6/65/Logo_Davis_Cup.svg/*px-Logo_Davis_Cup.svg.png||200\nBillie Jean King Cup|commons/thumb/6/68/Billie_Jean_King_Cup_Logo.svg/*px-Billie_Jean_King_Cup_Logo.svg.png\nLaver Cup|en/thumb/6/6e/Laver_Cup_logo.png/*px-Laver_Cup_logo.png|746\nUnited Cup|commons/thumb/4/40/United_Cup_logo.jpg/*px-United_Cup_logo.jpg|1920|200\nATP Finals|commons/thumb/9/90/Nitto_ATP_Finals_logo.jpg/*px-Nitto_ATP_Finals_logo.jpg|496|0\nBrisbane International|en/thumb/4/48/Brisbane_International_logo.svg/*px-Brisbane_International_logo.svg.png\nASB Classic|en/thumb/4/48/Asbclassic_logo.png/*px-Asbclassic_logo.png|403\nWorld Snooker Tour|en/thumb/5/50/WST_logo_2024.png/*px-WST_logo_2024.png|316\nMasters snooker|en/thumb/6/62/WST_Masters_logo.png/*px-WST_Masters_logo.png|473|200\nUK Championship|en/thumb/c/cc/WST_UK_Championship_logo.png/*px-WST_UK_Championship_logo.png|535\nChampion of Champions|commons/thumb/b/b7/Champion_of_Champions_Snooker_logo.svg/*px-Champion_of_Champions_Snooker_logo.svg.png||0\nWorld Seniors Snooker|en/thumb/0/09/World_Seniors_Snooker_logo.svg/*px-World_Seniors_Snooker_logo.svg.png||-1\nITV Racing|en/thumb/7/76/ITV_Racing_logo_%282013%29.svg/*px-ITV_Racing_logo_%282013%29.svg.png||-3\nThe Jockey Club|commons/thumb/d/d0/The_Jockey_Club_UK_logo.png/*px-The_Jockey_Club_UK_logo.png|2560\nArena Racing Company|commons/thumb/7/73/Arena_Racing_Company_logo.png/*px-Arena_Racing_Company_logo.png|861\nAscot|commons/thumb/b/b6/Ascot_logo.svg/*px-Ascot_logo.svg.png\nAintree|commons/thumb/2/2c/Aintree_Racecourse_Logo.jpg/*px-Aintree_Racecourse_Logo.jpg|1016\nNewmarket|commons/thumb/5/51/Newmarket_Racecourse_logo.svg/*px-Newmarket_Racecourse_logo.svg.png\nYork|en/a/ac/York_Racecourse_Logo.png|200\nDoncaster|en/thumb/3/33/Doncaster_Racecourse_logo.png/*px-Doncaster_Racecourse_logo.png|333\nChepstow|en/thumb/3/31/Chepstow_Racing_%26_Events_logo.jpg/*px-Chepstow_Racing_%26_Events_logo.jpg|400\nGrand National|en/thumb/1/1c/2026GrandNationallogo.png/*px-2026GrandNationallogo.png|316\nBritish Horseracing|en/thumb/0/01/British_Horseracing_Authority_logo.png/*px-British_Horseracing_Authority_logo.png|286\nBreeders' Cup|en/thumb/f/f0/Breeders%27_Cup_logo.svg/*px-Breeders%27_Cup_logo.svg.png||0\nWBC|en/thumb/e/e3/World_Boxing_Council_full_logo.png/*px-World_Boxing_Council_full_logo.png|315\nWBA|en/thumb/5/5b/World_Boxing_Association_logo.png/*px-World_Boxing_Association_logo.png|316\nIBF|en/thumb/8/8d/International_Boxing_Federation_logo.png/*px-International_Boxing_Federation_logo.png|316\nWBO|en/thumb/b/b0/World_Boxing_Organization_logo.png/*px-World_Boxing_Organization_logo.png|349\nMatchroom|en/thumb/9/92/Matchroom_logo.jpeg/*px-Matchroom_logo.jpeg|1105|200\nTop Rank|en/thumb/7/79/Top_Rank_logo.png/*px-Top_Rank_logo.png|300\nUFC|commons/thumb/9/92/UFC_Logo.svg/*px-UFC_Logo.svg.png\nPFL|en/thumb/3/32/ProfessionalFightersLeagueShieldLogo.png/*px-ProfessionalFightersLeagueShieldLogo.png|316|0\nWorld Athletics|commons/thumb/2/24/World_Athletics_logo.svg/*px-World_Athletics_logo.svg.png\nDiamond League|commons/thumb/9/94/Diamond_League_logo.svg/*px-Diamond_League_logo.svg.png\nLondon Marathon|en/thumb/2/26/TCS_London_Marathon_logo.png/*px-TCS_London_Marathon_logo.png|522|200\nCommonwealth Games|commons/thumb/6/6d/New_Commonwealth_Games_logo_2019.svg/*px-New_Commonwealth_Games_logo_2019.svg.png\nTour de France|commons/thumb/5/50/Tour_de_France_logo_%28black_background%29.svg/*px-Tour_de_France_logo_%28black_background%29.svg.png\nGiro d'Italia|commons/thumb/b/b3/Giro_d%27Italia_-_Logo_2018.svg/*px-Giro_d%27Italia_-_Logo_2018.svg.png\nLa Vuelta|commons/thumb/4/4b/La_Vuelta_%28Spain%29_logo.svg/*px-La_Vuelta_%28Spain%29_logo.svg.png\nTour of Britain|en/thumb/3/32/Tour_of_Britain_men_logo.jpg/*px-Tour_of_Britain_men_logo.jpg|421|200\nUCI World Tour|en/thumb/e/e8/UCI_World_Tour_logo.svg/*px-UCI_World_Tour_logo.svg.png||200\nUCI|commons/thumb/3/32/Union_cycliste_internac_logo_2015.svg/*px-Union_cycliste_internac_logo_2015.svg.png\nUCI World Cup|en/thumb/8/8a/Uci-world-cup-logo.png/*px-Uci-world-cup-logo.png|690\nTour Down Under|en/thumb/d/dd/Tour_Down_Under_logo.svg/*px-Tour_Down_Under_logo.svg.png\nFIS|en/thumb/0/07/F%C3%A9d%C3%A9ration_internationale_de_ski_%28logo%29.svg/*px-F%C3%A9d%C3%A9ration_internationale_de_ski_%28logo%29.svg.png||200\nBiathlon|en/thumb/f/fa/IBU_official_logo.svg/*px-IBU_official_logo.svg.png\nInternational Skating Union|commons/thumb/3/36/International_Skating_Union_logo.svg/*px-International_Skating_Union_logo.svg.png\nFour Hills|commons/thumb/f/f0/Vierschanzentournee_logo.png/*px-Vierschanzentournee_logo.png|1028\nBobsleigh|en/thumb/4/41/IBSF_official_logo.png/*px-IBSF_official_logo.png|427\nWorld Curling|commons/thumb/f/ff/World_Curling_2024.svg/*px-World_Curling_2024.svg.png\nOlympics|commons/thumb/5/5c/Olympic_rings_without_rims.svg/*px-Olympic_rings_without_rims.svg.png\nSuper Bowl|en/thumb/1/16/Super_Bowl_logo.svg/*px-Super_Bowl_logo.svg.png\nEuroLeague|commons/thumb/9/90/EuroLeague_logo.svg/*px-EuroLeague_logo.svg.png||200\nSuper League Basketball|en/thumb/a/a8/Super_League_Basketball.png/*px-Super_League_Basketball.png|270|200\nChallenge Cup league|en/thumb/3/3c/2027_Challenge_Cup_Logo.png/*px-2027_Challenge_Cup_Logo.png|422\nWomen's Champions League|en/thumb/1/18/UEFA_Women%27s_Champions_League_logo_%282021%29.svg/*px-UEFA_Women%27s_Champions_League_logo_%282021%29.svg.png\nFA Trophy|en/thumb/f/f1/Isuzu_FA_Trophy_logo.svg/*px-Isuzu_FA_Trophy_logo.svg.png\nNational League|en/thumb/0/04/The_National_League_logo.svg/*px-The_National_League_logo.svg.png\nNations League|en/thumb/8/80/UEFA_Nations_League.svg/*px-UEFA_Nations_League.svg.png||0\nWorld Cup|en/thumb/1/17/2026_FIFA_World_Cup_emblem.svg/*px-2026_FIFA_World_Cup_emblem.svg.png\nAfrica Cup of Nations|en/thumb/8/85/2025_Africa_Cup_of_Nations_logo.svg/*px-2025_Africa_Cup_of_Nations_logo.svg.png\nClub World Cup|commons/thumb/4/4e/FIFA_Club_World_Cup_logo.svg/*px-FIFA_Club_World_Cup_logo.svg.png\nScottish League Cup|commons/thumb/4/43/Premier_Sports_Cup_Large_Landscape_Identity_Positive_on_Black.png/*px-Premier_Sports_Cup_Large_Landscape_Identity_Positive_on_Black.png|5001\nNIFL Premiership|en/thumb/1/1c/NIFL_Premiership.png/*px-NIFL_Premiership.png|595\nLeague of Ireland|en/thumb/d/d8/League_Of_Ireland_logo_2023.png/*px-League_Of_Ireland_logo_2023.png|476\nCommunity Shield|en/thumb/d/d6/FA_Community_Shield_logo.svg/*px-FA_Community_Shield_logo.svg.png\nEredivisie|commons/thumb/8/81/VriendenLoterij_Eredivisie_Logo.png/*px-VriendenLoterij_Eredivisie_Logo.png|945\nPrimeira Liga|commons/thumb/d/d5/Liga_Portugal_Betclic_logo.svg/*px-Liga_Portugal_Betclic_logo.svg.png\nMLS|en/thumb/c/c7/Major_League_Soccer_logo.svg/*px-Major_League_Soccer_logo.svg.png\nSaudi Pro League|en/thumb/7/75/Roshn_Saudi_League_Logo.svg/*px-Roshn_Saudi_League_Logo.svg.png\nSuper Rugby|en/2/25/Super_Rugby_Pacific_logo.png|220\nChampions Cup|en/thumb/6/65/InvestecChampionsCupLogo.svg/*px-InvestecChampionsCupLogo.svg.png\nChallenge Cup union|en/thumb/0/03/EPCRchallengecuplogo.svg/*px-EPCRchallengecuplogo.svg.png||200\nPrem Rugby Cup|commons/thumb/8/89/PREM_Rugby_Cup_text_logo.png/*px-PREM_Rugby_Cup_text_logo.png|4101\nRugby World Cup|commons/thumb/6/66/Rugby_World_Cup_footer_logo_%28post-2023%29.svg/*px-Rugby_World_Cup_footer_logo_%28post-2023%29.svg.png\nRugby Championship|commons/thumb/6/69/The_Rugby_Championship_logo_%28white_background%29.png/*px-The_Rugby_Championship_logo_%28white_background%29.png|570\nLions|en/thumb/9/93/British_%26_Irish_Lions_logo_%282023%29.svg/*px-British_%26_Irish_Lions_logo_%282023%29.svg.png\nCounty Championship|en/thumb/9/91/County_Championship_cricket_logo.svg/*px-County_Championship_cricket_logo.svg.png\nT20 Blast|en/thumb/6/63/T20_Blast_logo.svg/*px-T20_Blast_logo.svg.png\nThe Hundred|en/thumb/3/3a/The_Hundred_%28cricket%29_logo.svg/*px-The_Hundred_%28cricket%29_logo.svg.png\nOne Day Cup|en/thumb/a/a7/Metro_Bank_One-Day_Cup_logo.png/*px-Metro_Bank_One-Day_Cup_logo.png|316\nIPL|en/thumb/8/84/Indian_Premier_League_Official_Logo.svg/*px-Indian_Premier_League_Official_Logo.svg.png\nICC|en/thumb/d/d9/International_Cricket_Council_%28logo%29.svg/*px-International_Cricket_Council_%28logo%29.svg.png\nT20 World Cup|en/thumb/1/1b/Men%27s_T20_World_Cup_logo_%28since_2024%29.svg/*px-Men%27s_T20_World_Cup_logo_%28since_2024%29.svg.png\nSA20|commons/thumb/2/2b/SA20Logo.png/*px-SA20Logo.png|666\nILT20|en/thumb/8/80/International_League_T20_logo.svg/*px-International_League_T20_logo.svg.png\nWomen's Big Bash League|en/thumb/9/97/Weber_wbbl_logo.png/*px-Weber_wbbl_logo.png|316\nPakistan Super League|en/thumb/2/24/Official_logo_of_Pakistan_Super_League.png/*px-Official_logo_of_Pakistan_Super_League.png|396\nCaribbean Premier League|commons/thumb/7/78/CPL.svg/*px-CPL.svg.png\nFormula 1|commons/thumb/2/2d/Formula_One_logo.svg/*px-Formula_One_logo.svg.png||-3\nMotoGP|commons/thumb/f/f9/MotoGP_logo_%282024%29.svg/*px-MotoGP_logo_%282024%29.svg.png\nBTCC|en/thumb/2/25/Current_Kwik-Fit_BTCC_logo_%282019-present%29.png/*px-Current_Kwik-Fit_BTCC_logo_%282019-present%29.png|300\nWRC|commons/thumb/9/9c/WRC.svg/*px-WRC.svg.png\nWEC|en/thumb/4/4c/FIA_WEC_Logo_2024.png/*px-FIA_WEC_Logo_2024.png|337\nFormula E|commons/thumb/a/ac/Formula_E_logo_%282026%29.svg/*px-Formula_E_logo_%282026%29.svg.png\nNASCAR|commons/thumb/6/67/NASCAR_logo_2017.svg/*px-NASCAR_logo_2017.svg.png\nIndyCar|en/thumb/8/83/NTT_INDYCAR_Series_logo.svg/*px-NTT_INDYCAR_Series_logo.svg.png\nWorld Superbike|commons/thumb/2/2f/Superbike_World_Championship_logo_%282022%29.svg/*px-Superbike_World_Championship_logo_%282022%29.svg.png",
  ch: "Sky Sports|commons/thumb/9/9d/Sky_Sports_2026.svg/*px-Sky_Sports_2026.svg.png\nTNT Sports|commons/thumb/8/83/TNT_Sports_%282023%29.svg/*px-TNT_Sports_%282023%29.svg.png||36\nPremier Sports|commons/thumb/8/8c/PS_Logo_STACKED_4.png/*px-PS_Logo_STACKED_4.png|610\nPrime Video,Amazon Prime Video,Amazon Prime|commons/thumb/9/90/Prime_Video_logo_%282024%29.svg/*px-Prime_Video_logo_%282024%29.svg.png\nDAZN|commons/thumb/0/06/DAZN_Logo_Master.svg/*px-DAZN_Logo_Master.svg.png||0\nDiscovery+|commons/thumb/6/61/Discovery_Plus_logo.svg/*px-Discovery_Plus_logo.svg.png||200\nITVX|en/thumb/1/12/ITVX_logo.svg/*px-ITVX_logo.svg.png\nITV1,ITV|commons/thumb/e/e8/ITV1_Logo_2022.svg/*px-ITV1_Logo_2022.svg.png\nITV4|en/thumb/5/57/ITV4_logo_%282022%29.svg/*px-ITV4_logo_%282022%29.svg.png\nBBC iPlayer|en/thumb/f/fd/BBC_iPlayer_logo_%282021%29.svg/*px-BBC_iPlayer_logo_%282021%29.svg.png\nBBC One|commons/thumb/8/8b/BBC_One_logo_2021.svg/*px-BBC_One_logo_2021.svg.png\nBBC Two|commons/thumb/1/15/BBC_Two_logo_2021.svg/*px-BBC_Two_logo_2021.svg.png\nBBC Three|commons/thumb/7/76/BBC_Three_2022.svg/*px-BBC_Three_2022.svg.png\nBBC Four|commons/thumb/6/6d/BBC_Four_logo_2021.svg/*px-BBC_Four_logo_2021.svg.png\nBBC Alba|commons/thumb/e/e3/BBC_Alba_2021.svg/*px-BBC_Alba_2021.svg.png\nBBC Red Button,BBC Sport|commons/thumb/a/a6/BBC_Sport_%282022%29.svg/*px-BBC_Sport_%282022%29.svg.png\nChannel 4|en/thumb/9/9b/Channel_4_%28On_Demand%29_2023.svg/*px-Channel_4_%28On_Demand%29_2023.svg.png\n5,Channel 5|commons/thumb/d/d2/Channel_5_2025.svg/*px-Channel_5_2025.svg.png\n5Action|en/thumb/d/d4/5Action_logo.svg/*px-5Action_logo.svg.png\n5Star|en/thumb/d/dd/5Star_logo_2019.svg/*px-5Star_logo_2019.svg.png\nMore4|en/thumb/e/e6/More4_logo_2018.svg/*px-More4_logo_2018.svg.png\nE4|en/thumb/0/06/E4_logo_2018.svg/*px-E4_logo_2018.svg.png||200\nS4C|en/thumb/2/20/S4C_logo_2014.svg/*px-S4C_logo_2014.svg.png\nRacing TV|en/thumb/2/2b/Racing_TV_logo.png/*px-Racing_TV_logo.png|682\nQuest|commons/thumb/8/84/Quest_%282026%29.svg/*px-Quest_%282026%29.svg.png\nYouTube|commons/thumb/0/0b/YouTube_2024_%28white_text%29.svg/*px-YouTube_2024_%28white_text%29.svg.png\nNetflix|commons/thumb/0/08/Netflix_2015_logo.svg/*px-Netflix_2015_logo.svg.png\nApple TV,Apple TV+|en/thumb/a/ae/Apple_TV_%28logo%29.svg/*px-Apple_TV_%28logo%29.svg.png||0\nDisney+|commons/thumb/6/64/Disney%2B_2024.svg/*px-Disney%2B_2024.svg.png||0\nParamount+|commons/thumb/a/a5/Paramount_Plus.svg/*px-Paramount_Plus.svg.png\nHBO Max|commons/thumb/b/b3/HBO_Max_%282025%29.svg/*px-HBO_Max_%282025%29.svg.png||0\nViaplay|en/thumb/f/fc/Viaplay_logo.svg/*px-Viaplay_logo.svg.png||32\nNow,NOW|commons/thumb/0/0d/Now_logo.svg/*px-Now_logo.svg.png\nVirgin Media Sport|en/thumb/a/af/Virgin_Media_Sport.png/*px-Virgin_Media_Sport.png|662",
  sky: "Main Event|commons/thumb/f/f5/Sky_Sports_Main_Event_-_Logo_2025.svg/*px-Sky_Sports_Main_Event_-_Logo_2025.svg.png\nFootball|commons/thumb/1/14/Sky_Sports_Football_-_Logo_2025.svg/*px-Sky_Sports_Football_-_Logo_2025.svg.png\nCricket|commons/thumb/6/69/Sky_Sports_Cricket_-_Logo_2025.svg/*px-Sky_Sports_Cricket_-_Logo_2025.svg.png\nGolf|commons/thumb/0/0d/Sky_Sports_Golf_-_Logo_2025.svg/*px-Sky_Sports_Golf_-_Logo_2025.svg.png\nF1|commons/thumb/f/fa/Sky_Sports_F1_-_Logo_2025.svg/*px-Sky_Sports_F1_-_Logo_2025.svg.png\nTennis|commons/thumb/d/dd/Sky_Sports_Tennis_-_Logo_2025.svg/*px-Sky_Sports_Tennis_-_Logo_2025.svg.png\nDarts|commons/thumb/a/a2/Sky_Sports_Darts_-_Logo_2025.svg/*px-Sky_Sports_Darts_-_Logo_2025.svg.png\nRacing|commons/thumb/c/cd/Sky_Sports_Racing_-_Logo_2025.svg/*px-Sky_Sports_Racing_-_Logo_2025.svg.png\nMix|commons/thumb/a/a0/Sky_Sports_Mix_-_Logo_2025.svg/*px-Sky_Sports_Mix_-_Logo_2025.svg.png\nNews|commons/thumb/1/19/Sky_Sports_News_-_Logo_2025.svg/*px-Sky_Sports_News_-_Logo_2025.svg.png\n+|commons/thumb/a/aa/Sky_Sports_%2B_-_Logo_2025.svg/*px-Sky_Sports_%2B_-_Logo_2025.svg.png",
  gp: "Bahrain|commons/thumb/2/2c/Flag_of_Bahrain.svg/*px-Flag_of_Bahrain.svg.png\nSaudi Arabia|commons/thumb/0/0d/Flag_of_Saudi_Arabia.svg/*px-Flag_of_Saudi_Arabia.svg.png\nAustralia|commons/thumb/8/88/Flag_of_Australia_%28converted%29.svg/*px-Flag_of_Australia_%28converted%29.svg.png\nJapan|commons/thumb/9/9e/Flag_of_Japan.svg/*px-Flag_of_Japan.svg.png\nChina|commons/thumb/f/fa/Flag_of_the_People%27s_Republic_of_China.svg/*px-Flag_of_the_People%27s_Republic_of_China.svg.png\nMiami,United States,USA,Austin,Las Vegas|commons/thumb/a/a4/Flag_of_the_United_States.svg/*px-Flag_of_the_United_States.svg.png\nCanada|commons/thumb/d/d9/Flag_of_Canada_%28Pantone%29.svg/*px-Flag_of_Canada_%28Pantone%29.svg.png\nMonaco|commons/thumb/e/ea/Flag_of_Monaco.svg/*px-Flag_of_Monaco.svg.png\nSpain,Barcelona,Madrid|commons/thumb/9/9a/Flag_of_Spain.svg/*px-Flag_of_Spain.svg.png\nAustria|commons/thumb/4/41/Flag_of_Austria.svg/*px-Flag_of_Austria.svg.png\nGreat Britain,British,Silverstone|commons/thumb/a/ae/Flag_of_the_United_Kingdom.svg/*px-Flag_of_the_United_Kingdom.svg.png\nBelgium|commons/thumb/9/92/Flag_of_Belgium_%28civil%29.svg/*px-Flag_of_Belgium_%28civil%29.svg.png\nHungary|commons/thumb/c/c1/Flag_of_Hungary.svg/*px-Flag_of_Hungary.svg.png\nNetherlands,Dutch|commons/thumb/2/20/Flag_of_the_Netherlands.svg/*px-Flag_of_the_Netherlands.svg.png\nItaly,Imola,Emilia|commons/thumb/0/03/Flag_of_Italy.svg/*px-Flag_of_Italy.svg.png\nAzerbaijan|commons/thumb/d/dd/Flag_of_Azerbaijan.svg/*px-Flag_of_Azerbaijan.svg.png\nSingapore|commons/thumb/4/48/Flag_of_Singapore.svg/*px-Flag_of_Singapore.svg.png\nMexico|commons/thumb/f/fc/Flag_of_Mexico.svg/*px-Flag_of_Mexico.svg.png\nBrazil,Sao Paulo|commons/thumb/0/05/Flag_of_Brazil.svg/*px-Flag_of_Brazil.svg.png\nQatar|commons/thumb/6/65/Flag_of_Qatar.svg/*px-Flag_of_Qatar.svg.png\nAbu Dhabi|commons/thumb/c/cb/Flag_of_the_United_Arab_Emirates.svg/*px-Flag_of_the_United_Arab_Emirates.svg.png"
};

// src/sport/badges.js
var plain2 = (s) => String(s || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’`]/g, "'").replace(/ (w|women|ladies)$/, "").replace(/[.]/g, "").replace(/\s+/g, " ").trim();
var MAP = {};
var LIT = /* @__PURE__ */ new Map();
var file = (u) => u.replace(/^.*?\/(?:thumb\/)?(\w\/\w\w\/[^/]+).*$/, "$1");
for (const [s, list] of Object.entries(LOGOS)) {
  const m = MAP[s] = /* @__PURE__ */ new Map();
  for (const l of list.trim().split("\n")) {
    const [names, p, w, lit] = l.split("|");
    if (lit) LIT.set(file("x/" + p), +lit);
    const all = names.split(",");
    for (const n of all) if (!m.has(plain2(n))) m.set(plain2(n), { p, w: +w || 0, n: all[0] });
  }
}
var oneName = (name, s) => MAP[s]?.get(plain2(name))?.n || "";

// src/sport/espn.js
var HOST = "https://site.api.espn.com/apis/";
var LEAGUES = {
  "eng.1": ["Premier League", 3, "PL"],
  "eng.2": ["Championship", 1, "ELC"],
  "eng.3": ["League One", 1, "EL1"],
  "eng.4": ["League Two", 1, "EL2"],
  "uefa.champions": ["Champions League", 3, "CL"],
  "eng.fa": ["FA Cup", 3],
  "eng.league_cup": ["Carabao Cup", 3],
  "eng.trophy": ["EFL Trophy", 1],
  "esp.1": ["La Liga", 1, "PD"],
  "ita.1": ["Serie A", 1, "SA"],
  "ger.1": ["Bundesliga", 1, "BL1"],
  "fra.1": ["Ligue 1", 1, "FL1"]
};
var AWAY = { "sco.1": ["Scottish Premiership", 1], "uefa.europa": ["Europa League", 2], "uefa.europa.conf": ["Conference League", 1], "esp.copa_del_rey": ["Copa del Rey", 1], "aus.1": ["A-League", 1], "fifa.world": ["World Cup", 3], "uefa.euro": ["European Championship", 3] };
var SAME = { "FC Cologne": "K\xF6ln", "Hamburg SV": "Hamburg", "SC Paderborn 07": "Paderborn", "1. FC Union Berlin": "Union Berlin", "AJ Auxerre": "Auxerre", "Le Havre AC": "Le Havre", "Viking FK": "Viking", "Feyenoord Rotterdam": "Feyenoord", "LASK Linz": "LASK", "Exeter City": "Exeter City", "Central Coast Mariners FC": "CC Mariners", "Central Coast Mariners": "CC Mariners" };
var nameFrom = (n) => {
  n = String(n || "").trim();
  if (Object.hasOwn(SAME, n)) return SAME[n];
  const bare = n.replace(/^(AFC|FC|CF|AC|AS|SC) | (FC|AFC|CF|SC|FK|IF|BK)$/g, "");
  for (const x of [n, bare]) {
    if (club(x)) return nameOf(x);
    const o = oneName(x, "football");
    if (o) return nameOf(o);
  }
  return bare;
};
var board = (l, day) => `${HOST}site/v2/sports/soccer/${l}/scoreboard?dates=${day}&limit=400`;
var standings = (l) => `${HOST}v2/sports/soccer/${l}/standings`;
var dayOf = (at) => new Date(at).toISOString().slice(0, 10).replace(/-/g, "");
var monthOf = (at) => dayOf(at).slice(0, 6);
var who = (a) => {
  const n = String(a?.displayName || "").trim(), s = /^\p{L}{1,2}\. (.+)$/u.exec(String(a?.shortName || "").trim())?.[1], i = n.indexOf(" ");
  return s && n.endsWith(s) ? s : i > 0 ? n.slice(i + 1) : n;
};
var KIND = (d) => d.redCard ? "r" : d.yellowCard ? "y" : d.ownGoal ? "o" : d.scoringPlay ? d.penaltyKick ? "p" : "g" : "";
var NUM = ["possessionPct", "totalShots", "shotsOnTarget", "wonCorners", "foulsCommitted"];
function stateOf(ev) {
  const c = ev?.competitions?.[0], s = ev?.status, t = s?.type;
  if (!c || !t) return null;
  const [h, a] = ["home", "away"].map((x) => c.competitors?.find((y) => y.homeAway === x));
  if (!h?.team || !a?.team) return null;
  const st = /POSTPONED|CANCELED|CANCELLED|ABANDONED|SUSPENDED|FORFEIT/.test(t.name) ? "off" : t.state === "in" ? "live" : t.state === "post" && t.completed ? "ft" : "", o = { st };
  if (st !== "live" && st !== "ft") return o;
  o.sc = [+h.score || 0, +a.score || 0];
  if (st === "live") o.min = /HALFTIME/.test(t.name) ? "HT" : /SHOOTOUT/.test(t.name) ? "Pens" : /END_OF_(REGULATION|EXTRA)/.test(t.name) ? "Break" : String(s.displayClock || "").replace(/\s/g, "");
  else if (/AET/.test(t.name)) o.aet = 1;
  if (h.shootoutScore !== void 0 && a.shootoutScore !== void 0 && /PEN|SHOOTOUT/.test(t.name)) o.pn = [+h.shootoutScore || 0, +a.shootoutScore || 0];
  const g = (c.details || []).filter((d) => !d.shootout && KIND(d)).map((d) => [String(d.team?.id) === String(a.team.id) ? 1 : 0, String(d.clock?.displayValue || "").replace(/'\+/, "+"), who(d.athletesInvolved?.[0]), KIND(d)]);
  if (g.length) o.g = g;
  const n = NUM.map((k) => [h, a].map((x) => Math.round(+(x.statistics?.find((y) => y.name === k)?.displayValue ?? NaN))));
  if (n.every((p) => p.every(Number.isFinite)) && n[0][0] + n[0][1] > 50) o.nm = n;
  return o;
}
function readGame(ev, l) {
  const L = LEAGUES[l] || AWAY[l], c = ev?.competitions?.[0], at = Date.parse(ev?.date || "");
  if (!L || !c || !at) return null;
  const [h, a] = ["home", "away"].map((x) => nameFrom(c.competitors?.find((y) => y.homeAway === x)?.team?.displayName));
  if (!h || !a || /^(TBD|TBC|Winner|Loser)\b/i.test(h + " " + a) || /\/|\bwinner\b/i.test(h.replace("Bod\xF8/Glimt", "") + a.replace("Bod\xF8/Glimt", ""))) return null;
  const s = stateOf(ev);
  if (!s) return null;
  const v = c.venue?.fullName;
  return { id: "es" + ev.id, s: "football", c: L[0], p: L[1], h, a, n: `${h} v ${a}`, at, end: at + 115 * 6e4, ch: [], k: 1, x: [l, String(ev.id)], ...s.st ? { st: s.st } : {}, ...s.st === "ft" ? { sc: s.sc, ...pick(s) } : {}, ...v ? { v } : {} };
}
var pick = ({ g, pn, aet, nm }) => ({ ...g && { g }, ...pn && { pn }, ...aet && { aet }, ...nm && { nm } });
function readStandings(j, l, form = {}) {
  const L = LEAGUES[l], en = j?.children?.length === 1 ? j.children[0].standings?.entries : j?.standings?.entries;
  if (!L?.[2] || !en?.length) return null;
  const val = (x, k) => Math.round(+x.stats?.find((s) => s.name === k)?.value || 0);
  const rows = en.map((x) => {
    const n = nameFrom(x.team?.displayName);
    return [val(x, "rank"), [n, val(x, "gamesPlayed"), val(x, "wins"), val(x, "ties"), val(x, "losses"), val(x, "pointDifferential"), val(x, "points"), form[n] || ""]];
  }).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  return { id: L[2], n: L[0], rows };
}

// ../collector/collect.mjs
var HOUR = 36e5;
var DAY = 864e5;
var text = (s) => String(s ?? "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim();
var slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
var rest = (ms) => new Promise((ok) => setTimeout(ok, ms));
var get = async (url, o = {}) => {
  for (let n = 0; ; n++) try {
    return await once(url, o);
  } catch (e) {
    if (n > 2 || /^4(?!08|29)\d\d /.test(e.message)) throw e;
    await rest([3e3, 1e4, 25e3][n]);
  }
};
var once = async (url, o = {}) => {
  const r = await fetch(url, { ...o, headers: { "user-agent": "Mozilla/5.0 (compatible; sport-list/1.0)", ...o.headers }, signal: AbortSignal.timeout(9e4) });
  if (!r.ok) throw new Error(`${r.status} from ${new URL(url).host}`);
  return r;
};
var CHANNEL = {
  "SkySpMainEvHD": "Sky Sports Main Event",
  "SkySp PL HD": "Sky Sports Premier League",
  "SkySp F'ball HD": "Sky Sports Football",
  "SkySpCricket HD": "Sky Sports Cricket",
  "SkySp Golf HD": "Sky Sports Golf",
  "SkySp Tennis HD": "Sky Sports Tennis",
  "SkySp DartsHD": "Sky Sports Darts",
  "SkySp NFL HD": "Sky Sports NFL",
  "SkySp Racing HD": "Sky Sports Racing",
  "SkySp Mix HD": "Sky Sports Mix",
  "SkySp+ HD": "Sky Sports+",
  "SkySp F1 HD": "Sky Sports F1",
  "SkySp ActionHD": "Sky Sports Action",
  "SkySpActionHD": "Sky Sports Action",
  "SkySpBoxOffHD": "Sky Sports Box Office",
  "TNTSports1 HD": "TNT Sports 1",
  "TNTSports2 HD": "TNT Sports 2",
  "TNTSports3 HD": "TNT Sports 3",
  "TNTSports4 HD": "TNT Sports 4",
  "TNTSBoxOffHD": "TNT Sports Box Office",
  "Premier 1 HD": "Premier Sports 1",
  "Premier 2 HD": "Premier Sports 2",
  "Racing TV HD": "Racing TV",
  "BBC One Lon HD": "BBC One",
  "BBC Two HD": "BBC Two",
  "BBC Three HD": "BBC Three",
  "BBC Four HD": "BBC Four",
  "BBCScotlandHD": "BBC Scotland",
  "BBC ALBA HD": "BBC Alba",
  "BBC RB 1 HD": "BBC Red Button",
  "ITV1 HD": "ITV1",
  "ITV2 HD": "ITV2",
  "ITV3 HD": "ITV3",
  "ITV4 HD": "ITV4",
  "Channel 4 HD": "Channel 4",
  "5 HD": "5",
  "5ACTION": "5Action",
  "5STAR": "5Star",
  "S4C HD": "S4C"
};
var FREE = /^(BBC|ITV|Channel 4|5|S4C)/;
var tidyChannel = (n) => {
  const k = Object.keys(CHANNEL).find((k2) => k2 === n);
  if (k) return CHANNEL[k];
  const m = /^SkySp ?(.+?) ?(HD)?$/.exec(n);
  if (m && !/News|Box|Mix$/.test(m[1])) return "Sky Sports " + m[1];
  return "";
};
var CATS = { Football: "football", Cricket: "cricket", Darts: "darts", "Horse Racing": "racing", "American Football": "nfl", Rugby: "union", Tennis: "tennis", Golf: "golf", Basketball: "basketball", Snooker: "snooker", Cycling: "cycling", Athletics: "athletics", Boxing: "boxing" };
var WORDS = [
  [/\b(f1|formula (1|one)|grand prix)\b/i, "f1"],
  [/\b(super league|rugby league|challenge cup|nrl|betfred|state of origin)\b/i, "league"],
  [/\b(ufc|mma|bellator|pfl|cage warriors)\b/i, "mma"],
  [/\b(boxing|fight night|knockout)\b/i, "boxing"],
  [/\bsnooker\b/i, "snooker"],
  [/\bpdc|darts\b/i, "darts"],
  [/\b(nhl|eihl|ice hockey)\b/i, "hockey"],
  [/\b(ski|skiing|biathlon|snowboard|bobsleigh|luge|curling|figure skating|speed skating)\b/i, "winter"],
  [/\b(cycling|cyclo-cross|tour de france|giro|vuelta|la vuelta)\b/i, "cycling"],
  [/\b(athletics|diamond league|marathon)\b/i, "athletics"],
  [/\bnba\b/i, "basketball"],
  [/\b(golf|pga|tgl|dp world tour|liv)\b/i, "golf"],
  [/\btennis\b/i, "tennis"],
  [/\b(top 14|urc|gallagher)\b/i, "union"]
];
var CHAT = /press conference|good morning football|fantasy|ref watch|matchday|match day|gameday|gametime|redzone|football night|super sunday$|the premier league|sky sports|soccer saturday|the opening show|greatest|liverpool|final score|the reaction|review|preview|stories|countdown|build-up|the huddle|world of sport|top bins|magazine|weekend winners|unleashed|insiders|sunday \d+pm gm|monday night football$|friday night football$|saturday night football$/i;
var COMP = [[/^PL$|^FNF$|^SNF$|^MNF$|^SUPER SUNDAY$|^EPL$/i, "Premier League", 3], [/^EFL$/i, "EFL", 1], [/^SPFL$/i, "Scottish Premiership", 1], [/^UCL$|champions league/i, "Champions League", 3], [/^UEL$|europa league/i, "Europa League", 2], [/^UECL$|conference league/i, "Conference League", 1], [/fa cup/i, "FA Cup", 3], [/carabao/i, "Carabao Cup", 3], [/world cup|euro 20|nations league/i, "", 3], [/^WSL2?$/i, "Women\u2019s Super League", 1], [/^LA ?LIGA$/i, "La Liga", 1], [/^SERIE A$/i, "Serie A", 1], [/^sgorio$/i, "Cymru Premier", 0], [/bundesliga/i, "Bundesliga", 1], [/ligue 1/i, "Ligue 1", 1], [/\bURC$/i, "United Rugby Championship", 1], [/^TOP 14$/i, "Top 14", 0], [/^NBA$/i, "NBA", 1], [/^NHL$/i, "NHL", 1], [/^NFL/i, "NFL", 2], [/^BBL$/i, "Big Bash League", 0], [/six nations/i, "Six Nations", 3], [/^EIHL$/i, "Elite League Ice Hockey", 0], [/united cup/i, "United Cup", 1]];
var when = (s) => {
  const m = /(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)? ?([+-]\d{4})?/.exec(s), z = m[7] ? +m[7].slice(0, 3) * 60 + +(m[7][0] + m[7].slice(3)) : 0;
  return Date.UTC(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) - z * 6e4;
};
var SHORTS = [[/\bW$/, "Women"], [/^Melbourne S$/, "Melbourne Stars"], [/^Melbourne R$/, "Melbourne Renegades"], [/^Melbourne V\b/, "Melbourne Victory"], [/^Melbourne C\b/, "Melbourne City"], [/^Caerdydd$/, "Cardiff"], [/^Y?G?weilch$/, "Ospreys"], [/^Dreigiau$/, "Dragons"], [/\bU Women$/, "United Women"], [/\bUtd\b/, "United"], [/^Brisbane H$/, "Brisbane Heat"], [/^Hobart\.? ?H$/, "Hobart Hurricanes"], [/^Melbourne\.R$/, "Melbourne Renegades"], [/^Melbourne\.S$/, "Melbourne Stars"], [/^Sydney\.? ?S$/, "Sydney Sixers"], [/^Sydney\.? ?T$/, "Sydney Thunder"], [/^Perth\.? ?S$/, "Perth Scorchers"], [/^Adelaide\.? ?S$/, "Adelaide Strikers"]];
var team = (s) => {
  let n = s.trim().replace(/\.{2,}$/, "");
  if (club(n)) return nameOf(n);
  for (const [a, b] of SHORTS) n = n.replace(a, b);
  return nameOf(n);
};
function event(title, desc, cats, channel) {
  if (!cats.includes("Sports")) return null;
  title = title.replace(/^New:\s*/i, "");
  const itv = /^ITV Racing: Live from/i.test(title), track = /^(Raceday Live|Live Racing)$/i.test(title), freeLive = FREE.test(channel) && /\b(live|coverage as)\b/i.test(desc) && / v /.test(title);
  if (!/^live\b/i.test(title) && !itv && !freeLive) return null;
  if (track || !itv && cats.includes("Horse Racing")) return null;
  let t = title.replace(/^live(\s*:|\s*-|\b)\s*/i, "").trim();
  if (itv) t = title.replace(/^ITV Racing: Live from\s*/i, "");
  if (!itv && CHAT.test(t) && !/ (v|vs|@|at) /i.test(t)) return null;
  if (/^press conference/i.test(t)) return null;
  const all = title + " " + desc;
  let s = itv ? "racing" : cats.map((c2) => CATS[c2]).find(Boolean) || "";
  for (const [re, id] of WORDS) if (re.test(title) || !s && re.test(all)) {
    if (!(s === "football" && id !== "league")) s = id;
    break;
  }
  if (cats.includes("Motorsport") && /\b(f1|formula (1|one)|grand prix)\b/i.test(all)) s = "f1";
  if (!s) return null;
  let c = "", p = 0;
  const cut = /^([^:]{2,40}?):\s*(.+)$/.exec(t) || /^(BBL|NFL|NBA|NHL|WSL2?|URC)\s+(.+)$/.exec(t);
  let rest2 = t;
  if (cut) {
    rest2 = cut[2];
    c = cut[1].trim();
  }
  if (/^NFL on 5$/i.test(c)) c = "NFL";
  const k = COMP.find(([re]) => re.test(c)) || s === "football" && COMP.find(([re, n]) => n && re.test(desc));
  if (k) {
    c = k[1] || c;
    p = k[2];
  }
  if (c === "EFL") {
    const m2 = /(championship|league one|league two|carabao cup|efl trophy)/i.exec(desc);
    if (m2) {
      c = { championship: "Championship", "league one": "League One", "league two": "League Two", "carabao cup": "Carabao Cup", "efl trophy": "EFL Trophy" }[m2[1].toLowerCase()];
      p = { Championship: 2, "Carabao Cup": 3 }[c] || 1;
    }
  }
  if (/\.\.\.$/.test(rest2) && /^@/.test(desc)) rest2 = rest2.replace(/\.+$/, "") + " @ " + desc.slice(1).split(".")[0].trim();
  {
    const d = /^([^-]{3,30}?) - (.+ v .+)$/.exec(rest2) || /^((?:\d\w\w )?(?:Women's )?(?:\d\w\w )?(?:Women's )?(?:T20|ODI|Test)(?: Day \d)?)\s*[-:]?\s*(.+ v .+)$/.exec(rest2);
    if (d) {
      rest2 = d[2];
      const q = COMP.find(([re]) => re.test(d[1]));
      c = q?.[1] || d[1];
      if (q) p = q[2];
    }
  }
  const vs = /^(.+?)\s+vs?\.?\s+(.+)$/.exec(rest2) || /^(.+?)\s+V\s+(.+)$/.exec(rest2), away = !vs && /^(.+?)\s+(?:@|at)\s+(.+)$/.exec(rest2), flip = !!away, m = vs || away, e = { s, c };
  if (m && !itv) {
    const [h, a] = [team(m[1]), team(m[2].replace(/\s*\(.*\)$/, ""))];
    e.h = h;
    e.a = a;
    e.n = flip ? `${h} at ${a}` : `${h} v ${a}`;
  } else e.n = itv ? `Racing: ${rest2}` : c && rest2 !== t ? `${c}: ${rest2}` : rest2;
  if (itv) {
    p = 2;
    e.c = "ITV Racing";
    const b = /Today's feature race is ([^.]+)/i.exec(desc);
    if (b) e.f = b[1].slice(0, 80);
  }
  if (s === "darts") p = /world darts/i.test(all) ? 3 : 2;
  if (s === "f1") p = /race|grand prix sunday/i.test(t) ? 3 : 2;
  if (s === "boxing" || s === "mma") p = 2;
  if (s === "golf") p = /masters|open championship|the open|ryder|us pga|us open/i.test(all) ? 3 : 1;
  if (s === "tennis") p = /wimbledon|australian open|french open|roland|us open|atp finals/i.test(all) ? 3 : /gbr|great britain/i.test(all) ? 2 : 1;
  if (s === "cricket") p = /england|\beng\b/i.test(all) ? 3 : /test|ashes|t20 world|odi/i.test(all) ? 1 : 0;
  if (s === "union") p = /six nations|world cup|champions cup|england|scotland|wales|ireland/i.test(title) ? 3 : 1;
  if (s === "league") p = 1;
  if (s === "snooker") p = /world|masters|uk champ/i.test(all) ? 2 : 1;
  if (s === "nfl") {
    p = 2;
    e.c ||= "NFL";
  }
  if (/super bowl/i.test(all)) p = 3;
  if (s === "darts") {
    const r = /(quarter-finals?|semi-finals?|final\b|fourth round|third round|second round|first round|last 16)/i.exec(desc);
    if (r && /world darts/i.test(t)) {
      const w = r[1].toLowerCase();
      e.n = `World Darts ${/^quarter/.test(w) ? "Quarter-Finals" : /^semi/.test(w) ? "Semi-Finals" : w.replace(/\b[a-z]/g, (x) => x.toUpperCase())}`;
    }
    e.c = /world darts/i.test(all) ? "World Championship" : e.c;
  }
  if (s === "football" && !k) p = 0;
  if (/women|\bW$| W v /i.test(e.n)) p = Math.min(p, 1);
  e.p = p;
  if (!e.c) delete e.c;
  e.d = desc.slice(0, 260);
  return e;
}
function readGuide(xml, now) {
  const names = {};
  for (const m of xml.matchAll(/<channel id="([^"]+)">\s*<display-name[^>]*>([^<]+)/g)) {
    const n = tidyChannel(text(m[2]));
    if (n) names[m[1]] = n;
  }
  const got = [];
  for (const x of xml.split("<programme ").slice(1)) {
    const ch = names[/channel="([^"]+)/.exec(x)?.[1]];
    if (!ch || !x.includes(">Sports<")) continue;
    const at = when(/start="([^"]+)/.exec(x)[1]), end = when(/stop="([^"]+)/.exec(x)[1]);
    if (end < now - 3 * DAY) continue;
    const e = event(text(/<title[^>]*>([^<]*)/.exec(x)?.[1]), text(/<desc[^>]*>([^<]*)/.exec(x)?.[1]), [...x.matchAll(/<category[^>]*>([^<]+)/g)].map((c) => text(c[1])), ch);
    if (e) got.push({ ...e, at, end, ch: [ch] });
  }
  return join(got);
}
var RANK = [/Premier League$|Football$|Cricket$|Golf$|Tennis$|Darts$|NFL$|F1$/, /^(BBC|ITV|Channel 4|5)/, /Main Event/, /^TNT|^Premier/, /./];
var rank = (c) => FREE.test(c) && c !== "BBC Red Button" ? 0 : 1 + RANK.findIndex((r) => r.test(c));
function join(list) {
  const by = {}, out = [];
  for (const e of list.sort((a, b) => a.at - b.at)) {
    const k = e.s + "|" + (e.h ? [e.h, e.a].join("|") : e.n).toLowerCase(), l = by[k] ||= [], hit = l.find((x) => e.at <= x.end + 10 * 6e4);
    if (hit) {
      hit.end = Math.max(hit.end, e.end);
      hit.p = Math.max(hit.p, e.p);
      for (const c of e.ch) if (!hit.ch.includes(c)) hit.ch.push(c);
    } else {
      const x = { ...e, ch: [...e.ch] };
      l.push(x);
      out.push(x);
    }
  }
  for (const e of out) {
    e.ch.sort((a, b) => rank(a) - rank(b));
    if (e.ch.some((c) => c === "Sky Sports Main Event") && e.p < 3) e.p += e.p > 0 || e.s !== "football" ? 1 : 0;
    e.id = slug(`${e.s}-${new Date(e.at).toISOString().slice(0, 10)}-${e.h ? e.h + "-" + e.a : e.n + "-" + new Date(e.at).toISOString().slice(11, 13)}`);
  }
  return out;
}
var FD = "https://api.football-data.org/v4";
var LEAGUE = { PL: ["Premier League", 3], CL: ["Champions League", 3], ELC: ["Championship", 1], PD: ["La Liga", 1], SA: ["Serie A", 1], BL1: ["Bundesliga", 1], FL1: ["Ligue 1", 1], WC: ["World Cup", 3], EC: ["European Championship", 3] };
var fdTeam = (t) => nameOf(t.name) !== t.name ? nameOf(t.name) : nameOf(t.shortName || t.name);
var readMatch = (m) => {
  const l = LEAGUE[m.competition?.code];
  if (!l || !m.homeTeam?.name || !m.awayTeam?.name) return null;
  const ft = m.score?.fullTime, st = { FINISHED: "ft", AWARDED: "ft", IN_PLAY: "live", PAUSED: "live", POSTPONED: "off", CANCELLED: "off", SUSPENDED: "off" }[m.status] || "", h = fdTeam(m.homeTeam), a = fdTeam(m.awayTeam);
  return { id: "fd" + m.id, s: "football", c: l[0], p: l[1], h, a, n: `${h} v ${a}`, at: Date.parse(m.utcDate), end: Date.parse(m.utcDate) + 115 * 6e4, ch: [], k: 1, ...st ? { st } : {}, ...st === "ft" && ft?.home != null ? { sc: [ft.home, ft.away] } : {}, ...m.venue ? { v: m.venue } : {} };
};
function formOf(matches) {
  const f = {};
  for (const m of [...matches].filter((m2) => m2.st === "ft" && m2.sc).sort((a, b) => a.at - b.at)) {
    const [x, y] = m.sc;
    (f[m.h] ||= []).push(x > y ? "W" : x < y ? "L" : "D");
    (f[m.a] ||= []).push(y > x ? "W" : y < x ? "L" : "D");
  }
  return Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.slice(-5).join("")]));
}
var readTable = (j, id, form) => {
  const t = j.standings?.find((s) => s.type === "TOTAL");
  return t && { id, n: LEAGUE[id][0], rows: t.table.map((r) => {
    const n = fdTeam(r.team);
    return [n, r.playedGames, r.won, r.draw, r.lost, r.goalDifference, r.points, form[n] || ""];
  }) };
};
function tableFrom(matches, id, form) {
  const t = {}, row = (n) => t[n] ||= { p: 0, w: 0, d: 0, l: 0, f: 0, a: 0 };
  for (const m of matches) {
    const h = row(m.h), a = row(m.a);
    if (m.st !== "ft" || !m.sc) continue;
    const [x, y] = m.sc;
    h.p++;
    a.p++;
    h.f += x;
    h.a += y;
    a.f += y;
    a.a += x;
    if (x > y) {
      h.w++;
      a.l++;
    } else if (x < y) {
      a.w++;
      h.l++;
    } else {
      h.d++;
      a.d++;
    }
  }
  const pts = (r) => r.w * 3 + r.d, rows = Object.entries(t).sort(([m, x], [n, y]) => pts(y) - pts(x) || y.f - y.a - (x.f - x.a) || y.f - x.f || m.localeCompare(n));
  return rows.length && rows.some(([, r]) => r.p) ? { id, n: LEAGUE[id][0], rows: rows.map(([n, r]) => [n, r.p, r.w, r.d, r.l, r.f - r.a, pts(r), form[n] || ""]) } : null;
}
var crestsIn = (ms, to) => {
  for (const m of ms || []) for (const t of [m.homeTeam, m.awayTeam]) if (t?.name && /^https:\/\/crests\.football-data\.org\/[\w-]+\.(png|svg)$/.test(t.crest || "")) to[fdTeam(t)] = t.crest;
};
async function football(key, now) {
  const crests = {};
  const ask = (p) => get(FD + p, { headers: { "X-Auth-Token": key } }).then((r) => r.json()), day = (n) => new Date(now + n * DAY).toISOString().slice(0, 10), list = [], tables = [], bad = [], tried = async (n, f) => {
    try {
      return await f();
    } catch (e) {
      bad.push(`${n}: ${e.message}`);
      return null;
    }
  };
  for (const [a, b] of [[-4, 5], [5, 15]]) for (const m of (await tried("matches", () => ask(`/matches?dateFrom=${day(a)}&dateTo=${day(b)}`)))?.matches || []) {
    crestsIn([m], crests);
    const e = readMatch(m);
    if (e && !list.some((x) => x.id === e.id)) list.push(e);
  }
  for (const id of ["PL", "ELC", "CL"]) {
    const season = await tried(id, () => ask(`/competitions/${id}/matches`));
    crestsIn(season?.matches, crests);
    const all = (season?.matches || []).filter((m) => !m.stage || /^(REGULAR_SEASON|LEAGUE_STAGE)$/.test(m.stage)).map((m) => readMatch({ ...m, competition: { code: id } })).filter(Boolean), f = formOf(all), t = await tried(id + " table", () => ask(`/competitions/${id}/standings`));
    const full = (y) => y?.rows.length > 4 && y, x = full(t && readTable(t, id, f)) || full(tableFrom(all, id, f));
    if (x) tables.push(x);
  }
  return { list, tables, bad, crests };
}
var BOTH = ["Premier League", "Championship", "Champions League"];
var ALSO = { "Scottish Premiership": "sco.1", "Europa League": "uefa.europa", "Conference League": "uefa.europa.conf", "Copa del Rey": "esp.copa_del_rey", "A-League": "aus.1", "World Cup": "fifa.world", "European Championship": "uefa.euro" };
async function espn(E, guide, now, get_ = get) {
  const bad = [], want = Object.keys(LEAGUES), json = async (u) => (await get_(u)).json();
  for (const [c, l] of Object.entries(ALSO)) if (guide.some((g) => g.s === "football" && (g.c === c || c === "A-League" && /A-League/i.test(g.d || "")) && !/women/i.test(g.n))) want.push(l);
  for (const l of Object.keys(E)) if (!want.includes(l)) delete E[l];
  const one = async (l) => {
    const old = E[l] || { at: 0, games: [], past: {} }, on = old.games.some((e) => e.st !== "off" && now > e.at && now < e.at + 5 * HOUR), first = !old.at || old.v !== 2;
    if (!first && !on && now - old.at < 3 * HOUR && !process.env.FRESH) return;
    try {
      const L = LEAGUES[l], back = first && L?.[2] ? 80 : 4, months = /* @__PURE__ */ new Set();
      for (let d = -back; d <= 16; d += 2) months.add(monthOf(now + d * DAY));
      const games = (await Promise.all([...months].map((m) => json(board(l, m))))).flatMap((j) => j.events || []).map((e) => readGame(e, l)).filter(Boolean), past = first ? {} : old.past || {};
      for (const e of games) if (e.st === "ft" && e.sc) past[e.id] = [e.at, e.h, e.a, ...e.sc];
      for (const k of Object.keys(past)) if (past[k][0] < now - 90 * DAY) delete past[k];
      const table = L?.[2] ? readStandings(await json(standings(l)), l, formOf(Object.values(past).map(([at, h, a, x, y]) => ({ st: "ft", at, h, a, sc: [x, y] })))) : null, seen = /* @__PURE__ */ new Set();
      E[l] = { v: 2, at: now, games: games.filter((e) => e.at > now - 5 * DAY && e.at < now + 21 * DAY && !seen.has(e.id) && seen.add(e.id)), past: L?.[2] ? past : {}, table: table?.rows.length > 4 ? table : old.table };
    } catch (e) {
      bad.push(`${l}: ${e.message}`);
    }
  };
  const q = [...want];
  await Promise.all([1, 2, 3, 4].map(async () => {
    while (q.length) await one(q.shift());
  }));
  return bad;
}
var near = (a, b) => a.h === b.h && a.a === b.a && Math.abs(a.at - b.at) < 1.5 * DAY;
var close = (a, b) => Math.abs(a.at - b.at) < 3 * HOUR && same(a.h, b.h) && same(a.a, b.a);
function both(fixtures, games) {
  const has = new Set(games.map((g) => g.c));
  fixtures = fixtures.filter((f) => BOTH.includes(f.c) || !has.has(f.c));
  const left = new Set(games);
  const out = fixtures.map((f) => {
    const g = games.find((g2) => near(f, g2)) || games.find((g2) => g2.c === f.c && close(f, g2));
    if (!g) return f;
    left.delete(g);
    return { ...f, x: g.x, ...pick(g), ...!f.v && g.v ? { v: g.v } : {}, ...g.st === "ft" || g.st === "off" ? { st: g.st, ...g.sc ? { sc: g.sc } : {} } : {} };
  });
  return [...out, ...[...left].filter((g) => !BOTH.includes(g.c) || !fixtures.some((f) => f.c === g.c && f.h === g.h && f.a === g.a))];
}
var same = (a, b) => {
  if (a === b) return true;
  const w = (s) => s.toLowerCase().replace(/[^a-z ]/g, " ").split(" ").filter((x) => x.length > 3);
  const A = w(a), B = w(b);
  return A.some((x) => B.some((y) => x === y || x.length > 4 && y.startsWith(x) || y.length > 4 && x.startsWith(y)));
};
function marry(fixtures, guide) {
  const left = [...guide], out = fixtures.map((f) => {
    const i = left.findIndex((g2) => g2.s === "football" && g2.h && g2.at <= f.at + 15 * 6e4 && g2.end > f.at && (club(g2.h) || club(g2.a) ? (g2.h === f.h || g2.a === f.a) && (same(g2.h, f.h) && same(g2.a, f.a)) : same(g2.h, f.h) && same(g2.a, f.a)) && !/women/i.test(g2.n));
    if (i < 0) return f;
    const [g] = left.splice(i, 1);
    return { ...f, ch: g.ch, p: Math.max(f.p, g.p), d: g.d, tv: g.at };
  });
  return [...out, ...left].filter((e) => e.ch.length || !Object.keys(ALSO).slice(0, 5).includes(e.c)).sort((a, b) => a.at - b.at);
}
var quiet = (e) => e.k && !e.ch.length && !["Premier League", "Champions League", "Championship", "World Cup", "European Championship"].includes(e.c);
var STREAM = [{ day: "2027-01-19", h: "Inter", a: "Liverpool", ch: "Prime Video", c: "Champions League", at: "2027-01-19T20:00:00Z" }];
function streams(list, now) {
  for (const x of STREAM) {
    const at = Date.parse(x.at);
    if (at < now - 3 * DAY || at > now + 25 * DAY) continue;
    const e = list.find((e2) => e2.h === x.h && e2.a === x.a && Math.abs(e2.at - at) < DAY);
    if (e) {
      if (!e.ch.includes(x.ch)) e.ch = [x.ch, ...e.ch];
    } else list.push({ id: slug(`football-${x.day}-${x.h}-${x.a}`), s: "football", c: x.c, p: 3, h: x.h, a: x.a, n: `${x.h} v ${x.a}`, at, end: at + 115 * 6e4, ch: [x.ch], k: 1 });
  }
  return list.sort((a, b) => a.at - b.at);
}
var PATH = { football: "football", f1: "f1", cricket: "cricket", darts: "darts", "rugby-union": "union", "rugby-league": "league", tennis: "tennis", golf: "golf", boxing: "boxing", mma: "mma", racing: "racing", nfl: "nfl", nba: "basketball", snooker: "snooker", cycling: "cycling", athletics: "athletics" };
var readNews = (xml) => xml.split("<item>").slice(1).map((x) => {
  const g = (n) => text(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`).exec(x)?.[1]), l = g("link");
  return { t: g("title"), l, at: Date.parse(g("pubDate")), i: text(/<enclosure[^>]*url="([^"]+)"/.exec(x)?.[1]), s: PATH[/skysports\.com\/([a-z0-9-]+)/.exec(l)?.[1]] || "", live: /\/live-blog\//.test(l) };
}).filter((x) => x.t && x.at && /^https:\/\/www\.skysports\.com\//.test(x.l));
function mixNews(lists, now) {
  const seen = /* @__PURE__ */ new Set();
  return lists.flat().filter((x) => x.s && !x.live && x.at > now - 4 * DAY && !/\/watch\/video\//.test(x.l)).sort((a, b) => b.at - a.at).filter((x) => {
    const k = /\/(\d{6,})\//.exec(x.l)?.[1] || x.l;
    return seen.has(k) || seen.has(x.t) ? false : (seen.add(k), seen.add(x.t));
  }).slice(0, 80).map(({ t, l, at, i, s }) => ({ t, l, at, s, .../^https:\/\//.test(i) ? { i } : {} }));
}
var readVideos = (xml) => xml.split("<entry>").slice(1).map((x) => ({ id: /<yt:videoId>([\w-]{11})</.exec(x)?.[1], t: text(/<title>([\s\S]*?)<\/title>/.exec(x)?.[1]), at: Date.parse(/<published>([^<]+)/.exec(x)?.[1]) })).filter((v) => v.id && v.t && v.at);
var inTitle = (n, t) => {
  const k = club(n), T2 = ` ${t.toLowerCase().replace(/[^\p{L}\p{N}&' ]/gu, " ").replace(/\s+/g, " ")} `;
  return [n, ...k?.also || []].filter((x) => x.length > 2).some((x) => T2.includes(` ${x.toLowerCase()} `));
};
function highlight(e, videos) {
  if (!e.h) return "";
  return videos.filter((v) => v.at > e.at + 60 * 6e4 && v.at < e.at + 4 * DAY && (v.by ? v.by === e.h && inTitle(e.a, v.t) || v.by === e.a && inTitle(e.h, v.t) : inTitle(e.h, v.t) && inTitle(e.a, v.t)) && (/highlight/i.test(v.t) || !v.by && /\b\d{1,2}\s?[-–]\s?\d{1,2}\b/.test(v.t)) && !/women|ladies|academy|u21|u18|u23|press|preview|reaction|classic|every angle|tunnel/i.test(v.t)).sort((a, b) => /highlight/i.test(b.t) - /highlight/i.test(a.t) || a.at - b.at)[0]?.id || "";
}
function assemble({ guide, fixtures, news, videos, tables, crests = {}, now }) {
  const ev = streams(marry(fixtures, guide), now).filter((e) => e.end > now - 3 * DAY && e.at < now + 21 * DAY).map((e) => {
    const hl = e.hl || (now > e.end - 30 * 6e4 ? highlight(e, videos) : "");
    return { ...e, ...hl ? { hl } : {} };
  });
  return { at: now, events: ev.filter((e) => !quiet(e)), tables: tables.filter((t) => FIRST.includes(t.id)), news, crests, more: { events: ev.filter(quiet), tables: tables.filter((t) => !FIRST.includes(t.id)) } };
}
var FIRST = ["PL", "CL", "ELC"];
function due(events, now) {
  const w = events.filter((e) => e.s === "football" && e.h && e.k && !e.hl && e.st !== "off" && (e.ch.length || e.p > 1 || ["Championship", "League One", "League Two"].includes(e.c)) && e.at < now + 3 * DAY).map((e) => [e.at + 105 * 6e4, e.at + 115 * 6e4 + (e.p > 1 || e.ch.length ? 4 : 2.5) * HOUR]).filter((x) => x[1] > now).sort((a, b) => a[0] - b[0]), out = [];
  for (const [a, b] of w) {
    const l = out.at(-1);
    if (l && a <= l[1]) l[1] = Math.max(l[1], b);
    else out.push([a, b]);
  }
  return { busy: out };
}
var HANDLES = ["SkySportsPremierLeague", "SkySportsFootball", "tntsportsfootball", "premierleague", "SkySportsRetro"].slice(0, 4);
var CLUBTV = { Grimsby: "UCKrQFqGTgk68Cwaa8y350Sw", Tranmere: "UCNMoCVGAOprD7EIJlffOUPg", Salford: "UCwBzE2sevTVgJMM35dlBwRQ", Chesterfield: "UC6hnRkCdElagLJlOqlgukPA", Barnet: "UCFJecvbDoJHQ-LSRYfI_52g", Walsall: "UC18ZxZ80qKecD0bpimpyGcA", Fleetwood: "@FTFCOfficial", "Port Vale": "UCmy6WUZcvvJFRDQ6cPvSu3A", Gillingham: "UCVzjJLBJPlt3UJBjvTGCeaw", Newport: "UC-jf5fAz5wu5T8W-I6Hl0bA", Crewe: "UCVJZAAd_SeqpV5QAaj2m7tQ", "Accrington Stanley": "@stanleyofficial", York: "@yorkcityfcofficial", "Exeter City": "UCcGc3MFnRh4EI1Mv3CFX3Xg", Cheltenham: "@ctfcofficial", Rochdale: "UCAd1ZFdx7Rs4Mi3Suvyt2Sw", Oldham: "UCOvOgSUASukdu4DsGyA9WYg", Shrewsbury: "UCuw4eS-62hDecs_cMO9vKGg", Colchester: "coluofficial", Northampton: "UC3Gsny6v5RKGCN3VFbH5mGw", Swindon: "UC0AktHYTM_3ck3ND-ecdTcg", "Bristol Rovers": "UC7dLKUWi0j2nvokTme6U4TQ", Crawley: "UCrwlqnvsA3klqlHZwcDzQDg", Rotherham: "officialRUFC" };
var askClubs = (games, videos, now) => [...new Set(games.filter((e) => e.s === "football" && e.h && e.st !== "off" && now > e.end - 15 * 6e4 && now < e.end + 3 * DAY && (CLUBTV[e.h] || CLUBTV[e.a]) && !highlight(e, videos)).flatMap((e) => [e.h, e.a]))].filter((n) => CLUBTV[n]);
async function main() {
  const now = Date.now(), dir = process.argv[2] || "out", said = [], old = (n) => {
    try {
      return JSON.parse(fs.readFileSync(`${dir}/${n}`, "utf8"));
    } catch (e) {
      return null;
    }
  }, S = old("state.json") || {}, was = old("sport.json") || {};
  const tried = async (n, f, d) => {
    try {
      const r = await f();
      said.push(`${n}: ok`);
      return r;
    } catch (e) {
      said.push(`${n}: ${e.message}`);
      return d;
    }
  };
  if (!S.guide || now - (S.guideAt || 0) > 5 * HOUR || process.env.FRESH) {
    const g = await tried("guide", async () => {
      const l = readGuide(await (await get(process.env.GUIDE || "https://raw.githubusercontent.com/Permanently/sky-epg-xmltv/main/guides/london_hd.xml")).text(), now);
      if (l.length < 20) throw new Error(`only ${l.length} events`);
      return l;
    }, null);
    if (g) {
      const ids = new Set(g.map((e) => e.id)), from = Math.min(...g.map((e) => e.at));
      S.guide = [...(S.guide || []).filter((e) => !ids.has(e.id) && e.at < from && e.end > now - 3 * DAY), ...g];
      S.guideAt = now;
    }
  }
  const key = process.env.FOOTBALL_DATA_KEY, fb = key ? await tried("football", () => football(key, now), null) : null;
  if (!key) said.push("football: no key yet");
  if (fb?.bad.length) said.push("football trouble: " + fb.bad.join(", "));
  if (fb?.list.length) S.fixtures = fb.list;
  if (fb) S.crests = { ...S.crests, ...fb.crests };
  if (fb?.tables.length) {
    const t = Object.fromEntries((S.tables || []).map((x) => [x.id, x]));
    fb.tables.forEach((x) => t[x.id] = x);
    S.tables = ["PL", "CL", "ELC"].map((i) => t[i]).filter(Boolean);
  }
  S.espn ||= {};
  const lost = await tried("espn", () => espn(S.espn, S.guide || [], now), []);
  if (lost?.length) said.push("espn trouble: " + lost.join(", "));
  const games = Object.values(S.espn).flatMap((l) => l.games), order = Object.values(LEAGUES).map((l) => l[2]).filter(Boolean), tb = Object.fromEntries([...Object.values(S.espn).map((l) => l.table).filter(Boolean), ...S.tables || []].map((x) => [x.id, x])), tables = ["PL", "CL", "ELC", "EL1", "EL2", "PD", "SA", "BL1", "FL1"].map((i) => tb[i]).filter(Boolean);
  const feeds = [];
  for (const n of [12040, 11095]) feeds.push(await tried("news " + n, async () => readNews(await (await get(`https://www.skysports.com/rss/${n}`)).text()), []));
  const news = mixNews([...feeds, S.news || []], now);
  if (news.length) S.news = news;
  if (S.v !== 2) {
    S.v = 2;
    S.yt = {};
    S.videos = [];
  }
  S.yt ||= {};
  const vids = new Map((S.videos || []).map((v) => [v.id, v]));
  for (const h of HANDLES) await tried("videos " + h, async () => {
    if (!S.yt[h]) {
      const page = await (await get(`https://www.youtube.com/@${h}`, { headers: { cookie: "SOCS=CAI", "accept-language": "en-GB" } })).text();
      S.yt[h] = (/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/.exec(page) || /"externalId":"(UC[\w-]{22})"/.exec(page))?.[1];
    }
    if (!S.yt[h]) throw new Error("no channel id");
    const seen = [], lists = [`channel_id=${S.yt[h]}`, `playlist_id=UULF${S.yt[h].slice(2)}`];
    for (const q of lists) try {
      seen.push(...readVideos(await (await get(`https://www.youtube.com/feeds/videos.xml?${q}`)).text()));
    } catch (e) {
      if (!seen.length && q === lists[1]) throw e;
      said.push(`  ${h} ${q.slice(0, 12)}: ${e.message}`);
    }
    if (!seen.length) throw new Error("nothing came");
    for (const v of seen) vids.set(v.id, v);
    said.push(`  ${seen.length} videos, latest ${seen[0]?.t}`);
  });
  const all = both(S.fixtures || [], games), ask = askClubs(all, [...vids.values()], now), no = [];
  let got = 0;
  await Promise.all([0, 1, 2, 3].map(async (k) => {
    for (const n of ask.filter((_, i) => i % 4 === k)) try {
      const c = CLUBTV[n];
      if (/^UC[\w-]{22}$/.test(c)) S.yt[n] = c;
      else if (!S.yt[n]) {
        const page = await (await get(`https://www.youtube.com/${c}`, { headers: { cookie: "SOCS=CAI", "accept-language": "en-GB" } })).text();
        S.yt[n] = (/<link rel="canonical" href="https:\/\/www\.youtube\.com\/channel\/(UC[\w-]{22})"/.exec(page) || /"externalId":"(UC[\w-]{22})"/.exec(page))?.[1];
      }
      if (!S.yt[n]) throw new Error("no channel id");
      for (const v of readVideos(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${S.yt[n]}`)).text())) if (v.at > now - 6 * DAY && !vids.has(v.id)) {
        vids.set(v.id, { ...v, by: n });
        got++;
      }
    } catch (e) {
      no.push(`${n} (${e.message})`);
    }
  }));
  if (ask.length) said.push(`clubs' own videos: asked ${ask.length}, ${got} new${no.length ? ", trouble: " + no.join(", ") : ""}`);
  S.videos = [...vids.values()].filter((v) => v.at > now - 6 * DAY);
  const done = assemble({ guide: S.guide || [], fixtures: all, news: S.news || [], videos: S.videos, tables, crests: S.crests || {}, now });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/state.json`, JSON.stringify(S));
  fs.writeFileSync(`${dir}/due.json`, JSON.stringify(due([...done.events, ...done.more.events], now)));
  if (done.events.length || !was.events) fs.writeFileSync(`${dir}/sport.json`, JSON.stringify(done));
  console.log(said.join("\n"));
  console.log(`${done.events.length} events, ${done.events.filter((e) => e.hl).length} with highlights, ${done.news.length} headlines, ${done.tables.length}+${done.more.tables.length} tables, ${done.more.events.length} quiet games, ${S.videos.length} videos`);
}
if (process.argv[1] && /collect[\w.-]*\.mjs$/.test(process.argv[1])) await main();
export {
  STREAM,
  askClubs,
  assemble,
  both,
  due,
  espn,
  event,
  formOf,
  highlight,
  join,
  marry,
  mixNews,
  readGuide,
  readMatch,
  readNews,
  readTable,
  readVideos,
  streams,
  tableFrom
};
