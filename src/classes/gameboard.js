class Gameboard {
  constructor() {
    this.board = Array(10)
      .fill(null)
      .map(() => Array(10).fill(null));
    this.ships = [];
    this.recievedAttacks = [];
    this.missedAttacks = [];
    this.areShipsSunk = false;
  }

  placeShip(ship, startX, startY, orientation) {
    if (orientation === "horizontal") {
      for (let i = 0; i < ship.length; i++) {
        this.board[startY][startX + i] = ship;
      }
    } else if (orientation === "vertical") {
      for (let i = 0; i < ship.length; i++) {
        this.board[startY + i][startX] = ship;
      }
    }
    this.ships.push(ship);
  }
}

export default Gameboard;
