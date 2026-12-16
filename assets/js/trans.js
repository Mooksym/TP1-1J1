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
  } else if (lang == "fr") {
    oTrans.lang = "fr";
    oTrans.credit = "Crédits";
    oTrans.menuPlay = "Jouer";
    oTrans.menuSetting = "Paramètres";
    oTrans.gameMenuQuit = "Quitter";
    oTrans.coder = "Code par : Justin Boissonneault";
    oTrans.asseter = "Ressources par : Justin Boissonneault";
    oTrans.mather = "Aide mathématique : Stéphane Delattre";
    oTrans.translator = "Traductions par :";
    oTrans.translator1 = "Justin Boissonneault";
    oTrans.translator2 = "davthegl1tchy0ne";
    oTrans.paramMusic = "Musique :";
    oTrans.paramSound = "Effets sonores :";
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
