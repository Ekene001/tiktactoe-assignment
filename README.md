**Tic Tac Toe Game
**

Overview

This is a simple Tic Tac Toe game built using HTML CSS and JavaScript. The goal of this project was to practice modular JavaScript structure factory functions and separating logic from the user interface.

The game allows two players to enter their names and play against each other in the browser. It keeps track of turns checks for wins detects ties and allows the game to be restarted.

**How I Built It
**

HTML Structure

I started by building the structure of the page using HTML.

I created a main container that holds the title input fields game board and restart button.

The game board itself is a 3 by 3 grid made up of nine div elements. Each cell has a class of cells so I can select them easily in JavaScript.

I also added two input fields so players can enter their names. These values are read when the game starts.

There is a paragraph element with an id of status that displays whose turn it is and shows the result when someone wins or when the game ends in a tie.

**CSS Styling
**

The board is styled using grid layout to create the 3 by 3 structure.

Each cell is styled to have equal width and height and centered text so that the X and O markers appear clean and readable.

The layout is simple and focused on functionality rather than heavy design.

**JavaScript Structure
**

I structured the JavaScript using the module pattern and factory functions to keep the code organized.

The project is split into three main parts.

Gameboard
Player
GameController

Each part has a specific responsibility.

**Gameboard Module
**

The Gameboard module manages the internal board state.

I created an array with nine empty strings to represent the board.

The module contains functions to place a marker reset the board and return a copy of the current board.

The board itself is private so it cannot be modified directly from outside the module. Instead I return a copy of the board using a getBoard function.

This keeps the data protected and controlled.

**Player Factory Function
**

The Player function creates player objects.

Each player has a name and a marker which is either X or O.

This makes it easy to create new players dynamically using the names from the input fields.

**GameController Module
**

The GameController controls the flow of the game.

It keeps track of the players the current turn and whether the game is over.

It handles placing markers switching turns checking for a win and checking for a tie.

When a player clicks on a cell the PlayRound function runs. It places the marker checks for a win or tie and returns a status message.

The winning combinations are stored in an array and the CheckWin function loops through each combination to see if three matching markers are aligned.

If a win is detected the game stops and no further moves can be made until restart.

**Connecting JavaScript to the UI
**

I used event listeners to connect the game logic to the HTML.

Each cell has a click event listener that calls PlayRound with the correct index.

After every move the UpdateUi function updates the displayed board based on the current board array.

The restart button resets the board resets the game state and updates the interface.

The player name inputs are read when restarting the game so custom names are used instead of the default values.

**What I Learned
**

Through this project I practiced separating logic from presentation.

I learned how to structure code using modules and factory functions.

I improved my understanding of event listeners and how to connect JavaScript to the DOM.

I also learned how important it is to manage game state properly especially when resetting the game.
