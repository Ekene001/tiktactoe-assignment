// A tik tac toe game that takes in a player and the players choice( x or o)
// create an object thats stores a game board

const Gameboard = (() => {
  // this creates
  const board = Array(9).fill("");

  const getBoard = () => board.slice();

  // places marker in the various index position of the array
  const placeMarkers = (index, marker) => {
    if (board[index] !== "" || index < 0 || index > 8) {
      return false;
    }
    board[index] = marker;
    return true;
  };

  // this resets the value of the array back to 0
  const resetGame = () => {
    const newGame = board.fill("", 0);
  };
  return {
    getBoard,
    placeMarkers,
    resetGame,
  };
})();

// create a object that return the players and their markers
// using {} replaces the return keyword
const Player = (name, marker) => ({
  name,
  marker,
});

const GameController = (() => {
  let players = [Player("Player 1", "X"), Player("Player 2", "O")];

  let currentPlayerIndex = 0;
  let isOver = false;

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

  const getPlayers = () => players.slice();

  const getCurrentPlayer = () => players[currentPlayerIndex];

  const setPlayer = (player1, player2) => {
    players = [
      Player(player1 || "player 1", "X"),
      Player(player2 || "player 2", "O"),
    ];
  };

  const StartGame = () => {
    Gameboard.resetGame();
    currentPlayerIndex = 0;
  };

  const CheckWin = (board) => {
    for (const combo of winningCombos) {
      [a, b, c] = combo;

      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return combo;
      }
    }
    return null;
  };
  const CheckTie = (board) => board.every((cell) => cell !== "");

  const PlayRound = (index) => {
    const currentPlayer = getCurrentPlayer();
    const placeMark = Gameboard.placeMarkers(index, currentPlayer.marker);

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
      status: `${getCurrentPlayer().name}'s turn (${getCurrentPlayer().mark})`,
    };
  };


  return{
    getPlayers,
    getCurrentPlayer,
    StartGame,
    PlayRound,
    CheckTie,
    CheckWin,

  }
})();



