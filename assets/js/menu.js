let oMenuTimEE = {
  width: 400,
  height: 341,
  x: -60,
  y: -80,
  rotation: -42,
  animTime: 0,
  image: new Image(),
  src: "./assets/img/menuTimEE.svg",
};

let oMenuPlayButton = {
  width: 500,
  height: 100,
  x: 0,
  y: 325,
  scale: 50,
  pressed: false,
};

let oMenuSettingButton = {
  width: 500,
  height: 100,
  x: 0,
  y: 450,
  scale: 50,
  pressed: false,
};

function menuInit() {
  oMenuTimEE.image.src = oMenuTimEE.src;
  oMenuPlayButton.x = (oCanvas.width / 3) * 2 - oMenuPlayButton.width / 2;
  oMenuSettingButton.x = (oCanvas.width / 3) * 2 - oMenuSettingButton.width / 2;

  if (!bMuted) {
    oMuteButton.image.src = oMuteButton.src;
  } else {
    oMuteButton.image.src = oMuteButton.srcMuted;
  }
}
function menuLoop() {
  ctx.drawImage(oGameBg, 0, 0);

  // Bouton jouer
  oMenuPlayButton.pressed = detectMouse(oMenuPlayButton);
  if (!oMenuPlayButton.pressed) {
    buttonStyle1(oMenuPlayButton.x, oMenuPlayButton.y, oMenuPlayButton.width, oMenuPlayButton.height, oMenuPlayButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 50px " + sSansSerif;
    ctx.fillText(oTrans.menuPlay, oMenuPlayButton.x + oMenuPlayButton.width / 2, oMenuPlayButton.y + 65);
  } else {
    buttonStyle2(oMenuPlayButton.x, oMenuPlayButton.y, oMenuPlayButton.width, oMenuPlayButton.height, oMenuPlayButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 50px " + sSansSerif;
    ctx.fillText(oTrans.menuPlay, oMenuPlayButton.x + oMenuPlayButton.width / 2, oMenuPlayButton.y + 65 + oMenuPlayButton.scale / 10);
  }

  // Bouton de paramêtre
  oMenuSettingButton.pressed = detectMouse(oMenuSettingButton);
  if (!oMenuSettingButton.pressed) {
    buttonStyle1(oMenuSettingButton.x, oMenuSettingButton.y, oMenuSettingButton.width, oMenuSettingButton.height, oMenuSettingButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 50px " + sSansSerif;
    ctx.fillText(oTrans.menuSetting, oMenuSettingButton.x + oMenuSettingButton.width / 2, oMenuSettingButton.y + 65);
  } else {
    buttonStyle2(oMenuSettingButton.x, oMenuSettingButton.y, oMenuSettingButton.width, oMenuSettingButton.height, oMenuSettingButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 50px " + sSansSerif;
    ctx.fillText(oTrans.menuSetting, oMenuSettingButton.x + oMenuSettingButton.width / 2, oMenuSettingButton.y + 65 + oMenuSettingButton.scale / 10);
  }

  // Bouton de crédits
  oCreditButton.pressed = detectMouse(oCreditButton);
  if (!oCreditButton.pressed) {
    buttonStyle1(oCreditButton.x, oCreditButton.y, oCreditButton.width, oCreditButton.height, oCreditButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 25px " + sSansSerif;
    ctx.fillText(oTrans.credit, oCreditButton.x + oCreditButton.width / 2 + 2, oCreditButton.y + 37);
  } else {
    buttonStyle2(oCreditButton.x, oCreditButton.y, oCreditButton.width, oCreditButton.height, oCreditButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 25px " + sSansSerif;
    ctx.fillText(oTrans.credit, oCreditButton.x + oCreditButton.width / 2 + 2, oCreditButton.y + 37 + oCreditButton.scale / 10);
  }

  // Bouton couper l'audio
  oMuteButton.pressed = detectMouse(oMuteButton);
  if (!oMuteButton.pressed) {
    buttonStyle1(oMuteButton.x, oMuteButton.y, oMuteButton.width, oMuteButton.height, oMuteButton.scale);
    ctx.drawImage(oMuteButton.image, oMuteButton.x + 18, oMuteButton.y + 12, 35, 35);
  } else {
    buttonStyle2(oMuteButton.x, oMuteButton.y, oMuteButton.width, oMuteButton.height, oMuteButton.scale);
    ctx.drawImage(oMuteButton.image, oMuteButton.x + 18, oMuteButton.y + 12 + oMuteButton.scale / 10, 35, 35);
  }

  // Bouton de traduction
  oTransButton.pressed = detectMouse(oTransButton);
  if (!oTransButton.pressed) {
    buttonStyle1(oTransButton.x, oTransButton.y, oTransButton.width, oTransButton.height, oTransButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 25px " + sSansSerif;
    ctx.fillText(oTrans.lang, oTransButton.x + oTransButton.width / 2 + 2, oTransButton.y + 37);
  } else {
    buttonStyle2(oTransButton.x, oTransButton.y, oTransButton.width, oTransButton.height, oTransButton.scale);
    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = `bold 25px ${sSansSerif}`;
    ctx.fillText(oTrans.lang, oTransButton.x + oTransButton.width / 2 + 2, oTransButton.y + 37 + oTransButton.scale / 10);
  }

  // Title
  ctx.textAlign = "right";
  ctx.fillStyle = oPalette.timee3;
  ctx.font = "bold 90px " + sSansSerif;
  ctx.fillText("Timergia", oCanvas.width - 50, 210);
  ctx.fillText("Casino", oCanvas.width - 50, 290);

  menuDrawTimee();
}

function menuDrawTimee() {
  let nOffset = smoothAnimation(30, oMenuTimEE, 240);

  ctx.drawImage(oMenuTimEE.image, oMenuTimEE.x, oMenuTimEE.y + nOffset, oMenuTimEE.width, oMenuTimEE.height);
}

//----------------------------//
// LORS D'UN CLIC SUR LE MENU //
//----------------------------//
function menuOnCick() {
  detectMuteClick();
  detectTransClick();
  menuCreditsOnClick();

  detectPlayClick();
  menuSettingOnClick();
  oSoundBackground.play();
}

function detectMuteClick() {
  let bMuteClicked = detectMouse(oMuteButton);

  if (bMuteClicked && !bMuted) {
    soundButtonClick();
    oMuteButton.image.src = oMuteButton.srcMuted;
    bMuted = true;
    soundsUpdateVolumes();
  } else if (bMuteClicked && bMuted) {
    soundButtonClick();
    oMuteButton.image.src = oMuteButton.src;
    bMuted = false;
    soundsUpdateVolumes();
  }
}

function detectTransClick() {
  let bTransClicked = detectMouse(oTransButton);

  if (bTransClicked && lang === "fr") {
    soundButtonClick();
    lang = "en";
  } else if (bTransClicked && lang === "en") {
    soundButtonClick();
    lang = "ru";
  } else if (bTransClicked && lang === "ru") {
    soundButtonClick();
    lang = "fr";
  }
  oTrans = loadTranslations(lang);
}

function menuCreditsOnClick() {
  let bClicked = detectMouse(oCreditButton);

  if (bClicked) {
    soundButtonClick();
    sGameStatus = "credits";
    sPageSource = "menu";
  }
}

function detectPlayClick() {
  let bPlayClicked = detectMouse(oMenuPlayButton);

  if (bPlayClicked) {
    soundButtonClick();
    sGameStatus = "game";
  }
}

function menuSettingOnClick() {
  let bClicked = detectMouse(oMenuSettingButton);

  if (bClicked) {
    soundButtonClick();
    sGameStatus = "settings";
    sPageSource = "menu";
  }
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function menuOnKeyUp(event) {}
