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
}

//----------------//
// LORSQUE CLIQUE //
//----------------//
// Fonction qui s'active lorsqu'il y a un click sur le canvas et l'état de jeu est a "inventory"
function inventoryOnClick() {}

//------------------------//
// LORSQUE TOUCHE RELACHÉ //
//------------------------//
// Fonction qui s'active lorsqu'il y a une touche relaché et l'état de jeu est a "inventory"
function inventoryOnKeyUp(event) {
  if (event.key === "Escape") {
    sGameStatus = "game";
  }
}
