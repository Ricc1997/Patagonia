// Dati dell'itinerario Patagonia — 26 dicembre 2026 / 6 gennaio 2027
//
// Ogni giorno ha: country (AR/CL) per i colori e la bandiera, il volo o il
// trasferimento, le tappe (activities) e i consigli del giorno (tips).
// I tipi di tip sono: pratico, chicca, mangiare, pianoB, avviso.
// I consigli dell'amico Giuseppe stanno a parte, nella costante GIUSEPPE in
// fondo al file; le tappe suggerite da lui hanno daGiuseppe: true.

const TRIP = {
  title: "Patagonia",
  subtitle: "Buenos Aires · El Calafate · Puerto Natales · Santiago",
  startDate: "2026-12-26T22:40:00+01:00", // partenza da Roma, ora italiana
  timezoneNote: "−4h rispetto all'Italia",
  days: [
    {
      day: 1,
      country: "AR",
      dateLabel: "sabato 26 dicembre",
      tabLabel: "26 dic",
      title: "Partenza",
      location: "Roma → Buenos Aires",
      icon: "flight",
      flight: {
        route: "Roma → Buenos Aires",
        carrier: "ITA Airways",
        depart: "22:40 del 26 dicembre",
        arrive: "8:45 del 27 dicembre"
      },
      overnight: null,
      intro: "Volo notturno: si dorme in aereo e si atterra la mattina del 27.",
      activities: [],
      tips: [
        {
          tipo: "pratico",
          testo: "Il volo attraversa 4 fusi orari verso ovest: provate a dormire seguendo l'ora argentina (quando in Italia è mezzanotte, a Buenos Aires sono le 20), così il primo giorno sarà meno pesante."
        },
        {
          tipo: "pratico",
          testo: "Scaricate le mappe offline di Buenos Aires, El Calafate, Puerto Natales e Santiago prima di partire: in Patagonia la copertura dati è discontinua e fuori dai centri abitati spesso manca del tutto."
        },
        {
          tipo: "pratico",
          testo: "Tenete una copia digitale (foto o PDF sul telefono) di passaporti, biglietti aerei, prenotazioni alloggi e ingressi ai parchi: serve al check-in e alla frontiera cilena, dove a volte chiedono l'indirizzo dell'alloggio."
        }
      ]
    },
    {
      day: 2,
      country: "AR",
      dateLabel: "domenica 27 dicembre",
      tabLabel: "27 dic",
      title: "Arrivo a Buenos Aires",
      location: "Buenos Aires",
      icon: "city",
      overnight: "Buenos Aires (1)",
      stay: {
        nome: "Cuore di Recoleta",
        zona: "Recoleta",
        url: "https://www.airbnb.it/rooms/813958140563470853",
        periodo: "27 → 29 dicembre · 2 notti"
      },
      intro: "Atterraggio alle 8:45. Dopo il check-in, primo giro a piedi nel centro storico: Plaza de Mayo, poi la Feria di San Telmo e il tramonto a Puerto Madero.",
      activities: [
        {
          title: "Quartiere di Monserrat",
          desc: "Plaza de Mayo: qui il 25 maggio 1810 ebbe luogo la Rivoluzione verso l'indipendenza; nel 1580 Juan de Garay rifondò qui la città. Ospita la Piramide de Mayo e il monumento equestre al Generale Belgrano. Luogo simbolo delle Madri dei Desaparecidos. Sulla piazza si affaccia la Casa Rosada (sede del governo). Sulla stessa piazza la Cattedrale Metropolitana, neoclassica, con dodici colonne come un tempio greco e la volta a 41 m (aperta nel weekend 9–19:30). Dalla piazza parte l'Avenida de Mayo, che porta al Congreso."
        },
        {
          title: "Quartiere di San Telmo",
          desc: "Free walking tour (spesso la domenica, giorno della Feria settimanale con bancarelle di antiquariato, arte artigiana, marionette, t-shirt personalizzate e souvenir). Da vedere: la Casa Mínima (2,50 x 13 m, la casa più piccola della città), la scultura dedicata a Mafalda e la passeggiata dei cartoni animati argentini."
        },
        {
          title: "Quartiere di Puerto Madero",
          desc: "Elegante e moderno, lungomare riqualificato, grattacieli di lusso, ristoranti esclusivi e l'iconico Puente de la Mujer (Santiago Calatrava). Ex zona portuale con architettura industriale in mattoni rossi mescolata allo stile contemporaneo: atmosfera tranquilla e sicura per passeggiare lungo il Rio de la Plata. Bello verso sera, per chiudere la giornata."
        }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "Colpo di fortuna: il 27 è domenica, l'unico giorno della Feria di San Telmo in Plaza Dorrego (circa 10–16). Le tre tappe sono in fila a piedi: Plaza de Mayo, poi giù per Calle Defensa fino a San Telmo (15 minuti), e Puerto Madero a un quarto d'ora a est. Puntate ad arrivare alla Feria entro le 13–13:30, prima che i banchi inizino a chiudere."
        },
        {
          tipo: "pratico",
          testo: "Sul cambio: il divario tra peso ufficiale e mercato parallelo si è molto ridotto, quindi le carte estere funzionano bene. Tenete comunque un po' di contanti in euro o dollari per le piccole spese e i mercatini."
        },
        {
          tipo: "chicca",
          testo: "San Telmo è piena di piccole gallerie d'arte e negozi di antiquariato: perdetevi nelle traverse di Calle Defensa oltre la piazza principale, dove l'atmosfera è più autentica e i prezzi più onesti."
        },
        {
          tipo: "pianoB",
          testo: "Se il volo vi ha distrutto, tagliate Puerto Madero: è la tappa più facile da recuperare, e la sera si può tornare a cena in zona Recoleta, vicino all'alloggio."
        }
      ]
    },
    {
      day: 3,
      country: "AR",
      dateLabel: "lunedì 28 dicembre",
      tabLabel: "28 dic",
      title: "La Boca e Teatro Colón",
      location: "Buenos Aires",
      icon: "city",
      overnight: "Buenos Aires (2)",
      stay: {
        nome: "Cuore di Recoleta",
        zona: "Recoleta",
        url: "https://www.airbnb.it/rooms/813958140563470853",
        periodo: "27 → 29 dicembre · 2 notti"
      },
      intro: "Uber a La Boca per le 9:30 circa e giro del quartiere, alle 11 visita al museo e allo stadio della Bombonera (già prenotata), pomeriggio al Teatro Colón e poi merenda in un caffè storico.",
      activities: [
        {
          title: "Quartiere La Boca · dalle 9:30",
          desc: "Prende il nome dalla foce (\"boca\") del Riachuelo. Case coloratissime, pavimenti a scacchi, profumo di asado, statue di Messi, Maradona e del Papa. El Caminito è la via più pittoresca, con i Conventillos (case dei poveri del porto) e la leggenda del tango omonimo. Giro in mattinata, prima della visita allo stadio, quando le strade sono ancora tranquille; si può tornare al Caminito per il pranzo dopo lo stadio."
        },
        {
          title: "La Bombonera · ore 11",
          desc: "Già prenotata, tappa fissa. Visita allo stadio del Boca Juniors (Estadio Alberto José Armando) e al Museo de la Pasión Boquense, accanto allo stadio: spalti, campo, spogliatoi e la storia del club, da Maradona a Riquelme."
        },
        {
          title: "Teatro Colón",
          desc: "Uno dei grandi teatri d'opera del mondo (1908), con un'acustica famosa. Visita guidata di circa 50 minuti tra il foyer, il Salón Dorado e la sala. Davanti c'è l'Avenida 9 de Julio, con l'Obelisco a due isolati."
        },
        {
          title: "Merenda in un caffè storico",
          desc: "Dopo il Colón, una merenda all'argentina: café con leche e medialunas, o qualcosa con il dulce de leche. Il Café Tortoni (1858) su Avenida de Mayo è il più celebre dei \"bares notables\", a una ventina di minuti a piedi."
        },
        {
          title: "Serata: cena tipica / tango",
          desc: "Cena tipica argentina con spettacolo di tango."
        }
      ],
      tips: [
        {
          tipo: "avviso",
          testo: "A La Boca restate nelle poche strade intorno a El Caminito e allo stadio, che sono a una decina di minuti a piedi l'uno dall'altro: appena fuori da quell'area il quartiere è più povero e ci sono segnalazioni frequenti di piccoli furti. Niente borse o macchine fotografiche in vista. Per andare e tornare usate taxi o Uber (circa 20–25 minuti da Recoleta)."
        },
        {
          tipo: "pratico",
          testo: "Le visite guidate al Teatro Colón si fanno anche il lunedì, 10:00–16:45 con partenze ogni 15 minuti (in inglese alle 11, 12, 13 e 15). Prenotate online un turno verso le 14:30–15, così da La Boca c'è tempo per il pranzo: costa circa 30 € a testa e i posti vanno a ruba."
        },
        {
          tipo: "pratico",
          testo: "La visita alla Bombonera è già prenotata per le 11: dopo il giro del quartiere, presentatevi all'ingresso del museo verso le 10:45 con il biglietto sul telefono. Per arrivare a La Boca alle 9:30 chiamate l'Uber da Recoleta verso le 9. Gli orari del museo possono cambiare nei giorni di partita o di eventi: ricontrollateli il giorno prima."
        },
        {
          tipo: "mangiare",
          testo: "Per la sera, sotto casa: La Biela, accanto al cimitero della Recoleta, è uno storico caffè-ristorante aperto dal 1850. Il cimitero chiude alle 17, ma la piazza e la Floralis Genérica si godono anche dopo."
        },
        {
          tipo: "pianoB",
          testo: "Se piove, le Galerías Pacífico vicino all'Obelisco sono una galleria commerciale storica al coperto con affreschi notevoli sulla cupola: un buon rifugio a pochi minuti dal Colón."
        }
      ]
    },
    {
      day: 4,
      country: "AR",
      dateLabel: "martedì 29 dicembre",
      tabLabel: "29 dic",
      title: "El Calafate",
      location: "Buenos Aires → El Calafate",
      icon: "flight",
      flight: {
        route: "Buenos Aires (AEP) → El Calafate",
        carrier: "3h 20m di volo",
        depart: "4:45",
        arrive: "7:47"
      },
      overnight: "El Calafate (1)",
      stay: {
        nome: "Minicasa a Calafate",
        zona: "El Calafate centro",
        url: "https://www.airbnb.it/rooms/1363222031637784731",
        periodo: "29 → 31 dicembre · 2 notti",
        note: "Self check-in con cassetta di sicurezza"
      },
      intro: "Breve visita alla città di El Calafate.",
      activities: [
        {
          title: "Avenida Libertador General San Martín",
          desc: "Via principale dello shopping e dei souvenir, con numerosi tour operator che organizzano escursioni al Perito Moreno."
        },
        {
          title: "Lago Argentino",
          desc: "Passeggiata lungo Avenida Costanera (circa 6 km totali). Chiamato anche \"mare interno\" per la sua grandezza."
        }
      ],
      tips: [
        {
          tipo: "avviso",
          testo: "Il volo parte alle 4:45 del mattino da Aeroparque (orario cambiato dalla compagnia): significa lasciare l'alloggio a Buenos Aires intorno all'1:45 di notte. Organizzate il transfer la sera prima e verificate che la vostra sistemazione permetta il check-out notturno."
        },
        {
          tipo: "pratico",
          testo: "La passeggiata sulla Costanera è di circa 6 km: scarpe comode e giacca a vento, perché nel pomeriggio il vento patagonico rinforza anche in piena estate."
        },
        {
          tipo: "pratico",
          testo: "Approfittate del pomeriggio per prenotare in agenzia sull'Avenida Libertador il bus per il Perito Moreno del giorno dopo: si prenota il giorno prima e vi risparmiate sorprese."
        },
        {
          tipo: "chicca",
          testo: "A pochi isolati dalla via principale c'è la Reserva Laguna Nimez, zona umida per il birdwatching: ottima aggiunta alla passeggiata sul lago, soprattutto verso il tramonto quando gli uccelli sono più attivi."
        },
        {
          tipo: "mangiare",
          testo: "La Tablita è uno dei ristoranti storici di El Calafate, rinomato per l'agnello patagonico allo spiedo (cordero al asador): la cena giusta per la prima sera in Patagonia."
        }
      ]
    },
    {
      day: 5,
      country: "AR",
      dateLabel: "mercoledì 30 dicembre",
      tabLabel: "30 dic",
      title: "Ghiacciaio Perito Moreno",
      location: "El Calafate",
      icon: "glacier",
      overnight: "El Calafate (2)",
      stay: {
        nome: "Minicasa a Calafate",
        zona: "El Calafate centro",
        url: "https://www.airbnb.it/rooms/1363222031637784731",
        periodo: "29 → 31 dicembre · 2 notti",
        note: "Self check-in con cassetta di sicurezza"
      },
      intro: "Escursione full-day al ghiacciaio Perito Moreno, in autonomia o con tour guidati.",
      activities: [
        {
          title: "Trasferimento al ghiacciaio",
          desc: "Auto o bus, circa 1h30m. In bus in giornata: A/R + biglietto d'ingresso al ghiacciaio + eventuale tour, da comprare in loco."
        },
        {
          title: "I 5 sentieri del Perito Moreno",
          desc: "5 sentieri diversi, tutti segnalati con codice colore, per vedere il ghiacciaio da (quasi) tutte le angolazioni. I più belli: Sendero de la Costa e Sendero Central. In circa 3 ore si possono vedere tutti, con punti panoramici, pannelli informativi e viste scenografiche."
        },
        {
          title: "Rientro",
          desc: "Rientro a El Calafate nel tardo pomeriggio."
        }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "L'ingresso al Parque Nacional Los Glaciares per stranieri costa indicativamente 50.000 ARS e si acquista online su ventaweb.apn.gob.ar. Il bus (circa 1h30 a tratta) è a parte: agenzie in paese come Caltur lo organizzano."
        },
        {
          tipo: "pratico",
          testo: "L'area delle passerelle chiude alle 20:00 e a fine dicembre la luce dura fino a tardi: non serve correre, in 3–4 ore vedete con calma sia il Sendero de la Costa sia il Sendero Central."
        },
        {
          tipo: "pratico",
          testo: "Vestitevi a strati: davanti al fronte del ghiacciaio l'aria è molto più fredda che in paese e il vento che scende dal ghiaccio è pungente anche con il sole."
        },
        {
          tipo: "chicca",
          testo: "Per avvicinarsi al fronte dall'acqua l'unica concessionaria autorizzata del parco è Hielo y Aventura, che propone il Safari Náutico: si compra in loco e cambia completamente la percezione della scala del ghiacciaio."
        },
        {
          tipo: "pianoB",
          testo: "Se il vento fa saltare il trasferimento, il Glaciarium (museo del ghiaccio poco fuori El Calafate) è il ripiego migliore: ha anche il Glacio Bar, costruito interamente in ghiaccio a −10 °C."
        }
      ]
    },
    {
      day: 6,
      country: "CL",
      countryFrom: "AR",
      dateLabel: "giovedì 31 dicembre",
      tabLabel: "31 dic",
      title: "Puerto Natales",
      location: "El Calafate → Puerto Natales (Cile)",
      icon: "border",
      overnight: "Puerto Natales (1)",
      stay: {
        nome: "Camera doppia con due letti",
        zona: "Última Esperanza",
        url: "https://www.airbnb.it/rooms/1237280199772270245",
        periodo: "31 dicembre → 2 gennaio · 2 notti"
      },
      intro: "Trasferimento in bus (~6h, da acquistare in anticipo) con attraversamento della frontiera Argentina → Cile. È anche la sera di Capodanno.",
      activities: [
        {
          title: "Passeggiata sul lungomare",
          desc: "Molo storico. Tre statue: il Milodonte (segnala l'ingresso in città), il Monumento al vento e la Mano (5 dita che emergono dal suolo, come la statua gemella nel Deserto di Atacama)."
        },
        {
          title: "Centro e Plaza de Armas",
          desc: "Nei pressi si trova un grande murales sulla storia degli Indios."
        }
      ],
      tips: [
        {
          tipo: "avviso",
          testo: "Verificate con largo anticipo il giorno esatto del bus El Calafate–Puerto Natales: almeno una compagnia indica corse regolari solo mercoledì, venerdì e domenica, e il 31 dicembre è un giovedì. Riconfermate la corsa (o cercate un altro operatore) prima di partire."
        },
        {
          tipo: "avviso",
          testo: "Alla frontiera è vietato portare in Cile frutta fresca, verdura, semi, carne e latticini — anche gli avanzi del pranzo comprato in Argentina. Va compilata la dichiarazione SAG e dichiarare il falso comporta una multa: finite le scorte prima del confine."
        },
        {
          tipo: "pratico",
          testo: "È la sera di Capodanno in una città piccola e piena di turisti: prenotate la cena appena arrivati, o anche prima, perché i pochi ristoranti si riempiono in fretta."
        },
        {
          tipo: "chicca",
          testo: "Sulla Plaza de Armas c'è il Museo Histórico Municipal, che racconta la storia degli allevatori e degli indigeni Kawésqar della zona: piccolo, poco battuto e utile per dare contesto ai murales."
        },
        {
          tipo: "mangiare",
          testo: "Afrigonia (fusion africana-patagonica) e La Mesita Grande (pizze al forno a legna) sono i due indirizzi più citati di Puerto Natales. Per il 31 prenotate comunque."
        },
        {
          tipo: "pianoB",
          testo: "Se il vento rende sgradevole il molo, le distanze in paese sono brevissime: rifugiatevi in un caffè intorno alla Plaza de Armas e riprendete il giro più tardi."
        }
      ]
    },
    {
      day: 7,
      country: "CL",
      dateLabel: "venerdì 1 gennaio",
      tabLabel: "1 gen",
      title: "Torres del Paine",
      location: "Puerto Natales",
      icon: "mountain",
      overnight: "Puerto Natales (2)",
      stay: {
        nome: "Camera doppia con due letti",
        zona: "Última Esperanza",
        url: "https://www.airbnb.it/rooms/1237280199772270245",
        periodo: "31 dicembre → 2 gennaio · 2 notti"
      },
      intro: "Escursione full-day (in giornata) a Torres del Paine.",
      link: { label: "Sito ufficiale del parco", url: "https://torresdelpaine.com/en/" },
      activities: [
        {
          title: "Ingresso al parco",
          desc: "Da acquistare online in anticipo, non è rimborsabile.",
          link: { label: "pasesparques.cl", url: "https://pasesparques.cl" }
        },
        {
          title: "Come arrivare",
          desc: "In auto o con i bus (da prenotare almeno il giorno prima). I rifugi/campeggi lungo il Circuito W e O vanno prenotati con mesi di anticipo, specie in alta stagione; quelli fuori da questi circuiti hanno spesso posto (meglio comunque prenotare 1-2 giorni prima)."
        },
        {
          title: "Mirador Base Las Torres",
          desc: "La salita alla Laguna Base Torres è la vista iconica: 20 km e 1000 m di dislivello A/R, fattibile in giornata con un minimo di allenamento. L'ultima salita è ammessa fino alle 15:00, poi l'accesso chiude. Nessuna auto propria: da organizzare con i mezzi.",
          link: { label: "Guida al trekking in giornata", url: "https://thismustbethetrip.com/patagonia-cilena-trekking-un-giorno-torres-del-paine#C7" }
        }
      ],
      tips: [
        {
          tipo: "avviso",
          testo: "La giornata più delicata del viaggio. Bus-Sur parte da Puerto Natales alle 7:00 e alle 12:00: solo quello delle 7:00 vi porta a Laguna Amarga verso le 9:00, che è il limite ufficiale del parco per imboccare il sentiero Base Torres (uscita obbligatoria entro le 15:00). Il margine è minimo."
        },
        {
          tipo: "avviso",
          testo: "È il 1 gennaio, festivo \"irrenunciable\" in Cile: non abbiamo trovato conferma che i bus turistici viaggino con orario pieno. Telefonate alla compagnia il 31 per confermare la corsa delle 7:00, altrimenti la giornata salta."
        },
        {
          tipo: "avviso",
          testo: "Da Laguna Amarga serve ancora la navetta interna fino all'Hotel Las Torres, dove il sentiero comincia davvero. Orari e prezzo non sono pubblicati online: chiedeteli all'operatore del bus, perché quel trasferimento mangia tempo prezioso."
        },
        {
          tipo: "pratico",
          testo: "Ingresso per stranieri 32.400 CLP (indicativo), da comprare su pasesparques.cl almeno 24 ore prima: basta mostrarlo dal telefono, non serve stamparlo. Prenotate anche il bus il giorno precedente."
        },
        {
          tipo: "pratico",
          testo: "Portate 2 litri d'acqua a testa, pranzo al sacco e vento-impermeabile: sul sentiero non ci sono punti di ristoro fino al rifugio Chileno e il meteo cambia in fretta. Il rientro da Laguna Amarga ha due corse, 15:00 e 20:15."
        },
        {
          tipo: "pianoB",
          testo: "Se il vento sconsiglia la salita, puntate su mete più corte vicino all'ingresso come Salto Grande e i mirador sul Lago Nordenskjöld: viste spettacolari con una frazione della fatica."
        }
      ]
    },
    {
      day: 8,
      country: "CL",
      dateLabel: "sabato 2 gennaio",
      tabLabel: "2 gen",
      title: "Puerto Natales → Santiago",
      location: "Puerto Natales → Santiago del Cile",
      icon: "flight",
      flight: {
        route: "Puerto Natales → Santiago del Cile",
        depart: "12:00",
        arrive: "14:05"
      },
      overnight: "Santiago (1)",
      stay: {
        nome: "Monolocale con terrazza",
        zona: "Casco Histórico, vicino al Cerro Santa Lucía",
        url: "https://www.airbnb.it/rooms/1528934932051358154",
        periodo: "2 → 5 gennaio · 3 notti",
        note: "Self check-in con tastierino, portineria 24/7"
      },
      intro: "Atterraggio alle 14:05: verso le 16 siete in centro. Il pomeriggio e la sera bastano per le tappe vicine all'alloggio, così il 3 resta per il resto della città.",
      activities: [
        { title: "Cerro Santa Lucía", desc: "Parco collinare a due passi dall'alloggio, nel bel mezzo del traffico metropolitano: scalinate, viuzze in pietra tra due forti, una chiesa, fontane, monumenti e punti panoramici sulla città e sulle Ande. Chiude verso sera: controllate l'orario e salite appena posate le valigie." },
        { title: "Barrio Lastarria / Bellavista", desc: "Quartiere bohémien con strade colorate, street art e locali, a pochi minuti a piedi: perfetto per l'aperitivo e la prima cena. Il sole tramonta verso le 21, quindi la luce dura a lungo." }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "Dall'aeroporto SCL il bus Centropuerto parte ogni 10–15 minuti per la stazione metro Los Héroes; in alternativa i taxi ufficiali (Taxi Oficial / Taxi Vip) si prendono all'uscita degli arrivi."
        },
        {
          tipo: "pratico",
          testo: "Comprate subito la tarjeta Bip! in una biglietteria del metro (circa 1.550 CLP più la ricarica): vale sia per metro sia per i bus, e vi servirà per tutti i giorni a Santiago."
        },
        {
          tipo: "chicca",
          testo: "Per il primo giro serale il Barrio Bellavista è la scelta giusta: quartiere bohémien con gallerie d'arte e, nel weekend, un mercatino artigianale di lapislazzuli lungo Pío Nono."
        },
        {
          tipo: "mangiare",
          testo: "Aquí Está Coco, a Bellavista, è uno storico ristorante di pesce e frutti di mare molto ben recensito: ottimo per la prima cena dopo giorni di carne patagonica."
        },
        {
          tipo: "pianoB",
          testo: "Se arrivate stanchi o fa troppo caldo, limitatevi al Parque Forestal lungo il fiume Mapocho: ombra, alberi e zero fatica."
        }
      ]
    },
    {
      day: 9,
      country: "CL",
      dateLabel: "domenica 3 gennaio",
      tabLabel: "3 gen",
      title: "Santiago del Cile",
      location: "Santiago",
      icon: "city",
      overnight: "Santiago (2)",
      stay: {
        nome: "Monolocale con terrazza",
        zona: "Casco Histórico, vicino al Cerro Santa Lucía",
        url: "https://www.airbnb.it/rooms/1528934932051358154",
        periodo: "2 → 5 gennaio · 3 notti",
        note: "Self check-in con tastierino, portineria 24/7"
      },
      intro: "Giornata piena ma tutta in città: la mattina il centro storico a piedi, pranzo al Mercado Central, primo pomeriggio al Museo de la Memoria e, a fine giornata, il Cerro San Cristóbal al tramonto. Gli orari sono indicativi.",
      activities: [
        {
          title: "Chiesa di San Francesco · 9:30",
          desc: "Sull'Alameda, a 10 minuti a piedi dall'alloggio. È la chiesa più antica di Santiago (fine '500), sopravvissuta a tutti i terremoti: muri spessi, soffitto in legno a cassettoni e un piccolo chiostro. Di domenica c'è messa: entrate in silenzio tra una funzione e l'altra. Circa 20 minuti."
        },
        {
          title: "Murales della metro Universidad de Chile · 10:00",
          desc: "A 2 minuti a piedi dalla chiesa, scendete nella stazione: lungo l'atrio c'è il grande murale \"Memoria visual de una nación\" di Mario Toral, un racconto per immagini della storia del Cile. Circa 15 minuti."
        },
        {
          title: "Palacio de La Moneda · 10:30",
          desc: "Il palazzo presidenziale, bombardato durante il golpe dell'11 settembre 1973, quando morì Salvador Allende: un buon prologo al Museo de la Memoria del pomeriggio. Si vede dall'esterno, da Plaza de la Constitución (davanti) e dalla piazza sull'Alameda (dietro), dove c'è la statua di Allende. 5 minuti a piedi dalla metro. Circa 30 minuti."
        },
        {
          title: "Plaza de Armas e Cattedrale · 11:15",
          desc: "Dieci minuti a piedi verso nord lungo il pedonale Paseo Ahumada. La piazza dove Pedro de Valdivia fondò la città nel 1541: palme, pittori di strada, giocatori di scacchi e attorno il Palacio de la Real Audiencia, la Posta Central e la Cattedrale Metropolitana, neoclassica, con un interno ricco di altari e argenti. Anche qui la domenica ci sono le messe. Circa 45 minuti in tutto."
        },
        { title: "Pranzo al Mercado Central · 12:30", daGiuseppe: true, desc: "5 minuti a piedi da Plaza de Armas. Il mercato del pesce sotto la grande struttura in ferro del 1872: turistico, ma secondo Giuseppe ci sta visitarlo. Il posto giusto per ceviche, caldillo de congrio o paila marina. La domenica chiude presto, verso le 17, quindi a pranzo è perfetto. Tenete d'occhio telefono e portafoglio. Circa un'ora." },
        {
          title: "Museo de la Memoria y los Derechos Humanos · 14:00",
          desc: "Racconta la dittatura di Pinochet (1973–1990) con foto, video, lettere e testimonianze, ed è uno dei luoghi più intensi della città. Dalla stazione Plaza de Armas, Linea 5 fino a Quinta Normal (3 fermate, circa 10 minuti); l'uscita della metro porta direttamente al museo. Ingresso gratuito, aperto da martedì a domenica 10–18 (ultimo ingresso 17:30). Calcolate circa 2 ore.",
          link: { label: "mmdh.cl", url: "https://mmdh.cl/visitanos" }
        },
        {
          title: "Cerro San Cristóbal · 16:45",
          desc: "Da Quinta Normal, Linea 5 diretta fino a Baquedano (circa 15 minuti), poi 10 minuti a piedi attraversando il fiume Mapocho fino alla stazione della funicolare in fondo a calle Pío Nono, a Bellavista. In cima la statua bianca della Vergine e la vista più bella su Santiago e sulle Ande. Funicolare e teleferico la domenica vanno fino alle 19:45: si può salire in funicolare e scendere in teleferico verso Providencia. Circa un'ora e mezza."
        },
        {
          title: "Serata a Bellavista o Lastarria",
          desc: "Scendendo dalla funicolare siete già a Bellavista; Lastarria è dall'altra parte del fiume, a 10 minuti a piedi, e da lì l'alloggio è a due passi. Per un bicchiere di vino cileno c'è il Bocanáriz, consigliato da Giuseppe."
        }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "È domenica e il metro apre più tardi: la Linea 1, quella del centro storico, parte solo dalle 9:00. Per fortuna l'alloggio è in pieno centro e le prime tappe si fanno a piedi."
        },
        {
          tipo: "pratico",
          testo: "In Plaza de Armas e al Mercado Central attenzione a borseggi e telefoni lasciati sul tavolo: sono gli episodi più segnalati verso i turisti in città."
        },
        {
          tipo: "avviso",
          testo: "Il Museo de la Memoria è gratuito ma l'ingresso è in ordine di arrivo, con posti limitati: arrivate verso le 14 e non più tardi delle 15:30. Il lunedì è chiuso, quindi oggi è l'unico giorno utile."
        },
        {
          tipo: "mangiare",
          testo: "Mestizo, tra Lastarria e il Parque Bustamante, è uno dei ristoranti più recensiti della città per pesce e cucina cilena, con tavoli immersi nel verde."
        },
        {
          tipo: "pianoB",
          testo: "Se siete in ritardo, il pezzo da tagliare è il Cerro San Cristóbal: la domenica è pieno di santiaghini e la fila alla funicolare può essere lunga. La vista dal Cerro Santa Lucía della sera prima vi consola, e così arrivate prima a cena."
        }
      ]
    },
    {
      day: 10,
      country: "CL",
      dateLabel: "lunedì 4 gennaio",
      tabLabel: "4 gen",
      title: "Valparaíso e Viña del Mar",
      location: "Santiago → Valparaíso → Viña del Mar",
      icon: "city",
      overnight: "Santiago (3)",
      stay: {
        nome: "Monolocale con terrazza",
        zona: "Casco Histórico, vicino al Cerro Santa Lucía",
        url: "https://www.airbnb.it/rooms/1528934932051358154",
        periodo: "2 → 5 gennaio · 3 notti",
        note: "Self check-in con tastierino, portineria 24/7"
      },
      intro: "Gita in giornata sulla costa del Pacifico: Valparaíso, la città dei cerros colorati, e la vicina Viña del Mar, città giardino sul mare. Rientro a Santiago la sera. È lunedì, quando molti musei chiudono: una giornata all'aperto è proprio quella giusta.",
      activities: [
        {
          title: "Bus Santiago → Valparaíso",
          desc: "Circa 1h40–2h di bus (Turbus o Pullman) dal Terminal Alameda, con corse molto frequenti. Dall'alloggio ci si arriva con la Linea 1 del metro: da Santa Lucía a Universidad de Santiago, pochi minuti. Comprate andata e ritorno: il rientro lo potete fare anche da Viña del Mar."
        },
        {
          title: "Cerro Concepción e Cerro Alegre",
          desc: "Il cuore di Valparaíso, patrimonio UNESCO: case di lamiera colorate, scalinate, murales ovunque e belvedere sulla baia come il Paseo Gervasoni e il Paseo Atkinson. Si sale con gli ascensores, le storiche funicolari (Ascensor Concepción o Reina Victoria)."
        },
        {
          title: "Museo a Cielo Abierto (Cerro Bellavista)",
          desc: "Un percorso di murales lungo le scale e le viuzze del Cerro Bellavista, all'aperto e sempre visitabile. Lì sopra c'è La Sebastiana, la casa di Pablo Neruda, che però il lunedì è chiusa: la si vede solo da fuori."
        },
        {
          title: "Plaza Sotomayor e Muelle Prat",
          desc: "La piazza del porto con il monumento agli Eroi di Iquique e, a due passi, il molo da cui partono i giri in barca nella baia tra navi e leoni marini."
        },
        {
          title: "Viña del Mar",
          desc: "Da Valparaíso si arriva in 20–25 minuti con il Metro Valparaíso (treno costiero) o in micro. Da vedere: il Reloj de Flores, il lungomare con le spiagge, il Castillo Wulff sugli scogli e il Palacio Vergara nella Quinta Vergara."
        }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "È lunedì, quindi il metro apre presto: partendo dall'alloggio verso le 8 siete sul bus entro le 8:30–9 e avete tutta la giornata sulla costa."
        },
        {
          tipo: "avviso",
          testo: "A Valparaíso restate sui cerros turistici (Concepción, Alegre, Bellavista) e nella zona del porto di giorno: la parte bassa intorno al terminal e alcune vie del Barrio Puerto sono segnalate per borseggi. Telefono in tasca e zaino davanti."
        },
        {
          tipo: "pratico",
          testo: "Sulla costa la mattina c'è spesso la nebbia (camanchaca) e fa molto più fresco che a Santiago: portate una felpa o un antivento, anche se a Santiago ci sono 30 gradi."
        },
        {
          tipo: "mangiare",
          testo: "A Valparaíso pranzo di pesce: ceviche, chupe de mariscos o empanadas di frutti di mare. Sul Cerro Concepción ci sono molti ristoranti con terrazza sulla baia; di lunedì qualcuno è chiuso, quindi controllate prima su Google Maps."
        },
        {
          tipo: "chicca",
          testo: "La Valle di Casablanca, zona di cantine per i bianchi, è a metà strada lungo la Ruta 68: se un giorno tornerete in auto, è la tappa perfetta tra Santiago e la costa."
        },
        {
          tipo: "pianoB",
          testo: "Se siete stanchi, saltate Viña del Mar: Valparaíso da sola riempie bene la giornata, e il bus di ritorno parte direttamente da lì."
        }
      ]
    },
    {
      day: 11,
      country: "CL",
      dateLabel: "martedì 5 gennaio",
      tabLabel: "5 gen",
      title: "Rientro",
      location: "Santiago → Londra → Milano",
      icon: "flight",
      flight: {
        route: "Santiago (SCL) → Londra Heathrow (LHR) → Milano Linate (LIN)",
        carrier: "scalo a Heathrow: arrivo 6:35, ripartenza 10:30 del 6 gennaio",
        depart: "13:15 del 5 gennaio",
        arrive: "13:35 del 6 gennaio"
      },
      overnight: null,
      intro: "Ultima colazione a Santiago e poi subito in aeroporto: il volo per Londra parte alle 13:15. Scalo a Heathrow la mattina del 6 e arrivo a Milano Linate alle 13:35.",
      activities: [
        {
          title: "Check-out e partenza per l'aeroporto",
          desc: "Uscite dall'alloggio verso le 9:30. L'aeroporto è a circa 17 km dal centro (30–45 minuti in taxi o Uber, di più con il traffico), e per un volo intercontinentale conviene essere al banco tre ore prima."
        },
        {
          title: "Scalo a Londra Heathrow",
          desc: "Arrivo alle 6:35 del 6 gennaio e volo per Linate alle 10:30: quasi quattro ore, abbastanza per il cambio di terminal e una colazione con calma."
        }
      ],
      tips: [
        {
          tipo: "pratico",
          testo: "Preparate le valigie la sera del 4, al rientro da Valparaíso: la mattina del 5 c'è solo il tempo per colazione e check-out."
        },
        {
          tipo: "pratico",
          testo: "A Heathrow potreste dover cambiare terminal: seguite i cartelli \"Flight Connections\" (viola), senza uscire dall'aeroporto. Ci sono i controlli di sicurezza da rifare, quindi liquidi di nuovo nel sacchetto."
        },
        {
          tipo: "avviso",
          testo: "Chi resta in area transiti a Heathrow finora non ha bisogno dell'ETA britannico (l'autorizzazione elettronica per entrare nel Regno Unito), ma l'esenzione era stata presentata come temporanea: controllate su gov.uk qualche giorno prima di partire."
        },
        {
          tipo: "pratico",
          testo: "Se il bagaglio è registrato fino a Linate lo ritirate a Milano; chiedetelo comunque al check-in a Santiago, così non avete sorprese allo scalo."
        },
        {
          tipo: "mangiare",
          testo: "Ultima colazione cilena: un café con leche e una marraqueta (il pane croccante locale) con palta, l'avocado schiacciato, al bar sotto casa."
        }
      ]
    }
  ]
};

// ---------------------------------------------------------------------------
// Sezione "Documenti": SOLO informazioni non sensibili.
// Il sito è pubblico, quindi qui non vanno MAI numeri di passaporto, numeri di
// polizza, codici di prenotazione o scansioni di documenti.
// ---------------------------------------------------------------------------

const DOCS = {
  titolo: "Documenti utili",
  intro: "Cosa portare, come averlo anche senza rete e chi chiamare se qualcosa va storto. I file veri (passaporti, polizza, biglietti) restano sul vostro Drive e sul telefono: qui c'è solo il promemoria.",

  drive: {
    nome: "Cartella Drive del viaggio",
    desc: "Passaporti, polizza e biglietti. Privata: si apre solo con i vostri account.",
    url: "https://drive.google.com/drive/folders/1lcRHVWD64crH_emox1QsztaCWge5n8SB"
  },

  checklist: [
    {
      gruppo: "Identità",
      voci: [
        "Passaporto di entrambi — controllate la validità residua richiesta sulle schede di Viaggiare Sicuri qui sotto",
        "Fotocopia cartacea del passaporto, tenuta in una borsa diversa dall'originale",
        "Scansione del passaporto salvata offline sul telefono",
        "Foto tessera di scorta (utile in caso di denuncia di smarrimento)"
      ]
    },
    {
      gruppo: "Assicurazione e salute",
      voci: [
        "Polizza di viaggio: numero di polizza e numero di assistenza 24h, salvati offline",
        "Elenco di eventuali farmaci con il nome del principio attivo (i nomi commerciali cambiano)",
        "Tessera sanitaria e gruppo sanguigno"
      ]
    },
    {
      gruppo: "Viaggio",
      voci: [
        "Carte d'imbarco dei 5 voli: Roma–Buenos Aires, Buenos Aires–El Calafate, Puerto Natales–Santiago, Santiago–Londra, Londra–Milano Linate",
        "Conferme dei 4 alloggi Airbnb (nell'app ogni giornata ha il link)",
        "Ingresso a Torres del Paine comprato su pasesparques.cl — basta mostrarlo dal telefono",
        "Biglietti bus: El Calafate–Puerto Natales e quelli per i parchi",
        "Ingresso al Parque Nacional Los Glaciares per il Perito Moreno"
      ]
    },
    {
      gruppo: "Soldi",
      voci: [
        "Avvisate la banca delle date di viaggio, così le carte non vengono bloccate",
        "Due carte diverse, tenute in posti diversi",
        "Un po' di contanti in euro o dollari per i mercatini e le piccole spese"
      ]
    }
  ],

  offline: {
    titolo: "Come averli davvero offline",
    passi: [
      "Google Drive: apri il file → i tre puntini → «Rendi disponibile offline». Va fatto file per file, e prima di partire.",
      "Oppure scarica i PDF nell'app File dell'iPhone, dentro «Sul mio iPhone»: lì restano anche in modalità aereo.",
      "Screenshot delle carte d'imbarco e degli ingressi ai parchi: la galleria foto è sempre disponibile, anche senza rete.",
      "Una copia cartacea di passaporto e polizza, divisa tra le due valigie. Il telefono si scarica o si perde."
    ]
  },

  contatti: [
    {
      nome: "Consolato Generale d'Italia — Buenos Aires",
      paese: "AR",
      righe: [
        "Reconquista 572, C1003ABL Buenos Aires",
        "Call center: 0800 345 5623 (8:00–12:00)",
        "Emergenze: 011 15 4530 5629 — dall'Italia +54 911 4530 5629",
        "Il numero di emergenza è attivo nel fine settimana, 9:00–21:00"
      ],
      url: "https://consbuenosaires.esteri.it/it/"
    },
    {
      nome: "Ambasciata d'Italia — Santiago del Cile",
      paese: "CL",
      righe: [
        "Clemente Fabres 1050, Providencia, Santiago",
        "Centralino: +56 2 2470 8400",
        "Emergenze: +56 9 7809 8998 — solo emergenze personali gravi, no pratiche consolari",
        "Attivo dalla chiusura degli uffici alle 22:00 nei feriali; weekend e festivi 9:00–22:00",
        "Fuori da quegli orari, gravi emergenze: +39 06 3691 2790",
        "info.santiago@esteri.it · consolato.santiago@esteri.it"
      ],
      url: "https://ambsantiago.esteri.it/it/chi-siamo/numeri-di-emergenza/"
    },
    {
      nome: "Unità di Crisi — Farnesina",
      paese: "IT",
      righe: [
        "Sala operativa: +39 06 36225",
        "unita.crisi@esteri.it"
      ],
      url: "https://www.dovesiamonelmondo.it/"
    }
  ],

  link: [
    {
      nome: "Viaggiare Sicuri — Argentina",
      desc: "Documenti d'ingresso, requisiti sanitari e numeri di emergenza locali. Da leggere prima di partire: è la fonte ufficiale e cambia nel tempo.",
      url: "https://www.viaggiaresicuri.it/find-country/country/ARG"
    },
    {
      nome: "Viaggiare Sicuri — Cile",
      desc: "Stessa cosa per il Cile, incluso il passaggio di frontiera via terra.",
      url: "https://www.viaggiaresicuri.it/find-country/country/CHL"
    },
    {
      nome: "Dove Siamo nel Mondo",
      desc: "Registrazione volontaria del viaggio presso la Farnesina: in caso di emergenza sanno che siete lì e dove. Gratuito, cinque minuti.",
      url: "https://www.dovesiamonelmondo.it/"
    },
    {
      nome: "SAG — cosa non si può portare in Cile",
      desc: "Frutta, semi, carne e latticini sono vietati alla frontiera. Da guardare prima del bus del 31 dicembre.",
      url: "https://www.sag.gob.cl/ambitos-de-accion/productos-de-origen-vegetal-yo-animal-artesanias-y-otros"
    }
  ],

  nota: "I numeri di emergenza locali di Argentina e Cile non sono riportati qui perché non è stato possibile verificarli su una fonte ufficiale: li trovate aggiornati sulle schede di Viaggiare Sicuri."
};

// ---------------------------------------------------------------------------
// I consigli di Giuseppe, giorno per giorno (la chiave è il numero del giorno).
// citazione = le sue parole; nota = cosa abbiamo verificato su giorni e orari;
// fattibile: "si" (ci sta), "forse" (da incastrare o da verificare), "no".
// ---------------------------------------------------------------------------

const GIUSEPPE = {
  2: [
    {
      titolo: "El Hornero al Mercado San Telmo",
      fattibile: "si",
      citazione: "Alla empanaderia che sta dentro, vicino alle scalette. Carne salteña frita assurda.",
      nota: "Il mercato è a due isolati da Plaza Dorrego ed è aperto anche la domenica: entrateci dopo la Feria, per il pranzo. Ordinate le empanadas salteñe fritte."
    },
    {
      titolo: "Feria de Mataderos",
      fattibile: "no",
      citazione: "Se state il weekend e volete vedere un mercatino fico.",
      nota: "A dicembre si tiene di domenica, quindi il 27 coinciderebbe. Però è all'estremo ovest della città, circa un'ora di viaggio, e si sovrappone alla Feria di San Telmo nel giorno dell'arrivo. Da tenere solo se saltate San Telmo."
    }
  ],
  3: [
    {
      titolo: "Ciudad Cultural Konex: La Bomba de Tiempo",
      fattibile: "forse",
      citazione: "Ex oleificio trasformato in centro culturale all'aperto. Devi comprare i biglietti online per la serata del lunedì.",
      nota: "La serata del lunedì è La Bomba de Tiempo, show di percussioni (dalle 19 circa, dura 3–4 ore). Il 28 è il vostro unico lunedì: può prendere il posto della \"cena tipica / tango\". Controllate sul programma del Konex che non ci sia la pausa per le feste e comprate online. Attenzione: all'1:45 si parte per l'aeroporto, quindi valigie pronte prima di uscire."
    },
    {
      titolo: "Palacio Barolo di sera",
      fattibile: "forse",
      citazione: "La sera ti fanno salire sul faro panoramico. Roba Art Nouveau.",
      nota: "È su Avenida de Mayo, a pochi minuti da Plaza de Mayo, dove passate il 27. Le visite guidate di giorno sono quotidiane; quella notturna con il faro parte verso le 22 e si scontra con il Konex e con la partenza notturna. Soluzione: la notturna il 27 se avete ancora energie, oppure una visita di giorno oggi tra il Colón e la merenda al Tortoni, che è sulla stessa via."
    },
    {
      titolo: "Eterna Cadencia",
      fattibile: "forse",
      citazione: "Per una pausa caffè, altra roba stile Manna totale.",
      nota: "Libreria con caffè e cortile interno a Palermo, a un quarto d'ora di taxi dalla Recoleta. Oggi è dall'altra parte rispetto a La Boca e al Colón: può essere un'alternativa per la merenda, se preferite la calma al caffè storico. Verificate l'orario prima di andare."
    },
    {
      titolo: "Anchoita (e Anchoita Cava)",
      fattibile: "no",
      citazione: "Devi mangiare da Anchoita, tutta roba argentina top. Devi prenotareeee.",
      nota: "Anchoita apre da martedì a sabato, dalle 20, ed è chiusa domenica e lunedì: con voi a Buenos Aires solo il 27 (domenica) e il 28 (lunedì) non c'è una sera utile. Il bar Anchoita Cava, lì accanto, potrebbe avere orari diversi: vale una telefonata (+54 11 4854-9334)."
    },
    {
      titolo: "La Catedral Club",
      fattibile: "no",
      citazione: "Puoi mangiare e bere, ma anche fare lezioni di tango. Spizzati le foto.",
      nota: "Le fonti che abbiamo trovato lo danno chiuso domenica e lunedì (apre da martedì, dalle 18:30), quindi la lezione di tango non ci sta. Se il sito ufficiale dice diversamente, è un'ottima alternativa per la serata del 28."
    }
  ],
  6: [
    {
      titolo: "Muelle Histórico al tramonto",
      fattibile: "si",
      citazione: "È sì una cosa ovvia, ma se ci vai al tramonto beeeeh amico mio tanta roba.",
      nota: "Il sole qui tramonta verso le 22: ci sta prima (o in mezzo) alla cena di Capodanno, e il molo è sul lungomare già in programma. Pinguini possibili ma rari; più facile vedere cormorani e cigni dal collo nero."
    },
    {
      titolo: "Last Hope Distillery",
      fattibile: "forse",
      citazione: "Se non vi sopportate più, andate a bere tutto il gin del mondo. Stra raccomandato.",
      nota: "È in centro (Esmeralda 882), ma gli orari non sono pubblicati e il 31 e l'1 sono giorni di festa. Telefonate (+56 9 7201 8585) per sapere se aprono: un aperitivo il 31 pomeriggio sarebbe l'ideale."
    },
    {
      titolo: "Centolla da Santolla o La Disquería",
      fattibile: "forse",
      citazione: "Devi mangiare assolutamente il centolla, il granchio gigante. Stra dolce stra buono.",
      nota: "Entrambi chiudono solo la domenica, ma per Capodanno gli orari possono cambiare: contattateli subito. Santolla non prende prenotazioni. Puntate sul 31, perché l'1 rientrate tardi da Torres del Paine e le cucine chiudono verso le 22:30."
    },
    {
      titolo: "Mirador Dorotea",
      fattibile: "no",
      citazione: "Bello, ottimo panorama, ma devi camminare un poco per arrivarci.",
      nota: "È a 10 km dalla città e servono circa 4 ore andata e ritorno più il transfer. Il 31 arrivate in bus, l'1 c'è Torres del Paine e il 2 volate alle 12: non resta mezza giornata libera."
    }
  ],
  8: [
    {
      titolo: "Diana Restaurant",
      fattibile: "forse",
      citazione: "Posto fico dove mangiare. Non ti dico altro. Spizzatelo.",
      nota: "È in Arturo Prat 435, a dieci minuti a piedi dall'alloggio: perfetto per la prima cena. Una fonte però lo segnala come chiuso definitivamente, quindi controllate Google Maps o Instagram prima di andare."
    },
    {
      titolo: "La Piojera e il Terremoto",
      fattibile: "forse",
      citazione: "Ovviamente devi ordinare il Terremoto. Terremoto perché poi cammini come la torre di Pisa.",
      nota: "Il locale storico è dietro il Mercado Central e il proprietario sta aprendo una nuova sede in un mall a Independencia (annunciata tra Natale e Pasqua). Prima di andare controllate quale sede è aperta, e la zona del mercato frequentatela di giorno."
    },
    {
      titolo: "Cosa assaggiare in Cile",
      fattibile: "si",
      citazione: "Qua la ceviche spinge. Così come il pisco sour. Potrebbero piacervi come no le sopaipillas.",
      nota: "Ceviche e pisco sour li trovate ovunque; le sopaipillas (frittelle di zucca) si comprano nei carretti di strada, spesso con il pebre sopra."
    }
  ],
  9: [
    {
      titolo: "Persa Víctor Manuel",
      fattibile: "no",
      citazione: "Mercato al coperto che vende di tutto: vintage, vinili, street art, musica, da mangiare. Ma apre solo il weekend.",
      nota: "Oggi è domenica, l'unico giorno buono (sabato 2 arrivate nel pomeriggio). È nel Barrio Franklin, metro Franklin, una decina di minuti dal centro. Con il Museo de la Memoria però la giornata è già piena: ci sta solo rinunciando al Cerro San Cristóbal."
    },
    {
      titolo: "Bocanáriz",
      fattibile: "si",
      citazione: "Per bere e fare una buona degustazione.",
      nota: "Wine bar in Lastarria 276, la domenica aperto 17:30–22: chiude bene il giro, scendendo dal San Cristóbal verso casa. Prenotate un tavolo."
    },
    {
      titolo: "Chipe Libre",
      fattibile: "no",
      citazione: "Io quando vado mi fermo sempre da Chipe Libre. Bono.",
      nota: "Il bar del pisco in Lastarria 282 risulta chiuso definitivamente. Il pisco sour lo bevete comunque da Bocanáriz, due porte più in là."
    }
  ],
  11: [
    {
      titolo: "Viña Aquitania",
      fattibile: "no",
      citazione: "Stai dentro i vigneti attaccato alle montagne. Anche qui devi prenotare.",
      nota: "Le visite si fanno solo dal lunedì al venerdì, dalle 10. Il 3 è domenica, il 4 siete a Valparaíso e il 5 il volo parte alle 13:15, quindi non resta una mattina utile. Si potrebbe fare solo sacrificando una parte della gita sulla costa."
    },
    {
      titolo: "Barrio Italia",
      fattibile: "no",
      citazione: "Se volete prendervela con calma, un pomeriggio Barrio Italia: case e bar carini.",
      nota: "Con il volo alle 13:15 la mattina del 5 se ne va tra colazione e aeroporto. Se vi attira, incastratelo il 3 pomeriggio al posto del Cerro San Cristóbal, ma la giornata è già piena: case basse, cortili con negozi di design e caffè, a pochi minuti di metro dal centro."
    },
    {
      titolo: "Murales di San Miguel",
      fattibile: "no",
      citazione: "In alternativa il quartiere San Miguel, pieno di murales molto fichi.",
      nota: "È il Museo a Cielo Abierto, metro Departamental (linea 2), circa 20 minuti dal centro: alternativa a Barrio Italia, da fare di giorno. Con il volo del 5 alle 13:15 non ci sta più, a meno di sacrificare qualcosa il 3."
    }
  ]
};