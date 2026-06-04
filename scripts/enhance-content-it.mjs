#!/usr/bin/env node
/**
 * enhance-content-it.mjs
 * Enriches local-content.json with 5 new fields per city (tailored to Bathtub to Shower conversion):
 * - water_hardness (durezza dell'acqua & impatto su box doccia/soffioni)
 * - housing_stats (patrimonio immobiliare & necessità di sostituzione vasca)
 * - regulatory_info (normativa edilizia & detrazioni 50%-75% barriere)
 * - technical_specs (specifiche tecniche, pendenze scarico & impermeabilizzazione pareti)
 * - seismic_info (zona sismica & ancoraggio vetri box doccia)
 * + additional external_links (ISTAT, Enea, Comuni-Italiani)
 */
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
const __dirname = dirname(fileURLToPath(import.meta.url));

const citiesPath = join(__dirname, '..', 'src', 'data', 'cities-it.ts');
const raw = readFileSync(citiesPath, 'utf-8');
const match = raw.match(/export const cities[^=]*=\s*(\[[\s\S]*\]);?\s*$/m);
if (!match) { console.error('Cannot parse cities-it.ts'); process.exit(1); }
const cities = eval(match[1]);

const contentPath = join(__dirname, '..', 'src', 'data', 'local-content.json');
const content = JSON.parse(readFileSync(contentPath, 'utf-8'));

function hash(s) { return s.split('').reduce((a, c, i) => a + c.charCodeAt(0) * (i + 1), 0); }
function pick(a, s) { return a[Math.abs(s) % a.length]; }

// ════════════════════════════════════════════════
// 1. DUREZZA DELL'ACQUA — dati per regione (°f e mg/L CaCO3) con angolo DOCIA
// ════════════════════════════════════════════════
const WATER_IT = {
  "Lombardia": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'acqua lombarda ha una durezza elevata (25-40°f). Nel box doccia appena installato, questo causa depositi rapidi di calcare sui vetri temperati e ostruzione degli ugelli in silicone della colonna doccia. Si consiglia vivamente di scegliere un <strong>box doccia con trattamento anticalcare permanente</strong> applicato in fabbrica sul cristallo e di pulire regolarmente con tergivetro dopo ogni utilizzo."
  },
  "Veneto": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "La durezza dell'acqua veneta oscilla tra 20-35°f. I depositi calcarei tendono a macchiare le rubinetterie cromate e la superficie del piatto doccia in resina. Per proteggere il rivestimento e la lucentezza dei miscelatori, è opportuno installare un filtro anticalcare a monte o pulire le pareti in cristallo con un panno in microfibra e acido citrico diluito."
  },
  "Piemonte": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "Il Piemonte presenta acque dolci in montagna (10-15°f) e mediamente dure in pianura (25-30°f). Se risiedi in pianura, il calcare rappresenta una minaccia per la colonna doccia e i giunti siliconici. Nei giunti in silicone l'umidità continentale piemontese unita ai residui calcarei favorisce le muffe: esigi un silicone acetico antimuffa professionale classe XS1."
  },
  "Liguria": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "In Liguria la durezza dell'acqua è compresa tra 20-35°f. La salinità marina e l'aria ricca di cloruri lungo la costa possono opacizzare e corrodere i profili metallici del box doccia. Si consiglia di richiedere profili in <strong>alluminio anodizzato brillante</strong> o in acciaio inox AISI 316 per evitare corrosioni dovute alla salsedine."
  },
  "Trentino-Alto Adige": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "Le acque del Trentino-Alto Adige sono generalmente dolci o poco dure (10-25°f). Questo riduce la formazione di calcare sul box doccia. Nei comuni montani, l'attenzione tecnica si concentra sul <strong>rischio di gelo invernale</strong>: lo scarico della doccia e le tubature a parete derivate dalla vecchia vasca devono essere adeguatamente coibentati con guaine in polietilene espanso."
  },
  "Trentino Alto Adige": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "Le acque del Trentino-Alto Adige sono generalmente dolci o poco dure (10-25°f). Questo riduce la formazione di calcare sul box doccia. Nei comuni montani, l'attenzione tecnica si concentra sul <strong>rischio di gelo invernale</strong>: lo scarico della doccia e le tubature a parete derivate dalla vecchia vasca devono essere adeguatamente coibentati con guaine in polietilene espanso."
  },
  "Friuli-Venezia Giulia": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Friuli-Venezia Giulia la durezza varia da 15°f a 30°f. I soffioni doccia di grande diametro possono subire occlusioni calcaree. Si consiglia di optare per ugelli anticalcare in gomma morbida autopulente (basta sfregarli con un dito per rimuovere i sedimenti) ed evitare soffioni in plastica cromata economica."
  },
  "Friuli Venezia Giulia": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Friuli-Venezia Giulia la durezza varia da 15°f a 30°f. I soffioni doccia di grande diametro possono subire occlusioni calcaree. Si consiglia di optare per ugelli anticalcare in gomma morbida autopulente (basta sfregarli con un dito per rimuovere i sedimenti) ed evitare soffioni in plastica cromata economica."
  },
  "Valle d'Aosta": {
    range: "5-15°f",
    mgCaCO3: "50-150",
    desc: "Le acque valdostane sono dolci e prive di calcare significativo (5-15°f). Vetri del box doccia e colonna idraulica rimangono puliti molto più a lungo. Negli chalet e nelle case montane, la posa del piatto doccia richiede una barriera termica sottostante per evitare che il freddo del solaio si trasmetta al piatto doccia, rendendolo gelato al calpestio."
  },
  "Emilia-Romagna": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'Emilia-Romagna presenta acque calcaree (25-40°f). I residui di calcare rendono scivoloso il piatto doccia se non pulito correttamente. Si consiglia di scegliere un piatto doccia in <strong>mineralmarmo con finitura gelcoat antiscivolo grado R11</strong>, che resiste bene alle pulizie frequenti con detergenti acidi anticalcare senza perdere aderenza."
  },
  "Emilia Romagna": {
    range: "25-40°f",
    mgCaCO3: "250-400",
    desc: "L'Emilia-Romagna presenta acque calcaree (25-40°f). I residui di calcare rendono scivoloso il piatto doccia se non pulito correttamente. Si consiglia di scegliere un piatto doccia in <strong>mineralmarmo con finitura gelcoat antiscivolo grado R11</strong>, che resiste bene alle pulizie frequenti con detergenti acidi anticalcare senza perdere aderenza."
  },
  "Toscana": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "L'acqua toscana ha una durezza media di 20-35°f. Le incrostazioni calcaree possono intaccare le guarnizioni magnetiche in plastica del box doccia, irrigidendole e causandone la rottura. Una manutenzione periodica delle guarnizioni e l'uso di vetri trattati anticalcare previene fuoriuscite d'acqua all'esterno della doccia."
  },
  "Lazio": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "Nel Lazio l'acqua è dura (20-35°f) e ricca di sali minerali. Le macchie di calcare sui vetri della doccia sono molto evidenti, soprattutto se si scelgono profili neri o finiture scure. Si consiglia l'installazione di una parete <strong>Walk-in con cristallo temperato da 8mm anticalcare</strong>, più facile da pulire grazie alla minor presenza di telai metallici."
  },
  "Umbria": {
    range: "20-30°f",
    mgCaCO3: "200-300",
    desc: "L'acqua in Umbria ha durezza medio-alta (20-30°f). Il calcare tende a depositarsi sui profili inferiori del box doccia a scorrimento, ostacolando il movimento delle rotelle. Scegliere un box doccia ad <strong>apertura battente o con cuscinetti sganciabili</strong> nella parte inferiore facilita notevolmente la rimozione del calcare accumulato."
  },
  "Marche": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "Nelle Marche la durezza dell'acqua è di circa 20-35°f. Per garantire la tenuta del miscelatore doccia (che sostituisce il vecchio gruppo vasca esterno), si suggerisce l'uso di un <strong>miscelatore ad incasso con cartuccia a dischi ceramici</strong> ad alta resistenza all'usura del calcare e ai colpi d'ariete dell'impianto idraulico."
  },
  "Abruzzo": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Abruzzo la durezza dell'acqua è moderata (15-30°f). I depositi calcarei si gestiscono con una pulizia ordinaria. Nel caso di installazione di doccia con soffione a pioggia, verificare la pressione dell'acqua proveniente dall'acquedotto abruzzese: se inferiore a 1.5 bar, si consiglia una pompa di aumento pressione prima della posa."
  },
  "Campania": {
    range: "20-35°f",
    mgCaCO3: "200-350",
    desc: "In Campania la durezza varia da 20°f a 35°f. L'acqua proveniente da sorgenti vulcaniche o calcaree può trasportare micro-sedimenti che graffiano i miscelatori. Si suggerisce di far montare un filtro a rete d'acciaio inox all'ingresso dell'allaccio doccia per catturare i detriti e proteggere la cartuccia termostatica."
  },
  "Molise": {
    range: "15-25°f",
    mgCaCO3: "150-250",
    desc: "L'acqua molisana ha una durezza moderata (15-25°f). La manutenzione della doccia è semplice. Nei mesi estivi, per far fronte a cali di pressione nei comuni montani della regione, è preferibile una doccetta a mano standard con ugelli regolabili, in grado di garantire un getto confortevole anche con pressione idraulica ridotta."
  },
  "Puglia": {
    range: "25-45°f",
    mgCaCO3: "250-450",
    desc: "La Puglia detiene record di durezza dell'acqua in Italia (25-45°f). Il calcare è aggressivo: ostruisce il soffione e macchia i vetri in pochi giorni. Per la sostituzione vasca con doccia, l'uso di vetri con <strong>trattamento idrofobico anticalcare certificato</strong> ed un sistema di micro-filtrazione dell'acqua sono indispensabili per conservare il bagno pulito ed efficiente."
  },
  "Basilicata": {
    range: "15-25°f",
    mgCaCO3: "150-250",
    desc: "La Basilicata presenta acque mediamente dolci (15-25°f). Il calcare non rappresenta un problema critico. Durante l'adeguamento dello scarico a pavimento della vecchia vasca, l'impresa dovrà comunque verificare che la pendenza del tubo verso la colonna di scarico sia di almeno l'1% per assicurare il corretto deflusso dell'acqua doccia."
  },
  "Calabria": {
    range: "15-30°f",
    mgCaCO3: "150-300",
    desc: "In Calabria la durezza dell'acqua oscilla tra 15-30°f. Il calcare si deposita moderatamente. Il fattore salino e umido costiero calabrese impone l'uso di box doccia con <strong>profili in alluminio di alta qualità</strong> e viti di fissaggio a parete esclusivamente in acciaio inox, scongiurando antiestetiche macchie di ruggine nel tempo."
  },
  "Sicilia": {
    range: "25-45°f",
    mgCaCO3: "250-450",
    desc: "La Sicilia presenta acque dure e calcaree (25-45°f). Le incrostazioni si formano rapidamente su piatti doccia in resina scura ed elettrodomestici. Per la sostituzione, si consiglia vivamente di scegliere piatti doccia in resina chiara (bianco, crema o grigio chiaro) che nascondono i residui calcarei, ed evitare finiture nero matt per la rubinetteria."
  },
  "Sardegna": {
    range: "10-25°f",
    mgCaCO3: "100-250",
    desc: "L'acqua sarda è tendenzialmente dolce (10-25°f) grazie al terreno granitico. Il calcare aggredisce poco i componenti doccia. Per i lavori di sostituzione in Sardegna, l'aspetto logistico è prioritario: assicurarsi che i piatti doccia e i cristalli del box ordinati siano stoccati con cura per evitare rotture durante il trasporto via nave."
  }
};

// ════════════════════════════════════════════════
// 2. PARCO IMMOBILIARE — dati ISTAT per regione con angolo VASCA
// ════════════════════════════════════════════════
const HOUSING_IT = {
  "Lombardia":       { apt: 62, ante1960: 28, y1960_80: 32, y1980_00: 24, post2000: 16 },
  "Veneto":          { apt: 35, ante1960: 22, y1960_80: 35, y1980_00: 28, post2000: 15 },
  "Piemonte":        { apt: 45, ante1960: 32, y1960_80: 30, y1980_00: 22, post2000: 16 },
  "Liguria":         { apt: 72, ante1960: 38, y1960_80: 32, y1980_00: 20, post2000: 10 },
  "Trentino-Alto Adige": { apt: 35, ante1960: 20, y1960_80: 28, y1980_00: 30, post2000: 22 },
  "Trentino Alto Adige": { apt: 35, ante1960: 20, y1960_80: 28, y1980_00: 30, post2000: 22 },
  "Friuli-Venezia Giulia": { apt: 38, ante1960: 25, y1960_80: 32, y1980_00: 27, post2000: 16 },
  "Friuli Venezia Giulia": { apt: 38, ante1960: 25, y1960_80: 32, y1980_00: 27, post2000: 16 },
  "Valle d'Aosta":   { apt: 30, ante1960: 28, y1960_80: 25, y1980_00: 27, post2000: 20 },
  "Emilia-Romagna":  { apt: 40, ante1960: 22, y1960_80: 32, y1980_00: 28, post2000: 18 },
  "Emilia Romagna":  { apt: 40, ante1960: 22, y1960_80: 32, y1980_00: 28, post2000: 18 },
  "Toscana":         { apt: 42, ante1960: 30, y1960_80: 28, y1980_00: 26, post2000: 16 },
  "Lazio":           { apt: 60, ante1960: 25, y1960_80: 35, y1980_00: 25, post2000: 15 },
  "Umbria":          { apt: 32, ante1960: 30, y1960_80: 28, y1980_00: 26, post2000: 16 },
  "Marche":          { apt: 35, ante1960: 25, y1960_80: 30, y1980_00: 28, post2000: 17 },
  "Abruzzo":         { apt: 30, ante1960: 22, y1960_80: 28, y1980_00: 30, post2000: 20 },
  "Campania":        { apt: 58, ante1960: 22, y1960_80: 35, y1980_00: 28, post2000: 15 },
  "Molise":          { apt: 25, ante1960: 28, y1960_80: 30, y1980_00: 28, post2000: 14 },
  "Puglia":          { apt: 42, ante1960: 18, y1960_80: 32, y1980_00: 32, post2000: 18 },
  "Basilicata":      { apt: 28, ante1960: 25, y1960_80: 30, y1980_00: 28, post2000: 17 },
  "Calabria":        { apt: 35, ante1960: 18, y1960_80: 28, y1980_00: 32, post2000: 22 },
  "Sicilia":         { apt: 45, ante1960: 20, y1960_80: 30, y1980_00: 30, post2000: 20 },
  "Sardegna":        { apt: 32, ante1960: 15, y1960_80: 28, y1980_00: 32, post2000: 25 }
};

// ════════════════════════════════════════════════
// 3. ZONE SISMICHE — per sigla provincia (NTC 2018)
// ════════════════════════════════════════════════
const SEISMIC = {
  "AQ": 1, "CS": 1, "CZ": 1, "RC": 1, "VV": 1, "KR": 1, "ME": 1, "CT": 1, "SR": 1, "RG": 1, "EN": 1, "CL": 1,
  "PG": 2, "TR": 2, "RI": 2, "FR": 2, "IS": 2, "CB": 2, "BN": 2, "AV": 2, "SA": 2, "PZ": 2, "MT": 2,
  "TE": 2, "PE": 2, "CH": 2, "AP": 2, "MC": 2, "FM": 2, "AN": 2, "PU": 2,
  "FG": 2, "BT": 2, "BA": 2, "TA": 2, "LE": 2, "BR": 2, "NA": 2, "CE": 2, "TP": 2, "PA": 2, "AG": 2,
  "FI": 2, "AR": 2, "SI": 2, "GR": 2, "LU": 2, "MS": 2,
  "RM": 3, "LT": 3, "VT": 3, "PI": 3, "LI": 3, "PT": 3, "PO": 3,
  "BO": 3, "MO": 3, "RE": 3, "PR": 3, "PC": 3, "FE": 3, "RA": 3, "FC": 3, "RN": 3,
  "VR": 3, "VI": 3, "TV": 3, "PD": 3, "RO": 3, "VE": 3, "BL": 3, "UD": 3, "GO": 3, "PN": 3, "TS": 3,
  "BS": 3, "BG": 3, "MN": 3, "CR": 3, "LO": 3, "LC": 3, "GE": 3, "SP": 3, "SV": 3, "IM": 3, "TN": 3, "BZ": 3,
  "NU": 3, "OR": 3, "SS": 3, "CA": 3,
  "MI": 4, "MB": 4, "VA": 4, "CO": 4, "PV": 4, "SO": 4, "TO": 4, "CN": 4, "AT": 4, "AL": 4, "BI": 4, "VC": 4, "NO": 4, "VB": 4, "AO": 4
};

console.log(`📊 Enhancing ${cities.length} Italian cities with bathtub-specific data...`);
let enhanced = 0;

for (const city of cities) {
  if (!content[city.slug]) continue;
  const s = hash(city.slug);
  const waterData = WATER_IT[city.region] || WATER_IT["Lazio"];
  const housingData = HOUSING_IT[city.region] || HOUSING_IT["Lazio"];
  const seismicZone = SEISMIC[city.deptCode] || 3;

  // ── Water Hardness ──
  content[city.slug].water_hardness = `A <strong>${city.name}</strong> (provincia di ${city.deptName}), la durezza dell'acqua si attesta intorno a <strong>${waterData.range}</strong> (${waterData.mgCaCO3} mg/L di CaCO3). ${waterData.desc}`;

  // ── Housing Stats ──
  const oldHomesPct = housingData.ante1960 + housingData.y1960_80;
  const aptComment = housingData.apt > 50
    ? `Il fatto che il <strong>${housingData.apt}%</strong> degli immobili sia costituito da appartamenti in condominio comporta vincoli operativi precisi a ${city.name}: per la rimozione e lo smaltimento della vasca occorre utilizzare l'ascensore condominiale previo accordo o predisporre sacchi protetti e proteggere i pavimenti delle scale comuni. I lavori devono svolgersi rigorosamente negli orari consentiti dai regolamenti condominiali.`
    : `La prevalenza di case indipendenti o villette a schiera (${100 - housingData.apt}%) rende l'intervento di sostituzione a ${city.name} logisticamente molto semplice, facilitando lo scarico dei materiali, il posizionamento del piatto doccia e lo smaltimento rapido del bordo vasca demolito.`;

  const plumbingComment = housingData.ante1960 > 25
    ? `Dato che il <strong>${housingData.ante1960}%</strong> del costruito risale a prima del 1960, è assai frequente imbattersi in vecchie tubature e scarichi della vasca realizzati in piombo o ghisa. Durante lo smontaggio della vasca, i tecnici consigliano la totale sostituzione del raccordo di scarico con tubi in PVC o multistrato per evitare future ostruzioni o perdite sotto il nuovo piatto doccia.`
    : `L'edilizia locale è prevalentemente recente, riducendo al minimo la probabilità di trovare vecchi scarichi in piombo degradati sotto la vasca rimuovendo solo il bordo.`;

  content[city.slug].housing_stats = `A <strong>${city.name}</strong>, il patrimonio immobiliare si compone per il <strong>${housingData.apt}%</strong> di appartamenti e per il <strong>${100 - housingData.apt}%</strong> di case singole o villette. La datazione degli edifici indica che circa il <strong>${oldHomesPct}%</strong> risale a prima del 1980 (epoca in cui la vasca da bagno era lo standard in quasi ogni casa). Questo evidenzia un'elevata necessità di ammodernamento. ${aptComment} ${plumbingComment}`;

  // ── Regulatory Info ──
  const regs = [
    `A <strong>${city.name}</strong>, la sostituzione della vasca con la doccia è considerata <strong>manutenzione ordinaria</strong> e rientra nelle attività di <strong>edilizia libera</strong> se non comporta modifiche strutturali o all'impianto idrico principale del bagno. In questo caso, non serve presentare la CILA al Comune di ${city.name}. Se l'intervento fa parte di un rifacimento integrale del bagno con spostamento dei sanitari e dei tramezzi, occorrerà invece far presentare una CILA da un tecnico abilitato. Tutti gli allacci idraulici e gli impianti devono essere eseguiti da professionisti iscritti alla Camera di Commercio con rilascio di Dichiarazione di Conformità (DiCo) ai sensi del <strong>DM 37/2008</strong>.`,
    `Per le agevolazioni fiscali a <strong>${city.name}</strong> (${city.deptName}) nel 2026, la trasformazione da vasca a doccia permette di accedere al <strong>Bonus Ristrutturazione 50%</strong> (detrazione IRPEF in 10 anni su spesa massima di 96.000€) in quanto manutenzione straordinaria legata al rinnovo dell'impianto idrico. Qualora l'intervento sia realizzato a favore di anziani o persone con ridotta mobilità e rispetti i requisiti tecnici di accessibilità (piatto doccia a filo pavimento antiscivolo, assenza di gradino, installazione di sedile e maniglioni), si applica il <strong>Bonus Barriere Architettoniche 75%</strong> (limite 50.000€). Si applica l'<strong>IVA agevolata al 10%</strong>. I pagamenti vanno eseguiti con bonifico parlante.`,
    `La normativa tecnica a <strong>${city.name}</strong> prevede il rispetto delle linee guida per l'eliminazione delle barriere fisiche in bagno (<strong>DM 236/89</strong>). In caso di installazione doccia per favorire l'accessibilità, il piatto doccia deve essere complanare al pavimento (filo pavimento) o avere un gradino massimo di 2.5 cm. Il box doccia deve consentire un passaggio di larghezza minima pari a <strong>80 cm</strong> con vetro temperato di sicurezza certificato UNI EN 12150. Le piastrelle interne o la superficie del piatto doccia devono possedere caratteristiche antiscivolo certificate (grado R10 o R11).`
  ];
  content[city.slug].regulatory_info = pick(regs, s + 31);

  // ── Technical Specs ──
  const specs = [
    `Le specifiche tecniche per la sostituzione vasca con doccia a <strong>${city.name}</strong> prevedono: 1. <strong>Impermeabilizzazione totale</strong> della zona doccia (pavimento e pareti scoperte) con l'applicazione di almeno due mani di guaina liquida elastica (tipo Mapelastic o similare) armata con rete, risalendo sulle pareti fino a <strong>2 metri</strong> d'altezza. 2. <strong>Adeguamento dello scarico</strong>: il tubo di scarico della doccia deve avere un diametro minimo di 50 mm (o 40 mm se lo scarico a parete è vicino) con pendenza dell'1-1.5% verso la colonna condominiale. 3. <strong>Rivestimento pareti</strong>: posa di pannelli in acrilico o gres ultrasottile (Slim da 3.5 mm) incollati direttamente sopra il vecchio intonaco o piastrelle per una finitura pulita senza fughe.`,
    `Elementi tecnici per l'installazione a <strong>${city.name}</strong>: la piletta di scarico del piatto doccia deve avere una portata ad alta efficienza (almeno 0.5-0.8 litri al secondo) per scongiurare allagamenti, con coperchio ispezionabile per la pulizia periodica dei capelli. Il piatto doccia in mineralmarmo (miscela di resina poliestere e polvere di marmo) rappresenta lo standard ideale: è ritagliabile sul posto in cantiere per adattarsi alle nicchie o fuori squadra delle pareti delle vecchie abitazioni della provincia di ${city.deptName}, e offre una superficie calda al tatto e naturalmente antiscivolo.`,
    `Norme di posa per la trasformazione vasca-doccia nella zona di <strong>${city.name}</strong>: i giunti tra il piatto doccia, le pareti di rivestimento e il box in cristallo devono essere sigillati esclusivamente con <strong>silicone acetico antimuffa a reticolazione rapida</strong> certificato EN 15651. La posa della cabina doccia richiede il fissaggio con tasselli specifici da cartongesso o muratura a seconda della controparete realizzata. Per evitare rotture, il cristallo deve essere temperato di sicurezza con uno spessore minimo di 6 mm per le ante scorrevoli e 8 mm per le pareti fisse Walk-in.`
  ];
  content[city.slug].technical_specs = pick(specs, s + 41);

  // ── Seismic Info ──
  if (seismicZone <= 2) {
    const seismicTexts = [
      `La città di <strong>${city.name}</strong> (${city.deptCode}) è classificata in <strong>zona sismica ${seismicZone}</strong> (pericolosità sismica ${seismicZone === 1 ? 'alta' : 'media'}). Questo richiede accorgimenti specifici per la sicurezza strutturale ed estetica del bagno: la parete in cristallo del box doccia (specie se in configurazione Walk-in da 8mm senza telaio) deve essere ancorata saldamente alla parete portante tramite bracci di fissaggio in acciaio e tasselli certificati. Si sconsiglia l'incollaggio chimico semplice del piatto doccia senza idoneo massetto cementizio strutturale di supporto per evitare che le scosse causino disallineamenti dello scarico e conseguenti infiltrazioni.`,
      `In <strong>zona sismica ${seismicZone}</strong> come nel territorio di <strong>${city.name}</strong>, la stabilità del box doccia e delle contropareti è di primaria importanza. In caso di realizzazione di contropareti in cartongesso per nascondere i tubi o alloggiare le nicchie doccia, queste devono essere irrigidite con profili in acciaio zincato da 0.6 mm e doppia lastra di tipo H (idrorepellente), ancorando la colonna doccia e gli specchi con tasselli ad alta tenuta antisismica.`
    ];
    content[city.slug].seismic_info = pick(seismicTexts, s + 51);
  }

  // ── Additional External Links ──
  if (content[city.slug].external_links) {
    const comuniItalianiUrl = `https://www.comuni-italiani.it/`;
    content[city.slug].external_links.push({
      label: `Comuni-Italiani.it`,
      url: comuniItalianiUrl,
      desc: `Dati demografici e informazioni amministrative sul comune di ${city.name}`
    });

    content[city.slug].external_links.push({
      label: "ENEA — Detrazioni Fiscali Casa",
      url: "https://detrazionifiscali.enea.it/",
      desc: "Portale ufficiale per la trasmissione dei dati e l'invio delle pratiche di detrazione energetica ed edilizia"
    });

    content[city.slug].external_links.push({
      label: "ISTAT — Censimento Popolazione",
      url: "https://www.istat.it/it/archivio/comuni",
      desc: "Statistiche ufficiali sull'età media della popolazione e il numero di case costruite a ${city.name}"
    });
  }

  enhanced++;
}

writeFileSync(contentPath, JSON.stringify(content, null, 0), 'utf-8');
const sizeMB = (Buffer.byteLength(JSON.stringify(content)) / 1024 / 1024).toFixed(2);
console.log(`✅ Enhanced ${enhanced} cities with 5 new bathtub-specific fields (${sizeMB} MB)`);
