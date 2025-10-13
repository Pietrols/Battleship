class DOMController {
  constructor() {
    this.setupScreen = document.getElementById("setup-screen");
    this.gameScreen = document.getElementById("game-screen");
    this.gameoverScreen = document.getElementById("gameover-screen");
    this.gameStatus = document.getElementById("game-status");

    this.setupBoard = document.getElementById("setup-board");
    this.playerBoard = document.getElementById("player-board");
    this.enemyBoard = document.getElementById("enemy-board");

    this.randomPlacementBtn = document.getElementById("random-placement-btn");
    this.startGameBtn = document.getElementById("start-game-btn");
    this.restartBtn = document.getElementById("restart-btn");
    this.winnerMessage = document.getElementById("winner-message");
  }

  showScreen(screenName) {
    [this.setupScreen, this.gameScreen, this.gameoverScreen].forEach(
      (screen) => {
        screen.classList.remove("active");
      }
    );

    if (screenName === "setup") this.setupScreen.classList.add("active");
    if (screenName === "game") this.gameScreen.classList.add("active");
    if (screenName === "gameover") this.gameoverScreen.classList.add("active");
  }

  updateStatus(message) {
    this.gameStatus.textContent = message;
  }

  createBoard(boardElement, gameboard, isEnemy = false) {
    boardElement.innerHTML = "";

    for (let y = 0; y < 10; y++) {
      for (let x = 0; x < 10; x++) {
        const cell = document.createElement("div");
        cell.classList.add("cell");
        cell.dataset.x = x;
        cell.dataset.y = y;

        // Show ships on player's board (not on enemy board)
        if (!isEnemy && gameboard.board[y][x] !== null) {
          cell.classList.add("ship");
        }

        // Show hits
        const isHit = gameboard.receivedAttacks.some(
          (coord) => coord[0] === x && coord[1] === y
        );
        if (isHit) {
          cell.classList.add("hit");
          const ship = gameboard.board[y][x];
          if (ship && ship.isSunk()) {
            cell.classList.add("sunk");
          }
        }

        // Show misses
        const isMiss = gameboard.missedAttacks.some(
          (coord) => coord[0] === x && coord[1] === y
        );
        if (isMiss) {
          cell.classList.add("miss");
        }

        boardElement.appendChild(cell);
      }
    }
  }

  renderSetupBoard(gameboard) {
    this.createBoard(this.setupBoard, gameboard, false);
  }

  renderGame(player1Gameboard, player2Gameboard) {
    this.createBoard(this.playerBoard, player1Gameboard, false);
    this.createBoard(this.enemyBoard, player2Gameboard, true);
  }

  enableStartButton() {
    this.startGameBtn.disabled = false;
  }

  showGameOver(winner) {
    this.winnerMessage.textContent =
      winner === "player" ? "🎉 You Win!" : "💀 Computer Wins!";
    this.showScreen("gameover");
  }
}

export default DOMController;
