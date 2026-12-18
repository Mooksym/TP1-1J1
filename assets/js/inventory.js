let nInventoryLastShownID = 0;

let oInventory = {
  image: new Image(),
  src: "./assets/img/inventory.webp",
};
oInventory.image.src = oInventory.src;

let oUpgradeShadow = new Image();
oUpgradeShadow.src = "./assets/img/timees/unknown.webp";

//---------------------//
// BOUCLE D'INVENTAIRE //
//---------------------//
// Fonction qui roule 60 fois/sec lorsque l'état de jeu est a "inventory"
function inventoryLoop() {
  gameLoop();

  inventoryDisplay();
}

function inventoryDisplay() {
  // Assombri l'arrière plan
  ctx.fillStyle = "#00000082";
  ctx.fillRect(0, 0, oCanvas.width, oCanvas.height);

  drawGameMenuX();

  inventoryDraw();
}
function inventoryDraw() {
  inventoryDrawScreens();
  inventoryDrawTimee();

  ctx.drawImage(oInventory.image, 0, 0, oCanvas.width, oCanvas.height);

  ctx.fillStyle = oPalette.screen1;
  ctx.font = `25px ${sSansSerif}`;
  ctx.textAlign = "center";
  ctx.fillText(`${oTrans.inventory.active}`, 212, 114);

  inventoryDrawTimeeInfo();
}

function inventoryDrawScreens() {
  let oBackground = {
    x: 0,
    y: 0,
    width: 137,
    height: 85,
  };

  oBackground.x = 333;
  oBackground.y = 425;
  let bHover = detectMouse(nMousePosX, nMousePosY, oBackground);
  ctx.fillStyle = bHover ? oPalette.screen2 : oPalette.screen1;
  ctx.fillRect(oBackground.x, oBackground.y, oBackground.width, oBackground.height);

  let bIsHovered = false;
  for (let rows = 0; rows < 3; rows++) {
    for (let columns = 0; columns < 3; columns++) {
      let nID = columns + rows * 3;
      oBackground.x = columns * 150 + 370 - rows * 11;
      oBackground.y = rows * 100 + 95;

      let bHover = detectMouse(nMousePosX, nMousePosY, oBackground);
      ctx.fillStyle = bHover ? oPalette.screen2 : oPalette.screen1;
      ctx.fillRect(oBackground.x, oBackground.y, oBackground.width, oBackground.height);

      if (bHover && nID < oUpgrades.all.length) {
        bIsHovered = true;
        nInventoryLastShownID = nID;
        inventoryDrawInfoTimee(nID);
      } else if (!bIsHovered) {
        inventoryDrawInfoTimee(-1);
      }
    }
  }

  for (let rows = 0; rows < 3; rows++) {
    oBackground.x = 134 - rows * 14;
    oBackground.y = rows * 139 + 134;

    let bHover = detectMouse(nMousePosX, nMousePosY, oBackground);
    ctx.fillStyle = bHover ? oPalette.screen2 : oPalette.screen1;
    ctx.fillRect(oBackground.x, oBackground.y, oBackground.width, oBackground.height);
  }
}

function inventoryDrawTimee() {
  for (let rows = 0; rows < 3; rows++) {
    for (let columns = 0; columns < 3; columns++) {
      let nID = rows * 3 + columns;
      let oPos = {
        x: 378 + columns * 151 - 10 * rows,
        y: 95 + rows * 100,
      };

      if (oUpgrades.all[nID]) {
        if (oUpgrades.all[nID].discovered) {
          ctx.drawImage(oUpgrades.all[nID].image, oPos.x, oPos.y, 128, 85);
        } else {
          ctx.drawImage(oUpgradeShadow, oPos.x, oPos.y, 128, 85);
        }
      } else {
        ctx.drawImage(oNa, oPos.x, oPos.y, 128, 85);
      }
    }
  }

  for (let rows = 0; rows < 3; rows++) {
    // console.log(rows);
    let nID = rows;
    let oPos = {
      x: 143 - 10 * rows,
      y: 136 + rows * 139,
    };

    if (oUpgrades.active[nID]) {
      if (oUpgrades.active[nID].id) {
        ctx.drawImage(oUpgrades.all[oUpgrades.active[nID].id].image, oPos.x, oPos.y, 128, 85);
      }
    } else {
      ctx.drawImage(oNa, oPos.x, oPos.y, 128, 85);
    }
  }
}

function inventoryDrawInfoTimee(nID) {
  if (oUpgrades.all[nInventoryLastShownID].discovered) {
    ctx.drawImage(oUpgrades.all[nInventoryLastShownID].image, 342, 426, 128, 85);
  } else {
    ctx.drawImage(oUpgradeShadow, 342, 426, 128, 85);
  }
}

function inventoryDrawTimeeInfo() {
  if (oUpgrades.all[nInventoryLastShownID].discovered) {
    ctx.fillStyle = oPalette.timee2;
    ctx.font = `bold 25px ${sSansSerif}`;
    ctx.textAlign = "left";
    ctx.fillText(oTrans.timee[nInventoryLastShownID].name, 480, 455);
    ctx.fillStyle = oPalette.screen1;
    ctx.font = `16px ${sSansSerif}`;
    ctx.fillText(oTrans.timee[nInventoryLastShownID].desc, 480, 480);
  } else {
    ctx.fillStyle = oPalette.timee2;
    ctx.font = `bold 25px ${sSansSerif}`;
    ctx.textAlign = "left";
    ctx.fillText("?????? ???", 480, 455);
    ctx.fillStyle = oPalette.screen1;
    ctx.font = `16px ${sSansSerif}`;
    ctx.fillText("?? ?? ???? ??? ?? ???", 480, 480);
  }
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
// Fonction qui s'active lorsqu'il y a un click sur le canvas et l'état de jeu est a "inventory"
function inventoryOnClick() {
  inventoryQuitOnClick();
}

function inventoryQuitOnClick() {
  let bClicked = detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    sGameStatus = "game";
  }
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
// Fonction qui s'active lorsqu'il y a une touche relaché et l'état de jeu est a "inventory"
function inventoryOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "game";
  }
}
