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
});
