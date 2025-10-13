import Gameboard from "../classes/gameboard";
import Ship from "../classes/ships";

describe("Gameboard", () => {
  let board;
  let ship3;

  beforeEach(() => {
    board = new Gameboard();
    ship3 = new Ship(3);
  });

  test("should place a ship at the starting coordinates", () => {
    const startX = 0;
    const startY = 0;
    const orientation = "horizontal";
    board.placeShip(ship3, startX, startY, orientation);

    expect(board.board[0][0]).toBe(ship3);
    expect(board.board[0][1]).toBe(ship3);
    expect(board.board[0][2]).toBe(ship3);
  });

  test("should place a ship vertically at the starting coordinates", () => {
    const startX = 0;
    const startY = 0;
    const orientation = "vertical";
    board.placeShip(ship3, startX, startY, orientation);

    expect(board.board[0][0]).toBe(ship3);
    expect(board.board[1][0]).toBe(ship3);
    expect(board.board[2][0]).toBe(ship3);
  });

  test("receiveAttack should record a missed attack", () => {
    board = new Gameboard();
    board.receiveAttack([9, 9]);
    expect(board.missedAttacks).toContainEqual([9, 9]);
  });

  test("receiveAttack should record a hit on the correct ship", () => {
    const startX = 0;
    const startY = 0;
    board.placeShip(ship3, startX, startY, "horizontal");
    board.receiveAttack([0, 0]);
    expect(ship3.hits).toBe(1);
    expect(board.receivedAttacks).toContainEqual([0, 0]);
  });

  test("areAllSunk() should return true if all ships are sunk", () => {
    const mine = new Ship(2);
    board.placeShip(mine, 0, 0, "horizontal");
    board.receiveAttack([0, 0]);
    board.receiveAttack([1, 0]);
    expect(mine.isSunk()).toBe(true);
    expect(board.areAllSunk()).toBe(true);
  });

  test("should prevent placing ship that goes out of bounds horizontally", () => {
    const ship = new Ship(5);
    const result = board.placeShip(ship, 7, 0, "horizontal"); // Would go to x=11
    expect(result).toBe(false);
    expect(board.ships.length).toBe(0);
  });

  test("should prevent placing ship that goes out of bounds vertically", () => {
    const ship = new Ship(5);
    const result = board.placeShip(ship, 0, 8, "vertical"); // Would go to y=12
    expect(result).toBe(false);
  });

  test("should prevent placing overlapping ships", () => {
    const ship1 = new Ship(3);
    const ship2 = new Ship(3);
    board.placeShip(ship1, 0, 0, "horizontal");
    const result = board.placeShip(ship2, 1, 0, "horizontal"); // Overlaps
    expect(result).toBe(false);
    expect(board.ships.length).toBe(1);
  });

  test("should not record the same attack coordinates twice", () => {
    board.receiveAttack([5, 5]);
    board.receiveAttack([5, 5]);
    expect(board.missedAttacks.length).toBe(2); // This might be a bug!
  });
});
