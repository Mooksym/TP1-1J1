//----------------------//
// BOUCLE DU GÉNÉRATEUR //
//----------------------//
// Fonction qui roule 60 fois/sec lorsque l'état de jeu est a "gen"
function genLoop() {
  gameLoop();
  genDisplay();
}

function genDisplay() {
  // Assombri l'arrière plan
  ctx.fillStyle = "#00000082";
  ctx.fillRect(0, 0, oCanvas.width, oCanvas.height);

  drawGameMenuX();
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
// Fonction qui s'active lorsqu'il y a un click sur le canvas et l'état de jeu est a "gen"
function genOnClick() {
  genQuitOnClick();
}

function genQuitOnClick() {
  let bClicked = detectGameMenuMouse(nMousePosX, nMousePosY, oGameMenuMenuBar.x, oGameMenuMenuBar.y, oGameMenuMenuBar.width, oGameMenuMenuBar.height);

  if (bClicked) {
    sGameStatus = "game";
  }
}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
// Fonction qui s'active lorsqu'il y a une touche relaché et l'état de jeu est a "inventory"
function genOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "game";
  }
}
