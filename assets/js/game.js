//------------------//
// VARIABLES DE JEU //
//------------------//
nEnergy = 0;

// ÉLÉMENTS D'INTERFACE

//----------------------//
// ÉLÉMENTS D'INTERFACE //
//----------------------//
let oGameUI = new Image();
oGameUI.src = "./assets/img/game_ui.webp";

let oLightnings = {
  lightnings: [],
  image: new Image(),
  src: "./assets/img/lightning.svg",
};
oLightnings.image.src = oLightnings.src;

let oGameEnergyCell = {
  aRect: [
    {
      x: 390,
      y: 179,
      width: 208,
      height: 344,
    },
    {
      x: 370,
      y: 525,
      width: 250,
      height: 32,
    },
    {
      x: 362,
      y: 556,
      width: 265,
      height: 45,
    },
  ],
};

let oRedButton = {
  x: 470,
  y: 517,
  width: 58,
  height: 28,
  image: new Image(),
  src: "./assets/img/red_button.svg",
  imagePressed: new Image(),
  srcPressed: "./assets/img/red_button_pressed.svg",
};
oRedButton.image.src = oRedButton.src;
oRedButton.imagePressed.src = oRedButton.srcPressed;

let oCable1 = {
  x: 172,
  y: 128,
  width: 196,
  height: 475,
  image: new Image(),
  src: "./assets/img/cable_1.svg",
  visible: true,
};
oCable1.image.src = oCable1.src;

let oCable2 = {
  x: 168,
  y: 307,
  width: 226,
  height: 296,
  image: new Image(),
  src: "./assets/img/cable_2.svg",
  visible: false,
};
oCable2.image.src = oCable2.src;

let oCable3 = {
  x: 168,
  y: 473,
  width: 217,
  height: 129,
  image: new Image(),
  src: "./assets/img/cable_3.svg",
  visible: false,
};
oCable3.image.src = oCable3.src;

let oGameMenuMenuBar = {
  x: 0,
  y: 0,
  width: 90,
  height: 57,
  image: new Image(),
  src: "./assets/img/gameMenuBar.webp",
  imagePressed: new Image(),
  srcPressed: "./assets/img/gameMenuBarPressed.webp",
};
oGameMenuMenuBar.image.src = oGameMenuMenuBar.src;
oGameMenuMenuBar.imagePressed.src = oGameMenuMenuBar.srcPressed;

let oGameMenuMenuX = {
  x: 0,
  y: 0,
  width: 90,
  height: 57,
  image: new Image(),
  src: "./assets/img/gameMenuX.webp",
  imagePressed: new Image(),
  srcPressed: "./assets/img/gameMenuXPressed.webp",
};
oGameMenuMenuX.image.src = oGameMenuMenuX.src;
oGameMenuMenuX.imagePressed.src = oGameMenuMenuX.srcPressed;

// ÉCRANS
let oGameTimeeDisplay = {
  pos: [
    {
      x: 0,
      y: 84,
      imageX: 15,
      imageY: 84,
      width: 156,
      height: 110,
      active: true,
    },
    {
      x: 0,
      y: 258,
      imageX: 15,
      imageY: 258,
      width: 156,
      height: 110,
      active: false,
    },
    {
      x: 0,
      y: 430,
      imageX: 15,
      imageY: 430,
      width: 156,
      height: 110,
      active: false,
    },
  ],
  imageWidth: 128,
  imageHeight: 85,
  height: 85,
  image: new Image(),
  src: "./assets/img/screens/tim-eeDisplay.webp",
  imageHover: new Image(),
  srcHover: "./assets/img/screens/tim-eeDisplayHover.webp",
};
oGameTimeeDisplay.imageHover.src = oGameTimeeDisplay.srcHover;
oGameTimeeDisplay.image.src = oGameTimeeDisplay.src;

let oGameTimeeInfoDisplay = {
  pos: [
    {
      x: 15,
      y: 196,
      width: 128,
      height: 27,
    },
    {
      x: 15,
      y: 370,
      width: 128,
      height: 27,
    },
    {
      x: 15,
      y: 542,
      width: 128,
      height: 27,
    },
  ],
  width: 128,
  height: 27,
  image: new Image(),
  src: "./assets/img/screens/tim-eeUpDisplay.webp",
  imageHover: new Image(),
  srcHover: "./assets/img/screens/tim-eeUpDisplayHover.webp",
};
oGameTimeeInfoDisplay.imageHover.src = oGameTimeeInfoDisplay.srcHover;
oGameTimeeInfoDisplay.image.src = oGameTimeeInfoDisplay.src;

let oGameEnergyDisplay = {
  x: 761,
  y: 4,
  width: 134,
  height: 44,
  image: new Image(),
  src: "./assets/img/screens/energyDisplay.webp",
  imageHover: new Image(),
  srcHover: "./assets/img/screens/energyDisplayHover.webp",
};
oGameEnergyDisplay.imageHover.src = oGameEnergyDisplay.srcHover;
oGameEnergyDisplay.image.src = oGameEnergyDisplay.src;

let oGameGenerator = {
  x: 741,
  y: 132,
  width: 148,
  height: 126,
  imageX: 758,
  imageY: 146,
  imageWidth: 114,
  imageHeight: 73,
  image: new Image(),
  src: "./assets/img/screens/generator.webp",
  imageHover: new Image(),
  srcHover: "./assets/img/screens/generatorHover.webp",
};
oGameGenerator.imageHover.src = oGameGenerator.srcHover;
oGameGenerator.image.src = oGameGenerator.src;

//------------------------------------------------------------------------------//

//---------------//
// BOUCLE DE JEU //
//---------------//
function gameLoop() {
  gameDisplay();
  gameEnergyCellHover();
}

function gameDisplay() {
  oContext.drawImage(oGameBg, 0, 0);

  // AFFICHER CABLES
  drawCable(oCable1);
  drawCable(oCable2);
  drawCable(oCable3);

  // AFFICHER ÉCRANS
  gameDrawTimeeDisplay();
  gameDrawTimeeInfoDisplay();
  gameDrawEnergyDisplay();
  gameDrawGeneratorDisplay();

  drawGameMenuBar();

  oContext.drawImage(oGameUI, 0, 0);

  gameDrawRedButton();

  gameDrawLightning();

  let sShownEnergy = formatBigNumber(nEnergy);
  oContext.font = `25px ${sSegment}`;
  oContext.fillStyle = sTimeeColor2;
  oContext.textAlign = "right";
  oContext.fillText(sShownEnergy, 883, 38);
}

function drawCable(data) {
  if (data.visible) {
    oContext.drawImage(data.image, data.x, data.y, data.width, data.height);
  }
}

function gameDrawTimeeDisplay() {
  for (let i = 0; i < oGameTimeeDisplay.pos.length; i++) {
    let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameTimeeDisplay.pos[i]) : false;
    let oImageDrawn;

    if (bHover) {
      oImageDrawn = oGameTimeeDisplay.imageHover;
    } else {
      oImageDrawn = oGameTimeeDisplay.image;
    }

    oContext.drawImage(
      oImageDrawn,
      oGameTimeeDisplay.pos[i].imageX,
      oGameTimeeDisplay.pos[i].imageY,
      oGameTimeeDisplay.imageWidth,
      oGameTimeeDisplay.imageHeight,
    );
  }
}

function gameDrawTimeeInfoDisplay() {
  for (let i = 0; i < oGameTimeeInfoDisplay.pos.length; i++) {
    let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameTimeeInfoDisplay.pos[i]) : false;
    let oImageDrawn;

    if (bHover) {
      oImageDrawn = oGameTimeeInfoDisplay.imageHover;
    } else {
      oImageDrawn = oGameTimeeInfoDisplay.image;
    }

    oContext.drawImage(
      oImageDrawn,
      oGameTimeeInfoDisplay.pos[i].x,
      oGameTimeeInfoDisplay.pos[i].y,
      oGameTimeeInfoDisplay.pos[i].width,
      oGameTimeeInfoDisplay.pos[i].height,
    );
  }
}

function gameDrawEnergyDisplay() {
  oContext.drawImage(oGameEnergyDisplay.image, oGameEnergyDisplay.x, oGameEnergyDisplay.y, oGameEnergyDisplay.width, oGameEnergyDisplay.height);
}

function gameDrawGeneratorDisplay() {
  let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameGenerator) : false;
  let oImageDrawn;

  if (bHover) {
    oImageDrawn = oGameGenerator.imageHover;
  } else {
    oImageDrawn = oGameGenerator.image;
  }

  oContext.drawImage(oImageDrawn, oGameGenerator.imageX, oGameGenerator.imageY, oGameGenerator.imageWidth, oGameGenerator.imageHeight);
}

function drawGameMenuBar() {
  let bHover =
    sGameStatus === "game"
      ? detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height)
      : false;

  // Opérateur ternaire =­­> (condition) ? if true : else false

  if (bHover) {
    oContext.drawImage(oGameMenuMenuBar.imagePressed, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  } else {
    oContext.drawImage(oGameMenuMenuBar.image, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  }
}

function gameDrawRedButton() {
  let bHover = sGameStatus != "gameStatus" ? detectMouse(nMousePosX, nMousePosY, oRedButton) : false;

  if (bHover) {
    oContext.drawImage(oRedButton.imagePressed, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  } else {
    oContext.drawImage(oRedButton.image, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  }
}

function gameDrawLightning() {
  for (let i = 0; i < oLightnings.lightnings.length; i++) {
    oContext.globalAlpha = oLightnings.lightnings[i].life / 60;
    oContext.drawImage(
      oLightnings.image,
      oLightnings.lightnings[i].x,
      oLightnings.lightnings[i].y,
      oLightnings.lightnings[i].width,
      oLightnings.lightnings[i].height,
    );
    oContext.globalAlpha = 1;

    oLightnings.lightnings[i].y--;

    oLightnings.lightnings[i].life--;
    console.log(oLightnings.lightnings[i].life);
    if (oLightnings.lightnings[i].life <= 0) {
      oLightnings.lightnings.splice(i, 1);
    }
  }
}

//---------------------------------//
// SOURIS SUR LA CELLULE D'ÉNERGIE //
//---------------------------------//
function gameEnergyCellHover() {
  if (
    (detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[0]) ||
      detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[1]) ||
      detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[2])) &&
    sGameStatus === "game"
  ) {
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function gameOnClick() {
  gameMenuClickDetect();
  gameEnergyOnClick();
}

function gameMenuClickDetect() {
  let bClicked = detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    if (sGameStatus === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "game";
    }
  }
}

function gameEnergyOnClick() {
  if (
    detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[0]) ||
    detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[1]) ||
    detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[2])
  ) {
    let oLightning = {
      x: nMousePosX - 9,
      y: nMousePosY - 24,
      width: 18,
      height: 33,
      life: 60,
    };
    oLightnings.lightnings.push(oLightning);
    nEnergy++;
  }
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function gameOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "gameMenu";
  }
}
