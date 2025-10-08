import Ship from "../classes/ships";
import Gameboard from "../classes/gameboard";
import Player from "../classes/player";

describe("Player", () => {
  let player;
  let opponentBoard;

  beforeEach(() => {
    player = new Player();
    opponentBoard = new Gameboard();
  });

  test("Player should initialize with an instance of gameboard", () => {
    expect(player.gameboard).toBeInstanceOf(Gameboard);
  });

  test("Player should be able to attack opponent's gameboard", () => {
    const ship2 = new Ship(2);
    opponentBoard.placeShip(ship2, 0, 0, "horizontal");
    const attackX = 0;
    const attackY = 0;
    player.attack(opponentBoard, attackX, attackY);
    expect(ship2.hits).toBe(1);
    expect(player.previousMoves.has("0,0")).toBe(true);
    expect(opponentBoard.receivedAttacks).toContainEqual([attackX, attackY]);
  });

  test("Player should not be able to attack the same position twice", () => {
    const attackX = 0;
    const attackY = 0;
    player.attack(opponentBoard, attackX, attackY);

    expect(() => {
      player.attack(opponentBoard, attackX, attackY);
    }).toThrow("This position has already been attacked.");
  });

  test("Computer player should make a random attack on opponent's gameboard", () => {
    const attackResult = player.computerAttack(opponentBoard);
    const x = attackResult[0];
    const y = attackResult[1];

    // This checks if the attack coordinate is present in EITHER the hit list OR the miss list.
    const wasAttackRecorded =
      opponentBoard.receivedAttacks.some(
        (coord) => coord[0] === x && coord[1] === y
      ) ||
      opponentBoard.missedAttacks.some(
        (coord) => coord[0] === x && coord[1] === y
      );

    expect(wasAttackRecorded).toBe(true);
  });
});
