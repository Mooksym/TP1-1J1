//------------------//
// VARIABLES DE JEU //
//------------------//
nEnergy = 0;

nGlobalMultiplier = 1;

nClickBoost = 0;

//---------------//
// AMÉLIORATIONS //
//---------------//
// Déclare toutes les améliorations en ordre croissant de rarité
let oUpgrades = {
  all: [
    // Communes
    {
      name: "purple",
      discovered: false,
      level: 0,
      rarity: "common",
      image: new Image(),
      src: "./assets/img/timees/purple.svg",
      animTime: 0,
    },
    {
      name: "green",
      discovered: false,
      level: 0,
      rarity: "common",
      image: new Image(),
      src: "./assets/img/timees/green.svg",
      animTime: 0,
    },
    {
      name: "torquoise",
      discovered: false,
      level: 0,
      rarity: "common",
      image: new Image(),
      src: "./assets/img/timees/torquoise.svg",
      animTime: 0,
    },
    // Rares
    {
      name: "blue",
      discovered: false,
      level: 0,
      rarity: "rare",
      image: new Image(),
      src: "./assets/img/timees/blue.svg",
      animTime: 0,
    },
    // Légendaire
    {
      name: "golden",
      discovered: false,
      level: 0,
      rarity: "legendary",
      image: new Image(),
      src: "./assets/img/timees/golden.svg",
      animTime: 0,
    },
  ],
  unlocked: [],
  active: [{}],
};
for (let i = 0; i < oUpgrades.all.length; i++) {
  oUpgrades.all[i].image.src = oUpgrades.all[i].src;
}

let oNa = new Image();
oNa.src = "./assets/img/na.webp";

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

let aCables = [
  {
    x: 172,
    y: 128,
    width: 196,
    height: 475,
    image: new Image(),
    src: "./assets/img/cable_1.svg",
  },
  {
    x: 168,
    y: 307,
    width: 226,
    height: 296,
    image: new Image(),
    src: "./assets/img/cable_2.svg",
  },
  {
    x: 168,
    y: 473,
    width: 217,
    height: 129,
    image: new Image(),
    src: "./assets/img/cable_3.svg",
  },
];
aCables[0].image.src = aCables[0].src;
aCables[1].image.src = aCables[1].src;
aCables[2].image.src = aCables[2].src;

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
      y: 74,
      imageX: 15,
      imageY: 84,
      width: 156,
      height: 120,
      active: true,
      error: 0,
    },
    {
      x: 0,
      y: 248,
      imageX: 15,
      imageY: 258,
      width: 156,
      height: 120,
      active: false,
      error: 0,
    },
    {
      x: 0,
      y: 420,
      imageX: 15,
      imageY: 430,
      width: 156,
      height: 120,
      active: false,
      error: 0,
    },
  ],
  imageWidth: 128,
  imageHeight: 85,
  height: 85,
};

let oGameTimeeInfoDisplay = {
  pos: [
    {
      x: 15,
      y: 196,
      width: 128,
      height: 27,
      error: 0,
    },
    {
      x: 15,
      y: 370,
      width: 128,
      height: 27,
      error: 0,
    },
    {
      x: 15,
      y: 542,
      width: 128,
      height: 27,
      error: 0,
    },
  ],
  width: 128,
  height: 27,
};

let oGameEnergyDisplay = {
  x: 761,
  y: 4,
  width: 134,
  height: 44,
  image: new Image(),
  src: "./assets/img/screens/energyDisplay.webp",
};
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
  error: 0,
  cost: 50,
};

//------------------------------------------------------------------------------//

//---------------//
// BOUCLE DE JEU //
//---------------//
function gameLoop() {
  gameDisplay();
  gameEnergyCellHover();
}

function gameDisplay() {
  ctx.drawImage(oGameBg, 0, 0);

  // AFFICHER CABLES
  drawCable();

  // AFFICHER ÉCRANS
  gameDrawTimeeDisplay();
  gameDrawUpgrades();
  gameDrawTimeeInfoDisplay();
  gameDrawEnergyDisplay();
  gameDrawGeneratorDisplay();

  drawGameMenuBar();

  ctx.drawImage(oGameUI, 0, 0);

  gameDrawRedButton();

  gameDrawLightning();

  let sShownEnergy = formatBigNumber(nEnergy);
  ctx.font = `25px ${sSegment}`;
  ctx.fillStyle = oPalette.timee2;
  ctx.textAlign = "right";
  ctx.textBaseline = "bottom";
  ctx.fillText(sShownEnergy, 883, 38);
}

function drawCable() {
  for (let i = 0; i < aCables.length; i++) {
    if (oGameTimeeDisplay.pos[i].active) {
      ctx.drawImage(aCables[i].image, aCables[i].x, aCables[i].y, aCables[i].width, aCables[i].height);
    }
  }
}

function gameDrawTimeeDisplay() {
  for (let i = 0; i < oGameTimeeDisplay.pos.length; i++) {
    // Opérateur ternaire =­­> (condition) ? (if true) : (else false)
    // Enseigné par Marc-Alexendre, tuteur du centre d'aide
    let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameTimeeDisplay.pos[i]) : false;

    if (0 < oGameTimeeDisplay.pos[i].error) {
      ctx.fillStyle = oPalette.screen3;
      oGameTimeeDisplay.pos[i].error--;
    } else if (bHover) {
      ctx.fillStyle = oPalette.screen2;
    } else {
      ctx.fillStyle = oPalette.screen1;
    }

    ctx.fillRect(oGameTimeeDisplay.pos[i].imageX, oGameTimeeDisplay.pos[i].imageY, oGameTimeeDisplay.imageWidth, oGameTimeeDisplay.imageHeight);
  }
}

function gameDrawUpgrades() {
  for (let rows = 0; rows < 3; rows++) {
    let nID = rows;
    let oPos = {
      x: 22,
      y: 85 + rows * 174,
    };

    // FIXME: Remplacer par oGameTimeeDisplay
    if (oUpgrades.active[nID]) {
      if (oUpgrades.active[nID].id) {
        ctx.drawImage(oUpgrades.all[oUpgrades.active[nID].id].image, oPos.x, oPos.y, 128, 85);
      }
    } else {
      ctx.drawImage(oNa, oPos.x, oPos.y, 128, 85);
    }
  }
}

function gameDrawTimeeInfoDisplay() {
  for (let i = 0; i < oGameTimeeInfoDisplay.pos.length; i++) {
    let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameTimeeInfoDisplay.pos[i]) : false;

    if (0 < oGameTimeeInfoDisplay.pos[i].error) {
      ctx.fillStyle = oPalette.screen3;
      oGameTimeeInfoDisplay.pos[i].error--;
    } else if (bHover) {
      ctx.fillStyle = oPalette.screen2;
    } else {
      ctx.fillStyle = oPalette.screen1;
    }

    ctx.fillRect(
      oGameTimeeInfoDisplay.pos[i].x,
      oGameTimeeInfoDisplay.pos[i].y,
      oGameTimeeInfoDisplay.pos[i].width,
      oGameTimeeInfoDisplay.pos[i].height,
    );
  }
}

function gameDrawEnergyDisplay() {
  ctx.drawImage(oGameEnergyDisplay.image, oGameEnergyDisplay.x, oGameEnergyDisplay.y, oGameEnergyDisplay.width, oGameEnergyDisplay.height);
}

function gameDrawGeneratorDisplay() {
  let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oGameGenerator) : false;

  if (0 < oGameGenerator.error) {
    ctx.fillStyle = oPalette.screen3;
    oGameGenerator.error--;
  } else if (bHover) {
    ctx.fillStyle = oPalette.screen2;
  } else {
    ctx.fillStyle = oPalette.screen1;
  }

  ctx.fillRect(oGameGenerator.imageX, oGameGenerator.imageY, oGameGenerator.imageWidth, oGameGenerator.imageHeight);

  let sShownEnergy = formatBigNumber(oGameGenerator.cost);

  ctx.fillStyle = oPalette.timee2;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(`${sShownEnergy}ㅤ`, oGameGenerator.imageX + oGameGenerator.imageWidth / 2, oGameGenerator.imageY + oGameGenerator.imageHeight / 2);

  let nOffset = sShownEnergy.length * 5.5;

  ctx.drawImage(
    oLightnings.image,
    oGameGenerator.imageX + oGameGenerator.imageWidth / 2 + nOffset,
    oGameGenerator.imageY + oGameGenerator.imageHeight / 2 - 13,
    13,
    25,
  );
}

function drawGameMenuBar() {
  let bHover =
    sGameStatus === "game"
      ? detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height)
      : false;

  if (bHover) {
    ctx.drawImage(oGameMenuMenuBar.imagePressed, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  } else {
    ctx.drawImage(oGameMenuMenuBar.image, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  }
}

function gameDrawRedButton() {
  let bHover = sGameStatus === "game" ? detectMouse(nMousePosX, nMousePosY, oRedButton) : false;

  if (bHover) {
    ctx.drawImage(oRedButton.imagePressed, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  } else {
    ctx.drawImage(oRedButton.image, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  }
}

function gameDrawLightning() {
  for (let i = 0; i < oLightnings.lightnings.length; i++) {
    ctx.globalAlpha = oLightnings.lightnings[i].life / 60;
    ctx.drawImage(
      oLightnings.image,
      oLightnings.lightnings[i].x,
      oLightnings.lightnings[i].y,
      oLightnings.lightnings[i].width,
      oLightnings.lightnings[i].height,
    );
    ctx.globalAlpha = 1;

    oLightnings.lightnings[i].y--;

    oLightnings.lightnings[i].life--;
    if (oLightnings.lightnings[i].life <= 0) {
      oLightnings.lightnings.splice(i, 1);
    }
  }
}

//---------------------------------//
// SOURIS SUR LA CELLULE D'ÉNERGIE //
//---------------------------------//
function gameEnergyCellHover() {
  if (sGameStatus === "game") {
    if (
      detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[0]) ||
      detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[1]) ||
      detectMouse(nMousePosX, nMousePosY, oGameEnergyCell.aRect[2])
    ) {
    }
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function gameOnClick() {
  gameMenuClickDetect();
  gameEnergyOnClick();
  gameTimeeDisplayOnClick();
  gameTimeeInfoDisplayOnClick();
  gameGeneratorOnClick();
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

function gameTimeeDisplayOnClick() {
  for (let i = 0; i < oGameTimeeDisplay.pos.length; i++) {
    let bClicked = detectMouse(nMousePosX, nMousePosY, oGameTimeeDisplay.pos[i]);

    if (bClicked) {
      if (oGameTimeeDisplay.pos[i].active) {
        sGameStatus = "inventory";
      } else {
        oGameTimeeDisplay.pos[i].error = 30;
      }
    }
  }
}

function gameTimeeInfoDisplayOnClick() {
  for (let i = 0; i < oGameTimeeInfoDisplay.pos.length; i++) {
    let bClicked = detectMouse(nMousePosX, nMousePosY, oGameTimeeInfoDisplay.pos[i]);

    if (bClicked) {
      if (oGameTimeeInfoDisplay.pos[i].active) {
        sGameStatus = "inventory";
      } else {
        oGameTimeeInfoDisplay.pos[i].error = 30;
      }
    }
  }
}

function gameGeneratorOnClick() {
  let bClicked = detectMouse(nMousePosX, nMousePosY, oGameGenerator);

  if (bClicked) {
    if (oGameGenerator.cost <= nEnergy) {
      sGameStatus = "gen";
    } else {
      oGameGenerator.error = 30;
    }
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
