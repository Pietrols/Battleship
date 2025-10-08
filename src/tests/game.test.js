import Gameboard from "../classes/gameboard";
import Player from "../classes/player";

describe("Game", () => {
  let player1;
  let player2;

  beforeEach(() => {
    game = new Game();
    player1 = new Player();
    player2 = new Player();
    player2.isComputer = true; // Set player2 as computer
  });

  test("Game initializes two distinct player objects", () => {
    expect(player1.gameboard).toBeInstanceOf(Player);
    expect(player2.gameboard).toBeInstanceOf(Player);
    expect(game.player1).not.toBe(game.player2);
  });
});
