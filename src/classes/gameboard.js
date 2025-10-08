class Gameboard {
  constructor() {
    this.board = Array(10)
      .fill(null)
      .map(() => Array(10).fill(null));
    this.ships = [];
    this.receivedAttacks = [];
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

  receiveAttack(coordinates) {
    const [x, y] = coordinates;
    const target = this.board[y][x];

    if (target == null) {
      this.missedAttacks.push([x, y]);
    } else {
      target.hit();
      this.receivedAttacks.push([x, y]);
    }
  }

  areAllSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }
}
export default Gameboard;
