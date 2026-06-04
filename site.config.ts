/**
 * ⭐ SITE CONFIGURATION — costo-sostituzione-vasca-doccia.it
 * Niche : Sostituzione vasca con doccia — Prezzi, Chiavi in Mano & Preventivi 2026
 */
export const siteConfig = {
  // === IDENTITÀ ===
  domain: "costo-sostituzione-vasca-doccia.it",
  name: "Sostituzione Vasca con Doccia",
  tagline: "Sostituzione vasca con doccia — Prezzi, Chiavi in Mano & Preventivi 2026",
  description: "Quanto costa sostituire la vasca con una doccia nel 2026? Da 1.000€ a 3.500€ chiavi in mano. Richiedi fino a 4 preventivi gratuiti da ditte e installatori verificati nella tua zona.",

  // === NICHE ===
  niche: {
    slug: "sostituzione-vasca-doccia",
    name: "Sostituzione Vasca con Doccia",
    nameShort: "Sostituzione Vasca Doccia",
    emoji: "🚿",
    icon: "shower",
    seoTitleTemplate: "Sostituzione vasca con doccia a {city} — Prezzi chiavi in mano {zip}",
    metaDescTemplate: "Sostituire la vasca con una doccia a {city}? Da {PREZZO_MIN}€ a {PREZZO_MAX}€ chiavi in mano. Richiedi fino a 4 preventivi gratuiti da professionisti verificati.",
    heroTitle: "Sostituzione Vasca con Doccia: Prezzi & Preventivi Chiavi in Mano 2026",
    heroSubtitle: "Trasforma la tua vecchia vasca in una doccia moderna e sicura in sole 24 ore, senza disordine. Confronta fino a 4 preventivi gratuiti da ditte locali.",
  },

  // === PRIX ===
  pricing: [
    { service: "Soluzione Base", price: "1.000 – 1.600€", details: "Piatto doccia standard, box doccia acrilico/cristallo base, montaggio rapido in giornata" },
    { service: "Soluzione Intermedia (Consigliata)", price: "1.600 – 2.400€", details: "Piatto doccia in resina/mineralmarmo effetto pietra, box doccia cristallo 6mm, pannelli rivestimento" },
    { service: "Soluzione Premium / Walk-in", price: "2.400 – 3.500€", details: "Doccia a filo pavimento/walk-in, vetro temperato fisso da 8mm, finiture di alto livello e colonna doccia termostatica" },
    { service: "Soluzione Lusso / Design", price: "3.500 – 5.000€+", details: "Materiali di pregio, design personalizzato, soffione a pioggia, seduta ergonomica interna e maniglioni" },
    { service: "Rimozione vasca e smaltimento macerie", price: "150 – 300€", details: "Demolizione del bordo vasca, disconnessione idraulica e trasporto in discarica autorizzata" },
    { service: "Fornitura Piatto doccia (resina o ceramica)", price: "100 – 600€", details: "Prezzo in base alle misure (da 70x90 cm a 80x170 cm) e al materiale" },
    { service: "Fornitura Box/parete doccia", price: "200 – 800€", details: "Vetri temperati anticalcare da 6mm o 8mm, profili in alluminio cromato o nero matt" },
    { service: "Adeguamento scarichi e tubature", price: "200 – 500€", details: "Spostamento dello scarico a pavimento e allacciamento idraulico del miscelatore all'altezza doccia" },
    { service: "Pannelli di rivestimento pareti (al mq)", price: "40 – 90€ / mq", details: "Pannelli decorativi impermeabili in gres sottile, resina o laminato per coprire il vuoto della vasca" },
    { service: "Manodopera installazione completa", price: "300 – 600€", details: "Montaggio del piatto doccia, box doccia, colonna idraulica, sigillature e finiture in 1 giorno" }
  ],
  pricingNote: "Prezzi indicativi medi chiavi in mano per il 2026, IVA esclusa. I costi reali variano in base alle specificità strutturali del bagno, alla zona geografica e alle finiture scelte.",

  // === AIDES ===
  aids: [
    { name: "Bonus Ristrutturazione 50%", amount: "Detrazione IRPEF 50%", condition: "Recupero della metà delle spese sostenute in 10 anni (limite spesa 96.000€ per manutenzione straordinaria)" },
    { name: "Bonus Barriere Architettoniche 75%", amount: "Detrazione 75%", condition: "Per l'eliminazione di barriere fisiche (es. doccia a filo pavimento antiscivolo con seduta per anziani/disabili)" },
    { name: "IVA Agevolata 10%", amount: "Risparmio immediato", condition: "Applicazione dell'aliquota IVA ridotta al 10% sulla manodopera e sui materiali acquistati tramite ditta installatrice" },
    { name: "Contributi Regionali e Comunali", amount: "Fondi a fondo perduto", condition: "Disponibili in alcune regioni per favorire l'accessibilità domestica delle persone con ridotta mobilità" }
  ],

  // === MONÉTISATION (EDILNET) ===
  edilnet: {
    partnerId: "tpq5I",
    campaignId: "nRHOt",
    affiliateLink: "http://affiliationsoftware.co/edilnet/script/redirect.php?a=tpq5I&b=nRHOt",
    banners: {
      leaderboard: "U53Bz",    // 729x90
      mobile: "5mzG3",         // 320x100
      rectangleLarge: "Q8GNt", // 336x280
      halfPage: "GYQ6Q",       // 300x600
      mediumRectangle: "WSg00" // 300x250
    }
  },

  // === COULEURS ===
  colors: {
    primary: "0D9488",     // Teal / Verde acqua
    primaryDark: "0F766E", // Secondary Teal
    accent: "7C3AED",      // Viola vibrante per CTA
    dark: "1E293B",        // Slate dark
  },

  // === PROCESSUS ===
  process: [
    { title: "Descrivi il tuo progetto", desc: "Indica le dimensioni della vecchia vasca, il tipo di doccia che preferisci (walk-in o box) ed eventuali necessità di accessibilità.", icon: "📋", duration: "2 min" },
    { title: "Ricevi fino a 4 preventivi", desc: "Installatori e ditte specializzate della tua zona ti contatteranno per offrirti preventivi chiari e dettagliati.", icon: "📨", duration: "24-48 ore" },
    { title: "Confronta e scegli", desc: "Valuta le soluzioni tecniche proposte, le garanzie sui materiali antiscivolo e i costi chiavi in mano senza impegno.", icon: "⚖️" },
    { title: "Lavori eseguiti in 1 giorno", desc: "La ditta rimuove la vecchia vasca, adegua gli impianti, posa il piatto doccia ed i pannelli di rivestimento in sole 24 ore.", icon: "🚿", duration: "24 ore" },
  ],

  // === FAQ ===
  faq: [
    {
      q: "Quanto costa sostituire la vasca con la doccia nel 2026?",
      a: "Il costo medio per la sostituzione della vasca con una doccia chiavi in mano in Italia oscilla tra i 1.600€ e i 2.400€ per una soluzione intermedia di buona qualità (piatto doccia in mineralmarmo antiscivolo, box doccia in cristallo da 6mm e pannelli decorativi per coprire il vuoto delle pareti). Soluzioni base partono da circa 1.000€, mentre installazioni premium con piatto a filo pavimento, pareti walk-in e rubinetterie di pregio costano dai 2.400€ ai 3.500€+."
    },
    {
      q: "Quanto tempo durano i lavori di sostituzione?",
      a: "Le ditte specializzate completano l'intero intervento in sole 24-48 ore (spesso in una sola giornata lavorativa). L'intervento prevede la rimozione e lo smaltimento della vecchia vasca, l'adeguamento dello scarico, la posa del nuovo piatto doccia, il rivestimento delle pareti tramite pannelli impermeabili pronti all'uso e il montaggio della cabina doccia e dei miscelatori."
    },
    {
      q: "Come viene coperto il vuoto sulle pareti dove c'era la vasca?",
      a: "Poiché la vecchia vasca ha un'altezza di circa 60 cm e le pareti sottostanti non sono solitamente piastrellate, si utilizzano moderni pannelli di rivestimento decorativi impermeabili (in resina, gres sottile o laminato HPL) che si incollano direttamente sulle pareti fino a un'altezza di 2 metri. Questa soluzione evita di dover cercare piastrelle identiche a quelle esistenti (spesso fuori produzione) ed elimina le fughe, facilitando la pulizia."
    },
    {
      q: "Si possono detrarre i costi di sostituzione vasca con doccia?",
      a: "Sì, l'intervento può beneficiare del Bonus Ristrutturazione al 50% (detrazione IRPEF in 10 anni su un limite di 96.000€) in quanto manutenzione straordinaria legata all'adeguamento degli impianti idraulici. Inoltre, se l'intervento rispetta i criteri per l'abbattimento delle barriere architettoniche (piatto doccia a filo pavimento senza gradini, presenza di sedile interno e maniglioni), si può richiedere il Bonus Barriere Architettoniche al 75%."
    },
    {
      q: "Quale IVA si applica per la trasformazione da vasca a doccia?",
      a: "Sui lavori di sostituzione vasca con doccia eseguiti da una ditta specializzata si applica l'IVA agevolata al 10% (anziché il 22%) sia sulla manodopera che sulla fornitura dei materiali e dei componenti (piatto doccia, box doccia, miscelatori), configurandosi come prestazione di servizi con posa in opera di beni significativi."
    },
    {
      q: "È necessaria una CILA per sostituire la vasca con la doccia?",
      a: "Se l'intervento prevede la semplice sostituzione dei componenti senza modificare l'assetto strutturale o l'impianto idraulico principale (adeguando solo lo scarico locale), rientra nelle attività di edilizia libera e non richiede la CILA. Se invece si sposta la posizione dei sanitari, si demoliscono tramezzi o si modifica l'impianto idrico principale del bagno, potrebbe essere necessaria la presentazione di una CILA firmata da un tecnico abilitato."
    }
  ],

  // === TRUST ===
  trustBadges: ["Fatto in 24 Ore", "Preventivi Gratuiti", "Nessun Impegno", "Detrazioni Fino al 75%"],

  // === CONTENT BLOCKS ===
  introText: `La sostituzione della vasca con la doccia è la soluzione ideale per rendere il bagno più moderno, sicuro e facile da pulire. È l'intervento perfetto per persone anziane, con mobilità ridotta o semplicemente per chi desidera ottimizzare lo spazio utile nel bagno, migliorando il comfort di tutti i giorni.

Grazie alle ditte specializzate che offrono il servizio chiavi in mano, l'intervento può essere completato in sole 24 ore senza lunghe opere murarie e senza disagi in casa. Nel 2026, l'intervento beneficia di importanti agevolazioni fiscali con detrazioni dal 50% al 75% (in caso di interventi mirati all'eliminazione delle barriere architettoniche).`,

  whyChooseUs: [
    "Ricevi fino a 4 preventivi gratuiti da installatori qualificati vicino a te",
    "Installazione rapida chiavi in mano completata in sole 24-48 ore",
    "Nessuna opera muraria complessa, macerie e polvere ridotti al minimo",
    "Consulenza gratuita per beneficiare del Bonus Ristrutturazione 50% o Bonus Barriere 75%",
    "Imprese locali con partita IVA attiva e DURC in regola per la massima sicurezza"
  ],
} as const;

export type SiteConfig = typeof siteConfig;
