function loadTranslations(lang) {
  let oTrans = {
    credit: "Crédits",
    menuPlay: "Jouer",
    menuSetting: "Paramètres",
    gameMenuQuit: "Quitter",
    coder: "Code par : Justin Boissonneault",
    asseter: "Ressources par : Justin Boissonneault",
    mather: "Aide mathématique par : Stéphane Delattre",
    translator: "Translation by:",
    translator1: "Justin Boissonneault",
    translator2: "davthegl1tchy0ne",
    paramMusic: "Musique :",
    paramSound: "Effets sonores :",
    paramClear: "Supprimer la sauvegarde?",
    paramClearButton: "Supprimer",
    timee: [
      {
        name: "TIM-EE Mauve",
        desc: "Génération passive",
      },
      {
        name: "TIM-EE Turquoise",
        desc: "Plus d'énergie chaque click",
      },
      {
        name: "TIM-EE Vert",
        desc: "Plus de chance",
      },
      {
        name: "TIM-EE Bleu",
        desc: "Active la pluie d'énergie",
      },
      {
        name: "TIM-EE Doré",
        desc: "Multiplicateur global",
      },
    ],
    inventory: {
      active: "Actifs :",
      level: "Niveau :",
    },
    gen: {
      ask: `Lancer le générateur?`,
    },
  };

  // Traduction
  if (lang == "en") {
    oTrans.lang = "en";
    oTrans.credit = "Credits";
    oTrans.menuPlay = "Play";
    oTrans.menuSetting = "Settings";
    oTrans.gameMenuQuit = "Save & Quit";
    oTrans.coder = "Code by: Justin Boissonneault";
    oTrans.asseter = "Assets by: Justin Boissonneault";
    oTrans.mather = "Math helper: Stéphane Delattre";
    oTrans.translator = "Translation by:";
    oTrans.translator1 = "Justin Boissonneault";
    oTrans.translator2 = "davthegl1tchy0ne";
    oTrans.paramMusic = "Music:";
    oTrans.paramSound = "Sound:";
    oTrans.paramClear = "Delete the save?";
    oTrans.paramClearButton = "Delete";
    // TIM-EE
    oTrans.timee[0].name = "Purple TIM-EE";
    oTrans.timee[0].desc = "Passive generation";
    oTrans.timee[1].name = "Torquoise TIM-EE";
    oTrans.timee[1].desc = "More energy per click";
    oTrans.timee[2].name = "Green TIM-EE";
    oTrans.timee[2].desc = "More luck";
    oTrans.timee[3].name = "Blue TIM-EE";
    oTrans.timee[3].desc = "Activates the energy rain";
    oTrans.timee[4].name = "Golden TIM-EE";
    oTrans.timee[4].desc = "Global multiplier";
    // Inventaire
    oTrans.inventory.active = "Active :";
    oTrans.inventory.level = "Level :";
    // Générateur
    oTrans.gen.ask = "Activate generator?";
  } else if (lang == "fr") {
    oTrans.lang = "fr";
  } else if (lang == "ru") {
    oTrans.lang = "ru";
    oTrans.credit = "Титры";
    oTrans.menuPlay = "Играть";
    oTrans.menuSetting = "Настройки";
    oTrans.gameMenuQuit = "Выйти";
    oTrans.coder = "Код: Justin Boissonneault";
    oTrans.asseter = "Ресурсы: Justin Boissonneault";
    oTrans.mather = "Помощь с математикой:: Stéphane Delattre";
    oTrans.translator = "Переводы:";
    oTrans.translator1 = "Justin Boissonneault";
    oTrans.translator2 = "davthegl1tchy0ne";
  }

  return oTrans;
}
