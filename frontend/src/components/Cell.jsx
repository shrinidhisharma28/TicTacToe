import "./../styles/Cell.css"

function Cell({

    value,
    row,
    col,
    makeMove

}) {

    return (
        <button
            className={`cell ${value}`}
            onClick={() =>
                makeMove(
                    row,
                    col
                )
            }
        >
            {value}
        </button>
    )
}

export default Cell