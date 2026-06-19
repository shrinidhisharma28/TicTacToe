const STATUS = {
    WAITING: "waiting",
    PLAYING: "playing",
    FINISHED: "finished",
    DRAW: "draw"
};


function startGame(room) {
    room.currentTurn = Math.floor(Math.random() * 2);
    room.status = STATUS.PLAYING;

}


function checkWinner(board) {
    const winningPatterns = [
        // Rows
        [[0, 0], [0, 1], [0, 2]],
        [[1, 0], [1, 1], [1, 2]],
        [[2, 0], [2, 1], [2, 2]],
        // Columns
        [[0, 0], [1, 0], [2, 0]],
        [[0, 1], [1, 1], [2, 1]],
        [[0, 2], [1, 2], [2, 2]],
        // Diagonals
        [[0, 0], [1, 1], [2, 2]],
        [[0, 2], [1, 1], [2, 0]]
    ];

    for (const pattern of winningPatterns) {
        const [
            [r1, c1],
            [r2, c2],
            [r3, c3]
        ] = pattern;

        const value = board[r1][c1];

        if (
            value !== "" &&
            value === board[r2][c2] &&
            value === board[r3][c3]
        ) {
            return true;
        }
    }
    return false;
}

function checkDraw(board) {
    for (const row of board) {
        for (const cell of row) {
            if (cell === "") {
                return false;
            }
        }
    }
    return true;

}

function makeMove(room, row, col) {
    if (room.status !== STATUS.PLAYING) {
        return;
    }
    if (room.board[row][col] !== "") {
        return;
    }

    const symbol =
        room.players[
            room.currentTurn
        ].symbol;

    room.board[row][col] = symbol;

    if (checkWinner(room.board)) {
        room.winner = room.currentTurn;
        room.currentTurn = null;
        room.status = STATUS.FINISHED;
        return;
    }
    if (checkDraw(room.board)) {
        room.winner = null;
        room.currentTurn = null;
        room.status = STATUS.DRAW;
        return;
    }

    room.currentTurn =
        1 - room.currentTurn;
}

function resetGame(room) {
    room.board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];
    room.winner = null;

    room.currentTurn =
        Math.floor(Math.random() * 2);
    room.status = STATUS.PLAYING;
}

module.exports = {
    STATUS,
    startGame,
    checkWinner,
    checkDraw,
    makeMove,
    resetGame
};