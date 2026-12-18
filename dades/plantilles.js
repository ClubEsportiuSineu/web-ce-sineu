// Plantilles i cossos tècnics de la temporada 2026/27.
// Font: llistat de la presentació dels equips (30/10/2026). PENDENT DE REVISAR pel club.
// Format: "dorsal Nom" (el dorsal és opcional). Per canviar un jugador, editau-ne la línia.
window.PLANTILLES = {
  revisat: false,
  font: "Presentació dels equips, 30 d'octubre de 2026",
  equips: {
    "primer": {
      revisat: true, // llista de fitxes de la FFIB revisada pel club (16/12/2026); dorsals de les actes FFIB (18/12/2026)
      jugadors: ["1 Angel Sánchez","3 Jaume Ferrer","4 Marc Puigròs","5 Domingo Blesa","6 Francesc Bennassar","7 Julià Ferriol","8 Javier Mestre","9 Marc Esteve","10 Juan José Romero","11 Josep Jaume Bonnín","12 Matias Ramis","13 Pep Oliver","14 Toni Torres","15 Joan Coll","17 Pedro González","18 Bernat Cantallops","19 Mateu Serra","20 Joan Francesc Vaquer","21 Bruno Romero","22 Yeison Salazar","23 Íker Silva","24 Josep Gili","26 Saad Lakhal","28 Alejandro Fernández de Heredia"],
      tecnics: [["Amador Gacías","Entrenador"],["Josep Joan Arrom","Segon entrenador"],["Mikel Oroz","Preparador físic"],["Damià Perelló","Ajudant"],["Giuseppe Ghiani","Fisioterapeuta"],["Miquel Parets","Delegat"],["Jaume B. Ferrer","Delegat"]]
    },
    "femeni": {
      revisat: true, // fitxes FFIB; dorsals segons les actes (16/12/2026). Ayla i Marina Tocho també juguen al filial.
      jugadors: ["1 Bàrbara Rigo","3 Alex Villodres","4 Núria Santiago","5 Catalina Vives","6 Maria M. Llompart","7 Maria M. Mercer","8 Marta Roldán","9 Ayla Walker","10 Catalina Maria Crespí","13 Henar Gallardo","14 Marina Tocho","15 Maria Fernández de Heredia","16 Martina Fernández de Heredia","17 Anna Leni Castellví","19 Rosa Bergas","20 Marta Barceló","21 Maria Bel Garrido","23 Paula Bauzá","24 Aina Deyà"],
      tecnics: [["Juan Gómez","Cos tècnic"],["Matías Gámez","Cos tècnic"],["Juan Ramon Garcia","Entrenador de porteres"],["Pedro Bergas","Delegat"],["Sebastián Crespí","Delegat"]]
    },
    "filial": {
      jugadors: ["3 Joan Arnau","4 Tià","5 Joan Crespí","6 Toni Socias","7 Joan Ignasi","8 Joan Miquel","9 Jaume Ripoll","10 Jaume Marquesí","11 Llorenç","13 Rafel Marc","14 Marc Quevedo","15 Josep Miquel","17 Guillem Adrover","20 Pablo","21 Joan Ferriol","22 Luis Antonio","23 Marc Socias","24 Rudi","26 Pere Oliver","Buri","Sergi Tolo","Blesa"],
      tecnics: [["Tomeu Ripoll","Cos tècnic"],["Rafel Dimoni","Cos tècnic"],["Maties Tuni","Cos tècnic"],["Guillem Cantallops","Cos tècnic"]]
    },
    "femeni-filial": {
      jugadors: ["1 Marina Frau","2 Llúcia Nadal","3 Àngela Llabrés","4 Marina Tocho","5 Joana Mestre","6 Neus Diana","7 Maria Àngels Real","8 Ayla Walker","9 Agnès Munar","10 Dámaris Cuartero","11 Aina Gelabert","12 Marina Ruz","13 Kiowa Bermejo","14 Esperança Ques","15 Mireia Ximelis","16 Barbara Loyza","17 Mariona Mateu","18 Clàudia Riu","19 Joana Maria Mas","20 Maria Magdalena Ensenyat","21 Catalina Barceló","22 Cati Perelló","23 Joana Maria Bergues"],
      tecnics: [["Jaume B. Ferrer","Entrenador"],["Joan Ramon","Cos tècnic"],["Joana Vives","Cos tècnic"],["Mar Nadal","Cos tècnic"],["Maria Fernández","Cos tècnic"],["Jaume Rigo","Cos tècnic"]]
    },
    "juvenil": {
      jugadors: ["1 Pere Ramos","3 Vicente","4 Marc Ramos","5 Toni Moragues","6 Jaume Jaume","7 Damià Comas","8 Miquel Socias","9 Joan Sabina","10 Nico","11 Camilo","13 Ali","14 Biel Genestra","15 Pau Saenz","16 David","17 Maimai","18 Josep Sastre","19 Jorge","20 Josep Crespí","21 Pere Llabrés","22 Titi","23 Johan","24 Miquel Horrach"],
      tecnics: [["Miquel Parets","Cos tècnic"],["Jaume Ripoll","Cos tècnic"],["Pep Joan","Cos tècnic"]]
    },
    "cadet": {
      jugadors: ["1 Joan Marc","2 Mohamed El Jouhri","3 Martí Llabrés","4 Aron","5 Sergi Figuerola","6 Adrià Vanrell","7 Ayoub Azar","8 Maties Gayà","9 Jaume Mestre","10 Ayoub El Handy","11 Ayman Kalloubi","12 Santi Medina","14 Martí Santandreu","16 Alan","19 Adam Lachkar","21 Guillem Català","22 Rayan","23 Pau Cardell","Mateo","Abdelrarhim"],
      tecnics: [["Rubén Martínez","Entrenador"],["Salva Soler","Entrenador"]]
    },
    "infantil-2": {
      jugadors: ["Tomeu Torres","Jordi Valles","Marc Parra","Mouad","Eric González","Joan Toni","Jordi Cladera","Nils","Rida","Toni","Jan","Marc Barceló","Marc Seguido","Víctor","Rodrigo","Andreu","Thomas","Ayoub","Zhivog","Eric"],
      tecnics: [["Josep Gili","Cos tècnic"],["Joan Tugores","Cos tècnic"]]
    },
    "infantil-1": {
      jugadors: ["Abdellah El Jouhri","Miquel Coll","Biel Alomar","Anas El Jouhri","Donato David Ramírez","Reda Fagrache","Lluc Cardell","Toni Valero","Xim Mateu","Tomeu Coll","Martin Riu","Hamza Zammouri","Roc Jurado","Nos Phatthalasai","Aran Munar","Álvaro Diana","Ander Picornell"],
      tecnics: [["Toni Moragues","Entrenador"],["Joan Arnau Fontcuberta","Entrenador"]]
    },
    "alevi-infantil-femeni": {
      jugadors: ["16 Catalina","17 Maria Magdalena","18 Maria del Mar","19 Núria","20 Inés","21 Maria","22 Fiona","23 Kloe","24 Emili","25 Llúcia","26 Daniela"],
      tecnics: [["Maria Bel","Entrenadora"]]
    },
    "alevi-2": {
      jugadors: ["1 Luca","2 Tomeu","3 Yuriy","4 Sergio","5 Kristian","6 Joan Ripoll","7 Adrià","8 Pep Curro","9 Ayun","10 Aleix","13 Toni","14 Miquel","15 Tim","16 Joan Tugores","Filip"],
      tecnics: [["Juanjo Matemales","Cos tècnic"],["Damià Comas","Cos tècnic"],["Jaume Ripoll","Cos tècnic"]]
    },
    "alevi-1": {
      jugadors: ["1 Gerard","2 Roc","3 Sergi","4 Tomeu","5 Jano","6 Hugo","7 Izan","8 Sion","9 Adrià","10 Marc","11 Antonio","12 Marco","13 Jordi","14 Dylan","15 Saffedin","16 Mateo"],
      tecnics: [["Maties Ramis","Cos tècnic"],["Joan Miquel Riutort","Cos tècnic"]]
    },
    "benjami-2": {
      jugadors: ["Pere Joan","Jaume Barceló","Nael","Roc","Amine","Jan","Charaf","Anas","Jordi","Joan","Mati","Biel","Biel Francesc"],
      tecnics: [["Josep Miquel Santandreu","Entrenador"],["Jaume Bauzà","Entrenador"]]
    },
    "benjami-1": {
      jugadors: ["Lluís Ferrer","Carmen Ferrer","Martina","Noel Puig","Lerroy","Jon","Gerard Ramos","Bruno Díaz","Àngel Carbonell","Jim Gunter","Soufian","Hugo","Júlia","Emma","Lorenzo"],
      tecnics: [["Miquel Nicolau","Entrenador"],["Joan Miquel","Entrenador"]]
    },
    "prebenjami-2": {
      jugadors: ["Jordi","Hèctor","Pau","Kylian","Youssef","Pere","Tomeu","Magí","Flavio","Nil","Zayd","Imram","Jan","Marc","Kayden","Amir"],
      tecnics: [["Marta Roldán","Entrenadora"],["Marta Serra","Entrenadora"],["Rubén Martínez","Entrenador"]]
    },
    "prebenjami-1": {
      jugadors: ["Lluc","Feliu","Sergi","Pere Massutí","Hakim","Roc","Pere Antoni","Jordi","Pau","Xavi","Elio","Yliia"],
      tecnics: [["Tomeu Xavier","Entrenador"],["Jaume Jaume","Entrenador"],["Tomeu Ripoll","Entrenador"]]
    },
    "escoleta": {
      grups: [
        { nom: "Escoleta 3 anys (2023)", jugadors: ["Pau","Aina","Guillem","Matthew","Núria","Xavier","Roc","Adrià Tugores"], tecnics: [["Marina","Entrenadora"],["Agnès","Entrenadora"]] },
        { nom: "Escoleta 4 anys (2022)", jugadors: ["Àngel","Teseu","Àfrica","Matias","Gael","Pau","Miquel"], tecnics: [["Martina Fernàndez","Entrenadora"],["Tomeu Ripoll","Entrenador"]] },
        { nom: "Escoleta 5 anys (2021)", jugadors: ["Pep Alzina","Guillem Alzina","Martí Gacias","Toni","Pere","Júlia","Anas","Rafel Oliver","Lluís"], tecnics: [["Sergi Tomeu Pons","Entrenador"],["Maties Ramis","Entrenador"]] }
      ]
    }
  }
};
