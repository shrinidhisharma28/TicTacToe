function JoinScreen({
    username,
    setUsername,
    joinUser
}) {

    return (
        <div className="glass-card">
            <h1>Tic Tac Toe</h1>

            <input
                className="input-field"
                type="text"
                placeholder="Enter Username"
                value={username}
                onChange={(e) =>
                    setUsername(
                        e.target.value
                    )
                }
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        joinUser();
                    }
                }}
            />
            <button className="primary-btn winner"
                onClick={joinUser}
            >
                Join
            </button>
        </div>
    );
}

export default JoinScreen;