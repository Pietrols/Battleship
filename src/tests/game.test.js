import Gameboard from "../classes/gameboard";
import Player from "../classes/player";
import Game from "../classes/game";

describe("Game", () => {
  beforeEach(() => {
    game = new Game();
  });

  test("Game initializes two distinct player objects", () => {
    expect(game.player1).toBeInstanceOf(Player);
    expect(game.player2).toBeInstanceOf(Player);
    expect(game.player1).not.toBe(game.player2);
  });

  test("Check that player 2 is correctly marked as a computer", () => {
    expect(game.player2.isComputer).toBe(true);
    expect(game.player1.isComputer).toBe(false);
  });

  test("Both players should have an initialized gameboards", () => {
    expect(game.player1.gameboard).toBeInstanceOf(Gameboard);
    expect(game.player2.gameboard).toBeInstanceOf(Gameboard);
  });

  test("setupRandomShips  should place 5 ships on both boards", () => {
    game.setupRandomShips();
    expect(game.player1.gameboard.ships.length).toBe(5);
    expect(game.player2.gameboard.ships.length).toBe(5);
  });
});
