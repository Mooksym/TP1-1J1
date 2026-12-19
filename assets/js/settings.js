//-----------//
// VARIABLES //
//-----------//
let oParamMusicSlider = {
  x: 320,
  y: 210,
  width: 400,
  height: 5,
  slider: {
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    selected: false,
  },
};

let oParamSoundSlider = {
  x: 320,
  y: 260,
  width: 400,
  height: 5,
  slider: {
    x: 0,
    y: 0,
    width: 40,
    height: 40,
    selected: false,
  },
};

let oParamClearSaveButton = {
  x: 50,
  y: 510,
  width: 250,
  height: 60,
  scale: 30,
};

//----------------//
// INITIALISATION //
//----------------//
function settingsInit() {
  oParamMusicSlider.slider.x = oParamMusicSlider.x + 40 * (nMusicVolume * 10) - 20;
  oParamMusicSlider.slider.y = oParamMusicSlider.y + 2 - 20;

  oParamSoundSlider.slider.x = oParamSoundSlider.x + 40 * (nSoundVolume * 10) - 20;
  oParamSoundSlider.slider.y = oParamSoundSlider.y + 2 - 20;
}

//--------//
// BOUCLE //
//--------//
function settingsLoop() {
  ctx.drawImage(oGameBg, 0, 0);
  drawGameMenuX();

  ctx.font = "90px " + sSansSerif;
  ctx.textAlign = "left";
  ctx.fillStyle = oPalette.timee3;
  ctx.fillText(`${oTrans.menuSetting}`, 50, 150);

  ctx.font = "20px " + sSansSerif;
  ctx.fillStyle = oPalette.screen1;
  ctx.fillText(`${oTrans.paramMusic}`, 50, 220);
  ctx.fillText(`${oTrans.paramSound}`, 50, 270);

  paramDrawMusic();
  paramDrawSound();
  paramDrawClearButton();
}

function paramDrawMusic() {
  ctx.fillStyle = oPalette.timee2;
  ctx.fillRect(oParamMusicSlider.x, oParamMusicSlider.y, oParamMusicSlider.width, oParamMusicSlider.height);

  let bHover = detectMouse(oParamMusicSlider.slider);
  if (bHover || oParamMusicSlider.slider.selected) {
    ctx.fillStyle = oPalette.screen2;
  } else {
    ctx.fillStyle = oPalette.screen1;
  }
  ctx.strokeStyle = oPalette.timee1;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(oParamMusicSlider.slider.x + 20, oParamMusicSlider.slider.y);
  ctx.lineTo(oParamMusicSlider.slider.x + 40, oParamMusicSlider.slider.y + 20);
  ctx.lineTo(oParamMusicSlider.slider.x + 20, oParamMusicSlider.slider.y + 40);
  ctx.lineTo(oParamMusicSlider.slider.x, oParamMusicSlider.slider.y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.font = "20px " + sSansSerif;
  ctx.fillStyle = oPalette.screen1;
  ctx.textAlign = "right";
  ctx.fillText(`${nMusicVolume * 100}%`, 810, 220);
}

function paramDrawSound() {
  ctx.fillStyle = oPalette.timee2;
  ctx.fillRect(oParamSoundSlider.x, oParamSoundSlider.y, oParamSoundSlider.width, oParamSoundSlider.height);

  let bHover = detectMouse(oParamSoundSlider.slider);
  if (bHover || oParamSoundSlider.slider.selected) {
    ctx.fillStyle = oPalette.screen2;
  } else {
    ctx.fillStyle = oPalette.screen1;
  }
  ctx.strokeStyle = oPalette.timee1;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(oParamSoundSlider.slider.x + 20, oParamSoundSlider.slider.y);
  ctx.lineTo(oParamSoundSlider.slider.x + 40, oParamSoundSlider.slider.y + 20);
  ctx.lineTo(oParamSoundSlider.slider.x + 20, oParamSoundSlider.slider.y + 40);
  ctx.lineTo(oParamSoundSlider.slider.x, oParamSoundSlider.slider.y + 20);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.font = "20px " + sSansSerif;
  ctx.fillStyle = oPalette.screen1;
  ctx.textAlign = "right";
  ctx.fillText(`${nSoundVolume * 100}%`, 810, 270);
}

function paramDrawClearButton() {
  ctx.font = "20px " + sSansSerif;
  ctx.fillStyle = oPalette.screen1;
  ctx.textAlign = "left";
  ctx.fillText(`${oTrans.paramClear}`, 50, 500);

  let bHover = detectMouse(oParamClearSaveButton);

  if (bHover) {
    buttonStyle2(
      oParamClearSaveButton.x,
      oParamClearSaveButton.y,
      oParamClearSaveButton.width,
      oParamClearSaveButton.height,
      oParamClearSaveButton.scale,
    );

    ctx.fillStyle = oPalette.screen3;
    ctx.textAlign = "center";
    ctx.font = "bold 25px " + sSansSerif;
    ctx.fillText(
      oTrans.paramClearButton,
      oParamClearSaveButton.x + oParamClearSaveButton.width / 2 + 2,
      oParamClearSaveButton.y + 37 + oParamClearSaveButton.scale / 10,
    );
  } else {
    buttonStyle1(
      oParamClearSaveButton.x,
      oParamClearSaveButton.y,
      oParamClearSaveButton.width,
      oParamClearSaveButton.height,
      oParamClearSaveButton.scale,
    );

    ctx.fillStyle = oPalette.screen1;
    ctx.textAlign = "center";
    ctx.font = "bold 25px " + sSansSerif;
    ctx.fillText(oTrans.paramClearButton, oParamClearSaveButton.x + oParamClearSaveButton.width / 2 + 2, oParamClearSaveButton.y + 37);
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function settingsOnClick() {
  settingsXOnClick();
  settingsMoveMusicSliders();
  settingsMoveSoundSliders();
  settingsClearButtonOnClick();
}

function settingsXOnClick() {
  let bClicked = detectGameMenuMouse(oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    soundButtonClick();
    if (sPageSource === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "menu";
    }
  }
}

function settingsMoveMusicSliders() {
  let bClicked = detectMouse(oParamMusicSlider);

  if (bClicked) {
    soundButtonClick();
    oParamMusicSlider.slider.x = nMousePosX - 20;
    nMusicVolume = Math.round((oParamMusicSlider.slider.x + 20 - oParamMusicSlider.x) / 40) / 10;
  }
}
function settingsMoveSoundSliders() {
  let bClicked = detectMouse(oParamSoundSlider);

  if (bClicked) {
    soundButtonClick();
    oParamSoundSlider.slider.x = nMousePosX - 20;
    nSoundVolume = Math.round((oParamSoundSlider.slider.x + 20 - oParamSoundSlider.x) / 40) / 10;
  }
}

function settingsClearButtonOnClick() {
  let bClicked = detectMouse(oParamClearSaveButton);

  if (bClicked) {
    soundButtonClick();
    clearSave();
  }
}

//----------------//
// SOURIS APPUYÉE //
//----------------//
function settingsSliderOnMouseDown() {
  if (oParamMusicSlider.slider.selected) {
    oParamMusicSlider.slider.x = nMousePosX - 20;
    if (oParamMusicSlider.slider.x + 20 < oParamMusicSlider.x) {
      oParamMusicSlider.slider.x = oParamMusicSlider.x - 20;
    } else if (oParamMusicSlider.slider.x + 20 > oParamMusicSlider.x + oParamMusicSlider.width) {
      oParamMusicSlider.slider.x = oParamMusicSlider.x + oParamMusicSlider.width - 20;
    }
    nMusicVolume = Math.round((oParamMusicSlider.slider.x + 20 - oParamMusicSlider.x) / 40) / 10;
    soundsUpdateVolumes();
  }

  if (oParamSoundSlider.slider.selected) {
    oParamSoundSlider.slider.x = nMousePosX - 20;
    if (oParamSoundSlider.slider.x + 20 < oParamSoundSlider.x) {
      oParamSoundSlider.slider.x = oParamSoundSlider.x - 20;
    } else if (oParamSoundSlider.slider.x + 20 > oParamSoundSlider.x + oParamSoundSlider.width) {
      oParamSoundSlider.slider.x = oParamSoundSlider.x + oParamSoundSlider.width - 20;
    }
    nSoundVolume = Math.round((oParamSoundSlider.slider.x + 20 - oParamSoundSlider.x) / 40) / 10;
    soundsUpdateVolumes();
  }
}

//---------------//
// SOURIS LACHÉE //
//---------------//
function settingsOnMouseUp() {
  oParamMusicSlider.slider.selected = false;
  oParamSoundSlider.slider.selected = false;
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function settingsOnKeyUp(event) {
  if (event.key === "Escape") {
    if (sPageSource === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "menu";
    }
  }
}
