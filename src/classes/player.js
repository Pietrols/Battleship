import Gameboard from "./gameboard.js";

class Player {
  constructor() {
    this.gameboard = new Gameboard();
    this.isComputer = false;
    this.previousMoves = new Set();
  }

  attack(opponentBoard, x, y) {
    const coordsString = `${x},${y}`;

    if (this.previousMoves.has(coordsString)) {
      throw new Error("This position has already been attacked.");
    }
    this.previousMoves.add(coordsString);
    opponentBoard.receiveAttack([x, y]);
  }

  computerAttack(opponentBoard) {
    let x, y;
    do {
      x = Math.floor(Math.random() * 10);
      y = Math.floor(Math.random() * 10);
    } while (this.previousMoves.has(`${x},${y}`));

    this.previousMoves.add(`${x},${y}`);
    opponentBoard.receiveAttack([x, y]);
    return [x, y];
  }
}

export default Player;
