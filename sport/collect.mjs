// ../collector/collect.mjs
import fs from "fs";

// src/sport/clubs.js
var RAW = `
Arsenal|ARS|c5101f|ffffff|c5101f|arsenal fc
Aston Villa|AVL|6b1338|a5d3f2|6b1338|a. villa,villa,aston villa fc,a villa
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
Hibernian|HIB|0a6b3a|ffffff|0a6b3a|hibs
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
Napoli|NAP|1b86c8|ffffff|1b6aa0|ssc napoli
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
var BY = /* @__PURE__ */ new Map();
for (const x of CLUBS) for (const n of [x.n, ...x.also]) if (!BY.has(plain(n))) BY.set(plain(n), x);
var club = (s) => BY.get(plain(s)) || null;
var nameOf = (s) => club(s)?.n || String(s || "").trim();
var KIT = `stripes|Newcastle:15171c,f4f5f8|Sunderland:d01526,f4f5f8|Brighton:0b57b8,f4f5f8|Brentford:d01526,f4f5f8|Southampton:d01526,f4f5f8|Sheff United:d01526,f4f5f8|Sheff Wed:1b56a5,f4f5f8|West Brom:122f67,f4f5f8|Stoke:d01526,f4f5f8|Lincoln:d01526,f4f5f8|Crystal Palace:1b458f,c4122e|Bournemouth:c8102e,15171c|Hull City:f18a01,15171c|Inter:0b4ea2,15171c|AC Milan:b8121d,15171c|Juventus:15171c,f4f5f8|Atletico Madrid:c8102e,f4f5f8|Barcelona:0f3d8c,9a1538|Atalanta:1b4fa0,15171c|Argentina:6cabdd,f4f5f8|Accrington Stanley:c8102e,f4f5f8
hoops|QPR:1d5ba4,f4f5f8|Celtic:0a7a3d,f4f5f8|Sporting:0a7a3d,f4f5f8|Harlequins:7a1f5a,5b8fb0|Leicester Tigers:0a5a34,c8102e
halves|Blackburn:0f59a8,f4f5f8|Monaco:c8102e,f4f5f8|Watford:f2d400,15171c
chief|Arsenal:d01526,f4f5f8|Aston Villa:6b1238,95c5ea|West Ham:6b1230,95c5ea|Burnley:6c1d45,99d6ea|Wolves:f2a51c,15171c|Leeds:f4f5f8,1d428a|Tottenham:f4f5f8,121f45|Fulham:f4f5f8,15171c|Derby:f4f5f8,15171c|Preston:f4f5f8,0b2a55|Bolton:f4f5f8,0b2a55|Swansea:f4f5f8,15171c|Real Madrid:f4f5f8,2a2f7a|Marseille:f4f5f8,2a9bd6|England:f4f5f8,c8102e|Middlesbrough:c8102e,f4f5f8|Norwich:f2e300,0a8a43|Man City:6cabdd,f4f5f8|Coventry:6cabdd,f4f5f8|Dortmund:f2d400,15171c|Shrewsbury:1b4fa0,f2b632|Oxford:f2c600,0b2a55|Napoli:1b86c8,f4f5f8
pale|Ajax:f4f5f8,d01526|PSG:0b2a55,d01526|Luton:e06c14,f4f5f8|France:12347a,f4f5f8|Italy:1b5fb0,f4f5f8`;
var KITS = new Map(KIT.split("\n").flatMap((l) => {
  const [k, ...x] = l.split("|");
  return x.map((y) => {
    const [n, c] = y.split(":");
    return [n, [k, ...c.split(",").map((v) => "#" + v)]];
  });
}));

// ../collector/collect.mjs
var HOUR = 36e5;
var DAY = 864e5;
var text = (s) => String(s ?? "").replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&").trim();
var slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
var get = async (url, o = {}) => {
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
var COMP = [[/^PL$|^FNF$|^SNF$|^MNF$|^SUPER SUNDAY$|^EPL$/i, "Premier League", 3], [/^EFL$/i, "EFL", 1], [/^SPFL$/i, "Scottish Premiership", 1], [/^UCL$|champions league/i, "Champions League", 3], [/^UEL$|europa league/i, "Europa League", 2], [/^UECL$|conference league/i, "Conference League", 1], [/fa cup/i, "FA Cup", 3], [/carabao/i, "Carabao Cup", 3], [/world cup|euro 20|nations league/i, "", 3], [/^WSL2?$/i, "Women\u2019s Super League", 1], [/^LA ?LIGA$/i, "La Liga", 1], [/^SERIE A$/i, "Serie A", 1], [/^sgorio$/i, "Cymru Premier", 0], [/bundesliga/i, "Bundesliga", 1], [/ligue 1/i, "Ligue 1", 1], [/\bURC$/i, "United Rugby Championship", 1], [/^TOP 14$/i, "Top 14", 0], [/^NBA$/i, "NBA", 1], [/^NHL$/i, "NHL", 1], [/^NFL/i, "NFL", 2], [/^BBL$/i, "Big Bash League", 0], [/six nations/i, "Six Nations", 3], [/^EIHL$/i, "Elite League ice hockey", 0], [/united cup/i, "United Cup", 1]];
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
  let rest = t;
  if (cut) {
    rest = cut[2];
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
  if (/\.\.\.$/.test(rest) && /^@/.test(desc)) rest = rest.replace(/\.+$/, "") + " @ " + desc.slice(1).split(".")[0].trim();
  {
    const d = /^([^-]{3,30}?) - (.+ v .+)$/.exec(rest) || /^((?:\d\w\w )?(?:Women's )?(?:\d\w\w )?(?:Women's )?(?:T20|ODI|Test)(?: Day \d)?)\s*[-:]?\s*(.+ v .+)$/.exec(rest);
    if (d) {
      rest = d[2];
      const q = COMP.find(([re]) => re.test(d[1]));
      c = q?.[1] || d[1];
      if (q) p = q[2];
    }
  }
  const vs = /^(.+?)\s+vs?\.?\s+(.+)$/.exec(rest) || /^(.+?)\s+V\s+(.+)$/.exec(rest), away = !vs && /^(.+?)\s+(?:@|at)\s+(.+)$/.exec(rest), flip = !!away, m = vs || away, e = { s, c };
  if (m && !itv) {
    const [h, a] = [team(m[1]), team(m[2].replace(/\s*\(.*\)$/, ""))];
    e.h = h;
    e.a = a;
    e.n = flip ? `${h} at ${a}` : `${h} v ${a}`;
  } else e.n = itv ? `Racing: ${rest}` : c && rest !== t ? `${c}: ${rest}` : rest;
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
      e.n = `World Darts ${/^quarter/.test(w) ? "quarter-finals" : /^semi/.test(w) ? "semi-finals" : w === "last 16" ? "last 16" : w}`;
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
  for (const [a, b] of [[-4, 5], [6, 15]]) for (const m of (await tried("matches", () => ask(`/matches?dateFrom=${day(a)}&dateTo=${day(b)}`)))?.matches || []) {
    crestsIn([m], crests);
    const e = readMatch(m);
    if (e) list.push(e);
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
  return [...out, ...left].filter((e) => !(e.k && !e.ch.length && !["Premier League", "Champions League", "Championship", "World Cup", "European Championship"].includes(e.c))).sort((a, b) => a.at - b.at);
}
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
  const k = club(n), T = ` ${t.toLowerCase().replace(/[^\p{L}\p{N}&' ]/gu, " ").replace(/\s+/g, " ")} `;
  return [n, ...k?.also || []].filter((x) => x.length > 2).some((x) => T.includes(` ${x.toLowerCase()} `));
};
function highlight(e, videos) {
  if (!e.h) return "";
  return videos.filter((v) => v.at > e.at + 60 * 6e4 && v.at < e.at + 4 * DAY && inTitle(e.h, v.t) && inTitle(e.a, v.t) && (/highlight/i.test(v.t) || /\b\d{1,2}\s?[-–]\s?\d{1,2}\b/.test(v.t)) && !/women|u21|u18|press|preview|reaction|classic|every angle|tunnel/i.test(v.t)).sort((a, b) => /highlight/i.test(b.t) - /highlight/i.test(a.t) || a.at - b.at)[0]?.id || "";
}
function assemble({ guide, fixtures, news, videos, tables, crests = {}, now }) {
  const ev = streams(marry(fixtures, guide), now).filter((e) => e.end > now - 3 * DAY && e.at < now + 21 * DAY).map((e) => {
    const hl = e.hl || (now > e.end - 30 * 6e4 ? highlight(e, videos) : "");
    return { ...e, ...hl ? { hl } : {} };
  });
  return { at: now, events: ev, tables, news, crests };
}
var HANDLES = ["SkySportsPremierLeague", "SkySportsFootball", "tntsportsfootball", "premierleague", "SkySportsRetro"].slice(0, 4);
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
    const seen = readVideos(await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${S.yt[h]}`)).text());
    for (const v of seen) vids.set(v.id, v);
    said.push(`  ${S.yt[h]} ${seen[0]?.t}`);
  });
  S.videos = [...vids.values()].filter((v) => v.at > now - 6 * DAY);
  const done = assemble({ guide: S.guide || [], fixtures: S.fixtures || [], news: S.news || [], videos: S.videos, tables: S.tables || [], crests: S.crests || {}, now });
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/state.json`, JSON.stringify(S));
  if (done.events.length || !was.events) fs.writeFileSync(`${dir}/sport.json`, JSON.stringify(done));
  console.log(said.join("\n"));
  console.log(`${done.events.length} events, ${done.events.filter((e) => e.hl).length} with highlights, ${done.news.length} headlines, ${done.tables.length} tables, ${S.videos.length} videos`);
}
if (process.argv[1] && /collect[\w.-]*\.mjs$/.test(process.argv[1])) await main();
export {
  STREAM,
  assemble,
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
