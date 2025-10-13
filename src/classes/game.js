import Player from "./player";
import Gameboard from "./gameboard";
import Ship from "./ships";

class Game {
  constructor() {
    this.player1 = new Player();
    this.player2 = new Player();
    this.player2.isComputer = true;
    this.currentTurn = this.player1;
  }

  setupRandomShips() {
    const fleet = [5, 4, 3, 3, 2]; // Standard Battleship fleet sizes

    const placeFleetOnBoard = (board) => {
      fleet.forEach((size) => {
        const ship = new Ship(size);
        let placed = false;
        while (!placed) {
          const orientation = Math.random() < 0.5 ? "horizontal" : "vertical"; // Generate random coordinates within the 0-9 range
          const x = Math.floor(Math.random() * 10);
          const y = Math.floor(Math.random() * 10); // board.placeShip returns true if successful, breaking the loop
          placed = board.placeShip(ship, x, y, orientation);
        }
      });
    };
    placeFleetOnBoard(this.player1.gameboard);
    placeFleetOnBoard(this.player2.gameboard);
  }

  switchTurn() {
    this.currentTurn =
      this.currentTurn === this.player1 ? this.player2 : this.player1;
  }

  checkGameOver() {
    // The game is over if EITHER player's board has all ships sunk.
    return (
      this.player1.gameboard.areAllSunk() || this.player2.gameboard.areAllSunk()
    );
  }
}

export default Game;
