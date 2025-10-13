class Gameboard {
  constructor() {
    // Initialize a 10x10 array filled with null
    this.board = Array(10)
      .fill(null)
      .map(() => Array(10).fill(null));
    this.ships = [];
    this.receivedAttacks = []; // Tracks coordinates that hit a ship
    this.missedAttacks = []; // Tracks coordinates that missed
    this.areShipsSunk = false;
  }

  // New validation function to check boundaries and collisions
  canPlaceShip(ship, startX, startY, orientation) {
    const length = ship.length;

    if (orientation === "horizontal") {
      // 1. Check if it goes off the right edge (max X index is 9)
      if (startX + length > 10) return false;

      // 2. Check for collisions with existing ships
      for (let i = 0; i < length; i++) {
        // Check if the current cell is outside the board boundaries (Y is always fine here)
        // And check if the cell is already occupied (not null)
        if (
          startX + i < 0 ||
          startX + i > 9 ||
          this.board[startY][startX + i] !== null
        ) {
          return false;
        }
      }
    } else if (orientation === "vertical") {
      // 1. Check if it goes off the bottom edge (max Y index is 9)
      if (startY + length > 10) return false;

      // 2. Check for collisions with existing ships
      for (let i = 0; i < length; i++) {
        // Check if the current cell is outside the board boundaries (X is always fine here)
        // And check if the cell is already occupied (not null)
        if (
          startY + i < 0 ||
          startY + i > 9 ||
          this.board[startY + i][startX] !== null
        ) {
          return false;
        }
      }
    }
    return true;
  }

  placeShip(ship, startX, startY, orientation) {
    // Step 1: Validate placement using the new function
    if (!this.canPlaceShip(ship, startX, startY, orientation)) {
      return false; // Placement failed
    }

    // Step 2: If valid, proceed with placement
    if (orientation === "horizontal") {
      for (let i = 0; i < ship.length; i++) {
        this.board[startY][startX + i] = ship;
      }
    } else if (orientation === "vertical") {
      // This is the loop that was causing the error when validation failed.
      // It is now safe because canPlaceShip ensures startY + i <= 9.
      for (let i = 0; i < ship.length; i++) {
        this.board[startY + i][startX] = ship;
      }
    }

    // Step 3: Record the ship
    this.ships.push(ship);
    return true; // Placement succeeded
  }

  receiveAttack(coordinates) {
    const [x, y] = coordinates;

    // Check if already attacked
    const alreadyAttacked =
      this.receivedAttacks.some((coord) => coord[0] === x && coord[1] === y) ||
      this.missedAttacks.some((coord) => coord[0] === x && coord[1] === y);

    if (alreadyAttacked) {
      return { result: "already-attacked", hit: false };
    }

    const target = this.board[y][x];

    if (x < 0 || x > 9 || y < 0 || y > 9)
      return { result: "invalid", hit: false };

    if (target == null) {
      this.missedAttacks.push([x, y]);
      return { result: "miss", hit: false };
    } else {
      target.hit();
      this.receivedAttacks.push([x, y]);
      return { result: "hit", hit: true, sunk: target.isSunk() };
    }
  }

  areAllSunk() {
    return this.ships.every((ship) => ship.isSunk());
  }

  updateSunkStatus() {
    this.areShipsSunk = this.areAllSunk();
  }

  checkEmpty(x, y) {
    return this.board[y][x] === null;
  }
}

export default Gameboard;
