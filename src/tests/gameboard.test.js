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

  test("recieveAttack should record a missed attack", () => {
    board = new Gameboard();
    board.recieveAttack(9, 9);
    expect(board.missedAttacks).toContainEqual([9, 9]);
  });

  test("recieveAttack should record a hit on the correct ship", () => {
    const startX = 0;
    const startY = 0;
    board.placeShip(ship3, startX, startY, "horizontal");
    board.recieveAttack([0, 0]);
    expect(ship3.hits).toBe(1);
    expect(board.recieveAttack).toContainEqual([0, 0]);
  });

  test("areAllSunk() should return true if all ships are sunk", () => {
    const mine = new Ship(2);
    board.placeShip(mine, 0, 0, "horizontal");
    board.recieveAttack([0, 0]);
    board.recieveAttack([1, 0]);
    expect(mine.isSunk()).toBe(true);
    expect(board.isSunk()).toBe(true);
  });
});
