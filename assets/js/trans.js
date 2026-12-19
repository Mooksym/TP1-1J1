function loadTranslations(lang) {
  let oTrans = {
    lang: "fr",
    credit: "Crédits",
    menuPlay: "Jouer",
    menuSetting: "Paramètres",
    gameMenuQuit: "Quitter",
    coder: "Code par : Justin Boissonneault",
    asseter: "Ressources par : Justin Boissonneault",
    mather: "Traductions par :",
    translator: "Translation by:",
    translator1: "Justin Boissonneault",
    translator2: "davthegl1tchy0ne",
    paramMusic: "Musique :",
    paramSound: "Effets sonores :",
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
    oTrans.inventory.active = "Active :";
  } else if (lang == "fr") {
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
