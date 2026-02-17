const Gameboard = (() => {
  const board = Array(9).fill("");
  const getBoard = () => board.slice();

  const PlaceMarker = (index, marker) => {
    if (board[index] !== "" || index < 0 || index > 8) {
      return false;
    }

    board[index] = marker;
    return true;
  };

  const resetGame = () => {
    const newGame = board.fill("", 0);
  };
  return {
    getBoard,
    PlaceMarker,
    resetGame,
  };
})();

const Player = (name, marker) => {
  return {
    name,
    marker,
  };
};

const GameController = (() => {
  let Players = [Player("player one", "X"), Player("player 2", "O")];
  let currentPlayerIndex = 0;
  let isOver = false;

  const getPlayers = () => Players.slice();
  const getCurrentPlayer = () => Players[currentPlayerIndex];

  const switchTurn = () => {
    currentPlayerIndex = currentPlayerIndex === 0 ? 1 : 0;
  };

  const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [0, 3, 6],
    [6, 7, 8],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  const setPlayer = (player1, player2) => {
    Players = [
      Player(player1 || "player 1", "X"),
      Player(player2 || "player 2", "O"),
    ];
  };
  const StartGame = () => {
    Gameboard.resetGame();
    currentPlayerIndex = 0;
    isOver = false;
  };

  const CheckWin = (board) => {
    for (const combo of winningCombos) {
      let [a, b, c] = combo;

      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return combo;
      }
    }
    return null;
  };
  const CheckTie = (board) => board.every((cell) => cell !== "");

  const PlayRound = (index) => {
    if (isOver) return { success: false };
    const currentPlayer = getCurrentPlayer();
    const placeMark = Gameboard.PlaceMarker(index, currentPlayer.marker);

    if (!placeMark) return { success: false };

    const board = Gameboard.getBoard();
    const winningCombo = CheckWin(board);

    if (winningCombo) {
      isOver = true;
      return {
        success: true,
        status: `${currentPlayer.name} wins!`,
        winningCombo,
      };
    }
    if (CheckTie(board)) {
      isOver = true;
      return {
        success: true,
        status: `its a tie`,
      };
    }
    switchTurn();
    return {
      success: true,
      status: `${getCurrentPlayer().name}'s turn (${getCurrentPlayer().marker})`,
    };
  };
  const UpdateUi = () => {
    const board = Gameboard.getBoard();
    const cells = document.querySelectorAll(".cells");
    cells.forEach((cell, index) => {
      cell.textContent = board[index];
    });
  };

  return {
    setPlayer,
    getPlayers,
    getCurrentPlayer,
    StartGame,
    PlayRound,
    CheckTie,
    CheckWin,
    UpdateUi,
  };
})();

const cells = document.querySelectorAll(".cells");
cells.forEach((cell, index) => {
  cell.addEventListener("click", function () {
    const result = GameController.PlayRound(index);

    if (result.success) {
      GameController.UpdateUi();
      document.getElementById("status").textContent = result.status;
    }
  });
});

const StartGameBtn = document.getElementById("restart");
StartGameBtn.addEventListener("click", () => {
  const Player1Name = document.getElementById("PlayerName1").value;
  const Player2Name = document.getElementById("PlayerName2").value;

  GameController.setPlayer(Player1Name, Player2Name);
  GameController.StartGame();
  GameController.UpdateUi();
  document.getElementById("status").textContent = `${GameController.getCurrentPlayer().name}'s turn (X)`;
});
