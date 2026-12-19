//------------------//
// VARIABLES DE JEU //
//------------------//
let nEnergy = 0;

let nGlobalMultiplier = 1;
let nClickBoost = 0;
let nLuckBoost = 0;

let nTimer1Sec = 60;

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
      name: "green",
      discovered: false,
      level: 0,
      rarity: "rare",
      image: new Image(),
      src: "./assets/img/timees/green.svg",
      animTime: 0,
    },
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
  active: [],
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

let oLightningsRain = {
  lightnings: [],
  image: new Image(),
  src: "./assets/img/lightning.svg",
};
oLightningsRain.image.src = oLightningsRain.src;

let aEnergyAquired = [];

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
      active: false,
      error: 0,
      cost: 0,
      animTime: 0,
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
      cost: 1000,
      animTime: 0,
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
      cost: 10000,
      animTime: 0,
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
  gameUpgrades();

  nTimer1Sec--;
  if (nTimer1Sec < 0) {
    nTimer1Sec = 60;
  }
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

  gameDrawCollectEffect();

  let sShownEnergy = formatBigNumber(nEnergy);
  ctx.font = `25px ${sSegment}`;
  ctx.fillStyle = oPalette.timee2;
  ctx.textAlign = "right";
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
    let bHover = sGameStatus === "game" ? detectMouse(oGameTimeeDisplay.pos[i]) : false;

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

    if (oGameTimeeDisplay.pos[nID].active) {
      if (oUpgrades.active[nID].active) {
        let nOffset = smoothAnimation(4, oGameTimeeDisplay.pos[nID], 240);

        ctx.drawImage(oUpgrades.all[oUpgrades.active[nID].id].image, oPos.x, oPos.y + nOffset, 128, 85);
      }
    } else {
      ctx.drawImage(oNa, oPos.x, oPos.y, 128, 85);
    }
  }
}

function gameDrawTimeeInfoDisplay() {
  for (let i = 0; i < oGameTimeeInfoDisplay.pos.length; i++) {
    let bHover = sGameStatus === "game" && !oGameTimeeDisplay.pos[i].active ? detectMouse(oGameTimeeInfoDisplay.pos[i]) : false;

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

    if (oGameTimeeDisplay.pos[i].active) {
    } else {
      nDisplayCost = formatBigNumber(oGameTimeeDisplay.pos[i].cost);

      ctx.font = `15px ${sSegment}`;
      ctx.fillStyle = oPalette.timee2;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(
        nDisplayCost,
        oGameTimeeInfoDisplay.pos[i].x + oGameTimeeInfoDisplay.pos[i].width - 50,
        oGameTimeeInfoDisplay.pos[i].y + oGameTimeeInfoDisplay.pos[i].height / 2,
      );
      ctx.textBaseline = "bottom";

      ctx.drawImage(
        oLightningsRain.image,
        oGameTimeeInfoDisplay.pos[i].x + oGameTimeeInfoDisplay.pos[i].width - 46,
        oGameTimeeInfoDisplay.pos[i].y + 4,
        11,
        19,
      );
    }
  }
}

function gameDrawEnergyDisplay() {
  ctx.drawImage(oGameEnergyDisplay.image, oGameEnergyDisplay.x, oGameEnergyDisplay.y, oGameEnergyDisplay.width, oGameEnergyDisplay.height);
}

function gameDrawGeneratorDisplay() {
  let bHover = sGameStatus === "game" ? detectMouse(oGameGenerator) : false;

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
  ctx.font = `25px ${sSegment}`;
  ctx.textBaseline = "middle";
  ctx.fillText(`${sShownEnergy}ㅤ`, oGameGenerator.imageX + oGameGenerator.imageWidth / 2, oGameGenerator.imageY + oGameGenerator.imageHeight / 2);
  ctx.textBaseline = "bottom";

  let nOffset = sShownEnergy.length * 5.5;

  ctx.drawImage(
    oLightningsRain.image,
    oGameGenerator.imageX + oGameGenerator.imageWidth / 2 + nOffset,
    oGameGenerator.imageY + oGameGenerator.imageHeight / 2 - 13,
    13,
    25,
  );
}

function drawGameMenuBar() {
  let bHover =
    sGameStatus === "game" ? detectGameMenuMouse(oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height) : false;

  if (bHover) {
    ctx.drawImage(oGameMenuMenuBar.imagePressed, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  } else {
    ctx.drawImage(oGameMenuMenuBar.image, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);
  }
}

function gameDrawRedButton() {
  let bHover = sGameStatus === "game" ? detectMouse(oRedButton) : false;

  if (bHover) {
    ctx.drawImage(oRedButton.imagePressed, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  } else {
    ctx.drawImage(oRedButton.image, oRedButton.x, oRedButton.y, oRedButton.width, oRedButton.height);
  }
}

function gameDrawCollectEffect() {
  for (let i = 0; i < aEnergyAquired.length; i++) {
    ctx.globalAlpha = aEnergyAquired[i].life / 60;
    ctx.font = `bold 15px ${sSegment}`;
    ctx.textAlign = "center";
    ctx.fillStyle = oPalette.timee3;
    ctx.fillText(`+${aEnergyAquired[i].amount}`, aEnergyAquired[i].x, aEnergyAquired[i].y);
    ctx.globalAlpha = 1;

    aEnergyAquired[i].y--;

    aEnergyAquired[i].life--;
    if (aEnergyAquired[i].life <= 0) {
      aEnergyAquired.splice(i, 1);
    }
  }
}

//---------------------------------//
// SOURIS SUR LA CELLULE D'ÉNERGIE //
//---------------------------------//
function gameEnergyCellHover() {
  if (sGameStatus === "game") {
    if (detectMouse(oGameEnergyCell.aRect[0]) || detectMouse(oGameEnergyCell.aRect[1]) || detectMouse(oGameEnergyCell.aRect[2])) {
    }
  }
}

//---------------//
// AMÉLIORATIONS //
//---------------//
// Script qui gères les différentes améliorations
function gameUpgrades() {
  for (let i = 0; i < oUpgrades.active.length; i++) {
    if (oUpgrades.all[oUpgrades.active[i].id]) {
      switch (oUpgrades.all[oUpgrades.active[i].id].name) {
        case "purple":
          gameUpgradePurple();
          break;
        case "blue":
          gameUpgradeBlue();
          break;
      }
    }
  }
}

function gameUpgradePurple() {
  // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find
  let nLevel = oUpgrades.all.find((x) => x.name === "purple").level;

  if (nTimer1Sec % 60 === 1) {
    nEnergy += (nLevel + 1) * nGlobalMultiplier;
  }
}

function gameUpgradeBlue() {
  nRngRain = Math.floor(Math.random() * 6);
  if (nTimer1Sec % 60 === 1 && nRngRain === 5) {
    let aquiredEffect = {
      x: Math.floor(Math.random() * 450 + 200),
      y: -50,
      width: 41,
      height: 75,
      life: 60,
      amount: 0,
      color: oPalette.timee2,
    };

    oLightningsRain.lightnings.push(aquiredEffect);
  }

  for (let i = 0; i < oLightningsRain.lightnings.length; i++) {
    oLightningsRain.lightnings[i].y++;

    ctx.drawImage(
      oLightningsRain.image,
      oLightningsRain.lightnings[i].x,
      oLightningsRain.lightnings[i].y,
      oLightningsRain.lightnings[i].width,
      oLightningsRain.lightnings[i].height,
    );

    if (oLightningsRain.lightnings[i].y >= 600) {
      oLightningsRain.lightnings.splice(i, 1);
    }
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function gameOnClick() {
  gameMenuClickDetect();
  gameEnergyOnClick();
  gameRainOnClick();
  gameTimeeDisplayOnClick();
  gameTimeeInfoDisplayOnClick();
  gameGeneratorOnClick();
}

function gameMenuClickDetect() {
  let bClicked = detectGameMenuMouse(oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    soundButtonClick();
    if (sGameStatus === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "game";
    }
  }
}

function gameEnergyOnClick() {
  if (detectMouse(oGameEnergyCell.aRect[0]) || detectMouse(oGameEnergyCell.aRect[1]) || detectMouse(oGameEnergyCell.aRect[2])) {
    soundElectricity();
    let aquiredEffect = {
      x: nMousePosX,
      y: nMousePosY + 3,
      life: 60,
      amount: (1 + nClickBoost) * nGlobalMultiplier,
    };
    aEnergyAquired.push(aquiredEffect);
    nEnergy += (1 + nClickBoost) * nGlobalMultiplier;
  }
}

function gameRainOnClick() {
  for (let i = 0; i < oLightningsRain.lightnings.length; i++) {
    let bClicked = detectMouse(oLightningsRain.lightnings[i]);

    if (bClicked) {
      soundElectricity();
      let nLevel = oUpgrades.all.find((x) => x.name === "blue").level;

      let aquiredEffect = {
        x: nMousePosX,
        y: nMousePosY + 3,
        life: 60,
        amount: (5 + nLevel) * (1 + nClickBoost) * nGlobalMultiplier,
      };
      aEnergyAquired.push(aquiredEffect);

      nEnergy += 5 * (1 + nClickBoost) * nGlobalMultiplier;

      oLightningsRain.lightnings.splice(i, 1);
    }
  }
}

function gameTimeeDisplayOnClick() {
  for (let i = 0; i < oGameTimeeDisplay.pos.length; i++) {
    let bClicked = detectMouse(oGameTimeeDisplay.pos[i]);

    if (bClicked) {
      soundButtonClick();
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
    let bClicked = !oGameTimeeDisplay.pos[i].active ? detectMouse(oGameTimeeInfoDisplay.pos[i]) : false;

    if (bClicked) {
      soundButtonClick();
      if (nEnergy >= oGameTimeeDisplay.pos[i].cost) {
        oGameTimeeDisplay.pos[i].active = true;
        oUpgrades.active.push({});
        nEnergy -= oGameTimeeDisplay.pos[i].cost;
      } else {
        oGameTimeeInfoDisplay.pos[i].error = 30;
      }
    }
  }
}

function gameGeneratorOnClick() {
  let bClicked = detectMouse(oGameGenerator);

  if (bClicked) {
    soundButtonClick();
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
