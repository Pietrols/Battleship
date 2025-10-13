import Gameboard from "../classes/gameboard";
import Player from "../classes/player";
import Game from "../classes/game";
import Ship from "../classes/ships";

describe("Game", () => {
  let game;
  let carrier;

  beforeEach(() => {
    game = new Game();
    carrier = new Ship(5);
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

  test("setupRandomShips should place 5 ships on both boards (Boundary Fix Confirmed)", () => {
    game.setupRandomShips();
    expect(game.player1.gameboard.ships.length).toBe(5);
    expect(game.player2.gameboard.ships.length).toBe(5);
  });

  test("switchTurn() should switch the currentTurn property", () => {
    // Current turn is player1
    const initialTurn = game.player1; // Switch should change it to player2

    game.switchTurn();
    expect(game.currentTurn).toBe(game.player2); // Switch again should change it back to player1

    game.switchTurn();
    expect(game.currentTurn).toBe(initialTurn);
  });

  test("checkGameOver() returns true when one player's fleet is sunk", () => {
    // --- FIX: Initialize both boards with one ship to avoid the empty array issue ---

    // 1. Setup Player 1's board (the board we will sink)
    const p1_board = new Gameboard();
    const p1_ship = new Ship(1);
    p1_board.placeShip(p1_ship, 0, 0, "horizontal");
    game.player1.gameboard = p1_board; // 2. Setup Player 2's board (the opponent's board, must NOT be sunk initially)

    const p2_board = new Gameboard();
    const p2_ship = new Ship(1);
    p2_board.placeShip(p2_ship, 1, 1, "horizontal");
    game.player2.gameboard = p2_board; // 3. Game should NOT be over yet // Both boards have ships, so neither areAllSunk() is true.

    expect(game.checkGameOver()).toBe(false); // 4. Attack and sink the single ship on Player 1's board

    p1_board.receiveAttack([0, 0]); // 5. Game should now be over because player1's board is defeated

    expect(p1_board.areAllSunk()).toBe(true);
    expect(game.checkGameOver()).toBe(true); // 6. Sink the other ship (optional, just confirming the logic works for P2)

    p2_board.receiveAttack([1, 1]);
    expect(game.checkGameOver()).toBe(true);
  });
});
