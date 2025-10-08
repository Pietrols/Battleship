import Player from "./player";
import Gameboard from "./gameboard";
import Ship from "./ships";

class Game {
  constructor() {
    this.player1 = new Player();
    this.player2 = new Player();
    this.player2.isComputer = true;
    this.currentTurn = this.player1; // Set player2 as computer
  }

  setupRandomShips() {
    const fleet = [5, 4, 3, 3, 2]; // Standard Battleship fleet sizes

    const placeFleetOnBoard = (board) => {
      fleet.forEach((size) => {
        const ship = new Ship(size);
        let placed = false;
        while (!placed) {
          const orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
          const x = Math.floor(Math.random() * 10);
          const y = Math.floor(Math.random() * 10);
          placed = board.placeShip(ship, x, y, orientation);
        }
      });
    };
    placeFleetOnBoard(this.player1.gameboard);
    placeFleetOnBoard(this.player2.gameboard);
  }
}

export default Game;
