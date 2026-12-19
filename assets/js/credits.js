function creditsLoop() {
  ctx.drawImage(oGameBg, 0, 0);

  ctx.font = "90px " + sSansSerif;
  ctx.textAlign = "left";
  ctx.fillStyle = oPalette.timee3;
  ctx.fillText(`${oTrans.credit}`, 50, 150);

  ctx.font = "20px " + sSansSerif;
  ctx.fillStyle = oPalette.screen1;
  ctx.fillText(`${oTrans.coder}`, 50, 200);
  ctx.fillText(`${oTrans.asseter}`, 50, 235);
  ctx.fillText(`${oTrans.mather}`, 50, 270);
  ctx.fillText(`${oTrans.translator}`, 50, 305);
  ctx.fillText(`${oTrans.translator1}`, 75, 330);
  ctx.fillText(`${oTrans.translator2}`, 75, 355);

  drawGameMenuX();
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
function creditsOnClick() {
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

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
function creditsOnKeyUp(event) {
  if (event.key === "Escape") {
    if (sPageSource === "game") {
      sGameStatus = "gameMenu";
    } else {
      sGameStatus = "menu";
    }
  }
}
