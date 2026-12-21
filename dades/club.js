/* =====================================================================
   DADES EDITABLES DEL CE SINEU
   Aquest és l'únic fitxer que ha de tocar la persona de comunicació.
   Els partits i resultats NO es posen aquí: es baixen sols de la FFIB
   (fitxer dades/partits-ffib.js). Aquí només hi van les correccions.

   Camp «exemple: true» = contingut de prova. Surt amb l'etiqueta EXEMPLE.
===================================================================== */
window.DADES = {
  club: {
    nom: "Club Esportiu Sineu",
    curt: "CE Sineu",
    temporada: "2026/27",
    escut: "img/escut.png",
    fundacio: "", // any de fundació: deixar buit fins que estigui confirmat
    president: "Pere Llagostera",
    camp: {
      nom: "Son Magí",
      poble: "Sineu, Mallorca",
      superficie: "Gespa artificial",
      aforament: "1.000 persones",
      mapa: "https://www.google.com/maps/search/?api=1&query=Camp+de+futbol+Son+Mag%C3%AD+Sineu"
    },
    contacte: { correu: null, telefon: null },        // pendent del club
    xarxes: [
      { nom: "Instagram", url: "https://www.instagram.com/club_esportiu_sineu/", usuari: "@club_esportiu_sineu" },
      { nom: "X", url: "https://x.com/ce_sineu", usuari: "@ce_sineu" }
    ],
    botiga: "https://clubesportiusineu.revolution-sport.club/",
    patrocinadorsAmagats: true, // true = s'amaguen els logos i surt «Aquí sortiran els patrocinadors del CE Sineu»; false = es mostren
    quotes: "https://app.cluber.es/clubs/6807c6b1e095d751176798/players/join", // quotes i pagaments (Cluber)
    ffib: "https://www.ffib.es/Fed/NPcd/NFG_CmpJornada?cod_primaria=1000110"
  },

  // --------------------------------------------------------------- EQUIPS
  // L'id ha de coincidir amb el que assigna eines/actualitza-partits.mjs.
  equips: [
    { id:"primer", nom:"Masculí 3a RFEF", seccio:"Masculí", curt:"3a RFEF", categoria:"Tercera Federació · Grup 11", foto:"img/equips/primer.jpg",
      cosTecnic:[{ nom:"Amador Gacías", rol:"Entrenador" }] },
    { id:"filial", nom:"Masculí Regional", seccio:"Masculí", curt:"Masc. Regional", categoria:"Primera Regional · Grup B", foto:"img/equips/filial.jpg" },
    { id:"femeni", nom:"Femení Autonòmica", seccio:"Femení", curt:"Fem. Autonòmica", categoria:"Femenina Autonòmica", foto:"img/equips/femeni.jpg" },
    { id:"femeni-filial", nom:"Femení Regional", seccio:"Femení", curt:"Fem. Regional", categoria:"Femenina Regional", foto:"img/equips/femeni-filial.jpg" },
    { id:"juvenil", base:true, nom:"Juvenil Preferent", seccio:"Futbol base", curt:"Juvenil Pref.", categoria:"Juvenil Preferent · Grup B", foto:"img/equips/juvenil.jpg" },
    { id:"cadet", base:true, nom:"Cadet Primera Regional", seccio:"Futbol base", curt:"Cadet 1a Reg.", categoria:"Cadet Primera Regional · Grup C", foto:"img/equips/cadet.jpg" },
    { id:"infantil-2", base:true, nom:"Infantil Primera Regional", seccio:"Futbol base", curt:"Infantil 1a Reg.", categoria:"Infantil Primera Regional · Grup D", foto:"img/equips/infantil-2.jpg" },
    { id:"infantil-1", base:true, nom:"Infantil Sub-13", seccio:"Futbol base", curt:"Infantil Sub-13", categoria:"Infantil Sub-13 Preferent · Grup C", foto:"img/equips/infantil-1.jpg" },
    { id:"alevi-infantil-femeni", base:true, nom:"Aleví-Infantil femení", seccio:"Futbol base", curt:"Al-Inf fem.", categoria:"Futbol 7 femení aleví/infantil", foto:"img/equips/alevi-infantil-femeni.jpg" },
    { id:"alevi-2", base:true, nom:"Aleví Primera Regional", seccio:"Futbol base", curt:"Aleví 1a Reg.", categoria:"Aleví Primera Regional · Grup E", foto:"img/equips/alevi-2.jpg" },
    { id:"alevi-1", base:true, nom:"Aleví Sub-11", seccio:"Futbol base", curt:"Aleví Sub-11", categoria:"Aleví Sub-11 Preferent · Grup E", foto:"img/equips/alevi-1.jpg" },
    { id:"benjami-2", base:true, nom:"Benjamí Primera Regional", seccio:"Futbol base", curt:"Benjamí 1a Reg.", categoria:"Benjamí Primera Regional · Grup E", foto:"img/equips/benjami-2.jpg" },
    { id:"benjami-1", base:true, nom:"Benjamí Sub-9", seccio:"Futbol base", curt:"Benjamí Sub-9", categoria:"Benjamí Sub-9 Preferent · Grup D", foto:"img/equips/benjami-1.jpg" },
    { id:"prebenjami-2", base:true, nom:"Prebenjamí", seccio:"Futbol base", curt:"Prebenjamí", categoria:"Prebenjamí · Grup D", foto:"img/equips/prebenjami-2.jpg" },
    { id:"prebenjami-1", base:true, nom:"Prebenjamí Sub-7", seccio:"Futbol base", curt:"Prebenj. Sub-7", categoria:"Prebenjamí Sub-7 · Grup C", foto:"img/equips/prebenjami-1.jpg" },
    { id:"escoleta", base:true, nom:"Escoleta", seccio:"Futbol base", curt:"Escoleta", categoria:"Iniciació al futbol (sense competició federada)", foto:"img/equips/escoleta.jpg",
      fotos:["img/equips/escoleta-c.jpg","img/equips/escoleta-b.jpg","img/equips/escoleta.jpg"],
      // A la galeria de la presentació: una foto per grup, per edats.
      galeria:[["img/equips/escoleta-c.jpg","Escoleta 3 anys"],["img/equips/escoleta-b.jpg","Escoleta 4 anys"],["img/equips/escoleta.jpg","Escoleta 5 anys"]] }
  ],

  // ---------------------------------------------- CORRECCIONS DE PARTITS
  // Per si la FFIB tarda a publicar un canvi. La clau és el codi FFIB del
  // partit (surt a la fitxa del partit). Exemple:
  //   "765135": { hora: "17:00" },
  //   "765143": { estat: "ajornat" },
  correccions: {
  },

  // ------------------------------------------------------------ ACTUALITAT
  // tipus: "Crònica" | "Comunicat" | "Activitat" | "Afició"
  noticies: [
    { slug:"dia-historic-menorca", tipus:"Afició", data:"2026-12-19",
      titular:"Un dia històric: els dos primers equips, a Menorca",
      entradeta:"El femení i el primer equip masculí juguen avui a Menorca. Viatgen junts en el mateix avió i amb molta afició darrere.",
      foto:"img/noticies/menorca-avio-2026.jpg", cartell:"img/cartells/menorca-19-desembre-2026.jpg",
      cos:[
        "Avui, dissabte 19 de desembre, vivim un dia històric. Els dos primers equips del club juguen a Menorca el mateix dia, i ho fan junts: el femení i el primer equip masculí viatgen en el mateix avió.",
        "I no hi van tots sols. Molta afició del Sineu ha fet la travessia per acompanyar-los i animar-los a les dues grades.",
        "11.30 h · Femení Autonòmica · CD Menorca – CE Sineu, a l'Estadi Maonès de Maó.",
        "15.30 h · Tercera Federació · CE Mercadal – CE Sineu, al Camp Municipal Sant Martí d'es Mercadal.",
        "A es Mercadal hi haurà «porteria solidària», on podreu col·laborar amb alguna donació. I just després del partit, un poc de «tardeo».",
        "Visca el Sineu!"
      ] },
    { slug:"memorial-bernat-brunet-2026", tipus:"Activitat", data:"2026-12-16",
      titular:"El VI Memorial Bernat Brunet, dia 24 a Son Magí",
      entradeta:"La base del CE Sineu torna a homenatjar Bernat Brunet amb un matí de futbol la vigília de Nadal.",
      foto:"img/cartells/memorial-bernat-brunet-2026.jpg", cartell:"img/cartells/memorial-bernat-brunet-2026.jpg",
      cos:[
        "Dijous 24 de desembre se celebra el VI Memorial Bernat Brunet al Poliesportiu Municipal de Son Magí.",
        "Programa de partits:",
        "09.30 h · Prebenjamí Sub-7 contra Margaritense At. i Prebenjamí contra CDA Llubí.",
        "10.45 h · Benjamí Sub-9 contra Sporting Manacor i Benjamí Primera Regional contra SE Jov. Bunyola.",
        "12.15 h · Aleví Sub-11 contra CD Sant Jordi i Aleví Primera Regional contra UE Petra.",
        "Vos hi esperam!"
      ] },
    { slug:"victoria-alcudia", tipus:"Crònica", data:"2026-12-14", exemple:true,
      titular:"Golejada a Son Magí: 4-2 contra l'Alcúdia",
      entradeta:"El primer equip suma tres punts davant la seva afició i arriba amb bones sensacions al desplaçament a Menorca.",
      foto:"img/equips/primer.jpg", cartell:null,
      cos:[
        "El CE Sineu va guanyar diumenge l'UE Alcúdia per 4-2 a Son Magí, en la jornada 15 de Tercera Federació.",
        "Text d'exemple. Aquí hi anirà la crònica que escrigui el club: com va anar el partit, els golejadors i les declaracions de l'entrenador.",
        "Dissabte, l'equip d'Amador Gacías visita el CE Mercadal (15.30 h), darrer partit abans de Nadal."
      ] },
    { slug:"presentacio-equips-2026-27", tipus:"Activitat", data:"2026-10-01", exemple:true,
      titular:"Presentació dels equips de la temporada 2026/27",
      entradeta:"Tots els equips del club, de l'escoleta al primer equip, a Son Magí.",
      foto:"img/equips/escoleta-b.jpg", cartell:null, galeria:true,
      cos:[
        "Son Magí es va omplir per presentar tots els equips del CE Sineu de la temporada 2026/27.",
        "Text d'exemple: la data i els detalls de l'acte els ha de confirmar el club. Totes les fotografies de la presentació són a la galeria."
      ] },
    { slug:"ascens-tercera-federacio", tipus:"Comunicat", data:"2026-04-20",
      titular:"El Sineu fa història: ascens a Tercera Federació",
      entradeta:"Per primera vegada, el club jugarà una categoria nacional. Gràcies a tots els qui ho heu fet possible.",
      foto:"img/equips/primer.jpg", cartell:null,
      cos:[
        "El 19 d'abril de 2026 el CE Sineu va certificar l'ascens a Tercera Federació, la primera categoria nacional de la seva història.",
        "És el segon ascens consecutiu, després del títol de Preferent de 2025. L'equip, entrenat per Amador Gacías, ha estat un dels menys golejats de les Balears.",
        "La temporada 2026/27 el Sineu competeix al Grup 11 de Tercera Federació i rep a Son Magí equips de Mallorca, Menorca, Eivissa i Formentera."
      ] },
    { slug:"campanya-socis", tipus:"Afició", data:"2026-08-20", exemple:true,
      titular:"Ja pots fer-te soci per a la temporada 2026/27",
      entradeta:"El carnet de la primera temporada a Tercera. Totes les modalitats i com renovar-lo.",
      foto:null, cartell:"exemple",
      cos:[
        "Text d'exemple. Aquí hi anirà la informació de la campanya: dates, modalitats i on recollir el carnet.",
        "El cartell de la campanya es mostra sencer, en format vertical 4:5, a sota del text."
      ] }
  ],

  // ---------------------------------------------------------- VIDA DE CLUB
  campanyes: [
    { titol:"VI Memorial Bernat Brunet", text:"Dijous 24 de desembre a Son Magí. Prebenjamins, benjamins i alevins del Sineu contra Margaritense, Llubí, Sporting Manacor, Jov. Bunyola, Sant Jordi i Petra.", enllac:"#/actualitat/memorial-bernat-brunet-2026", boto:"Programa de partits", cartell:"img/cartells/memorial-bernat-brunet-2026.jpg", fins:"2026-12-24" },
    { titol:"Torneig Aina Ramis", text:"Data i programa pendents de confirmar.", enllac:"#/club", exemple:true }
  ],

  // ----------------------------------------------------------------- SOCIS
  socis: {
    exemple: true,
    titol: "Fes-te soci 2026/27",
    text: "Ser soci és la manera més directa de fer créixer el club. Tens entrada a tots els partits del primer equip a Son Magí.",
    modalitats: [
      { nom:"Adult", preu:"— €", detall:"A partir de 18 anys" },
      { nom:"Jove", preu:"— €", detall:"De 12 a 17 anys" },
      { nom:"Infantil", preu:"— €", detall:"Fins a 11 anys" },
      { nom:"Família", preu:"— €", detall:"Dos adults i fills" }
    ],
    passes: [
      "Omple el formulari o passa per l'oficina del club a Son Magí.",
      "Paga la quota per transferència o en efectiu.",
      "Recull el carnet el primer partit a casa."
    ]
  },

  // Partits de la FFIB que no s'han de mostrar (pel número de partit/acta).
  // 781718: filial femení contra Sp. Sta Ponsa Talarrubias (equip retirat; la FFIB hi posa un 10-0).
  partitsAmagats: ["781718"],

  // Compte enrere a la portada, en lloc del pròxim partit del primer equip, fins a la data «fins».
  // Per llevar-lo: posau destacat: null.
  destacat: {
    titol: "VI Memorial Bernat Brunet",
    inici: "2026-12-24T09:30", fins: "2026-12-24T14:00",
    lloc: "Son Magí · Sineu",
    text: "Prebenjamins, benjamins i alevins. Dijous 24 de desembre, a partir de les 9.30 h.",
    enllac: "#/actualitat/memorial-bernat-brunet-2026", boto: "Programa de partits"
  },

  // --------------------------------------------------------- PATROCINADORS
  // principal: true = surten més grans i primer. url: web del patrocinador (opcional).
  // Nivells: principal:true = logo gran · sense marca = logo a la graella ·
  // petit:true = logo petit a la graella de baix · colaborador:true = només el nom, a la pàgina de patrocinadors (logo opcional).
  // Exemple: { nom:"Nom de l'empresa", colaborador:true },
  patrocinadors: [
    { nom:"Talleres Miquel Sineu", logo:"img/patrocinadors/talleres-miquel.png", principal:true },
    { nom:"Promocions Sinium", logo:"img/patrocinadors/promocions-sinium.png", principal:true },
    { nom:"Contenedores Mallorca", logo:"img/patrocinadors/contenedores-mallorca.png", principal:true },
    { nom:"Moviments de Terres Sineu", logo:"img/patrocinadors/norm/moviments-terres.jpg" },
    { nom:"Trans Mun Palma", logo:"img/patrocinadors/norm/trans-mun.jpg" },
    { nom:"Toni Costa ferro i alumini", logo:"img/patrocinadors/norm/toni-costa.jpg" },
    { nom:"Gonza Garcia Construcciones", logo:"img/patrocinadors/norm/gonza-garcia.jpg" },
    { nom:"Forn i Pastisseria Ca'n Toni", logo:"img/patrocinadors/norm/can-toni.jpg" },
    { nom:"Bar Sabina", logo:"img/patrocinadors/norm/bar-sabina.jpg" },
    // petit:true = logo petit, a la graella de baix
    { nom:"+Vida Sineu", logo:"img/patrocinadors/norm/vida-sineu.jpg", petit:true },
    { nom:"Aigües de Sineu", logo:"img/patrocinadors/norm/aigues-de-sineu.jpg", petit:true },
    { nom:"Aluminis Sineu", logo:"img/patrocinadors/norm/aluminis-sineu.jpg", petit:true },
    { nom:"AP10 Training", logo:"img/patrocinadors/norm/ap10-training.jpg", petit:true },
    { nom:"AR Gardens", logo:"img/patrocinadors/norm/ar-gardens.jpg", petit:true },
    { nom:"Assessoria Sineu", logo:"img/patrocinadors/norm/assessoria-sineu.jpg", petit:true },
    { nom:"Autoescola Es Pla", logo:"img/patrocinadors/norm/autoescola-es-pla.jpg", petit:true },
    { nom:"Automecànica Sineu", logo:"img/patrocinadors/norm/automecanica-sineu.jpg", petit:true },
    { nom:"AXA", logo:"img/patrocinadors/norm/axa.jpg", petit:true },
    { nom:"Balear de Servicios", logo:"img/patrocinadors/norm/balear-de-servicios.jpg", petit:true },
    { nom:"Bar Can Remendon", logo:"img/patrocinadors/norm/bar-can-remendon.jpg", petit:true },
    { nom:"Ca'n Castell", logo:"img/patrocinadors/norm/ca-n-castell.jpg", petit:true },
    { nom:"Ca'n Company", logo:"img/patrocinadors/norm/ca-n-company.jpg", petit:true },
    { nom:"Cabal Enginyers", logo:"img/patrocinadors/norm/cabal-enginyers.jpg", petit:true },
    { nom:"Can Felip", logo:"img/patrocinadors/norm/can-felip.jpg", petit:true },
    { nom:"Can Font", logo:"img/patrocinadors/norm/can-font.jpg", petit:true },
    { nom:"Can Pep", logo:"img/patrocinadors/norm/can-pep.jpg", petit:true },
    { nom:"Construccions A.R.", logo:"img/patrocinadors/norm/construccions-a-r.jpg", petit:true },
    { nom:"Damià Perelló Darder", logo:"img/patrocinadors/norm/damia-perello-darder.jpg", petit:true },
    { nom:"Drac", logo:"img/patrocinadors/norm/drac.jpg", petit:true },
    { nom:"ElectroAuto Sineu", logo:"img/patrocinadors/norm/electroauto-sineu.jpg", petit:true },
    { nom:"Enrajolats Andreu Munar Horrach", logo:"img/patrocinadors/norm/enrajolats-andreu-munar-horrach.jpg", petit:true },
    { nom:"Es Pla Instal·lacions", logo:"img/patrocinadors/norm/es-pla-installacions.jpg", petit:true },
    { nom:"Es Trui", logo:"img/patrocinadors/norm/es-trui.jpg", petit:true },
    { nom:"Estanc Nº1 Sineu", logo:"img/patrocinadors/norm/estanc-n1-sineu.jpg", petit:true },
    { nom:"Eurocop Maria de la Salut", logo:"img/patrocinadors/norm/eurocop-maria-de-la-salut.jpg", petit:true },
    { nom:"Farmàcia Estela", logo:"img/patrocinadors/norm/farmacia-estela.jpg", petit:true },
    { nom:"Ferreteria de Sineu", logo:"img/patrocinadors/norm/ferreteria-de-sineu.jpg", petit:true },
    { nom:"Ferriol", logo:"img/patrocinadors/norm/ferriol.jpg", petit:true },
    { nom:"Florit Vicens Pintats i Lacats", logo:"img/patrocinadors/norm/florit-vicens-pintats-i-lacats.jpg", petit:true },
    { nom:"Fusteria Sa Serradora", logo:"img/patrocinadors/norm/fusteria-sa-serradora.jpg", petit:true },
    { nom:"Fusteria Serra", logo:"img/patrocinadors/norm/fusteria-serra.jpg", petit:true },
    { nom:"Fusteria-Ebenisteria Tomeu Mestre", logo:"img/patrocinadors/norm/fusteria-ebenisteria-tomeu-mestre.jpg", petit:true },
    { nom:"Gimnàs", logo:"img/patrocinadors/norm/gimnas.jpg", petit:true },
    { nom:"Guix i Pladur Sineu", logo:"img/patrocinadors/norm/guix-i-pladur-sineu.jpg", petit:true },
    { nom:"Inser Immobiliària", logo:"img/patrocinadors/norm/inser-immobiliaria.jpg", petit:true },
    { nom:"Instal·lacions Pineta", logo:"img/patrocinadors/norm/installacions-pineta.jpg", petit:true },
    { nom:"Instants Estudi Fotogràfic", logo:"img/patrocinadors/norm/instants-estudi-fotografic.jpg", petit:true },
    { nom:"Jaume i Tomeu Instal·lacions", logo:"img/patrocinadors/norm/jaume-i-tomeu-installacions.jpg", petit:true },
    { nom:"Joan Pons Fisioterapeuta", logo:"img/patrocinadors/norm/joan-pons-fisioterapeuta.jpg", petit:true },
    { nom:"Marc Pons Arquitecte", logo:"img/patrocinadors/norm/marc-pons-arquitecte.jpg", petit:true },
    { nom:"Moments Bar", logo:"img/patrocinadors/norm/moments-bar.jpg", petit:true },
    { nom:"Nova Llum Serveis Funeraris", logo:"img/patrocinadors/norm/nova-llum-serveis-funeraris.jpg", petit:true },
    { nom:"Oxigen Centre Multidisciplinar", logo:"img/patrocinadors/norm/oxigen-centre-multidisciplinar.jpg", petit:true },
    { nom:"Parisio Productions", logo:"img/patrocinadors/norm/parisio-productions.jpg", petit:true },
    { nom:"Pep Toni Genovart Ferrer", logo:"img/patrocinadors/norm/pep-toni-genovart-ferrer.jpg", petit:true },
    { nom:"Periscopi Estudi", logo:"img/patrocinadors/norm/periscopi-estudi.jpg", petit:true },
    { nom:"Pintures Ramis Cifre", logo:"img/patrocinadors/norm/pintures-ramis-cifre.jpg", petit:true },
    { nom:"Pirotècnia Jordà", logo:"img/patrocinadors/norm/pirotecnia-jorda.jpg", petit:true },
    { nom:"Restaurant Es Cruce", logo:"img/patrocinadors/norm/restaurant-es-cruce.jpg", petit:true },
    { nom:"Restaurant Molí d'en Pau", logo:"img/patrocinadors/norm/restaurant-moli-d-en-pau.jpg", petit:true },
    { nom:"Ricard Gómez", logo:"img/patrocinadors/norm/ricard-gomez.jpg", petit:true },
    { nom:"Sa Pistonada", logo:"img/patrocinadors/norm/sa-pistonada.jpg", petit:true },
    { nom:"Sa Serradora Cafè Bar", logo:"img/patrocinadors/norm/sa-serradora-cafe-bar.jpg", petit:true },
    { nom:"SaCentral", logo:"img/patrocinadors/norm/sacentral.jpg", petit:true },
    { nom:"Salut 1584 Moviment", logo:"img/patrocinadors/norm/salut-1584-moviment.jpg", petit:true },
    { nom:"Salva Instal·lacions", logo:"img/patrocinadors/norm/salva-installacions.jpg", petit:true },
    { nom:"Son Toreo", logo:"img/patrocinadors/norm/son-toreo.jpg", petit:true },
    { nom:"Sinium Village Inmobiliaria", logo:"img/patrocinadors/norm/sinium-village.jpg", petit:true },
    { nom:"Toni Noguera 16 SL", logo:"img/patrocinadors/norm/toni-noguera-16-sl.jpg", petit:true },
    { nom:"Vidrieria Sineu", logo:"img/patrocinadors/norm/vidrieria-sineu.jpg", petit:true },
    { nom:"Xiroi", logo:"img/patrocinadors/norm/xiroi.jpg", petit:true },
    { nom:"Xtu Estètica", logo:"img/patrocinadors/norm/xtu-estetica.jpg", petit:true }
  ],

  // Fotos d'arxiu cedides pel club (img/arxiu/001.jpg ... i miniatures a img/arxiu/p/).
  // Per afegir-ne, posau-les amb el número següent i pujau «total». Peus: arxiuPeus["007"] = "text".
  arxiu: { total: 144, recull: "Toni Moragues" },
  arxiuPeus: {},

  // -------------------------------------------------------------- HISTÒRIA
  historia: [
    { any:"1954", text:"Una de les primeres fotografies conservades de l'equip.", foto:"img/historia/1954.jpg" },
    { any:"1962-68", text:"L'etapa del San Marcos.", foto:"img/historia/1962-1968-a.jpg" },
    { any:"1976", text:"Primer ascens a Preferent.", foto:"img/historia/1976-ascens.jpg" },
    { any:"2000", text:"El club passa a dir-se Club Esportiu Sineu." },
    { any:"2015", text:"Ascens a Regional Preferent." },
    { any:"2025", text:"Campió de Preferent i ascens a Divisió d'Honor." },
    { any:"2026", text:"Ascens a Tercera Federació, primera categoria nacional de la història del club." }
  ],
  galeriaHistoria: [
    { foto:"img/historia/1954.jpg", peu:"1954" },
    { foto:"img/historia/1962-1968-a.jpg", peu:"San Marcos, 1962-1968" },
    { foto:"img/historia/1962-1968-b.jpg", peu:"San Marcos, 1962-1968" },
    { foto:"img/historia/1976-ascens.jpg", peu:"1976, primer ascens a Preferent" },
    { foto:"img/historia/1976-festa.jpg", peu:"1976, celebració de l'ascens" },
    { foto:"img/historia/anys-setanta.jpg", peu:"Anys setanta" },
    { foto:"img/historia/anys-vuitanta.jpg", peu:"Anys setanta i vuitanta" },
    { foto:"img/historia/anys-2000.jpg", peu:"Anys 2000" },
    { foto:"img/historia/veterans.jpg", peu:"Partit de veterans" }
  ],
  videoHistoria: { src:"video/historia-ce-sineu.mp4", poster:"video/historia-portada.jpg", titol:"84 anys d'història" },
  directiva: { foto:"img/equips/directiva.jpg", text:"Equip directiu de la temporada 2026/27.",
    // [càrrec, nom]. El president surt de club.president.
    junta: [["Vicepresidenta","Maria Ramis"],["Secretari","Maties Ramis"],["Tresorer","Tomeu Xavier"],
      ["Vocal","Maties Gámez"],["Vocal","Tomeu Ripoll"],["Vocal","Martina Fernández de Heredia"],["Vocal","Joan Miquel Riutort"],["Vocal","Jaume Ripoll"],["Vocal","Paula Perelló"]] }
};
