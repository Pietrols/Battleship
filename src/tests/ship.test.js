import Ship from "../classes/ships.js";

describe("Ship", () => {
  test("should create a ship with correct length", () => {
    const ship = new Ship(3);
    expect(ship.length).toBe(3);
    expect(ship.hits).toBe(0);
    expect(ship.sunk).toBe(false);
  });

  test("hit() should increment hits and update sunk status", () => {
    const ship = new Ship(4);
    ship.hit();
    expect(ship.hits).toBe(1);
  });

  test("should mark ship as sunk when hits equal length", () => {
    const ship = new Ship(2);
    ship.hit();
    ship.hit();
    expect(ship.hits).toBe(2);
    expect(ship.hits).toBe(ship.length);
    expect(ship.isSunk()).toBe(true);
  });

  test("isSunk() should return false if hits are less than length", () => {
    const ship = new Ship(3);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
  });
});
