import "./../styles/Board.css"
import Cell from "./Cell"

function Board({ board, makeMove }) {

    return (
        <div className="board">
            {
                board.map(
                    (row, rowIndex) =>
                        row.map(
                            (cell, colIndex) => (
                                <Cell
                                    key={`${rowIndex}-${colIndex}`}
                                    value={cell}
                                    row={rowIndex}
                                    col={colIndex}
                                    makeMove={makeMove}
                                />
                            )
                        )
                )
            }
        </div>
    )
}

export default Board