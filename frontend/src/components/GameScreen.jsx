import "./../styles/GameScreen.css"

import Board from "./Board"

function GameScreen({

    game,
    makeMove,
    restartGame

}) {
    let message = ""

    if (
        game.status === "playing"
    ) {
        message =`${game.players[game.currentTurn].username}'s Turn`
    }
    else if (
        game.status === "finished"
    ) {
        message =
        <div className="winner">
            {game.players[game.winner].username} Won 🎉
            </div>
    }
    else {
        message ="Draw 🤝"
    }

    return (
        <div className="glass-card">
            <h1>Tic Tac Toe</h1>

            <h2>{message}</h2>

            <Board
                board={game.board}
                makeMove={makeMove}
            />
            {
                game.status !== "playing"
                &&
                <button
                    className="primary-btn"
                    onClick={restartGame}
                >
                    Restart Game
                </button>
            }
        </div>
    )
}
export default GameScreen