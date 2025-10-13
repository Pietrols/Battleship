import Game from "./classes/game";
import Ship from "./classes/ships"; // Import at the top!
import DOMController from "./dom";
import "./styles.css";

class GameController {
  constructor() {
    this.game = new Game();
    this.dom = new DOMController();
    this.setupPhase = true;

    this.initializeEventListeners();
    this.dom.showScreen("setup");
    this.dom.updateStatus("Place your ships to begin!");
  }

  initializeEventListeners() {
    // Setup phase buttons
    this.dom.randomPlacementBtn.addEventListener("click", () => {
      this.handleRandomPlacement();
    });

    this.dom.startGameBtn.addEventListener("click", () => {
      this.startGame();
    });

    // Restart button
    this.dom.restartBtn.addEventListener("click", () => {
      this.restartGame();
    });

    // Enemy board attacks (delegated event listener)
    this.dom.enemyBoard.addEventListener("click", (e) => {
      if (e.target.classList.contains("cell") && !this.setupPhase) {
        this.handlePlayerAttack(e.target);
      }
    });
  }

  handleRandomPlacement() {
    // COMPLETELY reset player1's gameboard
    this.game.player1.gameboard.board = Array(10)
      .fill(null)
      .map(() => Array(10).fill(null));
    this.game.player1.gameboard.ships = [];
    this.game.player1.gameboard.receivedAttacks = []; // Clear attacks!
    this.game.player1.gameboard.missedAttacks = []; // Clear misses!

    // Place ships randomly for player 1
    const fleet = [5, 4, 3, 3, 2];
    fleet.forEach((size) => {
      const ship = new Ship(size); // Fixed import
      let placed = false;
      while (!placed) {
        const orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);
        placed = this.game.player1.gameboard.placeShip(ship, x, y, orientation);
      }
    });

    this.dom.renderSetupBoard(this.game.player1.gameboard);
    this.dom.enableStartButton();
    this.dom.updateStatus('Ships placed! Click "Start Game" when ready.');
  }

  startGame() {
    // COMPLETELY reset player2's gameboard
    this.game.player2.gameboard.board = Array(10)
      .fill(null)
      .map(() => Array(10).fill(null));
    this.game.player2.gameboard.ships = [];
    this.game.player2.gameboard.receivedAttacks = [];
    this.game.player2.gameboard.missedAttacks = [];

    // Reset previousMoves for both players
    this.game.player1.previousMoves.clear();
    this.game.player2.previousMoves.clear();

    // Place computer ships
    const fleet = [5, 4, 3, 3, 2];
    fleet.forEach((size) => {
      const ship = new Ship(size); // Fixed import
      let placed = false;
      while (!placed) {
        const orientation = Math.random() < 0.5 ? "horizontal" : "vertical";
        const x = Math.floor(Math.random() * 10);
        const y = Math.floor(Math.random() * 10);
        placed = this.game.player2.gameboard.placeShip(ship, x, y, orientation);
      }
    });

    this.setupPhase = false;
    this.dom.showScreen("game");
    this.dom.updateStatus("Your turn! Attack the enemy waters.");
    this.dom.renderGame(
      this.game.player1.gameboard,
      this.game.player2.gameboard
    );
  }

  handlePlayerAttack(cellElement) {
    if (this.game.currentTurn !== this.game.player1) return;
    if (cellElement.classList.contains("attacked")) return;

    const x = parseInt(cellElement.dataset.x);
    const y = parseInt(cellElement.dataset.y);

    try {
      this.game.player1.attack(this.game.player2.gameboard, x, y);
      cellElement.classList.add("attacked");

      this.dom.renderGame(
        this.game.player1.gameboard,
        this.game.player2.gameboard
      );

      if (this.game.checkGameOver()) {
        this.dom.showGameOver("player");
        return;
      }

      this.game.switchTurn();
      this.dom.updateStatus("Computer's turn...");

      // Computer attacks after a delay
      setTimeout(() => {
        this.handleComputerAttack();
      }, 1000);
    } catch (error) {
      this.dom.updateStatus(error.message);
    }
  }

  handleComputerAttack() {
    const [x, y] = this.game.player2.computerAttack(
      this.game.player1.gameboard
    );

    this.dom.renderGame(
      this.game.player1.gameboard,
      this.game.player2.gameboard
    );

    if (this.game.checkGameOver()) {
      this.dom.showGameOver("computer");
      return;
    }

    this.game.switchTurn();
    this.dom.updateStatus("Your turn! Attack the enemy waters.");
  }

  restartGame() {
    // Create a completely NEW game instance
    this.game = new Game();
    this.setupPhase = true;

    // Reset DOM elements
    this.dom.setupBoard.innerHTML = "";
    this.dom.playerBoard.innerHTML = "";
    this.dom.enemyBoard.innerHTML = "";

    this.dom.showScreen("setup");
    this.dom.updateStatus("Place your ships to begin!");
    this.dom.startGameBtn.disabled = true;
  }
}

// Initialize the game when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new GameController();
});
